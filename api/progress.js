// Vercel function: GET / PUT /api/progress?guide=<id>
// Stores the progress of each guide in Upstash Redis under "progress:<id>".
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN  added by the Upstash integration
//                                                      (KV_REST_API_URL / KV_REST_API_TOKEN also work)
//   APP_PIN                                            your own PIN; nobody can read or write without it
import { createHash, timingSafeEqual } from 'node:crypto';

const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const PIN = process.env.APP_PIN;
const MAX_BYTES = 512 * 1024;
const MAX_FAILS = 10;            // wrong PINs allowed per address every 15 minutes

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const hash = (s) => createHash('sha256').update(String(s)).digest();
const samePin = (a) => timingSafeEqual(hash(a), hash(PIN));

async function redis(...cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || data.error) throw new Error(data.error || `Upstash HTTP ${r.status}`);
  return data.result;
}

// Returns a Response when the request must stop, or the guide id when it may go on.
async function gate(request) {
  if (!URL_ || !TOKEN || !PIN) return json({ error: 'Sync is not configured on the server' }, 503);
  const guide = new URL(request.url).searchParams.get('guide') || '';
  if (!/^[a-z0-9-]{1,32}$/.test(guide)) return json({ error: 'Unknown guide' }, 400);
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const key = `pin-fails:${ip}`;
  const fails = Number(await redis('GET', key)) || 0;
  if (fails >= MAX_FAILS) return json({ error: 'Too many wrong PINs' }, 429);
  if (!samePin(request.headers.get('x-pin') || '')) {
    await redis('INCR', key);
    await redis('EXPIRE', key, 900, 'NX');
    return json({ error: 'Wrong PIN' }, 401);
  }
  return guide;
}

export async function GET(request) {
  try {
    const g = await gate(request);
    if (g instanceof Response) return g;
    const raw = await redis('GET', `progress:${g}`);
    return json({ state: raw ? JSON.parse(raw) : null });
  } catch (err) {
    return json({ error: 'Storage error' }, 502);
  }
}

export async function PUT(request) {
  try {
    const g = await gate(request);
    if (g instanceof Response) return g;
    const text = await request.text();
    if (text.length > MAX_BYTES) return json({ error: 'Too large' }, 413);
    let body;
    try { body = JSON.parse(text) } catch { return json({ error: 'Not JSON' }, 400) }
    const s = body && body.state;
    if (!s || typeof s !== 'object' || Array.isArray(s) || typeof s.u !== 'number') return json({ error: 'Bad progress' }, 400);
    await redis('SET', `progress:${g}`, JSON.stringify(s));
    return json({ ok: true });
  } catch (err) {
    return json({ error: 'Storage error' }, 502);
  }
}
