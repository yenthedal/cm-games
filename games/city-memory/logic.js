// Rules only, no screen code. One pipe, eight stops. A plan is one list per stop: tiers, and 'check' before the drill.
import { rng } from '../../shared/random.js';
import { TIERS, STOPS, EFFORT, BILL, WEAK, CHECK, HIT, PATH, MARK, LEVEL, FADE } from './data.js';
export const start = () => ({ n: 0, effort: EFFORT, know: [0, 0, 0, 0], seen: 0, bill: 0, hit: 0, risk: false, checked: false, path: false, mark: false });
// Condition gets old: one level less for every FADE stops since somebody looked.
export const now = s => { const k = [...s.know]; k[3] = Math.max(0, k[3] - Math.floor((s.n - s.seen) / FADE)); return k; };
export const weak = s => s.know[0] < WEAK;
// The street changes before anybody can record: the emergency costs coins for all that is not known, and the repair makes old records wrong.
export function arrive(s) {
  if (STOPS[s.n].id !== 'E7') return s;
  return { ...s, bill: BILL * (3 - s.know[0] + 3 - s.know[1]), know: [Math.min(1, s.know[0]), Math.min(1, s.know[1]), s.know[2], 0] };
}
export const price = (s, picks) => picks.reduce((a, p) => a + (p === 'check' ? CHECK : STOPS[s.n].tools[p]), 0);
export const allowed = (s, picks) => price(s, picks) <= s.effort && picks.every(p => p === 'check' ? STOPS[s.n].id === 'E6' && weak(s) : p in STOPS[s.n].tools);
// s has arrived. luck: 1 = the drill hits the pipe if nobody knows where it is, 0 = it misses, 0.5 = the average
export function leave(s, picks, luck = 0.5) {
  const id = STOPS[s.n].id, t = { ...s, effort: s.effort - price(s, picks), know: [...s.know] };
  if (id === 'E6') { if (picks.includes('check')) { t.checked = true; t.know[0] = 3; } else if (weak(s)) { t.risk = true; t.hit = HIT * luck; } t.path = picks.includes('T4'); }
  else if (id === 'E8') t.mark = picks.includes('T1');
  else for (const p of picks) TIERS[p].forEach((v, i) => { const old = i === 3 ? now(t)[3] : t.know[i]; if (v >= old && v > 0) { t.know[i] = v; if (i === 3) t.seen = s.n; } });
  t.n++; return t;
}
export const score = s => ({ memory: LEVEL * now({ ...s, n: STOPS.length - 1 }).reduce((a, b) => a + b, 0), left: s.effort, path: s.path ? PATH : 0, mark: s.mark && !weak(s) ? MARK : 0, bill: -s.bill, hit: -s.hit });
export const total = s => Object.values(score(s)).reduce((a, b) => a + b, 0);
export function run(plan, luck) { let s = start(); for (const picks of plan) { s = arrive(s); s = leave(s, picks.filter((p, i) => allowed(s, picks.slice(0, i + 1))), luck); } return s; }
const subsets = l => l.reduce((a, x) => [...a, ...a.map(y => [...y, x])], [[]]);
export const choices = s => subsets([...(STOPS[s.n].id === 'E6' && weak(s) ? ['check'] : []), ...Object.keys(STOPS[s.n].tools)]).filter(p => allowed(s, p));
// every plan that can be paid, with its average result
export function plans() { const out = [], go = (s, plan) => { if (s.n === STOPS.length) return out.push({ plan, v: total(s) }); s = arrive(s); for (const p of choices(s)) go(leave(s, p), [...plan, p]); }; go(start(), []); return out.sort((a, b) => b.v - a.v); }
let top = null; export const best = () => top ??= plans()[0];
// The stop where following the best plan would have helped most
export function difference(plan) { const b = best(); if (total(run(plan)) >= b.v - 1e-9) return 'none'; let g = 0, id = 'mix'; STOPS.forEach((t, i) => { const v = total(run(plan.map((p, j) => j === i ? b.plan[i] : p))) - total(run(plan)); if (v > g + 1e-9) { g = v; id = t.id; } }); return id; }
export const luckOf = seed => rng(seed * 7919 + 60).next() < 0.5 ? 1 : 0;
export const stars = v => v >= 28 ? 3 : v >= 18 ? 2 : 1; // v is the average result, so a lucky drill gives no star
export const HABITS = { skip: STOPS.map(() => []), all: [['T2', 'T3', 'T5'], ['T2', 'T3', 'T5'], ['T1'], ['T2', 'T3'], ['T4'], ['T5'], ['check', 'T4'], ['T1']], late: [[], [], ['T1'], [], [], ['T5'], [], ['T1']] };
