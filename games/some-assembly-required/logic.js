// Rules only, no screen code. Boxes on a grid, a screw between neighbours. Fixed at home or in the flat. Boxes joined at home become one piece.
import { rng } from '../../shared/random.js';
import { JOBS, HOME, STAIRS, WRONG, ODDS, THINGS } from './data.js';
// job: cells [{x, y, w}], joints [{a, b, cost, wavy, roll}], limit
export function pieces(job, on) { const id = job.cells.map((_, i) => i), find = i => { while (id[i] !== i) i = id[i]; return i; }; job.joints.forEach((j, k) => { if (on[k]) id[find(j.a)] = find(j.b); }); const root = id.map((_, i) => find(i)), m = new Map(); root.forEach((r, i) => { if (!m.has(r)) m.set(r, { cells: [], w: 0 }); const p = m.get(r); p.cells.push(i); p.w += job.cells[i].w; }); return [...m.values()]; }
export const fits = (job, on) => pieces(job, on).every(p => p.w <= job.limit);
// What a screw costs on average
export const screw = (j, home) => home ? HOME + (j.wavy ? ODDS * (j.cost + WRONG) : 0) : j.cost;
export const mean = (job, on) => job.joints.reduce((s, j, k) => s + screw(j, on[k]), 0) + STAIRS * pieces(job, on).length;
// What it really costs
export function bill(job, on) { const home = on.filter(Boolean).length * HOME, stairs = STAIRS * pieces(job, on).length, flat = job.joints.reduce((s, j, k) => s + (on[k] ? 0 : j.cost), 0), bad = job.joints.filter((j, k) => on[k] && j.wavy && j.roll < ODDS), bent = bad.reduce((s, j) => s + j.cost + WRONG, 0); return { home, stairs, flat, bent, bad: bad.length, total: home + stairs + flat + bent }; }
const memo = new WeakMap(), bits = (m, n) => Array.from({ length: n }, (_, k) => m >> k & 1);
export function best(job) {
  if (memo.has(job)) return memo.get(job); const n = job.joints.length, c = job.cells.length, A = job.joints.map(j => j.a), B = job.joints.map(j => j.b), gain = job.joints.map(j => screw(j, 0) - screw(j, 1)), id = new Int8Array(c), w = new Int16Array(c); let top = -1e9, at = 0;
  for (let m = 0; m < 1 << n; m++) { let g = 0; for (let i = 0; i < c; i++) { id[i] = i; w[i] = job.cells[i].w; } let ok = true; for (let k = 0; k < n && ok; k++) if (m >> k & 1) { g += gain[k]; let a = A[k], b = B[k]; while (id[a] !== a) a = id[a]; while (id[b] !== b) b = id[b]; if (a !== b) { id[a] = b; w[b] += w[a]; g += STAIRS; ok = w[b] <= job.limit; } } if (ok && g > top + 1e-9) { top = g; at = m; } }
  const r = bits(at, n); memo.set(job, r); return r;
}
export const loss = (job, on) => mean(job, on) - mean(job, best(job));
// Habits. none: all in the flat. all: fixes whatever still fits, left to right. greedy: the dearest screws first
const add = (job, order, skip = () => false) => { const on = job.joints.map(() => 0); order.forEach(k => { if (skip(job.joints[k])) return; on[k] = 1; if (!fits(job, on)) on[k] = 0; }); return on; };
const idx = job => job.joints.map((_, k) => k);
export const HABITS = { none: job => idx(job).map(() => 0), all: job => add(job, idx(job)), greedy: job => add(job, idx(job).sort((a, b) => job.joints[b].cost - job.joints[a].cost)), old: job => best({ ...job, joints: job.joints.map(j => ({ ...j, wavy: false })) }), careful: job => add(job, idx(job).sort((a, b) => job.joints[b].cost - job.joints[a].cost), j => j.wavy) };
export function makeJob(r, round, name) {
  for (;;) {
    const gone = r.shuffle([0, 1, 2, 3, 5, 6, 7, 8]).slice(0, r.int(0, 2)), spots = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(i => !gone.includes(i)), cells = spots.map(i => ({ x: i % 3, y: Math.floor(i / 3), w: r.int(1, 6) })), joints = [];
    cells.forEach((p, a) => cells.forEach((q, b) => { if ((q.x === p.x + 1 && q.y === p.y) || (q.x === p.x && q.y === p.y + 1)) joints.push({ a, b, cost: r.int(2, 8), wavy: false, roll: r.next() }); })); const base = { round, name, cells, joints, limit: r.int(9, 13) };
    if (round) r.shuffle(idx(base)).slice(0, r.int(3, 5)).forEach(k => { joints[k].wavy = true; }); if (pieces(base, joints.map(() => 1)).length > 1 || cells.reduce((s, q) => s + q.w, 0) < base.limit * 1.8) continue;
    if (loss(base, HABITS.greedy(base)) < 2 || loss(base, HABITS.all(base)) < 3 || (round && loss(base, HABITS.old(base)) < 2.5)) continue; return { ...base, pay: Math.round(mean(base, best(base))) + 20 };
  }
}
export const makeGame = seed => { const r = rng(seed * 5227 + 34), t = r.shuffle(THINGS); return [0, 1].map(k => Array.from({ length: JOBS }, (_, i) => makeJob(r, k, t[k * JOBS + i]))); };
export const stars = lost => lost <= 10 ? 3 : lost <= 30 ? 2 : 1;
