// Rules only, no screen code. Lengths are in hand-widths. A row starts with a cut piece of length a, then whole tiles, then a cut piece of length b.
import { rng } from '../../shared/random.js';
import { TILE, PRICE, RUSH, ROOM_MONEY, ROOMS, CRACK } from './data.js';

export const split = (len, a) => ({ a, full: Math.floor((len - a) / TILE), b: (len - a) % TILE });
// Only a factory edge may face another tile, so one tile can give a right-wall piece and a left-wall piece, if both fit in it.
// Pairs the two kinds of pieces as well as possible: the longest pieces choose first.
export function cutting(lens, offs) {
  const parts = lens.map((l, i) => split(l, offs[i])), A = [], B = []; let full = 0; parts.forEach((p, i) => { full += p.full; if (p.a) A.push([p.a, i]); if (p.b) B.push([p.b, i]); });
  A.sort((x, y) => y[0] - x[0]); B.sort((x, y) => y[0] - x[0]); const used = new Set(), pairs = [];
  for (const [a, i] of A) { const j = B.findIndex(([b], n) => !used.has(n) && a + b <= TILE); if (j >= 0) { used.add(j); pairs.push({ a: i, b: B[j][1], waste: TILE - a - B[j][0] }); } else pairs.push({ a: i, b: null, waste: TILE - a }); }
  B.forEach(([b, i], n) => { if (!used.has(n)) pairs.push({ a: null, b: i, waste: TILE - b }); });
  return { parts, pairs, tiles: full + pairs.length, waste: pairs.reduce((s, p) => s + p.waste, 0) };
}
export const net = lens => Math.ceil(lens.reduce((a, b) => a + b, 0) / TILE);
// The fewest tiles, by trying every way to slide the rows
export function best(lens) { const low = net(lens), offs = lens.map(() => 0); let top = { tiles: Infinity }; const go = i => { if (top.tiles === low) return; if (i === lens.length) { const t = cutting(lens, offs).tiles; if (t < top.tiles) top = { tiles: t, offs: [...offs] }; return; } for (let a = 0; a < TILE; a++) { offs[i] = a; go(i + 1); } }; go(0); return top; }

// Chance of exactly k cracks in n tiles
export function chance(n, k, p) { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c * p ** k * (1 - p) ** (n - k); }
export const cost = (tiles, spare, cracks) => (tiles + spare) * PRICE + Math.max(0, cracks - spare) * RUSH;
export const expected = (tiles, spare, p) => { let e = 0; for (let k = 0; k <= tiles; k++) e += chance(tiles, k, p) * cost(tiles, spare, k); return e; };
export function bestSpare(tiles, p) { let s = 0; while (expected(tiles, s + 1, p) < expected(tiles, s, p)) s++; return s; }

export function makeRoom(k, r) {
  const m = ROOMS[k], p = CRACK[k > 2 ? 1 : 0];
  for (;;) {
    const n = m.rows[0], base = r.int(15, 21), lens = Array(n).fill(base); if (base % TILE === 0) continue;
    if (m.step) { const at = r.int(2, n - 2), d = r.int(1, 4); for (let i = at; i < n; i++) lens[i] -= d; } if (m.step > 1) { const d = r.int(1, 3); lens[0] -= d; }
    // A pillar splits one row into two shorter rows
    const room = { name: m.name, rows: lens.map((len, i) => [{ row: i, x: 0, len }]), wide: base, p }; if (m.pillar) { const i = r.int(1, n - 2), L = lens[i], x = r.int(6, L - 8); room.rows[i] = [{ row: i, x: 0, len: x }, { row: i, x: x + 2, len: L - x - 2 }]; room.pillar = { row: i, x }; }
    room.segs = room.rows.flat(); room.lens = room.segs.map(s => s.len); if (room.lens.some(l => l < TILE)) continue;
    const b = best(room.lens), plain = cutting(room.lens, room.lens.map(() => 0)).tiles; if (plain < b.tiles + 2) continue;
    room.best = b; room.plain = plain; room.money = plain * PRICE + ROOM_MONEY; room.luck = Array.from({ length: 60 }, () => r.next()); return room;
  }
}
export const cracks = (room, tiles) => room.luck.slice(0, tiles).filter(x => x < room.p).length;
export function makeGame(seed) { const r = rng(seed * 557 + 10); return [0, 1].map(a => [0, 1, 2].map(b => makeRoom(a * 3 + b, r))); }
// What a plan saves on average, and what the best plan saves
export const value = (room, tiles, spare) => room.money - expected(tiles, spare, room.p);
export const bestValue = room => value(room, room.best.tiles, bestSpare(room.best.tiles, room.p));
export const kept = (room, tiles, spare) => room.money - cost(tiles, spare, cracks(room, tiles));
export const stars = (got, top) => got >= top * 0.9 ? 3 : got >= top * 0.65 ? 2 : 1;
