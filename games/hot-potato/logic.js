// Rules only, no screen code. A state holds: i (which potato), purse of each helper (null once they have run away), extra fees.
import { rng } from '../../shared/random.js';
import { WHO, TROUBLES, FLEE, GRUDGE, MARGIN, COUNT } from './data.js';

export const begin = () => ({ i: 0, purse: WHO.map(w => w.purse ?? null), extra: WHO.map(() => 0) });
export const chance = (p, w) => (p.who === w ? 1 : p.hot) / 6; // cool hands: 1 in 6
// A helper asks for what they expect to lose, plus a little. Nobody can lose more than they own, so a poor helper asks for less.
export const fee = (s, p, w) => w === 0 ? 0 : Math.ceil(chance(p, w) * Math.min(p.burn, s.purse[w])) + MARGIN + s.extra[w];
export const here = (s, w) => w === 0 || s.purse[w] !== null;
// Hands potato p to w. The fee is spent at home, so a purse only gets smaller.
// pop: does it burst? Returns what you pay and the new state.
export function pass(s, p, w, pop, round) {
  const t = { i: s.i + 1, purse: [...s.purse], extra: [...s.extra] }; if (w === 0) return { state: t, pay: pop ? p.burn : 0, fled: false, rest: 0 };
  const f = fee(s, p, w); if (!pop) return { state: t, pay: f, fled: false, rest: 0 };
  const have = t.purse[w]; if (have < p.burn) { t.purse[w] = null; return { state: t, pay: f + p.burn - have + FLEE, fled: true, rest: p.burn - have }; }
  t.purse[w] -= p.burn; if (round && p.who !== w) t.extra[w] += GRUDGE; return { state: t, pay: f, fled: false, rest: 0 };
}
// Average gold paid from here to the end when every later choice is the best one
export function cost(game, s) { const memo = game.memo ??= new Map(), key = `${s.i}|${s.purse}|${s.extra}`; if (s.i === game.potatoes.length) return 0; let v = memo.get(key); if (v === undefined) { v = Math.min(...WHO.map((_, w) => here(s, w) ? worth(game, s, w) : Infinity)); memo.set(key, v); } return v; }
export function worth(game, s, w) { const p = game.potatoes[s.i], c = chance(p, w), a = pass(s, p, w, true, game.round), b = pass(s, p, w, false, game.round); return c * (a.pay + cost(game, a.state)) + (1 - c) * (b.pay + cost(game, b.state)); }
export const best = (game, s) => { const v = WHO.map((_, w) => here(s, w) ? worth(game, s, w) : Infinity); return v.indexOf(Math.min(...v)); };
export const cheapest = (game, s) => { const p = game.potatoes[s.i]; let b = 1, f = Infinity; for (let w = 1; w < 4; w++) if (here(s, w) && fee(s, p, w) < f) { f = fee(s, p, w); b = w; } return f === Infinity ? 0 : b; };
export const popped = (game, i, w) => game.potatoes[i].luck < chance(game.potatoes[i], w);
export function play(game, choose) { let s = begin(), paid = 0, fled = 0, slip = 0; while (s.i < game.potatoes.length) { const w = choose(game, s), p = game.potatoes[s.i]; slip += worth(game, s, w) - cost(game, s); const r = pass(s, p, w, popped(game, s.i, w), game.round); paid += r.pay; fled += r.fled; s = r.state; } return { paid, fled, slip }; }

export function makeGame(seed) {
  const r = rng(seed * 463 + 17); return COUNT.map((n, round) => { for (;;) {
    const t = r.shuffle(TROUBLES), pick = [...t.filter(x => x.who === null).slice(0, 1), ...[0, 1, 2, 3].flatMap(w => t.filter(x => x.who === w).slice(0, w ? 2 : 1))], potatoes = r.shuffle(pick).map(x => ({ ...x, hot: r.int(3, 5), burn: r.int(4 + round, 9) * 2, luck: r.next() })), g = { round, potatoes };
    const c = play(g, cheapest), b = play(g, best); if (c.paid < b.paid + 6 || c.slip < 9) continue; return g; } });
}
export const stars = slip => slip <= 4 ? 3 : slip <= 13 ? 2 : 1;
