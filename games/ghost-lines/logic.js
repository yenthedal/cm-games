// Rules only, no screen code. Depths and widths are in feet, y is the height in the echo picture.
import { rng } from '../../shared/random.js';
import { W, H, POTS, HOLES, SOILS, AIR, FULL, HALF, EMPTY, NEAR, CLOSE } from './data.js';

export const arch = (a, x) => a.times * Math.hypot(a.d, x - a.x) / a.v; // where the echo of a thing appears when the cart is at x
export const top = a => a.times * a.d / a.v;
export const depth = (y, soil) => y * SOILS[soil];
export const feet = d => Math.round(d * 2) / 2;
// One hole: what does it find? things that were already dug up are in done
export function dig(garden, hole, done = []) {
  const d = depth(hole.y, hole.soil), near = garden.things.map((t, i) => ({ t, i })).filter(({ t }) => Math.abs(t.x - hole.x) <= NEAR), hit = near.filter(({ t, i }) => t.kind === 'pot' && !done.includes(i)).map(o => ({ ...o, e: Math.abs(d - o.t.d) / o.t.d })).sort((a, b) => a.e - b.e)[0];
  if (hit && hit.e <= CLOSE[1]) return { kind: hit.e <= CLOSE[0] ? 'pot' : 'crack', i: hit.i, pts: hit.e <= CLOSE[0] ? FULL : HALF, d: hit.t.d, e: d };
  const on = near.map(o => ({ ...o, g: Math.abs(top(o.t) - hole.y) })).filter(o => o.g < 1).sort((a, b) => a.g - b.g)[0]; if (!on) return { kind: hit ? 'miss' : 'earth', i: -1, pts: -EMPTY, e: d }; return { kind: on.t.kind === 'pot' ? done.includes(on.i) ? 'again' : 'miss' : on.t.kind, i: on.t.kind === 'pot' ? -1 : on.i, pts: -EMPTY, e: d };
}
export function play(garden, holes) { const done = []; let pts = 0; for (const h of holes.slice(0, HOLES)) { const r = dig(garden, h, done); pts += r.pts; if (r.i >= 0) done.push(r.i); } return Math.max(0, pts); }
export const perfect = g => g.things.filter(t => t.kind === 'pot').map(t => ({ x: t.x, y: top(t), soil: t.soil }));
export const wetSide = g => g.soils[0] === g.soils[1] ? null : g.soils[0] < g.soils[1] ? 'left' : 'right';
function garden(r, round, k) {
  for (;;) {
    const a = r.int(1, 4); let b = a; if (round) { b = r.int(1, 4); if (Math.abs(a - b) < 2) continue; } const soils = [a, b], xs = []; let guard = 0; while (xs.length < 6 && guard++ < 200) { const x = r.int(3, 37) / 2; if (xs.every(q => Math.abs(q - x) >= 2.5) && (!round || Math.abs(x - W / 2) >= 1)) xs.push(x); } if (xs.length < 6) continue;
    const soilAt = x => soils[x < W / 2 ? 0 : 1], pots = xs.slice(0, POTS).map(x => ({ kind: 'pot', x, d: r.int(4, 18) / 2, soil: soilAt(x), v: SOILS[soilAt(x)], times: 1 })); if (pots.some(p => top(p) < 2.6 || top(p) > 14.5) || new Set(pots.map(p => p.d)).size < 3) continue; if (round && new Set(pots.map(p => p.soil)).size < 2) continue;
    const sx = xs[4], stone = { kind: 'stone', x: sx, d: 0, soil: soilAt(sx), v: SOILS[soilAt(sx)], times: 1 }; stone.d = r.int(30, 90) / 10 * stone.v; const things = [...pots, stone, { kind: 'tree', x: xs[5], d: r.int(12, 34), v: AIR, soil: -1, times: 1 }];
    if (round || k) { const p = pots.filter(q => top(q) >= 3 && top(q) <= 7)[0]; if (!p) continue; things.push({ ...p, kind: 'twice', times: 2 }); }
    // tops must be readable: no two of them close together
    if (things.some((t, i) => things.some((q, j) => j > i && Math.hypot(t.x - q.x, top(t) - top(q)) < 2.5) || top(t) > H - 2)) continue; return { soils, things };
  }
}
export function makeGame(seed) { const r = rng(seed * 1301 + 53); return [0, 1].map(round => [0, 1].map(k => garden(r, round, k))); }
export const stars = pts => pts >= 170 ? 3 : pts >= 105 ? 2 : 1; // of 200 in a round
