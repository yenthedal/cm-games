// Rules only, no screen code. Take a building apart from the end to the start. A new crew costs, and in round 2 the crane is rented from its first part to its last.
import { rng } from '../../shared/random.js';
import { TAPES, CHANGE, RENT, COLS, ROWS, TAPES_NAMES } from './data.js';
// tape: { round, name, parts [{x, y, w, crew, hang}], first [bits of parts that have to go before], cranes, pay }   y = 0 is the ground
const over = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w;
export function link(parts) { return parts.map((p, i) => parts.reduce((m, q, j) => i === j || !over(p, q) ? m : !p.hang && !q.hang && q.y === p.y + 1 ? m | 1 << j : q.hang && q.y === p.y - 1 ? m | 1 << j : m, 0)); }
export const tapeOf = (round, name, parts) => ({ round, name, parts, first: link(parts), cranes: parts.reduce((m, p, i) => p.crew ? m : m | 1 << i, 0) });
export const free = (t, gone, i) => !(gone >> i & 1) && (t.first[i] & ~gone) === 0;
export const blockers = (t, gone, i) => t.parts.map((_, j) => j).filter(j => t.first[i] >> j & 1 && !(gone >> j & 1));
// Price of the next step
export const step = (t, gone, last, i) => (t.parts[i].crew === last ? 0 : CHANGE) + (t.round && (t.parts[i].crew === 0 || ((gone & t.cranes) !== 0 && (gone & t.cranes) !== t.cranes)) ? RENT : 0);
export function cost(t, order) { let g = 0, last = -1, s = 0; for (const i of order) { s += step(t, g, last, i); g |= 1 << i; last = t.parts[i].crew; } return s; }
export const legal = (t, order) => { let g = 0; for (const i of order) { if (!free(t, g, i)) return false; g |= 1 << i; } return true; };
const memo = new WeakMap();
export function rest(t, gone = 0, last = -1) {
  let m = memo.get(t); if (!m) memo.set(t, m = new Map()); if (gone === (1 << t.parts.length) - 1) return { v: 0, i: -1 }; const k = gone * 5 + last + 1, h = m.get(k); if (h) return h; let v = 1e9, b = -1;
  for (let i = 0; i < t.parts.length; i++) if (free(t, gone, i)) { const x = step(t, gone, last, i) + rest(t, gone | 1 << i, t.parts[i].crew).v; if (x < v) { v = x; b = i; } } const r = { v, i: b }; m.set(k, r); return r;
}
export const finish = (t, order, pick) => { const o = [...order]; let g = o.reduce((m, i) => m | 1 << i, 0), last = o.length ? t.parts[o.at(-1)].crew : -1; while (o.length < t.parts.length) { const i = pick(t, g, last); o.push(i); g |= 1 << i; last = t.parts[i].crew; } return o; };
export const best = t => finish(t, [], (q, g, l) => rest(q, g, l).i);
export const loss = (t, order) => cost(t, order) - rest(t).v;
const frees = (t, g) => t.parts.map((_, i) => i).filter(i => free(t, g, i)), chain = (t, g, c) => { let n = 0; for (;;) { const i = frees(t, g).find(j => t.parts[j].crew === c); if (i === undefined) return n; g |= 1 << i; n++; } };
export const HABITS = {
  top: t => finish(t, [], (q, g) => frees(q, g).sort((a, b) => q.parts[b].y - q.parts[a].y || q.parts[a].x - q.parts[b].x)[0]), left: t => finish(t, [], (q, g) => frees(q, g).sort((a, b) => q.parts[a].x - q.parts[b].x || q.parts[b].y - q.parts[a].y)[0]),
  greedy: t => finish(t, [], (q, g, l) => { const f = frees(q, g), s = f.find(i => q.parts[i].crew === l); if (s !== undefined) return s; const n = [0, 1, 2, 3].map(c => chain(q, g, c)), c = n.indexOf(Math.max(...n)); return f.find(i => q.parts[i].crew === c); }), old: t => finish(t, [], (() => { const u = { ...t, round: 0 }; return (q, g, l) => rest(u, g, l).i; })()),
};
function makeTape(r, round, name) {
  for (;;) {
    const parts = []; let below = Array(COLS).fill(true);
    for (let y = 0; y < ROWS; y++) { const row = Array(COLS).fill(false); for (let x = 0; x < COLS;) { const w = x < COLS - 1 && r.next() < 0.42 ? 2 : 1, ok = below[x] && (w === 1 || below[x + 1] || (y && r.next() < 0.75)) || (w === 2 && below[x + 1] && r.next() < 0.75); if (ok && r.next() < (y ? 0.9 - y * 0.09 : 1.100)) { parts.push({ x, y, w, crew: r.int(0, 3), hang: false }); for (let j = 0; j < w; j++) row[x + j] = true; x += w; } else x++; } below = row; }
    for (const p of [...parts]) if (p.y && !p.hang) for (let j = 0; j < p.w; j++) if (!parts.some(q => q.y === p.y - 1 && over(q, { x: p.x + j, w: 1 })) && r.next() < 0.8) parts.push({ x: p.x + j, y: p.y - 1, w: 1, crew: r.int(1, 3), hang: true });
    if (parts.length < 12 || parts.length > 14 || new Set(parts.map(p => p.crew)).size < 4 || !parts.some(p => p.y === ROWS - 1) || parts.filter(p => p.crew === 0).length < 2) continue;
    const t = tapeOf(round, name, parts); if (!legal(t, HABITS.top(t)) || loss(t, HABITS.greedy(t)) < 4 || (round && loss(t, HABITS.old(t)) < 4)) continue; t.pay = rest(t).v + 20; return t;
  }
}
export const makeGame = seed => { const r = rng(seed * 5407 + 42), n = r.shuffle(TAPES_NAMES); return [0, 1].map(k => Array.from({ length: TAPES }, (_, i) => makeTape(r, k, n[k * TAPES + i]))); };
export const stars = lost => lost <= 8 ? 3 : lost <= 26 ? 2 : 1;
