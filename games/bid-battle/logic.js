// Bid Battle: rules only, no screen code.
import { rng } from '../../shared/random.js';
import { DAYS, CARE, LOOKS, RIVALS, JOBS, PURSE, LOOK_COST, SHARPER } from './data.js';

const bell = r => (r.next() + r.next() + r.next()) * 2 / 3 - 1; // between -1 and 1, mostly near 0
export const guess = (cost, out, r) => cost * (1 + out * bell(r));

// Every poster for both days: the real cost, your helper's guess, a sharper guess if you pay for it, and what the rivals will ask.
function draw(seed, attempt) {
  const r = rng(seed * 1009 + attempt * 7 + 11), jobs = r.shuffle(JOBS); let k = 0;
  return DAYS.map(day => day.map(([n, care]) => {
    const job = jobs[k++], cost = r.int(...job.cost), out = CARE[care].out;
    const rivals = r.shuffle(RIVALS).slice(0, n).map(v => { const g = guess(cost, out, r); return { id: v.id, guess: Math.round(g), ask: Math.round(g * (1 + v.adds)) }; });
    return { id: job.id, cost, care, out, guess: Math.round(guess(cost, out, r)), sharp: Math.round(guess(cost, out / SHARPER, r)), rivals };
  }));
}
// ask = your price, or null to let it pass. On a tie the auctioneer picks you.
export function settle(p, ask, looked = false) {
  const low = p.rivals.reduce((a, b) => b.ask < a.ask ? b : a), won = ask !== null && ask <= low.ask;
  return { won, ask, looked, winner: won ? 'you' : low.id, price: won ? ask : low.ask, cost: p.cost, gain: (won ? ask - p.cost : 0) - (looked ? LOOK_COST : 0) };
}
export const total = (results, from = PURSE) => results.reduce((a, r) => a + (r ? r.gain : 0), from);

// How much to add to a guess, worked out by playing the same kind of auction many times.
const memo = new Map();
export function wise(ids, out, mine = out) {
  const key = [...ids].sort().join() + out + '/' + mine; if (memo.has(key)) return memo.get(key);
  const r = rng(4242), N = 2500, sims = Array.from({ length: N }, () => { const g = guess(1, mine, r); let low = 9; for (const id of ids) low = Math.min(low, guess(1, out, r) * (1 + RIVALS.find(v => v.id === id).adds)); return [g, low]; });
  let top = { add: 0, gain: -9, wins: 0 };
  for (let a = 0; a <= 60; a++) { let sum = 0, wins = 0; for (const [g, low] of sims) { const ask = g * (1 + a / 100); if (ask <= low) { sum += ask - 1; wins++; } } if (sum / N > top.gain) top = { add: a / 100, gain: sum / N, wins: wins / N }; }
  memo.set(key, top); return top;
}
export const wiseAsk = (p, looked = false) => { const w = wise(p.rivals.map(v => v.id), p.out, looked ? p.out / SHARPER : p.out); return w.gain > 0.002 ? Math.round((looked ? p.sharp : p.guess) * (1 + w.add)) : null; };
export const stars = (gain, wiseGain) => gain >= Math.max(3, wiseGain * 0.7) ? 3 : gain >= 0 ? 2 : 1;

// The careful bidder: adds the wise amount, looks again where it helps most, and lets poor chances pass.
export function careful(day, looks) {
  const worth = day.map((p, i) => { const ids = p.rivals.map(v => v.id); return { i, up: (wise(ids, p.out, p.out / SHARPER).gain - wise(ids, p.out).gain) * p.guess - LOOK_COST }; }).filter(x => x.up > 0).sort((a, b) => b.up - a.up).slice(0, looks).map(x => x.i);
  return day.map((p, i) => settle(p, wiseAsk(p, worth.includes(i)), worth.includes(i)));
}
export const eager = (day, add = 0.05) => day.map(p => settle(p, Math.round(p.guess * (1 + add))));
export const perfect = day => day.reduce((a, p) => a + Math.max(0, Math.min(...p.rivals.map(v => v.ask)) - p.cost), 0);

// Luck is large in a short game. So each game code uses the first market in which care pays and eagerness does not, as happens over many markets.
const fair = days => { const c = days.map((d, i) => total(careful(d, i ? LOOKS : 0), 0)), e = days.map(d => total(eager(d), 0)); return c[0] >= 10 && c[1] >= 7 && e[0] + e[1] <= -12 && e[0] < c[0] && total(eager(days[0], 0.1), 0) + total(eager(days[1], 0.1), 0) <= (c[0] + c[1]) * 0.6; };
export function makeMarket(seed) { for (let a = 0; ; a++) { const m = draw(seed, a); if (a > 400 || fair(m)) return m; } }
