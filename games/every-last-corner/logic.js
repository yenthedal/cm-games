// Rules only, no screen code. A site has solid squares, wall pieces (edges of solid squares) and spots for the camera.
import { rng } from '../../shared/random.js';
import { W, H, REACH, GLANCE, SHARE, PIECE, PLATE, RETURN } from './data.js';

const solidAt = (s, x, y) => x < 0 || y < 0 || x >= W || y >= H || s[y * W + x];
// Can the camera at the middle of square c see wall piece e? e: {x, y} middle of the edge, {nx, ny} pointing into the open
export function sees(solid, c, e) {
  const cx = c % W + 0.5, cy = (c / W | 0) + 0.5, dx = e.x - cx, dy = e.y - cy, d = Math.hypot(dx, dy); if (d > REACH || -(dx * e.nx + dy * e.ny) / d < GLANCE) return false;
  const n = Math.ceil(d * 24); for (let i = 1; i < n; i++) { const t = i / n * 0.985; if (solidAt(solid, Math.floor(cx + dx * t), Math.floor(cy + dy * t))) return false; } return true;
}
export function edges(solid) { const out = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (solid[y * W + x]) continue; for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (solidAt(solid, x - nx, y - ny)) out.push({ x: x + 0.5 - nx / 2, y: y + 0.5 - ny / 2, nx, ny }); } return out; }
const bits = v => { let c = 0; for (const n of v) { let k = n; k -= k >>> 1 & 0x55555555; k = (k & 0x33333333) + (k >>> 2 & 0x33333333); c += (k + (k >>> 4) & 0x0f0f0f0f) * 0x01010101 >>> 24; } return c; }, WORDS = 5;
export const spotsIn = set => { const o = []; for (let i = 0; set >> i; i++) if (set >> i & 1) o.push(i); return o; };
// Photos that share enough wall hang together. Only the biggest group can be used
export function joined(site, set) { if (!site.chain) return set; let left = set, top = 0, size = -1; while (left) { let g = left & -left, grown = 0; while (g !== grown) { grown = g; for (const i of spotsIn(grown)) g |= site.links[i] & set; } left &= ~g; const c = cover(site, g); if (c > size) { size = c; top = g; } } return top; }
const union = (site, set) => { const u = [0, 0, 0, 0, 0]; for (const i of spotsIn(set)) for (let k = 0; k < WORDS; k++) u[k] |= site.masks[i][k]; return u; };
const cover = (site, set) => bits(union(site, set));
export const seen = (site, set) => { const u = union(site, joined(site, set)); return site.walls.map((_, i) => !!(u[i >> 5] >>> (i & 31) & 1)); };
export const count = (site, set) => cover(site, joined(site, set));
export const coins = (site, set, returned = false) => count(site, set) * PIECE - spotsIn(set).length * PLATE - (returned ? RETURN : 0);
export function best(site) { let b = 0, v = -Infinity; const n = 1 << site.spots.length; for (let s = 1; s < n; s++) { let c = 0; for (let k = s; k; k &= k - 1) c++; if (c > 7) continue; const most = Math.min(site.walls.length, 200) * PIECE - c * PLATE; if (most <= v) continue; const x = coins(site, s); if (x > v) { v = x; b = s; } } return { set: b, coins: v }; }
// A careful beginner: again and again the spot that adds most
export function greedy(site) { let s = 0; for (;;) { let b = -1, v = coins(site, s); site.spots.forEach((_, i) => { if (!(s >> i & 1)) { const c = coins(site, s | 1 << i); if (c > v) { v = c; b = i; } } }); if (b < 0) return s; s |= 1 << b; } }
export const everywhere = site => (1 << site.spots.length) - 1;

export function makeSite(r, chain) {
  for (;;) {
    const solid = Array(W * H).fill(0), fill = (x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < W && j < H) solid[j * W + i] = 1; };
    for (const [x, y] of [[0, 0], [W - 2, 0], [0, H - 2], [W - 2, H - 2]]) if (r.next() < 0.55) fill(x, y, r.int(1, 2), r.int(1, 2)); const n = r.int(5, 7); for (let i = 0; i < n; i++) { const k = r.int(0, 3), x = r.int(1, W - 3), y = r.int(1, H - 3); if (k === 0) fill(x, y, 2, 2); else if (k === 1) fill(x, y, r.int(3, 4), 1); else if (k === 2) fill(x, y, 1, r.int(3, 4)); else { fill(x, y, 3, 1); fill(x, y, 1, 3); } }
    const open = solid.map((v, i) => v ? -1 : i).filter(i => i >= 0), q = [open[0]], got = new Set(q); for (const c of q) for (const d of [c % W < W - 1 ? 1 : 0, c % W ? -1 : 0, W, -W]) { const m = c + d; if (m >= 0 && m < W * H && !solid[m] && !got.has(m)) { got.add(m); q.push(m); } } if (got.size !== open.length || open.length < 68 || open.length > 96) continue;
    const spots = []; for (const c of r.shuffle(open)) if (spots.length < 13 && spots.every(s => Math.max(Math.abs(s % W - c % W), Math.abs((s / W | 0) - (c / W | 0))) >= 2)) spots.push(c); if (spots.length < 12) continue; spots.sort((a, b) => a - b);
    const walls = edges(solid).filter(e => spots.some(c => sees(solid, c, e))); if (walls.length < 58 || walls.length > 150) continue; const masks = spots.map(c => { const m = [0, 0, 0, 0, 0]; walls.forEach((e, i) => { if (sees(solid, c, e)) m[i >> 5] |= 1 << (i & 31); }); return m; });
    const links = masks.map((a, i) => masks.reduce((g, b, j) => i !== j && bits(a.map((v, k) => v & b[k])) >= SHARE ? g | 1 << j : g, 0)), site = { solid, spots, walls, masks, links, chain }, b = best(site), g = coins(site, greedy(site)), k = spotsIn(b.set).length; if (k < 4 || k > 7 || b.coins < 100 || count({ spots, walls, masks, links, chain }, b.set) < walls.length * 0.9 || g > b.coins - 3) continue; return { ...site, top: b };
  }
}
export const makeGame = seed => { const r = rng(seed * 1103 + 45); return [[makeSite(r, false), makeSite(r, false)], [makeSite(r, true), makeSite(r, true)]]; };
export const stars = lost => lost <= 26 ? 3 : lost <= 64 ? 2 : 1;
