// Rules only, no screen code. Each missing mark is one chance in ten to fall. The best catcher is the smallest fee + average fall.
import { rng } from '../../shared/random.js';
import { SHOWS, FALL, CALL, BOAST, MARKS, NAMES, ACTS } from './data.js';
export const missing = (marks, need) => marks.reduce((a, m, i) => a + Math.max(0, need[i] - m), 0);
export const risk = n => Math.min(9, n) / 10;
const price = (fee, n) => fee + FALL * risk(n);
// Poster marks may be a boast: 0, 1 or 2 skills with BOAST marks too many, each number equally likely, each choice of skills equally likely
export const LIES = [[[], 1 / 3], ...[[0], [1], [2], [0, 1], [0, 2], [1, 2]].map(l => [l, 1 / 9])];
const less = (marks, l) => marks.map((m, i) => l.includes(i) ? Math.max(0, m - BOAST) : m);
export const truth = c => less(c.marks, c.lie);
export const known = (s, c) => price(c.fee, missing(truth(c), s.need)), shown = (s, c) => price(c.fee, missing(c.marks, s.need));
export const spread = (s, c) => LIES.map(([l, p]) => [price(c.fee, missing(less(c.marks, l), s.need)), p]);
const avg = l => l.reduce((a, [v, p]) => a + v * p, 0);
// What you expect to pay for a catcher with what you know now. called: list of true/false
export const guess = (s, called, i) => s.round && !called[i] ? avg(spread(s, s.men[i])) : known(s, s.men[i]);
export const pick = (s, called = []) => { const v = s.men.map((_, i) => guess(s, called, i)); return v.indexOf(Math.min(...v)); };
// Smallest average cost from here on, when every next step is right. Only the best known price and the set of uncalled men matter
export function plan(s, called) {
  const open = s.round ? s.men.map((_, i) => i).filter(i => !called[i]) : [], sp = s.men.map(c => spread(s, c)), ev = sp.map(avg), memo = new Map(), best0 = Math.min(1e9, ...s.men.map((_, i) => !s.round || called[i] ? known(s, s.men[i]) : 1e9));
  const f = (best, set) => { const k = best + ':' + set; if (memo.has(k)) return memo.get(k); let v = best, act = -1; open.forEach((i, b) => { if (set >> b & 1 && ev[i] < v) v = ev[i]; }); open.forEach((i, b) => { if (!(set >> b & 1)) return; const x = CALL + sp[i].reduce((a, [w, p]) => a + p * f(Math.min(best, w), set & ~(1 << b)).v, 0); if (x < v - 1e-9) { v = x; act = i; } }); const r = { v, act }; memo.set(k, r); return r; };
  return f(best0, (1 << open.length) - 1);
}
export const callLoss = (s, called, i) => CALL + spread(s, s.men[i]).reduce((a, [w, p]) => a + p * planWith(s, called, i, w), 0) - plan(s, called).v;
function planWith(s, called, i, w) { const men = s.men.map((c, j) => j === i ? { ...c, fee: w, marks: [MARKS, MARKS, MARKS], lie: [] } : c); return plan({ ...s, men }, called.map((x, j) => x || j === i)).v; }
export const pickLoss = (s, called, i) => guess(s, called, i) - plan(s, called).v;
export const falls = (s, i) => s.roll < risk(missing(truth(s.men[i]), s.need));
export const coins = (s, i, calls) => s.pay - s.men[i].fee - CALL * calls - (falls(s, i) ? FALL : 0);
// Habits
const low = (s, f) => { const v = s.men.map(f); return v.indexOf(Math.min(...v)); };
export const cheap = s => low(s, c => c.fee), star = s => low(s, c => missing(c.marks, s.need) * 1000 + c.fee), poster = s => low(s, c => shown(s, c));
function follow(s, step) { let called = s.men.map(() => false), l = 0; for (;;) { const a = step(called); if (a.call === undefined) return { called, i: a.pick, loss: l + pickLoss(s, called, a.pick) }; l += callLoss(s, called, a.call); called = called.map((x, j) => x || j === a.call); } }
export const best = s => follow(s, c => { const a = plan(s, c).act; return a < 0 ? { pick: pick(s, c) } : { call: a }; });
export const callAll = s => follow(s, c => { const i = c.indexOf(false); return i < 0 || !s.round ? { pick: pick(s, c) } : { call: i }; });
export const blind = (s, f) => follow(s, () => ({ pick: f(s) }));
export function makeShow(r, round, act, names) {
  for (;;) {
    const need = [0, 0, 0].map(() => r.int(2, 4)), men = Array.from({ length: 4 }, (_, i) => { const marks = [0, 0, 0].map(() => r.int(round ? 2 : 1, MARKS)), k = r.int(0, 2); return { name: names[i], marks, fee: Math.max(8, 5 * Math.round((14 + 3.2 * marks.reduce((a, b) => a + b) + r.int(-14, 14)) / 5)), lie: round ? r.pick(LIES.filter(([l]) => l.length === k))[0] : [] }; }), s = { round, act, need, men, roll: r.next() };
    if (new Set(men.map(c => c.fee)).size < 3) continue; const v = round ? plan(s, [false, false, false, false]).v : known(s, men[pick(s, [])]); if (v > 75) continue;
    if (!round) { const g = men.map(c => known(s, c)).sort((a, b) => a - b); if (g[1] - g[0] < 4) continue; }
    const c = blind(s, cheap).loss, b = blind(s, star).loss, p = blind(s, poster).loss; if (round && blind(s, x => pick(x, [])).loss < 3 && r.next() < 0.9) continue; if (c < 8 && r.next() < 0.7 || b < 6 && r.next() < 0.6 || (round && p < 4 && r.next() < 0.8)) continue;
    return { ...s, pay: Math.round(v) + 40 };
  }
}
export const makeGame = seed => { const r = rng(seed * 4871 + 20), a = r.shuffle(ACTS), n = r.shuffle(NAMES); return [0, 1].map(round => Array.from({ length: SHOWS }, (_, k) => makeShow(r, round, a[round * SHOWS + k], Array.from({ length: 4 }, (_, i) => n[((round * SHOWS + k) * 4 + i) % n.length])))); };
export const stars = lost => lost <= 12 ? 3 : lost <= 45 ? 2 : 1;
