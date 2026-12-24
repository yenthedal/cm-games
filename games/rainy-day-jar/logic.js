// Rules only, no screen code. Coins in the jar are safe but do not grow. Pots grow but cannot pay for rain.
import { rng } from '../../shared/random.js';
import { WEEKS, OPEN, INCOME, POT, AGE, TWICE, WET } from './data.js';
export const worth = t => POT + AGE * (WEEKS - t); // a pot filled in week t (0 is the first), at the end
export const chance = (g, t, wet) => Math.min(9, g.sky[t].p + (g.round && wet ? WET : 0)) / 10;
// One week: pots are paid, then the weather
export function week(g, t, jar, n, rain) { const left = jar - n * POT, bill = rain ? g.sky[t].cost : 0, owe = Math.max(0, bill - left); return { jar: Math.max(0, left - bill), owe, bill, coins: n * worth(t) - TWICE * owe }; }
const memo = new WeakMap();
// Average coins from here on with the best choices. jar includes this week's income
export function value(g, t, jar, wet) {
  if (t >= WEEKS) return jar - INCOME; let m = memo.get(g); if (!m) memo.set(g, m = new Map()); const w = g.round && wet ? 1 : 0, k = t * 4000 + jar * 2 + w; if (m.has(k)) return m.get(k);
  let v = -1e9; for (let n = 0; n * POT <= jar; n++) v = Math.max(v, after(g, t, jar, wet, n)); m.set(k, v); return v;
}
export function after(g, t, jar, wet, n) { const p = chance(g, t, wet); return [[1 - p, false], [p, true]].reduce((s, [q, r]) => { const x = week(g, t, jar, n, r); return s + q * (x.coins + value(g, t + 1, x.jar + INCOME, r)); }, 0); }
export const best = (g, t, jar, wet) => { let b = 0, v = -1e9; for (let n = 0; n * POT <= jar; n++) { const x = after(g, t, jar, wet, n); if (x > v + 1e-9) { v = x; b = n; } } return b; };
export const loss = (g, t, jar, wet, n) => value(g, t, jar, wet) - after(g, t, jar, wet, n);
export const start = () => ({ t: 0, jar: OPEN + INCOME, wet: false, coins: 0 });
export const rains = (g, t, wet) => g.sky[t].roll < chance(g, t, wet);
export function run(g, who) { const s = start(); let lost = 0; const ns = []; for (let t = 0; t < WEEKS; t++) { const n = who(g, t, s.jar, s.wet), r = rains(g, t, s.wet), x = week(g, t, s.jar, n, r); lost += loss(g, t, s.jar, s.wet, n); s.coins += x.coins; s.jar = x.jar + INCOME; s.wet = r; ns.push(n); } return { coins: s.coins + s.jar - INCOME, lost, ns }; }
const max = jar => Math.floor(jar / POT), keep = (jar, k) => Math.max(0, max(jar - k));
export const HABITS = { all: (g, t, jar) => max(jar), none: () => 0, flat: (g, t, jar) => keep(jar, 30), now: (g, t, jar) => keep(jar, g.sky[t].cost), big: (g, t, jar) => keep(jar, Math.max(...g.sky.slice(t).map(s => s.cost))), old: (g, t, jar) => best({ ...g, round: 0 }, t, jar, false) };
export function makeRound(r, round) {
  for (;;) {
    const sky = Array.from({ length: WEEKS }, (_, t) => { const late = t / (WEEKS - 1), heavy = round ? late : 1 - late; return { p: r.int(2, 5), cost: 5 * Math.max(2, Math.round(2 + heavy * 4 + r.int(-1, 2))), roll: r.next() }; }), g = { round, sky };
    const v = value(g, 0, OPEN + INCOME, false), wet = sky.filter((s, t) => s.roll < s.p / 10).length; if (wet < 2 || wet > 4) continue; const h = Object.fromEntries(Object.entries(HABITS).map(([k, f]) => [k, run(g, f).lost])); if (h.all < 15 || h.none < 12 || h.flat < 5 || h.now < 3 || h.big < (round ? 6 : 2)) continue; return g;
  }
}
export const makeGame = seed => { const r = rng(seed * 5077 + 25); return [0, 1].map(k => makeRound(r, k)); };
export const stars = lost => lost <= 5 ? 3 : lost <= 20 ? 2 : 1;
