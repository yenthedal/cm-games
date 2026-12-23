// Parade of Trades: rules only, no screen code.
import { rng } from '../../shared/random.js';
import { ROUNDS, START, TRAY, TEA, FINISHED, LEFT, DICE, CALMER, CARDS } from './data.js';

// The luck of a round is fixed by the code: which face each shop throws each day (0 to 5), the cards on offer, and the power cuts.
export function makeRound(seed, round) {
  const r = rng(seed * 211 + round * 53 + 5), R = ROUNDS[round], n = R.shops.length, kinds = Object.keys(CARDS);
  const faces = Array.from({ length: R.days }, () => R.shops.map(() => r.int(0, 5)));
  const offers = Array.from({ length: R.days }, () => r.shuffle(kinds).slice(0, 3));
  const outs = Array(R.days).fill(-1); for (const d of R.outs) outs[d - 1] = r.int(0, n - 1);
  return { round, days: R.days, shops: R.shops, faces, offers, outs };
}
export const newState = m => ({ day: 0, trays: m.shops.map((_, i) => i ? START : Infinity), dice: m.shops.map(() => 'plain'), full: m.shops.map(() => false), done: 0, spots: 0, used: 0, log: [] });
export const over = (m, s) => s.day >= m.days;
// Full tray: once for each shop, and not the first one, which never runs out.
export const allowed = (s, card, i) => !(card === 'tray' && (!i || s.full[i])) && !(card === 'steady' && s.dice[i] === 'calm') && !(card === 'uncle' && s.dice[i] === 'wild');
export function playCard(s, card, shop) {
  if (!allowed(s, card, shop)) return s;
  const o = { ...s, trays: [...s.trays], dice: [...s.dice], tea: -1 };
  if (card === 'steady') o.dice[shop] = CALMER[s.dice[shop]]; if (card === 'uncle') o.dice[shop] = 'wild'; if (card === 'tea') o.tea = shop; if (card === 'tray') { o.trays[shop] += TRAY; o.full = s.full.map((f, i) => f || i === shop); }
  return o;
}
// Everyone rolls at once. A shop can only pass on what was waiting this morning.
export function roll(m, s) {
  const d = s.day, rolls = m.shops.map((_, i) => m.outs[d] === i ? 0 : DICE[s.dice[i]][m.faces[d][i]] + (s.tea === i ? TEA : 0)), moved = rolls.map((r, i) => Math.min(r, s.trays[i]));
  const trays = s.trays.map((t, i) => t - moved[i] + (i ? moved[i - 1] : 0)); trays[0] = Infinity; const last = moved.at(-1);
  return { ...s, tea: -1, trays, day: d + 1, done: s.done + last, spots: s.spots + rolls.reduce((a, b) => a + b, 0), used: s.used + moved.reduce((a, b) => a + b, 0), log: [...s.log, { rolls, moved, before: s.trays, trays, dice: s.dice, tea: s.tea ?? -1 }] };
}
export function run(m, choose) { let s = newState(m); const picks = []; while (!over(m, s)) { const c = choose(m, s); picks.push(c); if (c) s = playCard(s, ...c); s = roll(m, s); } return { ...s, picks }; }
export const waiting = s => s.trays.slice(1).reduce((a, b) => a + b, 0);
export const points = s => Math.max(0, s.done * FINISHED - waiting(s) * LEFT);

// Every card a player could play today, and "no card".
export const options = (m, s) => [null, ...m.offers[s.day].flatMap(c => m.shops.map((_, i) => [c, i])).filter(([c, i]) => allowed(s, c, i))];
// A simple plan: calm the dice from the far end, then fill the emptiest tray, then tea for the fullest tray.
export function simple(m, s) {
  const has = c => m.offers[s.day].includes(c), low = (f, from) => { let b = from; for (let i = from; i < s.trays.length; i++) if (f(i) <= f(b)) b = i; return b; };
  const rough = s.dice.lastIndexOf('plain'); if (has('steady') && rough >= 0 && m.days - s.day > 3) return ['steady', rough];
  if (has('tray') && m.days - s.day > 3) { const open = s.trays.map((t, i) => allowed(s, 'tray', i) ? t : 99), i = low(k => open[k], 1); if (open[i] < 99) return ['tray', i]; }
  return has('tea') ? ['tea', low(i => -s.trays[i], 1)] : null;
}
// The patient builder: does not know the dice. Before each day, imagines the rest of the round many times for each card and plays the best one on average.
export function patient(m, tries = 40) {
  const r = rng(m.round * 7 + 99);
  return run(m, (_, s) => {
    const futures = Array.from({ length: tries }, () => ({ ...m, faces: m.faces.map(d => d.map(() => r.int(0, 5))), offers: m.offers.map((o, d) => d === s.day ? o : r.shuffle(o.concat(Object.keys(CARDS)).filter((x, i, a) => a.indexOf(x) === i)).slice(0, 3)), outs: m.outs.map((o, d) => o < 0 || d === s.day ? o : r.int(0, m.shops.length - 1)) }));
    let top = null; for (const o of options(m, s)) { let sum = 0; for (const f of futures) { let q = roll(f, o ? playCard(s, ...o) : s); while (!over(f, q)) { const c = simple(f, q); q = roll(f, c ? playCard(q, ...c) : q); } sum += q.done * FINISHED - waiting(q) * LEFT; } if (!top || sum > top.sum) top = { sum, o }; }
    return top.o;
  });
}
export const calmDays = m => { const flat = { ...m, faces: m.faces.map((d, i) => d.map(() => i % 2 ? 3 : 2)), outs: m.outs.map(() => -1) }; let s = newState(flat); s.dice = s.dice.map(() => 'calm'); while (!over(flat, s)) s = roll(flat, s); return s; };
export const stars = (p, good) => p >= good * 0.8 ? 3 : p >= good * 0.5 ? 2 : 1;
