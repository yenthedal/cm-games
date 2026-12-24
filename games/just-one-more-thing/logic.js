// Rules only, no screen code. A king asks for things. Some are in the drawing, some are not. Give, ask a price, or say no.
import { rng } from '../../shared/random.js';
import { WISHES, MOOD, MAX, SPARE, LATE, TIP, OUT, GROW, BASE, INSIDE, PLAN, EXTRA } from './data.js';
export const DO = ['gift', 'price', 'no'];
export const profit = c => Math.ceil(c / 2);
export const start = () => ({ mood: MOOD, days: SPARE, gifts: 0 });
export const cost = (w, s, round) => w.cost + (round ? GROW * s.gifts : 0);
// One answer: coins now and the new state. mood 0 ends the round
export function step(s, w, act, round) {
  if (w.inside) return act === 'gift' ? { s, coins: 0, late: 0 } : { s: { ...s, mood: Math.max(0, s.mood - 2) }, coins: 0, late: 0 };
  if (act === 'no') return { s: { ...s, mood: s.mood - 1 }, coins: 0, late: 0 };
  const c = cost(w, s, round), late = Math.max(0, w.days - s.days), days = Math.max(0, s.days - w.days);
  return act === 'gift' ? { s: { mood: Math.min(MAX, s.mood + 1), days, gifts: s.gifts + 1 }, coins: -c, late } : { s: { ...s, mood: s.mood - 1, days }, coins: profit(c), late };
}
const KINDS = [...Object.values(PLAN).map(([, , cost, days]) => ({ cost, days })), ...Object.values(EXTRA).map(([cost, days]) => ({ cost, days }))], memo = new Map();
export const finish = s => s.mood * TIP;
// Average result from here on with the best answers, when only the kind of wishes is known, not the next one
export function value(i, s, round) {
  if (s.mood <= 0) return OUT; if (i >= WISHES) return finish(s); const k = `${i},${s.mood},${s.days},${round ? s.gifts : 0},${round}`; if (memo.has(k)) return memo.get(k);
  const v = INSIDE * value(i + 1, s, round) + (1 - INSIDE) * KINDS.reduce((a, w) => a + Math.max(...DO.map(d => after(i, s, w, d, round))), 0) / KINDS.length; memo.set(k, v); return v;
}
export const after = (i, s, w, act, round) => { const r = step(s, w, act, round); return r.coins - LATE * r.late + value(i + 1, r.s, round); };
export const best = (i, s, w, round) => DO.reduce((a, d) => after(i, s, w, d, round) > after(i, s, w, a, round) + 1e-9 ? d : a);
export const loss = (i, s, w, act, round) => after(i, s, w, best(i, s, w, round), round) - after(i, s, w, act, round);
// Play a whole round with a rule. who(i, s, w, round) gives an answer
export function run(list, round, who) { let s = start(), coins = BASE, lost = 0; const acts = []; for (let i = 0; i < list.length; i++) { const w = list[i], a = who(i, s, w, round), r = step(s, w, a, round); acts.push(a); lost += loss(i, s, w, a, round); coins += r.coins - LATE * r.late; s = r.s; if (s.mood <= 0) return { coins: coins + OUT, lost, s, acts }; } return { coins: coins + finish(s), lost, s, acts }; }
export const HABITS = { kind: () => 'gift', dealer: () => 'price', wall: () => 'no', fair: (i, s, w) => w.inside ? 'gift' : 'price', small: (i, s, w) => w.inside || w.cost < 9 ? 'gift' : 'price', old: (i, s, w) => best(i, s, w, 0) };
export function makeRound(r, round) {
  for (;;) {
    const plan = Object.fromEntries(Object.entries(PLAN).map(([k, [a, b]]) => [k, r.int(a, b)])), n = r.pick([3, 4, 4]), names = r.shuffle(Object.keys(PLAN)), ins = names.slice(0, n), more = names.slice(n), outs = r.shuffle([...more, ...r.shuffle(Object.keys(EXTRA)).slice(0, WISHES - n - more.length)]);
    const list = r.shuffle([...ins.map(k => ({ id: k, inside: true, count: r.next() < 0.6 ? plan[k] : r.int(1, plan[k]), cost: PLAN[k][2], days: PLAN[k][3], ask: r.int(0, 4) })), ...outs.map(k => PLAN[k] ? { id: k, inside: false, count: plan[k] + 1, cost: PLAN[k][2], days: PLAN[k][3], ask: r.int(0, 4) } : { id: k, inside: false, cost: EXTRA[k][0], days: EXTRA[k][1] })]);
    if (list.slice(0, 2).every(w => w.inside) || (round && run(list, 1, HABITS.old).lost < 6)) continue; return { round, plan, list };
  }
}
export const makeGame = seed => { const r = rng(seed * 4943 + 21); return [0, 1].map(k => makeRound(r, k)); };
export const stars = lost => lost <= 10 ? 3 : lost <= 35 ? 2 : 1;
