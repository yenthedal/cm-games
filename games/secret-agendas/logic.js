// Rules only, no screen code. Three agents with one open wish and one secret. Exact best over all plans, meetings and answers.
import { rng } from '../../shared/random.js';
import { DEALS, MEET, TALKS, POWER, AGENTS, TITLES } from './data.js';
export const T = 4, O = 3, ALL = 511;
export const PLANS = Array.from({ length: O ** T }, (_, n) => Array.from({ length: T }, (_, t) => Math.floor(n / O ** t) % O));
export const code = p => p.reduce((s, o, t) => s + o * O ** t, 0);
// agent: { id, power, topic, want, secret: 0..8 }. A secret is a card in one of the other three rows
export const others = a => [0, 1, 2, 3].filter(t => t !== a.topic);
export const hit = (a, p) => others(a).reduce((m, t, j) => m | 1 << (j * O + p[t]), 0);
export const secret = a => [others(a)[Math.floor(a.secret / O)], a.secret % O];
const COUNT = Array.from({ length: 512 }, (_, m) => { let c = 0; for (; m; m &= m - 1) c++; return c; });
export const open_ = (a, p) => p[a.topic] === a.want;
export const pleased = (round, a, p) => !!(hit(a, p) >> a.secret & 1) !== !!round; // round 1: wants the secret card, round 2: never accepts it
export const signs = (d, p) => d.agents.filter(a => open_(a, p) && pleased(d.round, a, p));
export const learn = (round, a, p, m, ok) => ok !== !!round ? m & hit(a, p) : m & ~hit(a, p);
const cache = new WeakMap();
const table = d => { let c = cache.get(d); if (!c) { c = { hit: d.agents.map(a => PLANS.map(p => hit(a, p))), open: d.agents.map(a => PLANS.map(p => open_(a, p) ? a.power : 0)), end: new Map(), val: new Map() }; cache.set(d, c); } return c; };
const pr = (round, m, h) => { const p = COUNT[m & h] / COUNT[m]; return round ? 1 - p : p; }, id = m => m[0] + m[1] * 512 + m[2] * 262144;
export const mean = (d, m, n) => { const c = table(d); return d.agents.reduce((s, _, i) => s + (c.open[i][n] ? c.open[i][n] * pr(d.round, m[i], c.hit[i][n]) : 0), 0); };
export function sign(d, m) { const c = table(d), k = id(m); let r = c.end.get(k); if (r) return r; let v = -1, b = 0; for (let n = 0; n < PLANS.length; n++) { const x = mean(d, m, n); if (x > v + 1e-9) { v = x; b = n; } } r = { v, n: b }; c.end.set(k, r); return r; }
export function meet(d, m, n, talks) { const c = table(d), ans = d.agents.map((_, i) => { const h = c.hit[i][n], q = COUNT[m[i] & h] / COUNT[m[i]]; return [[m[i] & h, q], [m[i] & ~h, 1 - q]].filter(x => x[1] > 0); }); let s = -MEET; for (const a of ans[0]) for (const b of ans[1]) for (const e of ans[2]) s += a[1] * b[1] * e[1] * value(d, [a[0], b[0], e[0]], talks - 1).v; return s; }
// Best from here: { v, act: 'sign' or 'meet', n: plan }
export function value(d, m, talks) {
  const e = sign(d, m); if (!talks || m.every(x => COUNT[x] === 1)) return { v: e.v, act: 'sign', n: e.n }; const c = table(d), k = id(m) * 4 + talks; let r = c.val.get(k); if (r) return r; r = { v: e.v, act: 'sign', n: e.n }; const seen = new Set();
  for (let n = 0; n < PLANS.length; n++) { const w = (c.hit[0][n] & m[0]) + (c.hit[1][n] & m[1]) * 512 + (c.hit[2][n] & m[2]) * 262144; if (seen.has(w)) continue; seen.add(w); const x = meet(d, m, n, talks); if (x > r.v + 1e-9) r = { v: x, act: 'meet', n }; } c.val.set(k, r); return r;
}
export const start = () => [ALL, ALL, ALL];
export const after = (d, m, p) => m.map((x, i) => learn(d.round, d.agents[i], p, x, pleased(d.round, d.agents[i], p)));
const openPlan = d => { const p = [0, 0, 0, 0]; for (const a of [...d.agents].sort((x, y) => x.power - y.power)) p[a.topic] = a.want; return code(p); };
export const HABITS = {
  best: value, open: d => ({ act: 'sign', n: openPlan(d) }), once: (d, m, t) => t === TALKS ? { act: 'meet', n: openPlan(d) } : { act: 'sign', n: sign(d, m).n }, never: (d, m) => ({ act: 'sign', n: sign(d, m).n }), always: (d, m, t) => t ? { act: 'meet', n: PLANS.map((_, n) => n).sort((a, b) => meet(d, m, b, t) - meet(d, m, a, t))[0] } : { act: 'sign', n: sign(d, m).n },
  please: (d, m) => { const top = [...d.agents].sort((a, b) => b.power - a.power)[0], i = d.agents.indexOf(top), one = { ...d, agents: d.agents.map((a, j) => j === i ? a : { ...a, power: 0 }) }; return value(one, m, 0); },
};
export function run(d, who) { let m = start(), t = TALKS, lost = 0, cost = 0; for (;;) { const b = value(d, m, t).v, a = who(d, m, t); if (a.act === 'sign') return { lost: lost + b - mean(d, m, a.n), coins: signs(d, PLANS[a.n]).reduce((s, x) => s + x.power, 0) - cost, talks: TALKS - t }; lost += b - meet(d, m, a.n, t); cost += MEET; m = after(d, m, PLANS[a.n]); t--; } }
export function makeDeal(r, round, name, ids) { for (;;) { const agents = ids.map(id => ({ id, power: r.int(...POWER), topic: r.int(0, T - 1), want: r.int(0, O - 1), secret: r.int(0, 8) })), d = { round, name, agents }, best = Math.max(...PLANS.map(p => signs(d, p).length)); if (best < 2 || new Set(agents.map(a => a.topic * 3 + a.want)).size < 3 || new Set(agents.map(a => a.topic)).size < 2) continue; return d; } }
export const makeGame = seed => { const r = rng(seed * 5849 + 47), n = r.shuffle(TITLES), a = r.shuffle(AGENTS.map(x => x[0])); return [0, 1].map(k => Array.from({ length: DEALS }, (_, i) => makeDeal(r, k, n[k * DEALS + i], [0, 1, 2].map(j => a[(k * 3 + i * 2 + j) % a.length])))); };
export const stars = lost => lost <= 6 ? 3 : lost <= 18 ? 2 : 1;
