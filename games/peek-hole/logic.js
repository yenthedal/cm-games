// Rules only, no screen code. A world says which story is true for each pipe. Sets of worlds are bitmasks.
import { rng } from '../../shared/random.js';
import { W, H, LANES, PURSE, HOLE, PAVED, MAX, PIPES } from './data.js';

// A pipe comes in from the left or the right at a row, turns once, and leaves at the top or the bottom
export function path(s) { const out = []; const step = s.side === 'left' ? 1 : -1; for (let x = s.side === 'left' ? 0 : W - 1; x !== s.col + step; x += step) out.push(s.row * W + x); for (let y = s.row + (s.end === 'top' ? -1 : 1); y >= 0 && y < H; y += s.end === 'top' ? -1 : 1) out.push(y * W + s.col); return out; }
const bits = (n, f) => { let m = 0; for (let i = 0; i < n; i++) if (f(i)) m |= 1 << i; return m; };
export function finish(yard) { // lists every world, its weight, and what each ditch would break
  const dims = yard.stories.map(s => s.length), n = dims.reduce((a, b) => a * b, 1); yard.worlds = Array.from({ length: n }, (_, i) => dims.map(d => { const v = i % d; i = (i - v) / d; return v; })); yard.weight = yard.worlds.map(w => w.reduce((a, v, p) => a * yard.stories[p][v].votes, 1)); yard.cells = yard.stories.map(l => l.map(s => new Set(path(s)))); yard.hits = LANES.map(c => yard.cells.map(l => l.map(s => [...s].some(q => q % W === c)))); yard.full = 2 ** n - 1;
  yard.harm = LANES.map((_, k) => yard.worlds.map(w => w.reduce((a, v, p) => a + (yard.hits[k][p][v] ? yard.cost[p] : 0), 0))); return yard;
}
export const price = (yard, cell) => yard.paved.includes(Math.floor(cell / W)) ? PAVED : HOLE;
export const mass = (yard, set) => yard.weight.reduce((a, w, i) => a + (set >> i & 1 ? w : 0), 0);
// What is seen in a hole: for each pipe, is it here?
export const look = (yard, cell, w) => yard.cells.reduce((a, l, p) => a | (l[yard.worlds[w][p]].has(cell) ? 1 << p : 0), 0);
export function parts(yard, set, cell) { const m = {}; yard.worlds.forEach((_, i) => { if (set >> i & 1) { const k = look(yard, cell, i); m[k] = (m[k] ?? 0) | 1 << i; } }); return m; }
export const after = (yard, set, cell) => parts(yard, set, cell)[look(yard, cell, yard.truth)];
export const lane = (yard, set, k) => PURSE - yard.toll[k] - yard.harm[k].reduce((a, h, i) => a + (set >> i & 1 ? h * yard.weight[i] : 0), 0) / mass(yard, set); // coins to expect from a ditch
export const bestLane = (yard, set) => LANES.reduce((b, _, k) => lane(yard, set, k) > lane(yard, set, b) + 1e-9 ? k : b, 0);
const useful = yard => yard.useful ??= [...new Set(yard.cells.flatMap(l => l.flatMap(s => [...s])))];
// The best that can be expected from here, with the best first step: a hole or a ditch
export function best(yard, set = yard.full, left = MAX) {
  yard.memo ??= new Map(); const key = set * 4 + left; if (yard.memo.has(key)) return yard.memo.get(key); const k = bestLane(yard, set); let b = { v: lane(yard, set, k), lane: k }; if (left) { const seen = new Set(), all = mass(yard, set); for (const c of useful(yard)) { const m = Object.values(parts(yard, set, c)), id = `${m.sort((x, y) => x - y)}:${price(yard, c)}`; if (m.length < 2 || seen.has(id)) continue; seen.add(id); const v = m.reduce((a, q) => a + best(yard, q, left - 1).v * mass(yard, q), 0) / all - price(yard, c); if (v > b.v + 1e-9) b = { v, cell: c }; } } yard.memo.set(key, b); return b;
}
export const peekValue = (yard, set, left, c) => Object.values(parts(yard, set, c)).reduce((a, q) => a + best(yard, q, left - 1).v * mass(yard, q), 0) / mass(yard, set) - price(yard, c);
// How much a choice loses against the best one, on average
export const slip = (yard, set, left, act) => Math.max(0, best(yard, set, left).v - (act.cell === undefined ? lane(yard, set, act.lane) : peekValue(yard, set, left, act.cell)));
export const crossed = (yard, c) => yard.cells.reduce((a, l) => a + l.filter(s => s.has(c)).length, 0);
export function makeYard(r, round) {
  for (;;) {
    const stories = PIPES.map((_, p) => Array.from({ length: p === 1 ? 3 : 2 }, () => ({ side: r.pick(['left', 'right']), row: r.int(1, H - 2), col: r.int(0, 3) * 2, end: r.pick(['top', 'bottom']), votes: round ? r.pick([1, 1, 2, 3]) : 1 }))), rows = stories.flat().map(s => s.row); if (new Set(rows).size < 5) continue;
    if (stories.flat().some((s, i, a) => a.some((q, j) => j > i && (q.col === s.col && q.end === s.end || q.row === s.row && q.side === s.side)))) continue;
    const a = r.int(1, 5), yard = finish({ stories, cost: PIPES.map(p => r.int(...p.cost)), toll: LANES.map(() => r.int(4, 24)), paved: round ? [a, a + 1] : [] }), none = lane(yard, yard.full, bestLane(yard, yard.full)); if (yard.worlds.reduce((q, _, i) => q + yard.weight[i] * Math.max(...LANES.map((_, k) => PURSE - yard.toll[k] - yard.harm[k][i])), 0) / mass(yard, yard.full) - none < 15) continue;
    const b = best(yard); if (b.cell === undefined || b.v - none < 8 || !Object.values(parts(yard, yard.full, b.cell)).some(q => best(yard, q, MAX - 1).cell !== undefined)) continue;
    // the busiest crossing must not be the answer, and a guess must not be good enough
    const busy = useful(yard).reduce((q, c) => crossed(yard, c) > crossed(yard, q) ? c : q, useful(yard)[0]); if (slip(yard, yard.full, MAX, { cell: busy }) < 3) continue; const t = r.int(1, yard.weight.reduce((x, y) => x + y, 0)); let sum = 0; yard.truth = yard.weight.findIndex(w => (sum += w) >= t); return yard;
  }
}
export function makeGame(seed) { const r = rng(seed * 1409 + 57); return [0, 1].map(round => [0, 1, 2].map(() => makeYard(r, round))); }
export const coins = (yard, k, holes) => PURSE - yard.toll[k] - yard.harm[k][yard.truth] - holes.reduce((a, c) => a + price(yard, c), 0);
export const stars = lost => lost <= 12 ? 3 : lost <= 27 ? 2 : 1; // average coins lost by the choices of one round
