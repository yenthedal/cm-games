// Rules only, no screen code. Time is in whole seconds.
import { rng } from '../../shared/random.js';
import { MEALS, SHIFT, COLD, BIG, SMALL } from './data.js';

export const worth = d => d.cooks * 2 + 2;
export const cooksAt = (meal, t) => meal.cooks - (meal.out && t >= meal.out.from && t < meal.out.to ? meal.out.n : 0);
export const busy = (meal, starts, t) => meal.dishes.reduce((a, d, i) => a + (starts[i] != null && t >= starts[i] && t < starts[i] + d.len ? d.cooks : 0), 0);
export const free = (meal, starts, t) => Math.max(0, cooksAt(meal, t) - busy(meal, starts, t));
export function canStart(meal, starts, i, t) { const d = meal.dishes[i]; return starts[i] != null ? 'started' : t + d.len > d.due ? 'late' : free(meal, starts, t) < d.cooks ? 'few' : null; }
// What one dish earns: full price hot, half if it stood longer than COLD seconds, nothing if it was late.
export function earn(d, start) { if (start == null || start + d.len > d.due) return 0; return d.due - start - d.len > COLD ? worth(d) / 2 : worth(d); }
export const score = (meal, starts) => meal.dishes.reduce((a, d, i) => a + earn(d, starts[i]), 0);
export const most = meal => meal.dishes.reduce((a, d) => a + worth(d), 0);

// The usual way: always cook the order that is wanted next, as soon as there are hands.
export function byDue(meal) { const s = meal.dishes.map(() => null), order = meal.dishes.map((d, i) => i).sort((a, b) => meal.dishes[a].due - meal.dishes[b].due); for (let t = 0; t < SHIFT; t++) { for (const i of order) { const w = canStart(meal, s, i, t); if (!w) s[i] = t; else if (w === 'few') break; } } return s; }
// A strong plan: puts dishes into the quiet moments, one after another, in many different orders, and keeps the best.
export function plan(meal, tries = 500, r = rng(7)) {
  const D = meal.dishes, n = D.length; let best = null, top = -1, order = D.map((_, i) => i).sort((a, b) => worth(D[b]) * D[b].len - worth(D[a]) * D[a].len), keep = order;
  for (let k = 0; k < tries && top < most(meal); k++) {
    const used = Array(SHIFT + 1).fill(0), s = Array(n).fill(null);
    for (const i of order) { const d = D[i]; let pick = null, v = 0; for (let t = d.due - d.len; t >= 0; t--) { let ok = true; for (let x = t; x < t + d.len && ok; x++) ok = used[x] + d.cooks <= cooksAt(meal, x); if (ok) { const e = earn(d, t); if (e > v) { v = e; pick = t; } if (e === worth(d) || pick !== null) break; } } if (pick !== null) { s[i] = pick; for (let x = pick; x < pick + d.len; x++) used[x] += d.cooks; } }
    const got = score(meal, s); if (got >= top) { top = got; best = s; keep = order; } order = [...keep]; for (let q = r.int(1, 3); q > 0; q--) { const a = r.int(0, n - 1), b = r.int(0, n - 1);[order[a], order[b]] = [order[b], order[a]]; }
  }
  return { starts: best, value: top };
}
export function makeMeal(k, r) {
  const m = MEALS[k];
  for (let go = 0; ; go++) {
    const bigs = r.shuffle(BIG).slice(0, m.big), small = r.shuffle(SMALL), dishes = []; let work = 0; const cap = m.cooks * (SHIFT - 6) * m.load;
    for (const name of bigs) { const d = { name, cooks: r.int(3, 4), len: r.int(12, 15) }; dishes.push(d); work += d.cooks * d.len; }
    for (const name of small) { if (work > cap) break; const d = { name, cooks: r.int(1, 3), len: r.int(6, 10) }; dishes.push(d); work += d.cooks * d.len; }
    // Orders are wanted in bunches, because people get hungry together
    const peaks = [r.int(26, 32), r.int(50, SHIFT - 3)]; dishes.forEach((d, i) => { d.due = Math.max(d.len + 6, Math.min(SHIFT, peaks[i % 2] + r.int(-6, 6))); });
    const meal = { name: m.name, cooks: m.cooks, dishes: dishes.sort((a, b) => a.due - b.due) }; if (m.out) { const from = r.int(16, 34); meal.out = { from, to: from + 13, n: m.out }; }
    const rows = []; let ok = true; for (const d of dishes) { let l = rows.findIndex(e => e <= d.due - d.len - 1); if (l < 0) { l = rows.length; rows.push(0); } rows[l] = d.due; d.row = l; } if (rows.length > 5) ok = false; meal.rows = rows.length;
    if (!ok && go < 300) continue; const p = plan(meal, 160), usual = score(meal, byDue(meal)); if ((p.value < most(meal) * 0.88 || (k && usual > p.value - 6)) && go < 300) continue;
    return meal;
  }
}
export function makeGame(seed) { const r = rng(seed * 389 + 5); return [0, 1].map(a => [0, 1, 2].map(b => makeMeal(a * 3 + b, r))); }
export const stars = (got, top) => got >= top * 0.85 ? 3 : got >= top * 0.6 ? 2 : 1;
