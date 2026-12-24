// Rules only, no screen code. Five dangers in a row. For each: go around, insure, guard or hope. An empty purse ends the voyage.
import { rng } from '../../shared/random.js';
import { TRIPS, DANGERS, PURSE, REST, HARBOUR, BEASTS, SEAS } from './data.js';
export const DO = ['avoid', 'insure', 'guard', 'hope'];
export const price = (d, a) => a === 'hope' ? 0 : d[a], hit = (d, a) => a === 'avoid' ? 0 : a === 'insure' ? Math.min(REST, d.loss) : a === 'guard' ? Math.ceil(d.loss / 2) : d.loss;
export const spend = (t, plan) => t.dangers.reduce((s, d, i) => s + price(d, plan[i]), 0);
export const allowed = (t, plan) => spend(t, plan) <= t.purse;
// Average money at the end, minus the purse at the start. Purse below 0: everything is gone
export function mean(t, plan) {
  let now = new Map([[t.purse - spend(t, plan), 1]]);
  t.dangers.forEach((d, i) => { const h = hit(d, plan[i]), p = d.p / 10, m = new Map(), add = (k, v) => m.set(k, (m.get(k) ?? 0) + v); for (const [k, v] of now) { if (k < 0 || !h) { add(k, v); continue; } add(k, v * (1 - p)); add(k - h < 0 ? -1 : k - h, v * p); } now = m; });
  let s = 0; for (const [k, v] of now) s += v * (k < 0 ? 0 : k + HARBOUR); return s - t.purse;
}
export function sail(t, plan) { let k = t.purse - spend(t, plan); const steps = []; for (let i = 0; i < DANGERS; i++) { const d = t.dangers[i], met = d.roll < d.p / 10, h = met ? hit(d, plan[i]) : 0; k -= h; steps.push({ met, h, purse: Math.max(0, k) }); if (k < 0) return { steps, lost: true, coins: -t.purse }; } return { steps, lost: false, coins: k + HARBOUR - t.purse }; }
const pow = 4 ** DANGERS; export const plans = Array.from({ length: pow }, (_, m) => Array.from({ length: DANGERS }, (_, i) => DO[Math.floor(m / 4 ** i) % 4]));
const memo = new WeakMap();
export function best(t) { if (memo.has(t)) return memo.get(t); let b = null, v = -1e9; const use = t.dangers.map(d => DO.filter(a => !DO.some(c => c !== a && price(d, c) <= price(d, a) && hit(d, c) <= hit(d, a) && (price(d, c) < price(d, a) || hit(d, c) < hit(d, a))))), some = use.reduce((l, u) => l.flatMap(p => u.map(a => [...p, a])), [[]]);
  for (const p of some) { if (!allowed(t, p)) continue; const x = mean(t, p); if (x > v + 1e-9) { v = x; b = p; } } memo.set(t, b); return b; }
export const loss = (t, plan) => mean(t, best(t)) - mean(t, plan);
// Habits. sums: each danger alone, by average. brave: hopes. scared: always the safest that the purse allows, big losses first
const cheapest = (d, l) => l.reduce((a, b) => price(d, b) + hit(d, b) * d.p / 10 < price(d, a) + hit(d, a) * d.p / 10 - 1e-9 ? b : a);
export const sums = t => t.dangers.map(d => cheapest(d, DO));
export const brave = t => t.dangers.map(() => 'hope');
export const scared = t => { const p = brave(t); t.dangers.map((d, i) => [d.loss, i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { const d = t.dangers[i], a = d.avoid <= d.insure ? 'avoid' : 'insure', q = p.map((x, j) => j === i ? a : x); if (allowed(t, q)) p[i] = a; }); return p; };
export const likely = t => { const p = brave(t); t.dangers.map((d, i) => [d.p, i]).sort((a, b) => b[0] - a[0]).slice(0, 2).forEach(([, i]) => { const d = t.dangers[i], q = p.map((x, j) => j === i ? cheapest(d, ['avoid', 'insure', 'guard']) : x); if (allowed(t, q)) p.splice(0, 5, ...q); }); return p; };
function danger(r, big, small) {
  const p = big ? r.int(1, 2) : r.pick(small ? [3, 4, 5, 6] : [2, 3, 4, 5, 6, 7]), loss = big ? 5 * r.int(10, 14) : small ? r.pick([6, 8, 10, 12, 15]) : r.pick([8, 10, 12, 15, 20, 25, 30, 40]), ev = p * loss / 10, near = (a, b) => Math.max(2, Math.round(ev * (a + r.next() * (b - a)) + r.int(-1, 1)));
  return { p, loss, avoid: big ? near(1.2, 2.2) : near(0.75, 1.7), insure: big ? near(0.85, 1.35) : near(0.7, 1.5), guard: near(0.3, 0.8), roll: r.next() };
}
export function makeTrip(r, round, sea, ids) {
  for (;;) {
    const bigs = round ? r.int(1, 2) : r.int(0, 1), dangers = r.shuffle(Array.from({ length: DANGERS }, (_, i) => danger(r, i < bigs, round))).map((d, i) => ({ ...d, id: ids[i] })), t = { round, sea, purse: PURSE[round], dangers };
    if (!round && dangers.reduce((a, d) => a + d.loss, 0) > 118) continue; const m = mean(t, sums(t)); if (m - mean(t, brave(t)) < 4 && !round) continue; const b = best(t); if (new Set(b).size < 3 || loss(t, brave(t)) < 6 || loss(t, scared(t)) < 5 || (round && loss(t, sums(t)) < 5)) continue; return t;
  }
}
export const makeGame = seed => { const r = rng(seed * 5009 + 23), s = r.shuffle(SEAS); return [0, 1].map(k => Array.from({ length: TRIPS }, (_, i) => makeTrip(r, k, s[k * TRIPS + i], r.shuffle(Object.keys(BEASTS))))); };
export const stars = lost => lost <= 8 ? 3 : lost <= 20 ? 2 : 1;
