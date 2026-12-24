// Rules only, no screen code. An offer is a list of coins for today and each of the next six years. Below zero means that you pay.
import { rng } from '../../shared/random.js';
import { YEARS, TURNS, GROW, FROM } from './data.js';
export const today = (offer, rate) => offer.reduce((a, c, y) => a + c / (1 + rate / 100) ** y, 0);
export const total = offer => offer.reduce((a, b) => a + b, 0);
export const jar = (rate, y, from = 100) => from * (1 + rate / 100) ** y; // what 100 coins become
const five = v => Math.round(v / 5) * 5, blank = () => Array(YEARS + 1).fill(0);
function shape(r, kind, worth, rate) { // an offer of this kind that is worth about this much today
  const o = blank(); if (kind === 'now') o[0] = five(worth); if (kind === 'later') { const y = r.int(3, YEARS); o[y] = five(jar(rate, y, worth)); }
  if (kind === 'soon') { const y = r.int(1, 2); o[y] = five(jar(rate, y, worth)); } if (kind === 'yearly') { const n = r.int(3, YEARS), v = worth / Array.from({ length: n }, (_, i) => 1 / jar(rate, i + 1, 1)).reduce((a, b) => a + b); for (let y = 1; y <= n; y++) o[y] = five(v); }
  if (kind === 'rising') { const n = r.int(3, 5), v = worth / Array.from({ length: n }, (_, i) => (i + 1) / jar(rate, i + 1, 1)).reduce((a, b) => a + b); for (let y = 1; y <= n; y++) o[y] = five(v * y); } return o;
}
export function makeTurn(r, round) {
  for (;;) {
    const rate = r.pick(GROW[round]); let offers;
    if (!round) offers = r.shuffle(['now', 'later', 'soon', 'yearly', 'rising']).slice(0, 3).map(t => shape(r, t, 100 + r.int(-20, 20), rate)); else offers = [...r.shuffle(['later', 'soon', 'yearly', 'yearly', 'rising']).slice(0, 2).map(t => { const pay = r.int(8, 16) * 5, o = shape(r, t, pay + r.int(-22, 26), rate); o[0] -= pay; return o; }), blank()];
    const v = offers.map(o => today(o, rate)), s = [...v].sort((a, b) => b - a); if (s[0] - s[1] < 5 || s[0] - s[1] > 22) continue; return { rate, offers, worth: v };
  }
}
export function makeGame(seed) { // in each round the biggest sum wins only twice, and the no-thank-you letter wins twice
  const r = rng(seed * 1811 + 15), who = r.shuffle(FROM); let w = 0; return [0, 1].map(round => { let t; do t = Array.from({ length: TURNS }, () => makeTurn(r, round)); while (t.filter(q => best(q) === biggest(q)).length !== 2 || (round && t.filter(q => best(q) === 2).length !== 2) || (!round && t.filter(q => best(q) === soonest(q)).length > 2) || (round && new Set(t.map(q => q.rate)).size < 3)); return t.map(q => ({ ...q, who: q.offers.map((_, i) => round && i === 2 ? null : who[w++ % who.length]) })); });
}
export const best = t => t.worth.indexOf(Math.max(...t.worth));
export const biggest = t => t.offers.reduce((b, o, i) => total(o) > total(t.offers[b]) ? i : b, 0);
export const soonest = t => { const w = o => { const p = o.map(c => Math.max(0, c)), s = total(p); return s ? p.reduce((a, c, y) => a + c * y, 0) / s : 99; }; return t.offers.reduce((b, o, i) => w(o) < w(t.offers[b]) ? i : b, 0); };
export const slip = (t, i) => t.worth[best(t)] - (i === null ? Math.min(0, ...t.worth) : t.worth[i]);
export const stars = lost => lost <= 14 ? 3 : lost <= 38 ? 2 : 1; // coins of today, lost in one round
