// Rules only, no screen code. A night has 9 places, each with a chance (out of 6), a damage and a number of planks.
import { rng } from '../../shared/random.js';
import { PLACES, FLOOD, NIGHTS, PLANKS, PURSE } from './data.js';

const at = id => PLACES.findIndex(p => p.id === id);
// What a hit really costs. In round 2 a broken dam also costs the damage of the places below it.
export const harm = (night, i) => night.p[i].damage + (night.flood && PLACES[i].id === 'dam' ? FLOOD.reduce((a, id) => a + night.p[at(id)].damage, 0) : 0);
export const risk = (night, i) => night.p[i].chance / 6 * harm(night, i);
export const planks = set => PLACES.reduce((a, p, i) => a + (set >> i & 1 ? p.planks : 0), 0);
export const saves = (night, set) => PLACES.reduce((a, _, i) => a + (set >> i & 1 ? risk(night, i) : 0), 0);
export function best(night) { let b = 0, v = -1; for (let s = 0; s < 512; s++) if (planks(s) <= PLANKS) { const x = saves(night, s); if (x > v + 1e-9) { v = x; b = s; } } return b; }
// Fill up in a fixed order of preference
export function greedy(night, key) { let s = 0, left = PLANKS; for (const i of PLACES.map((_, i) => i).sort((a, b) => key(night, b) - key(night, a) || a - b)) if (PLACES[i].planks <= left) { s |= 1 << i; left -= PLACES[i].planks; } return s; }
export const biggest = n => greedy(n, (q, i) => q.p[i].damage), likeliest = n => greedy(n, (q, i) => q.p[i].chance);
export function storm(night, set) { const hits = PLACES.map((_, i) => i).filter(i => night.p[i].luck < night.p[i].chance / 6), open = hits.filter(i => !(set >> i & 1)); return { hits, open, kept: hits.filter(i => set >> i & 1), loss: open.reduce((a, i) => a + harm(night, i), 0) }; }
export const slip = (night, set) => saves(night, best(night)) - saves(night, set);
export const run = (nights, f) => nights.reduce((a, n) => { const s = f(n); return { loss: a.loss + storm(n, s).loss, slip: a.slip + slip(n, s) }; }, { loss: 0, slip: 0 });
export const coins = loss => Math.max(0, PURSE - loss);

export function makeGame(seed) {
  const r = rng(seed * 691 + 24); return [0, 1].map(round => Array.from({ length: NIGHTS }, () => { for (;;) {
    const p = PLACES.map(q => ({ damage: Math.max(2, Math.round(q.base * (0.7 + r.next() * 0.7))), chance: q.base > 13 ? r.pick([1, 1, 2, 2, 3]) : q.base > 6 ? r.pick([1, 2, 2, 3, 4]) : r.pick([3, 4, 5, 5]), luck: r.next() })), n = { flood: round === 1, p }, b = saves(n, best(n)), high = PLACES.map((_, i) => i).filter(i => p[i].luck < p[i].chance / 6).length;
    if (b - saves(n, biggest(n)) < 2 || b - saves(n, likeliest(n)) < 2.5 || high < 2 || high > 5) continue; return n; } }));
}
export const stars = slip => slip <= 6 ? 3 : slip <= 16 ? 2 : 1;
