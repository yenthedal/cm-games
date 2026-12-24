// Rules only, no screen code. For each kind: how many to own. Every one you own eats each week. The rest is rented by the week.
import { rng } from '../../shared/random.js';
import { SEASONS, WEEKS, HALF, PROFIT, KINDS, CHANCE, CLIENTS } from './data.js';
const busy = (k, n, from, to) => k.need.slice(from, to).filter(v => v >= n).length; // weeks in which the n-th one is needed
export const TOP = 3; // no week needs more than three of a kind
// The n-th one of a kind for the whole season. own: bought at the start
const own = (k, p) => k.price + HALF * k.food + p * HALF * k.food;
const half = (k, n) => Math.min(k.rent * busy(k, n, HALF, WEEKS), k.price + HALF * k.food); // rented so far, and the second half has come
const hire = (k, n, p, look) => k.rent * busy(k, n, 0, HALF) + p * (look ? half(k, n) : k.rent * busy(k, n, HALF, WEEKS));
export const pick = s => s.kinds.map(k => { let m = 0; for (let n = 1; n <= TOP; n++) if (own(k, s.p) < hire(k, n, s.p, s.p < 1) - 1e-9) m = n; return m; });
export const pick2 = (s, had) => s.kinds.map((k, i) => { let m = had[i]; for (let n = had[i] + 1; n <= TOP; n++) if (k.price + HALF * k.food < k.rent * busy(k, n, HALF, WEEKS) - 1e-9) m = n; return m; });
// Average cost when the start is chosen, and the second look is used well
export const mean = (s, a) => s.kinds.reduce((c, k, i) => { for (let n = 1; n <= TOP; n++) c += n <= a[i] ? own(k, s.p) : hire(k, n, s.p, s.p < 1); return c; }, 0);
// The second half as it happens. a: owned at the start, b: owned in the second half
export const second = (s, a, b) => s.kinds.reduce((c, k, i) => { for (let n = 1; n <= TOP; n++) c += n <= b[i] ? HALF * k.food + (n > a[i] ? k.price : 0) : k.rent * busy(k, n, HALF, WEEKS); return c; }, 0);
export const first = (s, a) => s.kinds.reduce((c, k, i) => { for (let n = 1; n <= TOP; n++) c += n <= a[i] ? k.price + HALF * k.food : k.rent * busy(k, n, 0, HALF); return c; }, 0);
export const cost = (s, a, b) => first(s, a) + (s.comes ? second(s, a, b) : 0);
export const loss = (s, a, b) => mean(s, a) - mean(s, pick(s)) + (s.p < 1 && s.comes ? second(s, a, b) - second(s, a, pick2(s, a)) : 0);
export const coins = (s, a, b) => Math.max(0, s.pay - cost(s, a, b));
// Habits. peak: owns for the busiest week. never: rents everything. always: owns what is needed in most weeks, as if the season were sure
export const peak = s => s.kinds.map(k => Math.max(...k.need));
export const never = s => s.kinds.map(() => 0);
export const always = s => pick({ ...s, p: 1 });
export function makeSeason(r, round, name) {
  for (;;) {
    const kinds = KINDS.map(q => { const base = r.int(0, 2), up = r.int(0, 1), need = Array.from({ length: WEEKS }, (_, w) => Math.min(TOP, Math.max(0, base + (round && w >= HALF ? up : 0) + r.pick([-1, 0, 0, 0, 1, 1])))); if (r.next() < 0.6) need[r.int(0, 9)] = TOP; return { id: q.id, name: q.name, price: r.int(...q.price), food: r.int(...q.food), rent: r.int(...q.rent), need }; });
    const s = { name, kinds, p: 1, comes: true }; if (round) { const c = r.pick(CHANCE); s.p = c / 10; s.comes = r.next() < s.p; } const a = pick(s), v = mean(s, a); s.pay = Math.round(v + PROFIT);
    if (round && s.comes && String(pick2(s, a)) === String(a) && r.next() < 0.8) continue;
    if (new Set(a).size < 2 || mean(s, never(s)) - v < 18 || mean(s, peak(s)) - v < 25 || (round && mean(s, always(s)) - v < 14)) continue; return s;
  }
}
export const makeGame = seed => { const r = rng(seed * 3301 + 13), n = r.shuffle(CLIENTS); return [0, 1].map(round => Array.from({ length: SEASONS }, (_, i) => makeSeason(r, round, n[round * SEASONS + i]))); };
export const stars = lost => lost <= 25 ? 3 : lost <= 90 ? 2 : 1;
