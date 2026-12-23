// Rules only, no screen code. deck: how many cards of each kind are left, in the order of KINDS.
import { rng } from '../../shared/random.js';
import { CARDS, KINDS, TRIPS, PURSE } from './data.js';

const COST = KINDS.map(k => CARDS[k].cost), left = d => d.reduce((a, b) => a + b, 0);
// The best average result from here on. What was already spent is not in this sum, and does not need to be.
export function ahead(trip, deck, leg, gift) {
  if (leg === trip.legs) return gift; const key = `${deck}|${leg}|${gift}`; trip.memo ??= {}; if (trip.memo[key] != null) return trip.memo[key];
  return trip.memo[key] = Math.max(trip.sell[leg], drive(trip, deck, leg, gift));
}
export function drive(trip, deck, leg, gift) { const n = left(deck); let v = -trip.petrol; deck.forEach((c, i) => { if (c) { const d = [...deck]; d[i]--; v += c / n * (ahead(trip, d, leg + 1, gift) - COST[i]); } }); return v; }
export const giftAt = (trip, leg) => trip.call && leg >= trip.call.leg ? trip.call.gift : trip.gift;
export const deckAt = (trip, leg) => { const d = [...trip.deck]; trip.order.slice(0, leg).forEach(i => d[i]--); return d; };
// What a choice at this stop is worth, and whether going on is right
export function weigh(trip, leg) { const g = giftAt(trip, leg), on = drive(trip, deckAt(trip, leg), leg, g), off = trip.sell[leg]; return { on, off, go: on >= off, cost: Math.abs(on - off) }; }
export const spent = (trip, leg) => leg * trip.petrol + trip.order.slice(0, leg).reduce((a, i) => a + COST[i], 0);
// Coins at the end of a trip that stopped at `leg` (the top counts as arriving)
export const endWith = (trip, leg) => PURSE - spent(trip, leg) + (leg === trip.legs ? giftAt(trip, leg) : trip.sell[leg]);
export const coolStop = trip => { let l = 0; while (l < trip.legs && weigh(trip, l).go) l++; return l; };

function make(plan, r) {
  for (let go = 0; ; go++) {
    if (go > 20000) throw new Error(`no trip for ${plan.to}`);
    const legs = r.int(4, 5), deck = [r.int(2, 3), r.int(1, 3), r.int(1, 2), r.int(1, 2)], cards = r.shuffle(deck.flatMap((n, i) => Array(n).fill(i))), petrol = r.int(3, 5), s0 = r.int(9, 14), t = { ...plan, legs, deck, order: cards.slice(0, legs), petrol, gift: r.int(66, 90), sell: Array.from({ length: legs }, (_, i) => Math.max(2, s0 - i * r.int(0, 2))) };
    delete t.call; if (plan.call) { const leg = r.int(1, legs - 2), up = r.next() < 0.35; t.call = { leg, gift: up ? t.gift + r.int(10, 18) : t.gift - r.int(22, 44) }; if (t.call.gift < 12) continue; }
    const stop = coolStop(t), first = t.order.slice(0, 2).reduce((a, i) => a + COST[i], 0), w = Array.from({ length: Math.min(stop + 1, legs) }, (_, l) => weigh(t, l)); const gain = endWith(t, stop) - endWith(t, 0); if (w.some(x => x.cost < 2)) continue; delete t.memo;
    if (plan.kind === 'easy' && stop === legs && spent(t, legs) < 42 && gain >= 15) return t;
    if (plan.kind === 'stay' && stop === legs && first >= 20 && gain >= 8) return t; // expensive start, and still right to go on
    if (plan.kind === 'leave' && stop >= 1 && stop < legs && spent(t, stop) >= 14 && gain >= -24) return t; // right to stop after paying real money
  }
}
export function makeGame(seed) { const r = rng(seed * 677 + 14); return [0, 1].map(a => { const p = TRIPS.slice(a * 4, a * 4 + 4); return (a ? r.shuffle(p) : p).map(x => make(x, r)); }); }
// Stars look at the choices, not the luck: coins lost on average by wrong choices, for each trip
export const slip = (trip, stop) => { let s = 0; for (let l = 0; l < Math.min(stop + 1, trip.legs); l++) { const w = weigh(trip, l), went = l < stop; if (went !== w.go) s += w.cost; } return s; };
export const stars = lost => lost <= 5 ? 3 : lost <= 16 ? 2 : 1;
