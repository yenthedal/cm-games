// Rules only, no screen code. A tube runs up (at = column, a..b = rows) or along (at = row, a..b = columns), in one layer z. Crossing tubes in one layer touch.
import { rng } from '../../shared/random.js';
import { WALLS, SIZE, DEEP, UP, ALONG, HITS, HOT, PAY, TOUCH, PRICE, SIGNS } from './data.js';
export const cross = (t, u) => t.up !== u.up && t.at >= u.a && t.at <= u.b && u.at >= t.a && u.at <= t.b;
export const room = (t, u) => t.hot || u.hot ? 2 : 1; // layers that must lie between them
export const pairs = tubes => tubes.flatMap((t, i) => tubes.slice(i + 1).map((u, j) => [i, i + 1 + j]).filter(([a, b]) => cross(tubes[a], tubes[b])));
export const touches = (tubes, z) => pairs(tubes).filter(([i, j]) => Math.abs(z[i] - z[j]) < room(tubes[i], tubes[j]));
export const moving = (tubes, z) => tubes.reduce((s, t, i) => s + Math.abs(z[i] - t.z) * t.price, 0);
export const cost = (tubes, z) => moving(tubes, z) + TOUCH * touches(tubes, z).length;
export const start = tubes => tubes.map(t => t.z);
export const coins = (tubes, z) => Math.max(0, PAY - cost(tubes, z));
// All ways, cheapest first per tube, cut off when a way is already dearer than the best
export function best(tubes, deep) {
  const p = pairs(tubes), of = tubes.map((_, i) => p.filter(q => q[1] === i).map(q => [q[0], room(tubes[q[0]], tubes[i])])); let top = cost(tubes, start(tubes)), z = start(tubes); const cur = [];
  const go = (i, c) => { if (c >= top) return; if (i === tubes.length) { top = c; z = [...cur]; return; } const t = tubes[i]; for (let s = 0; s < deep; s++) for (const l of s ? [t.z - s, t.z + s] : [t.z]) { if (l < 1 || l > deep) continue; let n = c + s * t.price; for (const [j, r] of of[i]) if (Math.abs(cur[j] - l) < r) n += TOUCH; cur[i] = l; go(i + 1, n); } }; go(0, 0); return { z, cost: top };
}
// Habits. cheaper: for each touch, moves the cheaper of the two just out of the way, and never looks again. blind: does not know about the hot tube
export function cheaper(tubes, deep) { const z = start(tubes); for (const [i, j] of touches(tubes, z)) { const m = tubes[i].price <= tubes[j].price ? i : j, o = m === i ? j : i, r = room(tubes[i], tubes[j]); if (Math.abs(z[i] - z[j]) >= r) continue; const l = Array.from({ length: deep }, (_, k) => k + 1).filter(k => Math.abs(k - z[o]) >= r).sort((a, b) => Math.abs(a - z[m]) - Math.abs(b - z[m])); z[m] = l[0]; } return z; }
export const blind = (tubes, deep) => best(tubes.map(t => ({ ...t, hot: false })), deep).z;
export function makeWall(r, round, name) {
  const deep = DEEP[round];
  for (;;) {
    const line = (up, at) => { const n = r.int(3, 5), a = r.int(0, SIZE - n), k = r.int(0, 2); return { up, at, a, b: a + n - 1, z: r.int(1, deep), fat: k, price: r.int(...PRICE[k]), hot: false }; };
    const cols = r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, UP[round]).sort(), rows = r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, ALONG[round]).sort(), tubes = [...cols.map(c => line(true, c)), ...rows.map(c => line(false, c))];
    for (let i = 0; i < HOT[round]; i++) r.pick(tubes.filter(t => t.fat)  .concat(tubes)).hot = true;
    const z = start(tubes); if (touches(tubes, z).length !== HITS[round] || pairs(tubes).length < (round ? 8 : 5)) continue;
    const top = best(tubes, deep); if (touches(tubes, top.z).length || top.cost > 75 || top.cost < 12) continue; const c = cost(tubes, cheaper(tubes, deep)) - top.cost; if (round ? c < 25 : c > 25) continue; if (round && cost(tubes, blind(tubes, deep)) - top.cost < 20) continue;
    return { name, deep, tubes, top };
  }
}
export const makeGame = seed => { const r = rng(seed * 4409 + 41), n = r.shuffle(SIGNS); return [0, 1].map(round => Array.from({ length: WALLS }, (_, i) => makeWall(r, round, n[round * WALLS + i]))); };
export const stars = lost => lost <= 30 ? 3 : lost <= 120 ? 2 : 1;
