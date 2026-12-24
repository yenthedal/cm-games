// Rules only, no screen code. Lines cross a street as rows of chalk dots. Before a hole is dug, every line in it must show its own colour.
import { rng } from '../../shared/random.js';
import { STREETS, DIGS, HOLE, STEP, FIRST, EVERY, LEAD, FADE, GOOD, KINDS } from './data.js';
export const W = 100, H = 108;
// dots of a line from corner to corner
const walk = pts => { const out = []; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / STEP)); for (let k = i > 1 ? 1 : 0; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return out; };
const inside = (hole, [x, y]) => Math.abs(x - hole.x) <= HOLE / 2 && Math.abs(y - hole.y) <= HOLE / 2;
export const fresh = (paint, i, kind, now, round) => { const p = paint[i]; return !!p && p.kind === kind && now - p.t <= FADE[round]; };
// Which lines of a hole can the digger see?
export const dig = (street, hole, paint, now) => hole.lines.map(l => ({ line: l.line, kind: street.lines[l.line].kind, ok: l.dots.every(i => fresh(paint, i, street.lines[l.line].kind, now, street.round)) }));
// Dots under the finger. Where lines cross, the can only paints its own line, so a second swipe never spoils the first one.
export const under = (street, p, can) => { const near = street.dots.flatMap((d, i) => Math.hypot(d[0] - p[0], d[1] - p[1]) <= 5.5 ? [i] : []), own = near.filter(i => street.lines.some(l => l.kind === can && l.dots.includes(i))); return own.length ? own : near; };
export const worth = list => list.reduce((a, l) => a + (l.ok ? GOOD : -KINDS[l.kind].hit), 0);
export const most = street => street.holes.reduce((a, h) => a + h.lines.length * GOOD, 0);
export function makeStreet(r, round) {
  for (;;) {
    const kinds = r.shuffle([0, 1, 2, 3, 4]), across = r.shuffle([20, 45, 70, 92]).slice(0, 3), down = r.shuffle([20, 50, 80]).slice(0, 2), dots = [], lines = kinds.map((kind, i) => { const j = r.int(-1, 1) * 9, at = r.int(3, 6) * 10; const c = i < 3 ? across[i] + r.int(-3, 3) : down[i - 3] + r.int(-4, 4), pts = i < 3 ? [[7, c], [at, c], [at, c + j], [93, c + j]] : [[c, 7], [c, at], [c + j, at], [c + j, 101]], use = j ? pts : [pts[0], pts[3]], d = walk(use), from = dots.length; dots.push(...d.map(p => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10])); return { kind, pts: use, dots: d.map((_, q) => from + q) }; });
    const ends = lines.flatMap(l => [l.pts[0], l.pts[l.pts.length - 1]]); if (ends.some((a, i) => ends.some((b, q) => q < i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 13))) continue;
    const holes = []; let guard = 0; while (holes.length < DIGS && guard++ < 400) { const h = { x: r.int(18, 82), y: r.int(18, 90) }; h.lines = lines.flatMap((l, line) => { const d = l.dots.filter(i => inside(h, dots[i])); return d.length ? [{ line, dots: d }] : []; }); if (!h.lines.length || h.lines.length > (holes.length < 1 ? 1 : 3) || h.lines.some(l => l.dots.length < 2) || holes.slice(-3).some(o => Math.abs(o.x - h.x) < HOLE + 3 && Math.abs(o.y - h.y) < HOLE + 3)) continue; const n = holes.length; h.due = Math.round((FIRST + n * EVERY[round] + (n ? r.int(-10, 10) / 10 : 0) + LEAD[round] - LEAD[0]) * 10) / 10; h.from = Math.max(0.5, h.due - LEAD[round] + (round ? r.int(-3, 3) : 0)); holes.push(h); }
    const count = holes.reduce((a, h) => a + h.lines.length, 0); if (holes.length < DIGS || count < 15 || count > 19) continue; return { round, lines, dots, holes, end: holes[DIGS - 1].due + 1.5 };
  }
}
export const makeGame = seed => { const r = rng(seed * 2411 + 56); return [0, 1].map(round => Array.from({ length: STREETS }, () => makeStreet(r, round))); };
// A painter who needs some seconds for every line. order: 'due' the next hole first, 'seen' as they appear, 'danger' the worst line first, 'street' every line from end to end. wise: waits until the paint will last
export function painter(street, pace, order, wise) {
  let t = 0.5, sum = 0; const paint = {}, open = [...street.holes], close = upto => { while (open.length && open[0].due <= upto) { const h = open.shift(); sum += worth(dig(street, h, paint, h.due)); } };
  if (order === 'street') { for (const l of street.lines) { t += pace * 2.2; close(t); l.dots.forEach(i => { paint[i] = { kind: l.kind, t }; }); } close(1e9); return sum; }
  while (open.length) { const list = open.filter(h => h.from <= t).flatMap(h => h.lines.filter(l => !l.dots.every(i => fresh(paint, i, street.lines[l.line].kind, order === 'seen' ? t : h.due, street.round))).map(l => ({ h, l, kind: street.lines[l.line].kind }))).filter(j => t + pace <= j.h.due && (!wise || j.h.due - t - pace <= FADE[street.round] - 0.3)); if (!list.length) { t += 0.25; close(t); continue; } if (order === 'danger') list.sort((a, b) => a.kind - b.kind || a.h.due - b.h.due); if (order === 'seen') list.sort((a, b) => a.h.from - b.h.from); if (order === 'due') list.sort((a, b) => a.h.due - b.h.due || a.kind - b.kind); const j = list[0]; t += pace; close(t); j.l.dots.forEach(i => { paint[i] = { kind: j.kind, t }; }); } return sum;
}
export const stars = (sum, top) => sum >= top * 0.7 ? 3 : sum >= top * 0.35 ? 2 : 1;
