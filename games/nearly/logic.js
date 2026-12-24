// Rules only, no screen code. Four near misses, three middle causes, two deep causes. A question shows one arrow. A repair stops everything above it.
import { rng } from '../../shared/random.js';
import { CASES, ASK, HOLD, NEAR, MIDDLE, ROOT, NIGHTS } from './data.js';
export const TOP = 4, MID = 3, DEEP = 2;
// case: near [{id, harm, patch}], mid [{id, fix}], deep [{id, fix}], up: true middle of each near miss, down: true deep cause of each middle
// known: up / down with -1 for not asked. A middle is open when some near miss points to it, a deep cause when an open middle points to it
export const start = () => ({ up: [-1, -1, -1, -1], down: [-1, -1, -1] });
export const seen = k => ({ mid: [0, 1, 2].map(m => k.up.includes(m)), deep: [0, 1].map(d => k.down.includes(d)) });
export const ask = (c, k, row, i) => row ? { ...k, down: k.down.map((v, j) => j === i ? c.down[i] : v) } : { ...k, up: k.up.map((v, j) => j === i ? c.up[i] : v) };
export const canAsk = (k, row, i) => row ? k.up.includes(i) && k.down[i] < 0 : k.up[i] < 0;
// Average cost of the repairs in set (bits: middle 0-2, deep 3-4) with the best patches, from what is known
const w = new WeakMap(), info = c => { let i = w.get(c); if (!i) { const f = [...c.mid.map(x => x.fix), ...c.deep.map(x => x.fix)]; w.set(c, i = { fix: Array.from({ length: 32 }, (_, s) => f.reduce((a, x, b) => a + (s >> b & 1 ? x : 0), 0)), harm: c.near.map(n => n.harm), patch: c.near.map(n => n.patch), fall: 1 - HOLD[c.round] }); } return i; };
function after(c, k, set) {
  const f = info(c); let s = f.fix[set], p0 = 0, p1 = 0, p2 = 0; const both = ((set >> 3 & 1) + (set >> 4 & 1)) / DEEP, stop = m => set >> m & 1 ? 1 : k.down[m] >= 0 ? set >> (MID + k.down[m]) & 1 : both; p0 = stop(0); p1 = stop(1); p2 = stop(2); const mean = (p0 + p1 + p2) / MID;
  for (let i = 0; i < TOP; i++) { const u = k.up[i], h = f.harm[i] * (1 - (u < 0 ? mean : u === 0 ? p0 : u === 1 ? p1 : p2)); s += Math.min(h, f.patch[i] + h * f.fall); } return s;
}
const SETS = Array.from({ length: 32 }, (_, open) => Array.from({ length: 32 }, (_, s) => s).filter(s => (s & ~open) === 0));
const allowed = k => { let o = 0; for (let i = 0; i < TOP; i++) if (k.up[i] >= 0) o |= 1 << k.up[i]; for (let m = 0; m < MID; m++) if (k.down[m] >= 0) o |= 8 << k.down[m]; return SETS[o]; };
const memo = new WeakMap(), key = k => { let n = 0; for (const u of k.up) n = n * 4 + u + 1; for (const d of k.down) n = n * 3 + d + 1; return n; };
// Lowest average cost from here: stop and repair, or ask one more question
export function value(c, k) {
  let m = memo.get(c); if (!m) memo.set(c, m = []); const q = key(k); if (m[q]) return m[q]; let v = 1e9, plan = null; for (const s of allowed(k)) { const x = after(c, k, s); if (x < v - 1e-9) { v = x; plan = { stop: s }; } }
  if (v > ASK) for (const row of [0, 1]) for (let i = 0; i < (row ? MID : TOP); i++) if (canAsk(k, row, i)) { const x = askCost(c, k, row, i); if (x < v - 1e-9) { v = x; plan = { row, i }; } } return m[q] = { v, plan };
}
export function askCost(c, k, row, i) { const n = row ? DEEP : MID; let s = ASK; for (let t = 0; t < n; t++) s += value(c, row ? { ...k, down: k.down.map((v, j) => j === i ? t : v) } : { ...k, up: k.up.map((v, j) => j === i ? t : v) }).v / n; return s; }
// A finished plan: fix = {near: [..bool], mid: [...], deep: [...]}
export function planCost(c, k, fix) { let s = 0; c.mid.forEach((x, m) => { if (fix.mid[m]) s += x.fix; }); c.deep.forEach((x, d) => { if (fix.deep[d]) s += x.fix; }); const p = [0, 1, 2].map(m => fix.mid[m] ? 1 : k.down[m] >= 0 ? +fix.deep[k.down[m]] : (+fix.deep[0] + +fix.deep[1]) / DEEP); c.near.forEach((n, i) => { const go = k.up[i] >= 0 ? 1 - p[k.up[i]] : 1 - (p[0] + p[1] + p[2]) / MID; s += fix.near[i] ? n.patch + n.harm * go * (1 - HOLD[c.round]) : n.harm * go; }); return s; }
export const bestFix = (c, k) => { let b = 0, v = 1e9; for (const s of allowed(k)) { const x = after(c, k, s); if (x < v - 1e-9) { v = x; b = s; } } const mid = [0, 1, 2].map(m => !!(b >> m & 1)), deep = [0, 1].map(d => !!(b >> (MID + d) & 1)), fix = { near: [false, false, false, false], mid, deep }; c.near.forEach((_, i) => { const on = { ...fix, near: fix.near.map((x, j) => x || j === i) }; if (planCost(c, k, on) < planCost(c, k, fix) - 1e-9) fix.near = on.near; }); return fix; };
export const askLoss = (c, k, row, i) => askCost(c, k, row, i) - value(c, k).v, stopLoss = (c, k, fix) => planCost(c, k, fix) - value(c, k).v;
// What really happens the next evening
export const again = (c, fix) => c.near.map((n, i) => !fix.mid[c.up[i]] && !fix.deep[c.down[c.up[i]]] && (!fix.near[i] || n.roll >= HOLD[c.round]));
export const spent = (c, fix) => c.near.reduce((s, n, i) => s + (fix.near[i] ? n.patch : 0), 0) + c.mid.reduce((s, x, m) => s + (fix.mid[m] ? x.fix : 0), 0) + c.deep.reduce((s, x, d) => s + (fix.deep[d] ? x.fix : 0), 0);
export const bill = (c, fix, asked) => asked * ASK + spent(c, fix) + again(c, fix).reduce((s, x, i) => s + (x ? c.near[i].harm : 0), 0);
// Play a case with a rule: who(c, k) gives {row, i} or {fix}
export function run(c, who) { let k = start(), lost = 0, asked = 0; for (;;) { const a = who(c, k); if (a.fix) return { lost: lost + stopLoss(c, k, a.fix), asked, fix: a.fix, cost: bill(c, a.fix, asked) }; lost += askLoss(c, k, a.row, a.i); k = ask(c, k, a.row, a.i); asked++; } }
export const best = (c, k) => { const p = value(c, k).plan; return p.stop === undefined ? p : { fix: bestFix(c, k) }; };
const none = { near: [false, false, false, false], mid: [false, false, false], deep: [false, false] }, first = (c, k, rows) => { for (const r of rows) for (let i = 0; i < (r ? MID : TOP); i++) if (canAsk(k, r, i)) return { row: r, i }; return { fix: bestFix(c, k) }; };
export const HABITS = { patch: () => ({ fix: { ...none, near: [true, true, true, true] } }), nothing: () => ({ fix: none }), one: (c, k) => k.up.every(v => v < 0) ? { row: 0, i: 0 } : { fix: bestFix(c, k) }, shallow: (c, k) => first(c, k, [0]), all: (c, k) => first(c, k, [0, 1]), old: (c, k) => k.up.every(v => v >= 0) ? { fix: { ...bestFix({ ...c, round: 0 }, k) } } : first(c, k, [0]) };
export function makeCase(r, round, name, ids) {
  for (;;) { const c = { round, name, near: ids.near.map(id => ({ id, harm: r.int(13, 24), patch: r.int(round ? 5 : 7, round ? 8 : 11), roll: r.next() })), mid: ids.mid.map(id => ({ id, fix: r.int(9, 17) })), deep: ids.deep.map(id => ({ id, fix: r.int(11, 20) })), up: Array.from({ length: TOP }, () => r.int(0, MID - 1)), down: Array.from({ length: MID }, () => r.int(0, DEEP - 1)) }; if (value(c, start()).plan.stop !== undefined || run(c, HABITS.patch).lost < 4) continue; return { ...c, pay: Math.round(value(c, start()).v) + 25 }; }
}
export const makeGame = seed => { const r = rng(seed * 5303 + 37), n = r.shuffle(Object.keys(NEAR)), t = r.shuffle(NIGHTS), pick = (l, k, m, i) => Array.from({ length: k }, (_, j) => l[(i * m + j) % l.length]), M = r.shuffle(Object.keys(MIDDLE)), D = r.shuffle(Object.keys(ROOT)); return [0, 1].map(k => Array.from({ length: CASES }, (_, i) => { const j = k * CASES + i; return makeCase(r, k, t[j], { near: pick(n, TOP, TOP, j), mid: pick(M, MID, MID, j), deep: pick(D, DEEP, DEEP, j) }); })); };
export const stars = lost => lost <= 8 ? 3 : lost <= 25 ? 2 : 1;
