// Rules only, no screen code. A house is five choices. Each has a price today, a cost each year, and must be bought again after some years.
import { rng } from '../../shared/random.js';
import { HOUSES, PAY, YEARS, PURSE, PARTS, SHAKE, FOLK } from './data.js';
export const again = (o, years) => Math.ceil(years / o.life) - 1; // how often it is bought again before they leave
export const later = (o, years) => again(o, years) * o.price + years * o.yearly;
export const whole = (o, years) => o.price + later(o, years);
export const today = (h, picks) => picks.reduce((s, p, i) => s + h.parts[i][p].price, 0);
export const life = (h, picks) => picks.reduce((s, p, i) => s + whole(h.parts[i][p], h.years), 0);
export const fits = (h, picks) => today(h, picks) <= h.purse;
export const ways = Array.from({ length: 243 }, (_, n) => [0, 1, 2, 3, 4].map(i => Math.floor(n / 3 ** i) % 3));
const least = (l, f) => l.reduce((a, b) => f(b) < f(a) - 1e-9 ? b : a);
export const best = h => least(ways.filter(p => fits(h, p)), p => life(h, p));
export const worst = h => least(ways.filter(p => fits(h, p)), p => -life(h, p));
// Habits. cheap: the lowest price today. dear: as much quality as the purse can pay, from the top of the list. early: what is best for a short stay
export const cheap = () => [0, 0, 0, 0, 0];
export const dear = h => { const p = cheap(); for (let i = 0; i < 5; i++) for (const k of [2, 1]) { const q = [...p]; q[i] = k; if (p[i] === 0 && fits(h, q)) p[i] = k; } return p; };
export const middle = h => fits(h, [1, 1, 1, 1, 1]) ? [1, 1, 1, 1, 1] : cheap();
// Coins: the pay, and what was saved against the worst house that the family could have bought, as part of 100
export const coins = (h, picks) => Math.max(0, Math.round(PAY + 100 * (life(h, h.low) - life(h, picks)) / (life(h, h.low) - life(h, h.top))) - 0);
export const lostOn = (h, picks) => 100 * (life(h, picks) - life(h, h.top)) / (life(h, h.low) - life(h, h.top));
export function makeHouse(r, round, name) {
  for (;;) {
    const parts = PARTS.map(p => p.of.map(([n, price, yearly, l]) => ({ name: n, price: Math.max(2, Math.round(price * (1 - SHAKE + 2 * SHAKE * r.next()))), yearly: Math.max(0.1, Math.round(yearly * (1 - SHAKE + 2 * SHAKE * r.next()) * 10) / 10), life: l }))), h = { name, years: r.int(...YEARS[round]), purse: r.int(...PURSE[round]), parts };
    if (parts.some(o => o[0].price >= o[1].price || o[1].price >= o[2].price)) continue;
    h.top = best(h); h.low = worst(h); if (today(h, [2, 2, 2, 2, 2]) <= h.purse || new Set(h.top).size < 2) continue; if (lostOn(h, dear(h)) < 15 || (round && lostOn(h, cheap(h)) < 50)) continue; return h;
  }
}
export const makeGame = seed => { const r = rng(seed * 5051 + 50), n = r.shuffle(FOLK); return [0, 1].map(round => Array.from({ length: HOUSES }, (_, i) => makeHouse(r, round, n[round * HOUSES + i]))); };
export const stars = lost => lost <= 40 ? 3 : lost <= 120 ? 2 : 1;
