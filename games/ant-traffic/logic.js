// Rules only, no screen code. Leaves wait in three chambers in a row. You decide only how many may come in.
import { rng } from '../../shared/random.js';
import { TURNS, MAX, FULL, CROWD, LEAF, WAIT, STONE, LONG } from './data.js';
// stone: 0 none. Else 1 + chamber * 4 + kind, kind 0: falls next turn, 1..LONG: turns left
export const stoneAt = s => s ? { room: (s - 1) >> 2, left: (s - 1) & 3 } : null;
export const nextStone = (s, roll, where) => { if (!s) return roll < STONE ? 1 + where * 4 : 0; const { room, left } = stoneAt(s); return left === 0 ? 1 + room * 4 + LONG : left === 1 ? 0 : s - 1; };
// How many leaves a chamber can move. slow: one less this turn
export const rate = (base, q, slow, room, s) => { const x = stoneAt(s); if (x && x.room === room && x.left) return 1; return Math.max(1, base - (slow ? 1 : 0) - (q > CROWD ? 1 : 0)); };
// One turn: last chamber first, so a leaf moves one chamber at most. New leaves come in last
export function turn(base, q, call, slow, s) { const go = q.map((n, i) => Math.min(n, rate(base[i], n, slow[i], i, s))), out = go[2], left = q.map((n, i) => n - go[i]), wait = left[0] + left[1] + left[2], n = [left[0] + call, left[1] + go[0], left[2] + go[1]], lost = n.reduce((a, x) => a + Math.max(0, x - FULL), 0); return { q: n.map(x => Math.min(FULL, x)), go, out, wait, lost, coins: out * LEAF - WAIT * (wait + lost) }; }
const N = FULL + 1, K = N ** 3, ix = q => q[0] * N * N + q[1] * N + q[2], STATES = 13;
// Best average coins from every state, backwards. tables[t][stone][queue]
export function solve(g) {
  if (g.table) return g.table; const S = g.round ? STATES : 1, V = Array.from({ length: TURNS + 1 }, () => Array.from({ length: S }, () => new Float64Array(K)));
  for (let t = TURNS - 1; t >= 0; t--) {
    // E[s]: next turn's table, averaged over what stones do after this turn
    const E = Array.from({ length: S }, (_, s) => { if (!g.round) return V[t + 1][0]; if (s) return V[t + 1][nextStone(s, 1, 0)]; const m = new Float64Array(K); for (let i = 0; i < K; i++) m[i] = (1 - STONE) * V[t + 1][0][i] + STONE / 3 * (V[t + 1][1][i] + V[t + 1][5][i] + V[t + 1][9][i]); return m; });
    for (let s = 0; s < S; s++) for (let i = 0; i < K; i++) { const q = [Math.floor(i / 100), Math.floor(i / 10) % 10, i % 10]; V[t][s][i] = Math.max(...options(g, q, s, E[s])); }
    g.E ??= []; g.E[t] = E;
  }
  Object.defineProperty(g, 'table', { value: V, enumerable: false }); const e = g.E; delete g.E; Object.defineProperty(g, 'E', { value: e, enumerable: false }); return V;
}
// Average result for each number of leaves called
function options(g, q, s, E) {
  const v = new Float64Array(MAX + 1);
  for (let m = 0; m < 8; m++) { const p0 = Math.min(q[0], rate(g.base[0], q[0], m & 1, 0, s)), p1 = Math.min(q[1], rate(g.base[1], q[1], m & 2, 1, s)), p2 = Math.min(q[2], rate(g.base[2], q[2], m & 4, 2, s)), l0 = q[0] - p0, b = q[1] - p1 + p0, c = q[2] - p2 + p1, over = Math.max(0, b - FULL) + Math.max(0, c - FULL), k = Math.min(FULL, b) * N + Math.min(FULL, c), base = p2 * LEAF - WAIT * (l0 + q[1] - p1 + q[2] - p2 + over); for (let n = 0; n <= MAX; n++) { const a = l0 + n; v[n] += (base - WAIT * Math.max(0, a - FULL) + E[Math.min(FULL, a) * N * N + k]) / 8; } }
  return v;
}
export const values = (g, t, q, s) => { solve(g); return [...options(g, q, s, g.E[t][s])]; };
export const best = (g, t, q, s) => { const v = values(g, t, q, s), m = Math.max(...v); return v.findIndex(x => x > m - 1e-9); };
export const loss = (g, t, q, s, n) => { const v = values(g, t, q, s); return Math.max(...v) - v[n]; };
export const start = () => ({ q: [0, 0, 0], s: 0, out: 0, coins: 0 });
export const real = (g, t, st, n) => { const r = turn(g.base, st.q, n, g.slow[t], st.s); return { ...r, s: g.round ? nextStone(st.s, g.roll[t], g.where[t]) : 0 }; };
export function run(g, who) { let st = start(), lost = 0, coins = 0; const ns = []; for (let t = 0; t < TURNS; t++) { const n = who(g, t, st.q, st.s, st.out); lost += loss(g, t, st.q, st.s, n); const r = real(g, t, st, n); coins += r.coins; ns.push(n); st = { q: r.q, s: r.s, out: r.out }; } return { coins, lost, ns }; }
const low = g => Math.min(...g.base);
export const HABITS = { push: () => MAX, gate: g => g.base[0], steady: (g, t) => t > TURNS - 3 ? 0 : low(g), pull: (g, t, q, s, out) => t > TURNS - 4 ? 0 : t < 3 ? low(g) : Math.min(MAX, Math.max(0, 3 * low(g) - q[0] - q[1] - q[2])), shy: (g, t) => t > TURNS - 3 ? 0 : 1 };
export function makeRound(r, round) {
  for (;;) { const base = r.shuffle([r.int(3, 4), r.int(4, 6), r.int(5, 7)]), g = { round, base, slow: Array.from({ length: TURNS }, () => [0, 1, 2].map(() => r.next() < 0.5)), roll: Array.from({ length: TURNS }, () => r.next()), where: Array.from({ length: TURNS }, () => r.int(0, 2)) }; if (base[0] === Math.min(...base) || base.filter(b => b === Math.min(...base)).length > 1) continue; if (round) { let s = 0, n = 0; for (let t = 0; t < TURNS - 2; t++) { const x = nextStone(s, g.roll[t], g.where[t]); if (x && !s) n++; s = x; } if (n < 1 || n > 2 || g.roll[0] < STONE) continue; } return g; }
}
export const makeGame = seed => { const r = rng(seed * 5147 + 32); return [0, 1].map(k => makeRound(r, k)); };
export const stars = lost => lost <= 10 ? 3 : lost <= 30 ? 2 : 1;
