// Rules only, no screen code. A plan is a list: plan[b] = the spot of box b. Spots are squares on a small grid, and people walk around the building.
import { rng } from '../../shared/random.js';
import { W, H, BOXES, TRIPS, MOVE, SMOKE, APART } from './data.js';

const N = BOXES.length, id = n => BOXES.findIndex(b => b.id === n), FUEL = id('fuel'), COOK = id('kitchen');
export function walks(blocked, from) { const d = Array(W * H).fill(99), q = [from]; d[from] = 0; for (const c of q) { const x = c % W, y = c / W | 0; for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) { const n = b * W + a; if (a < 0 || b < 0 || a >= W || b >= H || blocked[n] || d[n] < 99) continue; d[n] = d[c] + 1; q.push(n); } } return d; }
// The squares on a shortest walk
export function route(yard, a, b) { const d = walks(yard.blocked, b), out = [a]; let c = a; while (c !== b && out.length < 60) { const x = c % W, y = c / W | 0; c = [[x, y + 1], [x + 1, y], [x - 1, y], [x, y - 1]].filter(([p, q]) => p >= 0 && q >= 0 && p < W && q < H).map(([p, q]) => q * W + p).find(n => d[n] === d[c] - 1); if (c === undefined) break; out.push(c); } return out; }
const place = (yard, plan, n) => n === 'gate' ? yard.gate : n === 'lift' ? yard.lift : yard.spots[plan[id(n)]];
export const smoky = (yard, plan) => yard.dist[yard.spots[plan[FUEL]]][yard.spots[plan[COOK]]] < APART;
export const steps = (yard, plan) => yard.trips.reduce((a, [f, t, n]) => a + n * yard.dist[place(yard, plan, f)][place(yard, plan, t)], 0) + (smoky(yard, plan) ? SMOKE : 0) + (yard.from ? plan.filter((s, b) => s !== yard.from[b]).length * MOVE : 0);
export function best(yard) {
  const S = yard.spots.length, one = BOXES.map((b, i) => yard.spots.map((s, k) => (yard.from && yard.from[i] !== k ? MOVE : 0) + (k === yard.shut ? 1e6 : 0))), two = [];
  for (const [f, t, n] of yard.trips) { const a = id(f), b = id(t); if (b < 0) yard.spots.forEach((s, k) => { one[a][k] += n * yard.dist[s][yard[t]]; }); else (two[Math.max(a, b)] ??= []).push([Math.min(a, b), n]); }
  const D = yard.spots.map(a => yard.spots.map(b => yard.dist[a][b])), rest = Array(N + 1).fill(0); for (let i = N - 1; i >= 0; i--) rest[i] = rest[i + 1] + Math.min(...one[i]); let min = Infinity, out = null; const plan = Array(N).fill(0);
  const go = (i, used, c) => { if (c + rest[i] >= min) return; if (i === N) { min = c; out = [...plan]; return; } for (let k = 0; k < S; k++) { if (used >> k & 1) continue; let v = c + one[i][k]; for (const [j, n] of two[i] ?? []) v += n * D[plan[j]][k]; if (i === FUEL && D[plan[COOK]][k] < APART) v += SMOKE; plan[i] = k; go(i + 1, used | 1 << k, v); } };
  go(0, 0, 0); return { plan: out, steps: min };
}
// Put box b on spot s. If another box is there, they swap
export function swap(plan, a, b) { return plan.map(s => s === a ? b : s === b ? a : s); }
export const points = (yard, plan, least) => Math.round(100 * least / steps(yard, plan));

function trips(r, list) { return list.map(([f, t, a, b]) => [f, t, r.int(a, b)]); }
function land(r, extra) {
  for (;;) {
    const blocked = Array(W * H).fill(0), bx = r.int(1, 3), by = r.int(2, 3), bh = r.int(2, 3), b = { x: bx, y: by, w: 2, h: bh }; for (let y = 0; y < bh; y++) for (let x = 0; x < 2; x++) blocked[(by + y) * W + bx + x] = 1; const free = () => blocked.map((v, i) => v ? -1 : i).filter(i => i >= 0), things = []; for (const kind of ['tree', 'well', ...extra]) { const c = r.pick(free()); blocked[c] = 1; things.push({ kind, c }); }
    const gate = (H - 1) * W + r.int(0, W - 1), side = []; for (let y = 0; y < bh; y++) { if (bx > 0) side.push((by + y) * W + bx - 1); if (bx + 2 < W) side.push((by + y) * W + bx + 2); } const lift = r.pick(side); if (blocked[gate] || blocked[lift]) continue; const d = walks(blocked, gate); if (free().some(c => d[c] > 40)) continue;
    const spots = []; for (const c of r.shuffle(free())) if (c !== gate && c !== lift && spots.length < 9 && spots.filter(s => Math.abs(s % W - c % W) + Math.abs((s / W | 0) - (c / W | 0)) === 1).length < 2) spots.push(c); if (spots.length < 9) continue; spots.sort((p, q) => p - q);
    return { blocked, building: b, things, gate, lift, spots, dist: Array.from({ length: W * H }, (_, i) => blocked[i] ? null : walks(blocked, i)) };
  }
}
export function makeGame(seed) {
  const r = rng(seed * 811 + 28), make = (extra, k) => { for (;;) { const y = { ...land(r, extra), trips: trips(r, TRIPS[k]) }, b = best(y); let start; for (let i = 0; i < 12; i++) { start = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, N); const q = steps(y, start) / b.steps; if (q > 1.6 && q < 2.4) return { ...y, start, least: b.steps }; } } };
  const c = make(['cow'], 0); return [[make([], 0), make(['cow'], 0)], [c, { ...c, trips: trips(r, TRIPS[1]), shutPick: r.next(), later: true }]];
}
// The last yard begins with the player's own plan, and a tent lands on an empty spot
export function later(yard, plan) { const empty = yard.spots.map((_, k) => k).filter(k => !plan.includes(k)), y = { ...yard, start: [...plan], from: [...plan], shut: empty[Math.floor(yard.shutPick * empty.length)] }; y.least = best(y).steps; return y; }
export const stars = pts => pts >= 188 ? 3 : pts >= 164 ? 2 : 1;
// Someone who only makes single swaps, and takes the best one each time
export function climber(yard) { let p = [...yard.start]; for (;;) { let b = p, v = steps(yard, p); for (let i = 0; i < 9; i++) for (let j = i + 1; j < 9; j++) { if (i === yard.shut || j === yard.shut) continue; const q = swap(p, i, j), s = steps(yard, q); if (s < v) { v = s; b = q; } } if (b === p) return p; p = b; } }
