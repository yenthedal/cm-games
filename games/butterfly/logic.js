// Rules only, no screen code. A window is a set of panes. A pane breaks when enough of its neighbours are broken.
import { rng } from '../../shared/random.js';
import { WINDOWS, LEADS } from './data.js';
import { LAYOUTS } from './layouts.js';
export const FRAME = [[0, 34], [6, 20], [18, 9], [34, 2], [50, 0], [66, 2], [82, 9], [94, 20], [100, 34], [100, 120], [0, 120]];
// The part of polygon p that lies nearer to a than to b
const clip = (p, a, b) => { const nx = b[0] - a[0], ny = b[1] - a[1], c = (b[0] ** 2 + b[1] ** 2 - a[0] ** 2 - a[1] ** 2) / 2, out = []; p.forEach((u, i) => { const v = p[(i + 1) % p.length], du = u[0] * nx + u[1] * ny - c, dv = v[0] * nx + v[1] * ny - c; if (du <= 0) out.push(u); if ((du < 0 && dv > 0) || (du > 0 && dv < 0)) { const t = du / (du - dv); out.push([u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]); } }); return out; };
export const shapes = pts => pts.map((a, i) => pts.reduce((p, b, j) => i === j ? p : clip(p, a, b), FRAME));
export function touching(pts, polys) { // length of the shared edge of every pair
  return pts.map((a, i) => pts.map((b, j) => { if (i === j) return 0; const nx = b[0] - a[0], ny = b[1] - a[1], c = (b[0] ** 2 + b[1] ** 2 - a[0] ** 2 - a[1] ** 2) / 2, d = Math.hypot(nx, ny), on = polys[i].filter(p => Math.abs(p[0] * nx + p[1] * ny - c) / d < 1e-6); return on.length < 2 ? 0 : Math.hypot(on[0][0] - on[on.length - 1][0], on[0][1] - on[on.length - 1][1]); })); }
export function links(pts) { return touching(pts, shapes(pts)).map(r => r.flatMap((l, j) => l > 1 ? [j] : [])); }
// Waves of breaking panes. lead: pane numbers that hold one more
export function crash(win, lead) { const { near, hold, first } = win, down = new Set(first), waves = [[...first]]; for (;;) { const now = near.flatMap((n, i) => !down.has(i) && n.filter(j => down.has(j)).length >= hold[i] + (lead.includes(i) ? 1 : 0) ? [i] : []); if (!now.length) return waves; now.forEach(i => down.add(i)); waves.push(now); } }
export const broken = (win, lead) => crash(win, lead).flat().length;
export function best(win) { let top = { n: Infinity, lead: [] }; const free = win.near.map((_, i) => i).filter(i => !win.first.includes(i)), go = (s, lead) => { if (lead.length === LEADS) { const n = broken(win, lead); if (n < top.n) top = { n, lead: [...lead] }; return; } for (let k = s; k < free.length; k++) go(k + 1, [...lead, free[k]]); }; go(0, []); return top; }
const take = (win, f) => win.near.map((_, i) => i).filter(i => !win.first.includes(i)).sort((a, b) => f(b) - f(a) || a - b).slice(0, LEADS);
export const beside = win => take(win, i => (win.near[i].some(j => win.first.includes(j)) ? 10 : 0) - win.hold[i]); // right next to the crack, weakest first
export const weakest = win => take(win, i => win.near[i].length - 10 * win.hold[i]); // weakest panes with most neighbours
export function makeWindow(r, round) {
  for (;;) {
    const flip = r.int(0, 1), pts = r.pick(LAYOUTS[round]).map(([x, y]) => [flip ? 100 - x : x, y]), near = links(pts), n = pts.length, hold = pts.map((_, i) => Math.min(near[i].length, r.pick(round ? [1, 2, 2, 2, 3, 3] : [1, 1, 2, 2, 2, 3]))), first = r.shuffle(pts.map((_, i) => i)).slice(0, round + 1); if (round && near[first[0]].includes(first[1])) continue; first.forEach(i => { hold[i] = 0; });
    const win = { pts, near, hold, first, tint: r.shuffle(pts.map((_, i) => i % 5)) }, all = broken(win, []); if (all < n * 0.7 || crash(win, []).length > 9) continue; const top = best(win); if (top.n > n * 0.45 || top.n < 3 + round || broken(win, beside(win)) < top.n + 3 || broken(win, weakest(win)) < top.n + 3) continue; return { ...win, all, top };
  }
}
export const makeGame = seed => { const r = rng(seed * 2027 + 26); return [0, 1].map(round => Array.from({ length: WINDOWS }, () => makeWindow(r, round))); };
export const stars = lost => lost <= 4 ? 3 : lost <= 16 ? 2 : 1; // panes broken above the best, in one round
