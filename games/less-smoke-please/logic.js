// Rules only, no screen code. A plan is a list of materials from the top floor down to the ground floor.
import { rng } from '../../shared/random.js';
import { STUFF, USED, FLOORS, ROOF, GROUND } from './data.js';

export const weight = (h, p) => p.reduce((a, m) => a + h.stuff[m].weight, ROOF);
export const below = (h, p) => Math.round(weight(h, p) * GROUND); // smoke from the footing under the house
export const smoke = (h, p) => p.reduce((a, m) => a + h.stuff[m].smoke, 0) + below(h, p);
export const cost = (h, p) => p.reduce((a, m) => a + h.stuff[m].cost, 0);
export const loadOn = (h, p, i) => p.slice(0, i).reduce((a, m) => a + h.stuff[m].weight, ROOF);
// What is wrong with a plan? Empty means that it stands
export function wrong(h, p) { const out = []; p.forEach((m, i) => { const s = h.stuff[m], l = loadOn(h, p, i); if (l > s.hold) out.push({ kind: 'crush', i, l }); if (i === h.bath && !s.wet) out.push({ kind: 'wet', i }); }); const c = cost(h, p) - h.purse; if (c > 0) out.push({ kind: 'dear', n: c }); h.stuff.forEach((s, m) => { if (p.filter(x => x === m).length > s.stock) out.push({ kind: 'stock', m }); }); return out; }
export function best(h) { let b = null, v = Infinity; const p = [], go = (i, load, money, k) => { if (k + (load) * GROUND >= v + 1) return; if (i === FLOORS) { const s = k + Math.round(load * GROUND); if (s < v) { v = s; b = [...p]; } return; } h.stuff.forEach((s, m) => { if (load > s.hold || (i === h.bath && !s.wet) || money + s.cost > h.purse || p.filter(x => x === m).length >= s.stock) return; p.push(m); go(i + 1, load + s.weight, money + s.cost, k + s.smoke); p.pop(); }); }; go(0, ROOF, 0, 0); return { plan: b, smoke: v }; }
export const usual = h => Array(FLOORS).fill(h.stuff.findIndex(s => s.id === 'concrete'));
export const points = (h, p) => Math.round(100 * h.least / smoke(h, p));
// Improves one floor at a time, and stops when no single change helps
export function climber(h) { let p = usual(h); for (;;) { let b = p, v = smoke(h, p); for (let i = 0; i < FLOORS; i++) h.stuff.forEach((_, m) => { const q = [...p]; q[i] = m; if (!wrong(h, q).length && smoke(h, q) < v) { v = smoke(h, q); b = q; } }); if (b === p) return p; p = b; } }
export function makeGame(seed) {
  const r = rng(seed * 1201 + 49), jig = (v, d) => Math.max(1, v + r.int(-d, d)); return [0, 1].map(round => [0, 1].map(k => { for (;;) { const from = round ? STUFF.map(s => s.id === 'brick' ? USED[0] : s.id === 'marble' ? USED[1] : s) : STUFF, stuff = from.map(s => ({ ...s, hold: jig(s.hold, s.hold > 20 ? 3 : 1), cost: s.id === 'concrete' ? s.cost : jig(s.cost, 1), smoke: s.smoke < 3 ? s.smoke : jig(s.smoke, 1) })), h = { stuff, bath: r.int(0, 3), purse: r.int(20, 25) }, b = best(h); if (!b.plan) continue; h.least = b.smoke; h.top = b.plan; const u = smoke(h, usual(h)), c = smoke(h, climber(h)); if (wrong(h, usual(h)).length || u < b.smoke * 1.55 || c < b.smoke + 2 || new Set(b.plan).size < 4) continue; return h; } }));
}
export const stars = pts => pts >= 190 ? 3 : pts >= 164 ? 2 : 1;
