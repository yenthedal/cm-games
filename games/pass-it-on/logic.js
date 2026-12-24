// Rules only, no screen code. Write a telegram, three clerks spoil it in a known way. Exact best over all patterns of words.
import { rng } from '../../shared/random.js';
import { WIRES, SLOTS, WORD, WORTH, CLERKS, WIRES_LIST } from './data.js';
export const STOP = -1;
export const DO = {
  first: l => l.slice(1), last: l => l.slice(0, -1), second: l => l.filter((_, i) => i !== 1), third: l => l.filter((_, i) => i !== 2), fourth: l => l.filter((_, i) => i !== 3 && i !== 7), six: l => l.slice(0, 6),
  twins: l => l.filter((x, i) => !i || x !== l[i - 1]), back: l => [...l].reverse(), swap: l => l.length < 2 ? l : [l.at(-1), ...l.slice(1, -1), l[0]],
};
// wire: { round, name, words, worth [5], desks [[clerk] or [clerk, clerk]], roll, pay }
export const teams = w => { const i = w.desks.findIndex(d => d.length > 1); return i < 0 ? [w.desks.map(d => d[0])] : w.desks[i].map(c => w.desks.map((d, j) => j === i ? c : d[0])); };
export const today = w => { const t = teams(w); return t[Math.min(t.length - 1, Math.floor(w.roll * t.length))]; };
export const pass = (l, clerks) => clerks.reduce((x, c) => DO[c](x), l);
export const got = (w, l) => [...new Set(l.filter(x => x !== STOP))].reduce((s, x) => s + w.worth[x], 0);
export const mean = (w, l) => { const t = teams(w); return t.reduce((s, c) => s + got(w, pass(l, c)), 0) / t.length - l.length * WORD; };
export const real = (w, l) => got(w, pass(l, today(w))) - l.length * WORD;
const memo = new WeakMap();
// All patterns: letters 0,1,2.. in order of first use, STOP anywhere. The letter that arrives most often gets the dearest word
export function best(w) {
  if (memo.has(w)) return memo.get(w); const t = teams(w), rank = w.worth.map((v, i) => i).sort((a, b) => w.worth[b] - w.worth[a]), l = []; let v = 0, b = [];
  const total = w.worth.reduce((a, x) => a + x, 0), check = used => { const hit = Array(used).fill(0); for (const c of t) { let m = 0; for (const x of pass(l, c)) if (x !== STOP && !(m >> x & 1)) { m |= 1 << x; hit[x]++; } } const o = hit.map((_, i) => i).sort((x, y) => hit[y] - hit[x]); let s = -l.length * WORD; o.forEach((x, i) => { s += hit[x] / t.length * w.worth[rank[i]]; }); if (s > v + 1e-9) { v = s; const m = []; o.forEach((x, i) => { m[x] = rank[i]; }); b = l.map(x => x === STOP ? STOP : m[x]); } };
  const go = (used, n) => { if (l.length === n) return check(used); for (let x = -1; x <= Math.min(used, w.worth.length - 1); x++) { l.push(x); go(Math.max(used, x + 1), n); l.pop(); } };
  for (let n = 1; n <= SLOTS && total - n * WORD > v; n++) go(0, n);
  const r = { v, l: b }; memo.set(w, r); return r;
}
export const loss = (w, l) => best(w).v - mean(w, l);
const five = [0, 1, 2, 3, 4];
export const HABITS = { nothing: () => [], plain: () => five, two: () => [0, 1], stops: () => [STOP, 0, 1, 2, 3, 4, STOP], twice: () => [0, 1, 2, 3, 0, 1, 2, 3], old: w => best({ ...w, desks: w.desks.map(d => [d[0]]) }).l };
const KINDS = Object.keys(CLERKS);
export function makeWire(r, round, [name, words]) { for (;;) { const c = r.shuffle(KINDS), desks = [[c[0]], [c[1]], [c[2]]]; if (round) desks[r.int(0, 2)].push(c[3]); const worth = five.map(() => r.int(...WORTH)).sort((a, b) => b - a), w = { round, name, words, worth, desks, roll: r.next(), pay: 0 }; if (new Set(worth).size < 5 || ['plain', 'stops', 'twice'].some(h => loss(w, HABITS[h]()) < 4) || (round && loss(w, HABITS.old(w)) < 2)) continue; return w; } }
export const makeGame = seed => { const r = rng(seed * 5623 + 44), n = r.shuffle(WIRES_LIST); return [0, 1].map(k => Array.from({ length: WIRES }, (_, i) => makeWire(r, k, n[k * WIRES + i]))); };
export const stars = lost => lost <= 12 ? 3 : lost <= 40 ? 2 : 1;
