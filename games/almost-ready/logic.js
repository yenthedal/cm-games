// Rules only, no screen code. Four floor patterns, four teams with uncertain speed, three helpers. Exact best by looking back from the last guests.
import { rng } from '../../shared/random.js';
import { TURNS, HELPERS, MISS, PLACES } from './data.js';
export const N = PLACES.length;
export const GAP = [[2, 9], [2, 10]], SUM = [[25, 30], [25, 31]];
// yard: { round, spots [{inner, outer, coat, pace, due, pay, done}], rolls [turn][spot] }   left = layers still to do, a team does pace or pace - 1 in a turn
export const layers = s => s.inner + s.outer * s.coat, open = (s, left) => Math.max(0, left <= s.outer * s.coat ? Math.ceil(left / s.coat) : left - s.outer * s.coat + s.outer);
export const earn = (s, left) => Math.max(0, s.pay - MISS * open(s, left));
export const PLANS = (() => { const l = [], go = (a, r) => { if (a.length === N) return l.push(a); for (let h = 0; h <= r; h++) go([...a, h], r - h); }; go([], HELPERS); return l.sort((a, b) => a.reduce((x, y) => x + y) - b.reduce((x, y) => x + y)); })();
const memo = new WeakMap();
// W[t][left after the helpers have worked] = average coins to come, the teams of turn t still have to work
function tables(y) {
  if (memo.has(y)) return memo.get(y); const D = y.spots.map(s => layers(s) - s.done + 1), M = D.map((_, i) => D.slice(0, i).reduce((a, b) => a * b, 1)), size = D.reduce((a, b) => a * b, 1), W = []; let V = new Float64Array(size);
  for (let t = TURNS - 1; t >= 0; t--) {
    let X = V; for (let i = 0; i < N; i++) { const s = y.spots[i], O = new Float64Array(size); if (t >= s.due) { for (let k = 0; k < size; k++) O[k] = X[k]; } else for (let k = 0; k < size; k++) { const d = Math.floor(k / M[i]) % D[i], a = Math.max(0, d - s.pace), b = Math.max(0, d - s.pace + 1); O[k] = (X[k - (d - a) * M[i]] + X[k - (d - b) * M[i]]) / 2 + (t === s.due - 1 ? (earn(s, a) + earn(s, b)) / 2 : 0); } X = O; }
    W[t] = X; if (t) { V = new Float64Array(size); const live = y.spots.map(s => t < s.due), P = PLANS.filter(p => p.every((h, i) => !h || live[i])); for (let k = 0; k < size; k++) { let b = -1; for (const p of P) { let q = k; for (let i = 0; i < N; i++) if (p[i]) { const d = Math.floor(k / M[i]) % D[i]; q -= Math.min(d, p[i]) * M[i]; } if (X[q] > b) b = X[q]; } V[k] = b; } }
  } const r = { W, M }; memo.set(y, r); return r;
}
export const start = y => y.spots.map(s => layers(s) - s.done);
export const worth = (y, t, left, plan) => { const { W, M } = tables(y); return W[t][left.reduce((k, d, i) => k + (d - (t < y.spots[i].due ? Math.min(d, plan[i]) : 0)) * M[i], 0)]; };
export const best = (y, t, left) => { let b = -1, w = null; for (const p of PLANS) if (p.every((h, i) => !h || (t < y.spots[i].due && left[i] > 0))) { const v = worth(y, t, left, p); if (v > b + 1e-9) { b = v; w = p; } } return w; };
export const loss = (y, t, left, plan) => worth(y, t, left, best(y, t, left)) - worth(y, t, left, plan);
export const turn = (y, t, left, plan) => left.map((d, i) => { const s = y.spots[i]; return t >= s.due ? d : Math.max(0, d - plan[i] - s.pace + (y.rolls[t][i] < 0.5 ? 1 : 0)); });
const give = f => (y, t, left) => { const l = y.spots.map((s, i) => i).filter(i => t < y.spots[i].due && left[i] > 0), p = [0, 0, 0, 0], need = [...left]; for (let h = 0; h < HELPERS; h++) { const o = l.filter(i => need[i] > 0).sort((a, b) => f(y.spots[b], need[b], t) - f(y.spots[a], need[a], t))[0]; if (o === undefined) break; p[o]++; need[o]--; } return p; };
const just = count => (y, t, left) => { const p = [0, 0, 0, 0], l = y.spots.map((s, i) => i).filter(i => t < y.spots[i].due && left[i] > 0).sort((a, b) => y.spots[a].due - y.spots[b].due); let h = HELPERS; for (const i of l) { const s = y.spots[i], miss = Math.ceil(count(s, left[i]) - (s.pace - 0.5) * (s.due - t)), g = Math.max(0, Math.min(h, miss, left[i])); p[i] += g; h -= g; } return p; };
export const HABITS = {
  none: () => [0, 0, 0, 0], open: give((s, n) => n), next: give(s => -s.due), even: (y, t, left) => { const l = y.spots.map((_, i) => i).filter(i => t < y.spots[i].due && left[i] > 0), p = [0, 0, 0, 0]; for (let h = 0; h < Math.min(HELPERS, l.length); h++) p[l[(h + t) % l.length]]++; return p; },
  just: just((s, n) => n), petals: just(open), late: give((s, n, t) => n - (s.pace - 0.5) * (s.due - t)),
};
export function run(y, who) { let left = start(y), lost = 0, coins = 0; for (let t = 0; t < TURNS; t++) { const p = who(y, t, left); lost += loss(y, t, left, p); left = turn(y, t, left, p); y.spots.forEach((s, i) => { if (s.due === t + 1) coins += earn(s, left[i]); }); } return { lost, coins }; }
function makeYard(r, round) {
  for (;;) { const due = r.shuffle([r.int(3, 4), 5, r.int(6, 7), 8]), spots = due.map(d => { const inner = r.pick([5, 6]), outer = inner, coat = round + 1, pace = r.int(1, 3); return { inner, outer, coat, pace, due: d, pay: r.int(8, 26), done: 0 }; }); let ok = true; for (const s of spots) { const all = layers(s), natural = (s.pace - 0.5) * s.due, gap = r.int(...GAP[round]); s.done = Math.max(0, Math.round(all - natural - gap)); if (all - s.done < 5 || s.done > s.inner + 2 || all - s.done > (round ? 17 : 13)) ok = false; } if (!ok) continue;
    const y = { round, spots, rolls: Array.from({ length: TURNS }, () => spots.map(() => r.next())) }, gap = spots.reduce((a, s) => a + layers(s) - s.done - (s.pace - 0.5) * s.due, 0); if (gap < SUM[round][0] || gap > SUM[round][1]) continue; return y; }
}
export const makeGame = seed => { const r = rng(seed * 5737 + 46); return [0, 1].map(k => makeYard(r, k)); };
export const stars = lost => lost <= 5 ? 3 : lost <= 14 ? 2 : 1;
