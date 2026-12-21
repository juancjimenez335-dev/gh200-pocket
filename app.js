/* Study pocket: one engine, one content file per guide in guides/.
   Progress: IndexedDB on the device, synced to Upstash Redis through
   /api/progress when a PIN is set (Vercel). Without the API it stays local. */
'use strict';
const GUIDES = window.GUIDES || [];
for (const g of GUIDES) g.base = g.Q.length;

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const day = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
const shuf = a => { a = a.slice(); for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]] } return a };
const buzz = n => { try { navigator.vibrate?.(n) } catch (e) {} };
const host = u => { try { const h = new URL(u).hostname.replace(/^www\./,''); return h === 'docs.github.com' ? 'GitHub Docs' : h === 'github.com' ? 'GitHub' : h } catch (e) { return 'docs' } };
const link = u => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">Source: ${esc(host(u))}</a>` : '';

const GOAL = 3, IV = [0, 20*60e3, 864e5, 3*864e5, 6*864e5];
const blank = () => ({q:{}, c:{}, g:{}, days:{}, answered:0, correct:0, last:null, hist:[], exam:null, u:0});

/* ---------- storage: IndexedDB with localStorage fallback ---------- */
const idb = (() => {
  let p;
  const open = () => p || (p = new Promise((res, rej) => {
    const r = indexedDB.open('study-pocket', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('progress', {keyPath: 'id'});
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const run = (mode, fn) => open().then(db => new Promise((res, rej) => {
    const t = db.transaction('progress', mode), r = fn(t.objectStore('progress'));
    t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error);
  }));
  const ls = id => 'study-pocket:' + id;
  return {
    get: id => run('readonly', s => s.get(id)).then(v => v && v.s).catch(() => JSON.parse(localStorage.getItem(ls(id)) || 'null')),
    put: (id, s) => run('readwrite', st => st.put({id, s})).catch(() => localStorage.setItem(ls(id), JSON.stringify(s))),
  };
})();
const CFG = (() => { try { return JSON.parse(localStorage.getItem('study-pocket:cfg') || '{}') } catch (e) { return {} } })();
const saveCfg = () => { try { localStorage.setItem('study-pocket:cfg', JSON.stringify(CFG)) } catch (e) {} };

/* ---------- cloud sync ---------- */
let syncMsg = '', syncErr = false, pushT = null;
function setSync(msg, err) { syncMsg = msg; syncErr = !!err; const el = $('sync'); if (el) { el.textContent = msg ? '· ' + msg : ''; el.className = 'sync' + (err ? ' err' : '') } }
async function api(method, id, body) {
  if (!CFG.pin) return {off: true};
  let r;
  try {
    r = await fetch('api/progress?guide=' + encodeURIComponent(id), {method, cache: 'no-store',
      headers: {'x-pin': CFG.pin, 'content-type': 'application/json'}, body: body ? JSON.stringify(body) : undefined});
  } catch (e) { return {err: 'offline, saved on this device'} }
  if (r.status === 404 || r.status === 405) return {err: 'no sync API on this site'};
  if (r.status === 401) return {err: 'wrong PIN'};
  if (r.status === 429) return {err: 'too many wrong PINs, wait 15 min'};
  if (r.status === 503) return {err: 'sync not configured in Vercel'};
  if (!r.ok) return {err: 'sync error ' + r.status};
  return {data: method === 'GET' ? await r.json() : null};
}
const hm = () => new Date().toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'});
async function pull(g) {
  const r = await api('GET', g.id);
  if (r.off) return setSync('local only');
  if (r.err) return setSync(r.err, true);
  const remote = r.data && r.data.state;
  if (remote && (remote.u || 0) > (S.u || 0)) { S = Object.assign(blank(), remote); await idb.put(g.id, S); setSync('synced ' + hm()); return true }
  if ((S.u || 0) > ((remote && remote.u) || 0)) return push(g);
  setSync('synced ' + hm());
}
async function push(g) {
  const r = await api('PUT', g.id, {state: S});
  if (r.off) return setSync('local only');
  setSync(r.err || 'synced ' + hm(), !!r.err);
}
function save() {
  S.u = Date.now(); idb.put(G_.id, S);
  if (CFG.pin) { clearTimeout(pushT); const g = G_; pushT = setTimeout(() => push(g), 1200) }
}

/* ---------- current guide ---------- */
let G_ = null, S = blank(), R = null, T = null, drag = null;
const Q = () => G_.Q, C = () => G_.C, GS = () => G_.G, DN = () => G_.DN;
const qk = i => i < G_.base ? i : 'ai:' + G_.Q[i].id;
const src = s => link(G_.U[s]);
const examDate = () => { const v = S.exam != null ? S.exam : G_.exam; if (!v) return null; const d = new Date(v.length === 10 ? v + 'T09:00:00' : v); return isNaN(d) ? null : d };

async function useGuide(id) {
  const g = GUIDES.find(x => x.id === id) || GUIDES[0];
  if (G_ && G_.id === g.id && S) return home();
  clearTimeout(pushT);
  G_ = g; CFG.guide = g.id; saveCfg();
  if (location.hash !== '#' + g.id) history.replaceState(null, '', '#' + g.id);
  document.documentElement.style.setProperty('--acc', g.acc);
  document.title = g.title;
  S = Object.assign(blank(), await idb.get(g.id) || {});
  home(); loadAI(g);
  if (await pull(g) && G_ === g) home();
}

function grade(store, id, ok) {
  const it = store[id] || {b:0, w:0};
  it.b = ok ? Math.min(it.b+1, 4) : 0; if (!ok) it.w = (it.w || 0) + 1;
  it.n = Date.now() + IV[it.b]; store[id] = it;
}
function pickItems(store, total, n, kf = i => i) {
  const now = Date.now(), all = [...Array(total).keys()];
  const due = shuf(all.filter(i => store[kf(i)] && store[kf(i)].n <= now)).sort((a,b) => store[kf(a)].b - store[kf(b)].b);
  const fresh = shuf(all.filter(i => !store[kf(i)]));
  const later = all.filter(i => store[kf(i)] && store[kf(i)].n > now).sort((a,b) => store[kf(a)].n - store[kf(b)].n);
  const out = due.slice(0, Math.ceil(n*.6));
  for (const i of fresh.concat(due, later)) { if (out.length >= n) break; if (!out.includes(i)) out.push(i) }
  return shuf(out);
}
const weakList = () => Q().map((_, i) => i).filter(i => { const s = S.q[qk(i)]; return s && s.w && s.b < 2 });
function streak() {
  let d = new Date(), n = 0; if (!S.days[day(d)]) d.setDate(d.getDate()-1);
  while (S.days[day(d)]) { n++; d.setDate(d.getDate()-1) } return n;
}
const qi = i => ({t:'q', i}), gi = i => ({t:'g', i}), ci = i => ({t:'c', i});
const mins = n => Math.round(n * G_.secPerQ / 60);

/* ---------- home ---------- */
function home() {
  stopTimer(); show('home');
  $('seg').innerHTML = GUIDES.map(g => `<button type="button" data-g="${g.id}" aria-pressed="${g === G_}">${esc(g.name)}</button>`).join('');
  $('title').textContent = G_.title; $('gsub').textContent = G_.sub + ' · short rounds of two minutes.';
  const now = new Date(), ex = examDate(), mid = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  $('today').textContent = now.toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long'});
  if (!ex) { $('days').textContent = '–'; $('daysTxt').innerHTML = 'No exam date yet<br><span class="mut small">Set it in Settings below</span>' }
  else {
    const left = Math.round((mid(ex) - mid(now)) / 864e5);
    const when = ex.toLocaleDateString('en-GB', {weekday:'short', day:'numeric', month:'short'}) + (S.exam && S.exam.length === 10 ? '' : ' · ' + ex.toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit'}));
    if (left > 0) { $('days').textContent = left; $('daysTxt').innerHTML = (left === 1 ? 'day' : 'days') + ` to the exam<br><span class="mut small">${esc(when)}</span>` }
    else { $('days').textContent = left === 0 ? 'Today' : 'Done'; $('daysTxt').textContent = left === 0 ? 'Good luck!' : 'Exam date passed' }
  }
  $('examDate').value = ex ? day(ex) : '';
  const done = S.days[day()] || 0;
  $('goal').innerHTML = Array.from({length: GOAL}, (_, i) => `<i class="${i < done ? 'on' : ''}"></i>`).join('');
  $('goalTxt').textContent = done >= GOAL ? `${done} rounds · goal met` : `${done} of ${GOAL} rounds`;
  $('goSub').textContent = done >= GOAL ? 'Goal met. One more keeps it fresh' : '5 items · about 2 minutes';
  const w = weakList().length; $('weak').disabled = !w; $('weakSub').textContent = w ? `${w} question${w > 1 ? 's' : ''} to fix` : 'Nothing to fix yet';
  $('ex20s').textContent = `20 questions · ${mins(20)} min`;
  $('ex60s').textContent = `60 random questions · ${mins(60)} min`;
  $('tStreak').textContent = streak(); $('tDone').textContent = S.answered;
  $('tAcc').textContent = S.answered ? Math.round(S.correct / S.answered * 100) + '%' : '–';
  const ai = Q().length - G_.base;
  $('bank').textContent = `${G_.base} verified questions${ai ? ` + ${ai} AI-generated` : ''} · ${C().length} flashcards · ${GS().length} drag & drop sets`;
  const h = (S.hist || []).slice(-6).reverse();
  $('histBox').hidden = !h.length;
  $('hist').innerHTML = h.map(x => `<span class="mono mut">${esc(new Date(x.t).toLocaleDateString('en-GB', {day:'numeric', month:'short'}))}</span><em><i style="width:${x.p}%;background:${x.p >= 80 ? 'var(--ok)' : 'var(--acc)'}"></i></em><span class="mono">${x.p}% <span class="mut">(${x.n})</span></span>`).join('');
  $('doms').innerHTML = DN().map((n, d) => {
    const items = Q().map((x, i) => x.d === d ? S.q[qk(i)] : 0).concat(C().map((x, i) => x[0] === d ? S.c[i] : 0)).filter(x => x !== 0);
    const m = items.filter(x => x && x.b >= 2).length, p = items.length ? Math.round(m / items.length * 100) : 0;
    return `<div class="dom"><span>${d+1}. ${esc(n)}</span><small>${p}%</small><em><i style="width:${p}%"></i></em></div>`
  }).join('');
  $('pin').value = CFG.pin ? '••••' : '';
  setSync(syncMsg, syncErr);
}
function show(id) { for (const s of ['home','quiz','end']) $(s).hidden = s !== id; $('bar').hidden = id === 'home'; scrollTo(0, 0) }

/* ---------- rounds ---------- */
function stopTimer() { clearInterval(T); T = null; $('timer').hidden = true }
function start(mode) {
  let items; const base = G_.base;
  if (mode === 'recall') items = pickItems(S.c, C().length, 8).map(ci);
  else if (mode === 'weak') items = shuf(weakList()).slice(0, 5).map(qi);
  else if (mode === 'sort') items = pickItems(S.g, GS().length, 3).map(gi);
  else if (mode === 'ex20' || mode === 'ex60') { const n = mode === 'ex20' ? 20 : 60, g = Math.min(n / 10, GS().length); items = shuf(shuf([...Array(base).keys()]).slice(0, n - g).map(qi).concat(shuf(GS().map((_, i) => i)).slice(0, g).map(gi))) }
  else { const q = pickItems(S.q, Q().length, 4, qk).map(qi); q.splice(1 + Math.floor(Math.random()*3), 0, gi(pickItems(S.g, GS().length, 1)[0])); items = q }
  if (!items.length) return;
  R = {mode, items, pos:0, res:[], log:[], exam: mode.startsWith('ex')};
  if (R.exam) { R.lim = Date.now() + items.length * G_.secPerQ * 1000; $('timer').hidden = false; tick(); T = setInterval(tick, 1000) }
  step();
}
function tick() {
  const ms = R.lim - Date.now();
  if (ms <= 0) { stopTimer(); while (R.res.length < R.items.length) { const it = R.items[R.res.length]; R.res.push(false); R.log.push({d: it.t === 'q' ? Q()[it.i].d : GS()[it.i].d, ok:false}) } finish(true); return }
  const s = Math.ceil(ms / 1000); $('timer').textContent = `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  $('timer').style.color = ms < 5*60e3 ? 'var(--bad)' : '';
}
function bar(b1, b1on, b2) { $('b1').textContent = b1; $('b1').disabled = !b1on; $('b2').hidden = !b2; if (b2) $('b2').textContent = b2 }
function dots() {
  const many = R.items.length > 12;
  $('dots').innerHTML = many ? `<span class="mono small mut">${Math.min(R.pos+1, R.items.length)} / ${R.items.length}</span>` : R.items.map((_, i) => `<i class="${i < R.res.length ? (R.exam ? 'cur' : R.res[i] ? 'ok' : 'bad') : i === R.pos ? 'cur' : ''}"></i>`).join('');
}
function step() {
  show('quiz'); const it = R.items[R.pos]; R.sel = new Set(); R.done = false; R.open = false; R.order = null;
  if (it.t === 'c') stepCard(it.i); else if (it.t === 'g') stepGame(it.i); else stepQ(it.i);
  dots();
}
function stepCard(id) {
  const [d, q] = C()[id];
  $('body').innerHTML = `<div class="panel card" id="cardp"><div class="tag">${d+1}. ${esc(DN()[d])}</div><p class="q">${fmt(q)}</p><div id="ans"></div><p class="mut small" id="hint" style="margin:16px 0 0">Think of the answer, then tap.</p></div>`;
  $('cardp').onclick = e => { if (!e.target.closest('a,pre')) reveal() };
  bar('Show answer', true);
}
function stepQ(id) {
  const x = Q()[id]; R.order = shuf(x.o.map((_, i) => i)); const multi = x.a.length > 1;
  $('body').innerHTML = `<div class="tag">${x.d+1}. ${esc(DN()[x.d])}${x.ai ? ' · <span class="ai">AI-generated</span>' : ''}</div><p class="q">${fmt(x.q)}</p>${x.c ? `<pre><code>${esc(x.c)}</code></pre>` : ''}${multi ? `<p class="pick">Choose ${x.a.length}.</p>` : ''}<div class="opts" id="opts">${R.order.map((o, k) => `<button type="button" data-o="${o}" aria-pressed="false"><b>${'ABCDEFGH'[k]}</b><span>${fmt(x.o[o])}</span></button>`).join('')}</div><div id="fb"></div>`;
  $('opts').onclick = e => { const b = e.target.closest('button'); if (b && !R.done) choose(+b.dataset.o) };
  bar(R.exam ? nextLabel() : multi ? `Check (0 of ${x.a.length})` : 'Tap an answer', false);
}
const nextLabel = () => R.pos < R.items.length - 1 ? 'Next' : 'Finish';
function choose(o) {
  const x = Q()[R.items[R.pos].i], n = x.a.length;
  if (n === 1) { R.sel = new Set([o]); if (!R.exam) { check(); return } }
  else R.sel.has(o) ? R.sel.delete(o) : R.sel.size < n && R.sel.add(o);
  for (const b of $('opts').children) b.setAttribute('aria-pressed', R.sel.has(+b.dataset.o));
  bar(R.exam ? nextLabel() : `Check (${R.sel.size} of ${n})`, R.sel.size === n);
}
function check() {
  const id = R.items[R.pos].i, x = Q()[id];
  const ok = x.a.length === R.sel.size && x.a.every(a => R.sel.has(a));
  R.done = true; R.res.push(ok); R.log.push({d: x.d, ok}); grade(S.q, qk(id), ok); S.answered++; if (ok) S.correct++; save();
  if (R.exam) { next(); return }
  for (const b of $('opts').children) { const o = +b.dataset.o; b.disabled = true; if (x.a.includes(o)) b.classList.add('ok'); else if (R.sel.has(o)) b.classList.add('bad') }
  $('fb').innerHTML = `<div class="fb ${ok ? 'good' : 'miss'} pop"><strong>${ok ? 'Correct' : 'Not quite'}</strong>${fmt(x.e)}<br>${x.u ? link(x.u) : src(x.s)}</div>`;
  if (!ok) buzz(40);
  $('fb').scrollIntoView({block:'nearest', behavior:'smooth'});
  dots(); bar(R.pos < R.items.length - 1 ? 'Next' : 'See result', true);
}
function reveal() {
  if (R.open) return; R.open = true;
  const id = R.items[R.pos].i, [, , a, s] = C()[id], ex = G_.EX[id];
  $('ans').innerHTML = `<div class="ans">${fmt(a)}${ex ? `<pre><code>${esc(ex)}</code></pre>` : ''}${src(s)}</div>`;
  $('hint').textContent = 'Did you know it?';
  bar('Knew it', true, 'Not yet');
}
function recallGrade(ok) { const id = R.items[R.pos].i; R.res.push(ok); grade(S.c, id, ok); save(); next() }

/* ---------- drag & drop ---------- */
function stepGame(id) {
  const g = GS()[id], cards = shuf(g.c.map((c, k) => k));
  R.g = {id, left: g.c.length, miss: 0, sel: null};
  $('body').innerHTML = `<div class="tag">Drag &amp; drop · ${g.d+1}. ${esc(DN()[g.d])}</div><p class="q">${esc(g.t)}</p><p class="mut small" style="margin:4px 0 12px">Drag each card onto its box, or tap a card and then a box.</p><div class="zones" id="zones">${g.z.map((z, k) => `<div class="zone" data-z="${k}" role="button" tabindex="0"><h3>${esc(z)}</h3></div>`).join('')}</div><div class="pool" id="pool">${cards.map(k => `<button type="button" class="chip" data-k="${k}">${fmt(g.c[k][0])}</button>`).join('')}</div><div id="fb"></div>`;
  $('pool').addEventListener('pointerdown', down);
  $('zones').onclick = e => { const z = e.target.closest('.zone'); if (z && R.g.sel) drop(R.g.sel, z) };
  $('zones').onkeydown = e => { const z = e.target.closest('.zone'); if (z && R.g.sel && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); drop(R.g.sel, z) } };
  $('pool').onclick = e => { const c = e.target.closest('.chip'); if (c && e.detail === 0) select(c) };
  bar(`${g.c.length} cards left`, false);
}
function select(c) { if (R.g.sel) R.g.sel.classList.remove('sel'); R.g.sel = R.g.sel === c ? null : c; if (R.g.sel) c.classList.add('sel') }
function zoneAt(x, y) { const el = document.elementFromPoint(x, y); return el && el.closest('.zone') }
function down(e) {
  const c = e.target.closest('.chip'); if (!c || R.done) return;
  e.preventDefault(); c.setPointerCapture(e.pointerId);
  const r = c.getBoundingClientRect();
  drag = {c, x0: e.clientX, y0: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, g: null, hot: null};
  c.onpointermove = move; c.onpointerup = c.onpointercancel = up;
}
function move(e) {
  if (!drag) return;
  if (!drag.g) { if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return;
    drag.g = drag.c.cloneNode(true); drag.g.classList.add('ghost'); drag.g.classList.remove('sel'); drag.g.style.width = drag.c.offsetWidth + 'px'; document.body.appendChild(drag.g); drag.c.classList.add('lift') }
  drag.g.style.left = (e.clientX - drag.dx) + 'px'; drag.g.style.top = (e.clientY - drag.dy) + 'px';
  const z = zoneAt(e.clientX, e.clientY);
  if (z !== drag.hot) { drag.hot?.classList.remove('hot'); z?.classList.add('hot'); drag.hot = z }
  const m = 60; if (e.clientY > innerHeight - m) scrollBy(0, 12); else if (e.clientY < m) scrollBy(0, -12);
}
function up(e) {
  const d = drag; drag = null; if (!d) return;
  d.c.onpointermove = d.c.onpointerup = d.c.onpointercancel = null;
  if (!d.g) { select(d.c); return }
  d.g.remove(); d.c.classList.remove('lift'); d.hot?.classList.remove('hot');
  if (e.type === 'pointerup') { const z = zoneAt(e.clientX, e.clientY); if (z) drop(d.c, z) }
}
function drop(c, z) {
  const g = GS()[R.g.id], k = +c.dataset.k, ok = g.c[k][1] === +z.dataset.z;
  if (R.g.sel === c) { c.classList.remove('sel'); R.g.sel = null }
  if (ok) {
    const s = document.createElement('div'); s.className = 'chip'; s.innerHTML = c.innerHTML; z.appendChild(s); c.remove();
    z.classList.remove('ok-flash'); void z.offsetWidth; z.classList.add('ok-flash'); buzz(15); R.g.left--;
  } else {
    R.g.miss++; buzz([30,40,30]);
    z.classList.add('no'); setTimeout(() => z.classList.remove('no'), 450);
    c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake');
  }
  if (R.g.left) bar(`${R.g.left} card${R.g.left > 1 ? 's' : ''} left`, false); else gameDone();
}
function gameDone() {
  const g = GS()[R.g.id], ok = R.g.miss === 0;
  R.done = true; R.res.push(ok); R.log.push({d: g.d, ok}); grade(S.g, R.g.id, ok); save();
  $('fb').innerHTML = `<div class="fb ${ok ? 'good' : 'miss'} pop"><strong>${ok ? 'All sorted, no mistakes' : `Sorted with ${R.g.miss} mistake${R.g.miss > 1 ? 's' : ''}`}</strong>${esc(g.e)}<br>${src(g.s)}</div>`;
  $('fb').scrollIntoView({block:'nearest', behavior:'smooth'});
  dots(); bar(R.pos < R.items.length - 1 ? 'Next' : R.exam ? 'Finish' : 'See result', true);
}

function next() { R.pos++; R.pos < R.items.length ? step() : finish() }
function finish(timeUp) {
  stopTimer();
  const t = day(); S.days[t] = (S.days[t] || 0) + 1;
  const ok = R.res.filter(Boolean).length, n = R.res.length, done = S.days[t];
  show('end'); $('endDoms').innerHTML = '';
  if (R.exam) {
    const p = Math.round(ok / n * 100); S.last = {p, n};
    const doms = DN().map((_, d) => { const l = R.log.filter(x => x.d === d); return [l.filter(x => x.ok).length, l.length] });
    (S.hist = S.hist || []).push({t: Date.now(), p, n, doms}); if (S.hist.length > 50) S.hist = S.hist.slice(-50);
    $('score').textContent = p + '%';
    $('endMsg').textContent = (timeUp ? 'Time is up. ' : '') + (p >= 80 ? 'Exam-ready on this set' : p >= 70 ? 'Close: aim for 80% or more' : 'Keep practising');
    $('endSub').textContent = `${ok} of ${n} correct. ${G_.pass}`;
    $('endDoms').innerHTML = '<h2>By domain</h2>' + DN().map((nm, d) => { const [c, l] = doms[d]; if (!l) return ''; const q = Math.round(c / l * 100); return `<div class="dom res"><span>${d+1}. ${esc(nm)}</span><small>${c}/${l}</small><em><i style="width:${q}%;background:${q >= 75 ? 'var(--ok)' : 'var(--acc)'}"></i></em></div>` }).join('') + '<p class="tip">Missed questions are now in "Fix mistakes".</p>';
  } else {
    $('score').textContent = `${ok}/${n}`;
    $('endMsg').textContent = ok === n ? 'Perfect round' : ok / n >= .6 ? 'Nice work' : 'Those will come back soon';
    $('endSub').textContent = done >= GOAL ? `${done} rounds today. Daily goal met.` : `Round ${done} of ${GOAL} today.`;
  }
  save(); bar(R.exam ? 'Home' : 'Another round', true, R.exam ? null : 'Home');
}

/* ---------- AI questions (questions-ai.json, questions-kcna-ai.json) ---------- */
function loadAI(g) {
  if (g.aiLoaded || !g.aiFile) return; g.aiLoaded = true;
  fetch(g.aiFile, {cache: 'no-store'}).then(r => r.ok ? r.json() : []).then(list => {
    if (!Array.isArray(list)) return;
    const seen = new Set(g.Q.map(x => x.id).filter(Boolean)), okUrl = u => typeof u === 'string' && g.aiHosts.some(h => u.startsWith(h));
    for (const x of list) {
      if (!x || typeof x.id !== 'string' || seen.has(x.id)) continue;
      if (!Number.isInteger(x.d) || x.d < 0 || x.d >= g.DN.length || typeof x.q !== 'string' || typeof x.e !== 'string' || !okUrl(x.u)) continue;
      if (!Array.isArray(x.o) || x.o.length < 3 || x.o.length > 5 || !x.o.every(o => typeof o === 'string')) continue;
      if (!Array.isArray(x.a) || !x.a.length || !x.a.every(a => Number.isInteger(a) && a >= 0 && a < x.o.length) || new Set(x.a).size !== x.a.length) continue;
      g.Q.push({d: x.d, q: x.q, c: typeof x.c === 'string' ? x.c : undefined, o: x.o, a: x.a, e: x.e, u: x.u, id: x.id, ai: true}); seen.add(x.id);
    }
    if (G_ === g && !$('home').hidden) home();
  }).catch(() => {});
}

/* ---------- events ---------- */
$('b1').onclick = () => {
  if (!$('end').hidden) { if (R.exam) { home(); return } start(R.mode === 'weak' && !weakList().length ? 'quiz' : R.mode); return }
  const it = R.items[R.pos];
  if (it.t === 'c') { R.open ? recallGrade(true) : reveal(); return }
  if (it.t === 'g') { if (R.done) next(); return }
  R.done ? next() : check();
};
$('b2').onclick = () => { if (!$('end').hidden) { home(); return } if (R.items[R.pos].t === 'c' && R.open) recallGrade(false) };
$('go').onclick = () => start('quiz'); $('recall').onclick = () => start('recall'); $('weak').onclick = () => start('weak');
$('play').onclick = () => start('sort'); $('ex20').onclick = () => start('ex20'); $('ex60').onclick = () => start('ex60');
$('quit').onclick = () => { if (!R?.exam || confirm('Leave the exam? Your answers so far are kept for practice.')) home() };
$('seg').onclick = e => { const b = e.target.closest('button'); if (b) useGuide(b.dataset.g) };
$('examDate').onchange = e => { S.exam = e.target.value || ''; save(); home() };
$('dateClear').onclick = () => { S.exam = ''; save(); home() };
$('pinSave').onclick = async () => {
  const v = $('pin').value.trim(); if (v === '••••') return;
  CFG.pin = v || undefined; saveCfg();
  if (!v) { setSync('local only'); return }
  setSync('connecting…');
  for (const g of GUIDES) {                       // sync every guide, not only the open one
    if (g === G_) { if (await pull(g)) home(); continue }
    const r = await api('GET', g.id); if (r.err) { setSync(r.err, true); return }
    const local = Object.assign(blank(), await idb.get(g.id) || {}), remote = r.data && r.data.state;
    if (remote && (remote.u || 0) > (local.u || 0)) await idb.put(g.id, Object.assign(blank(), remote));
    else if ((local.u || 0) > ((remote && remote.u) || 0)) await api('PUT', g.id, {state: local});
  }
  home();
};
$('export').onclick = async () => {
  const out = {app: 'study-pocket', v: 1, at: new Date().toISOString(), guides: {}};
  for (const g of GUIDES) out.guides[g.id] = g === G_ ? S : await idb.get(g.id);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], {type: 'application/json'}));
  a.download = `study-pocket-${day()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('import').onclick = () => $('importFile').click();
$('importFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const d = JSON.parse(await f.text()); if (d.app !== 'study-pocket' || !d.guides) throw 0;
    if (!confirm('Replace the progress of every guide with this file?')) return;
    for (const g of GUIDES) if (d.guides[g.id]) {
      const s = Object.assign(blank(), d.guides[g.id], {u: Date.now()}); await idb.put(g.id, s);
      if (CFG.pin) await api('PUT', g.id, {state: s});
      if (g === G_) S = s;
    }
    home();
  } catch (err) { alert('That file is not a Study pocket export.') }
};
$('reset').onclick = () => { if (confirm(`Reset all ${G_.name} progress${CFG.pin ? ', here and in the cloud' : ''}?`)) { S = blank(); save(); home() } };
document.addEventListener('keydown', e => {
  if ($('quiz').hidden && $('end').hidden) return;
  if (e.target.closest?.('.zone,.chip,input')) return;
  if (e.key === 'Enter' && !$('b1').disabled) { e.preventDefault(); $('b1').click() }
  else if (/^[1-5]$/.test(e.key) && R && R.order && !R.done) { const o = R.order[+e.key - 1]; if (o !== undefined) choose(o) }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('home').hidden && G_) pull(G_).then(ch => ch && home()) });
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (GUIDES.some(g => g.id === id) && $('home').hidden === false) useGuide(id) });

useGuide(location.hash.slice(1) || CFG.guide || GUIDES[0].id);
