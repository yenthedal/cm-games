// Rules only, no screen code. One letter a week. Each thing has a need week, a way of travel, and a real travel time hidden until it lands.
import { rng } from '../../shared/random.js';
import { WAYS, GOODS, WEEKS, YARD, LATE, PURSE } from './data.js';

// What is known in a given week: storms add 2 weeks to ships, and one thing may be wanted 2 weeks earlier
export function known(game, week) { const n = game.news; return game.goods.map(g => ({ ...g, t: g.t + (n && week >= n.storm && g.way === 'ship' ? 2 : 0), need: g.need - (n && week >= n.early && g.id === n.what ? 2 : 0) })); }
export const costAt = (need, arrive) => arrive <= need ? (need - arrive) * YARD : (arrive - need) * LATE;
export const span = g => Array.from({ length: WAYS[g.way].spread + 1 }, (_, i) => g.t + i);
export const average = (g, week) => span(g).reduce((a, t) => a + costAt(g.need, week + t), 0) / span(g).length;
// Average cost of everything not yet ordered, when the rest is ordered as well as possible with today's news
const END = WEEKS + 9;
export function table(goods, start) {
  const n = goods.length, size = 1 << n, rows = []; let next = new Float64Array(size).fill(Infinity); next[0] = 0; rows[END] = next;
  for (let w = END - 1; w >= start; w--) { const av = goods.map(g => average(g, w)), row = new Float64Array(size); for (let left = 1; left < size; left++) { let v = next[left]; for (let i = 0; i < n; i++) if (left >> i & 1) v = Math.min(v, av[i] + next[left & ~(1 << i)]); row[left] = v; } rows[w] = next = row; }
  return (w, left) => rows[Math.min(w, END)][left];
}
// The tables only change when news arrives, so keep them
const kept = new WeakMap();
function tableFor(game, week, goods) { const n = game.news, phase = n ? (week >= n.storm) + (week >= n.early) : 0, all = kept.get(game) ?? []; kept.set(game, all); return all[phase] ??= table(goods, 1); }
export function advise(game, week, left) { const goods = known(game, week), f = tableFor(game, week, goods), v = goods.map((g, i) => left >> i & 1 ? average(g, week) + f(week + 1, left & ~(1 << i)) : Infinity); v.push(f(week + 1, left)); const m = Math.min(...v); return { v, best: v.indexOf(m), min: m }; } // the last entry is "no letter"
export const arrival = (game, i, week) => week + known(game, week)[i].t + game.goods[i].late;
export function bill(game, sent) { const fin = known(game, 99); return game.goods.map((g, i) => { const a = sent[i] ? arrival(game, i, sent[i]) : WEEKS + 6; return { arrive: a, need: fin[i].need, cost: costAt(fin[i].need, a), late: a > fin[i].need }; }); }
export const total = (game, sent) => bill(game, sent).reduce((a, b) => a + b.cost, 0);
export function play(game, choose) { const n = game.goods.length, sent = Array(n).fill(0); let left = (1 << n) - 1, slip = 0; for (let w = 1; w <= WEEKS && left; w++) { const a = advise(game, w, left), c = choose(game, w, left, a); slip += a.v[c] - a.min; if (c < n) { sent[c] = w; left &= ~(1 << c); } } return { sent, slip, cost: total(game, sent) }; }
export const wise = (g, w, l, a) => a.best;
export const inOrder = (game, w, left) => { const k = known(game, w); let b = -1; k.forEach((g, i) => { if (left >> i & 1 && (b < 0 || g.need < k[b].need)) b = i; }); return b; }; // order whatever is needed next
export const soon = m => (game, w, left) => { const k = known(game, w); let b = k.length; k.forEach((g, i) => { if (left >> i & 1 && g.need - w <= m && (b === k.length || g.need < k[b].need)) b = i; }); return b; };

function blind(game) { const sent = []; let left = (1 << game.goods.length) - 1; for (let w = 1; left; w++) { const i = inOrder(game, w, left); sent[i] = w; left &= ~(1 << i); } return total(game, sent); }

export function makeGame(seed) {
  const r = rng(seed * 577 + 22); return [0, 1].map(round => { for (;;) {
    const ships = r.shuffle(GOODS.filter(g => g.way === 'ship')).slice(0, 3), near = [GOODS[0], ...r.shuffle(GOODS.filter(g => g.way === 'train')).slice(0, 4)], needs = r.shuffle([2, 4, 5, 6, 7, 8, 9]).slice(0, 5).sort((a, b) => a - b), far = r.shuffle([10, 11, 12, 13, 14, 15, 16]).slice(0, 3);
    const goods = [...near.map((g, i) => ({ ...g, need: Math.max(needs[i], g.t + 1) })), ...ships.map((g, i) => ({ ...g, need: far[i] }))].map(g => ({ ...g, late: r.int(0, WAYS[g.way].spread) })).sort((a, b) => a.need - b.need), news = round ? { storm: r.int(3, 4), early: r.int(5, 6), what: r.pick(goods.filter(g => g.need > 10 && g.way === 'ship' || g.need > 9)).id } : null, game = { round, goods, news };
    if (new Set(goods.map(g => g.need)).size < 7) continue; const b = blind(game); if (b < 24) continue; const a = play(game, wise); if (a.cost > 20 || b < a.cost + 14 || a.sent.some(x => !x)) continue; const c = ships.map(s => goods.findIndex(g => g.id === s.id)); if (!c.some(i => a.sent[i] <= 2)) continue; return game; } });
}
export const stars = slip => slip <= 5 ? 3 : slip <= 16 ? 2 : 1;
export const coins = cost => Math.max(0, PURSE - cost);
