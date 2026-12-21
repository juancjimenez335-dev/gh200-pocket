// Checks the AI question files of every guide before they reach the app.
// Run: node scripts/validate-questions.mjs   (Node 20+, no dependencies)
import { readFileSync, existsSync, appendFileSync } from 'node:fs';

// One entry per guide. "hosts" are the documentation sites a source may come from.
const FILES = [
  { file: 'questions-ai.json', guide: 'GH-200', domains: 5, hosts: ['https://docs.github.com/en/'] },
  {
    file: 'questions-kcna-ai.json', guide: 'KCNA', domains: 4,
    hosts: ['https://kubernetes.io/', 'https://www.cncf.io/', 'https://glossary.cncf.io/', 'https://landscape.cncf.io/',
      'https://helm.sh/', 'https://prometheus.io/', 'https://opentelemetry.io/', 'https://argo-cd.readthedocs.io/',
      'https://fluxcd.io/', 'https://keda.sh/', 'https://knative.dev/', 'https://cloudevents.io/', 'https://opengitops.dev/',
      'https://github.com/cncf/', 'https://12factor.net/', 'https://sre.google/', 'https://github.com/kubernetes/',
      'https://opencontainers.org/', 'https://kubectl.docs.kubernetes.io/'],
  },
];

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
let problems = 0;
const summary = [];

for (const { file, guide, domains, hosts } of FILES) {
  if (!existsSync(file)) { summary.push(`- ${guide}: ${file} not found, skipped`); continue; }
  const errors = [];
  const fail = (msg) => errors.push(msg);
  let list;
  try { list = JSON.parse(readFileSync(file, 'utf8')); } catch (err) { fail(`Not valid JSON: ${err.message}`); }
  if (list !== undefined && !Array.isArray(list)) { fail('The file must contain a JSON array'); list = undefined; }

  const ids = new Set(), texts = new Set(), urls = new Set();
  (list || []).forEach((x, n) => {
    const at = `item ${n + 1}${x && x.id ? ` (${x.id})` : ''}`;
    if (!x || typeof x !== 'object') return fail(`${at}: not an object`);
    if (typeof x.id !== 'string' || !/^ai-[a-z0-9-]+$/.test(x.id)) fail(`${at}: "id" must look like ai-20261221-1`);
    else if (ids.has(x.id)) fail(`${at}: duplicate id`);
    else ids.add(x.id);
    if (!Number.isInteger(x.d) || x.d < 0 || x.d >= domains) fail(`${at}: "d" must be a domain number from 0 to ${domains - 1}`);
    if (typeof x.q !== 'string' || x.q.length < 20) fail(`${at}: "q" is missing or too short`);
    else {
      const t = norm(x.q);
      if (texts.has(t)) fail(`${at}: same question text as another item`);
      texts.add(t);
    }
    if (x.c !== undefined && typeof x.c !== 'string') fail(`${at}: "c" (code) must be a string`);
    if (!Array.isArray(x.o) || x.o.length < 3 || x.o.length > 5) fail(`${at}: "o" must have 3 to 5 options`);
    else {
      if (!x.o.every((o) => typeof o === 'string' && o.trim())) fail(`${at}: every option must be non-empty text`);
      if (new Set(x.o.map((o) => String(o).trim())).size !== x.o.length) fail(`${at}: options repeat`);
      if (!Array.isArray(x.a) || x.a.length < 1 || x.a.length >= x.o.length) fail(`${at}: "a" must list the correct option indexes`);
      else if (!x.a.every((a) => Number.isInteger(a) && a >= 0 && a < x.o.length) || new Set(x.a).size !== x.a.length) fail(`${at}: "a" has an index out of range or repeated`);
      else if (x.a.length > 1 && !/\b(TWO|THREE)\b/.test(x.q)) fail(`${at}: questions with several answers must say "Which TWO" or "Which THREE"`);
    }
    if (typeof x.e !== 'string' || x.e.length < 20) fail(`${at}: "e" (explanation) is missing or too short`);
    if (typeof x.u !== 'string' || !hosts.some((h) => x.u.startsWith(h))) fail(`${at}: "u" must be a page on ${hosts.slice(0, 3).join(', ')}…`);
    else urls.add(x.u.split('#')[0]);
  });

  // Every source page must exist: invented links fail here.
  for (const url of urls) {
    try {
      const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'study-pocket-validator' } });
      if (res.status !== 200) fail(`source ${url} answered HTTP ${res.status}`);
    } catch (err) {
      fail(`source ${url} could not be reached: ${err.message}`);
    }
  }

  for (const e of errors) console.log(`::error file=${file}::${e}`);
  problems += errors.length;
  const n = (list || []).length;
  console.log(errors.length ? `${guide}: ${errors.length} problem(s) in ${n} questions.` : `${guide}: OK, ${n} questions, ${urls.size} source pages checked.`);
  summary.push(`- ${guide} (${file}): ${errors.length ? `${errors.length} problem(s)` : 'valid'}, ${n} questions, ${urls.size} source pages`);
}

if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### AI questions\n${summary.join('\n')}\n`);
process.exit(problems ? 1 : 0);
