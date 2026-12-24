// Rules only, no screen code. A cut through the street: x goes along it, y goes down. A line is a list of squares [x, y] from the left edge to the right edge.
import { rng } from '../../shared/random.js';
import { STREETS, W, H, PAY, BEND, CLOSE, BAND, THINGS } from './data.js';
const DIR = [[1, 0], [0, 1], [0, -1], [-1, 0]];
export const inside = (t, x, y) => x >= t.x && x < t.x + THINGS[t.id].w && y >= t.y && y < t.y + THINGS[t.id].h;
export const beside = (t, x, y) => !inside(t, x, y) && x >= t.x - 1 && x <= t.x + THINGS[t.id].w && y >= t.y - 1 && y <= t.y + THINGS[t.id].h;
export const hit = (s, x, y) => s.things.find(t => inside(t, x, y)) ?? null;
export const close = (s, x, y) => s.things.find(t => beside(t, x, y)) ?? null;
const square = (s, x, y) => BAND[y] + (close(s, x, y) ? CLOSE : 0);
export const allowed = (s, x, y, d) => { const nx = x + DIR[d][0], ny = y + DIR[d][1]; return nx >= 0 && nx < W && ny >= 1 && ny < H && !hit(s, nx, ny) && !(s.down && d === 2); };
export const cost = (s, line) => line.reduce((c, [x, y], i) => c + square(s, x, y) + (i > 1 && (x - line[i - 1][0] !== line[i - 1][0] - line[i - 2][0] || y - line[i - 1][1] !== line[i - 1][1] - line[i - 2][1]) ? BEND : 0), 0);
export const finished = (s, line) => { const [x, y] = line[line.length - 1]; return x === W - 1 && y === s.to; };
export const coins = (s, line) => finished(s, line) ? Math.max(0, PAY - cost(s, line)) : 0;
// Cheapest line from a square to the goal test, bends included
export function search(s, from, dir, goal) {
  const D = new Map(), key = (x, y, d) => (x * H + y) * 5 + d, open = [[0, from[0], from[1], dir ?? 4, null]], first = open[0]; D.set(key(...from, dir ?? 4), 0);
  while (open.length) { let m = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[m][0]) m = i; const n = open.splice(m, 1)[0], [c, x, y, d] = n; if (c > D.get(key(x, y, d))) continue; if (n !== first && goal(x, y)) { const line = []; for (let q = n; q; q = q[4]) line.unshift([q[1], q[2]]); return { cost: c, line, dir: d }; } for (let e = 0; e < 4; e++) { if (d !== 4 && d + e === 3) continue; if (!allowed(s, x, y, e)) continue; const nx = x + DIR[e][0], ny = y + DIR[e][1], v = c + square(s, nx, ny) + (d !== 4 && d !== e ? BEND : 0), k = key(nx, ny, e); if (v < (D.get(k) ?? Infinity)) { D.set(k, v); open.push([v, nx, ny, e, n]); } } } return null;
}
export const best = s => { const q = search(s, [0, s.from], null, (x, y) => x === W - 1 && y === s.to); return q && { ...q, cost: q.cost + square(s, 0, s.from) }; };
// Habit: looks only a few squares ahead, again and again.
export function near(s, far = 5) { let line = [[0, s.from]], dir = null; for (let i = 0; i < 30; i++) { const [x, y] = line[line.length - 1], end = x + far >= W - 1, q = search(s, [x, y], dir, end ? (a, b) => a === W - 1 && b === s.to : a => a === x + far); if (!q) return null; line = [...line, ...q.line.slice(1)]; dir = q.dir; if (end) return line; } return null; }
export const lost = (s, line) => line && finished(s, line) ? cost(s, line) - s.top.cost : 60;
export function makeStreet(r, round) {
  for (;;) {
    const s = { down: round === 1, from: r.int(1, round ? 2 : 4), to: round ? r.int(5, 9) : r.int(2, 6), things: [] }, ids = [r.pick(['well', 'cellar']), 'roots', ...r.shuffle(['cable', 'cable', 'tube', 'bone', 'rock', 'tube', 'cable']).slice(0, round ? 6 : 5)];
    for (const id of ids) for (let k = 0; k < 40; k++) { const q = THINGS[id], t = { id, x: r.int(2, W - 3 - q.w), y: r.int(...q.at) }; if (t.y + q.h > H) continue; if (s.things.some(o => t.x < o.x + THINGS[o.id].w + 1 && o.x < t.x + q.w + 1 && t.y < o.y + THINGS[o.id].h + 1 && o.y < t.y + q.h + 1)) continue; s.things.push(t); break; }
    if (s.things.length < 7 || close(s, 0, s.from) || close(s, W - 1, s.to) || hit(s, W - 1, s.to)) continue; const top = best(s); if (!top || top.cost > 105 || top.cost < 55) continue; s.top = top; const l = lost(s, near(s)); if (round ? l < 12 : l > 10) continue; return s;
  }
}
export const makeGame = seed => { const r = rng(seed * 7001 + 58); return [0, 1].map(round => Array.from({ length: STREETS }, () => makeStreet(r, round))); };
export const stars = gone => gone <= 16 ? 3 : gone <= 60 ? 2 : 1;
