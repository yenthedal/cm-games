// Rules only, no screen code. Five musicians, two messengers. Pages change overnight. Exact best by looking back from the last evening.
import { rng } from '../../shared/random.js';
import { NIGHTS, BOYS, RIDE as R0, TICKETS, CHANGE as C0, STAMP as S0, PLAYS as P0, BAND } from './data.js';
export const N = BAND.length, OK = 0, OLD = 1, PENCIL = 2, HAS = 3, SIZE = 4 ** N;
// state of a musician: OK right page. OLD needs the new one. PENCIL right page, but a pencil page is waiting. HAS plays from the pencil page, wrong until it is stamped
export const send = s => s === OLD ? OK : s === PENCIL ? HAS : s;
export const wrong = s => s === OLD || s === HAS;
export const pack = a => a.reduce((n, s, i) => n + s * 4 ** i, 0), unpack = n => Array.from({ length: N }, (_, i) => Math.floor(n / 4 ** i) % 4);
export const next = round => round ? [[[OK, 1 - CHANGE], [PENCIL, CHANGE]], [[OLD, 1]], [[OLD, STAMP], [OK, 1 - STAMP]], [[OK, STAMP], [OLD, 1 - STAMP]]] : [[[OK, 1 - CHANGE], [OLD, CHANGE]], [[OLD, 1]], [[PENCIL, 1]], [[HAS, 1]]];
export const PICKS = (() => { const l = [[]]; for (let i = 0; i < N; i++) l.push([i]); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) l.push([i, j]); return l; })();
// tour: { round, plays [night][musician] = loudness or 0, start, rolls [night][musician] }
export const false_ = (t, n, a) => a.reduce((s, x, i) => s + (wrong(x) ? t.plays[n][i] : 0), 0);
export const after = (a, pick) => a.map((s, i) => pick.includes(i) ? send(s) : s);
export const cost = (t, n, a, pick) => pick.length * RIDE + false_(t, n, after(a, pick));
const memo = new WeakMap();
function over(round, V) { const T = next(round); let W = V; for (let i = 0; i < N; i++) { const k = 4 ** i, X = new Float64Array(SIZE); for (let s = 0; s < SIZE; s++) { const d = Math.floor(s / k) % 4; let v = 0; for (const [to, p] of T[d]) v += p * W[s + (to - d) * k]; X[s] = v; } W = X; } return W; }
const STATES = Array.from({ length: SIZE }, (_, s) => unpack(s));
// E[n][state after the evening n was played] = average cost still to come
export function table(t) { if (memo.has(t)) return memo.get(t); const E = Array(NIGHTS); let V = new Float64Array(SIZE); for (let n = NIGHTS - 1; n >= 0; n--) { E[n] = n === NIGHTS - 1 ? new Float64Array(SIZE) : over(t.round, V); if (!n) break; const X = new Float64Array(SIZE); for (let s = 0; s < SIZE; s++) { let b = 1e9; for (const p of PICKS) { const v = value(t, E, n, STATES[s], p); if (v < b) b = v; } X[s] = b; } V = X; } memo.set(t, E); return E; }
const value = (t, E, n, a, pick) => { let c = pick.length * RIDE, k = 0, m = 1; for (let i = 0; i < N; i++, m *= 4) { const s = pick.includes(i) ? send(a[i]) : a[i]; if (s & 1) c += t.plays[n][i]; k += s * m; } return c + E[n][k]; };
export const worth = (t, n, a, pick) => value(t, table(t), n, a, pick);
export const best = (t, n, a) => { let b = 1e9, w = []; for (const p of PICKS) { const v = worth(t, n, a, p); if (v < b - 1e-9) { b = v; w = p; } } return w; };
export const loss = (t, n, a, pick) => worth(t, n, a, pick) - worth(t, n, a, best(t, n, a));
export const night = (t, n, a) => a.map((s, i) => { let r = t.rolls[n][i]; for (const [to, p] of next(t.round)[s]) { if (r < p) return to; r -= p; } return s; });
const loud = (t, n, a, ok) => a.map((s, i) => i).filter(i => ok(a[i], i)).sort((x, y) => t.plays[n][y] - t.plays[n][x]).slice(0, BOYS);
export const HABITS = { gain: (t, n, a) => loud(t, n, a, (s, i) => s === OLD && t.plays[n][i] > RIDE), none: () => [], tonight: (t, n, a) => loud(t, n, a, (s, i) => s === OLD && t.plays[n][i] > 0), newest: (t, n, a) => loud(t, n, a, s => s === OLD || s === PENCIL), stamped: (t, n, a) => loud(t, n, a, s => s === OLD) };
export function run(t, who) { let a = t.start, lost = 0, coins = 0; for (let n = 0; n < NIGHTS; n++) { const p = who(t, n, a); lost += loss(t, n, a, p); coins += TICKETS - cost(t, n, a, p); a = night(t, n, after(a, p)); } return { lost, coins }; }
export const makeGame = seed => { const r = rng(seed * 5503 + 43); return [0, 1].map(round => { for (;;) { const t = { round, plays: Array.from({ length: NIGHTS }, () => Array.from({ length: N }, () => r.next() < PLAYS ? r.int(2, 7) : 0)), start: Array.from({ length: N }, (_, i) => OK), rolls: Array.from({ length: NIGHTS }, () => Array.from({ length: N }, () => r.next())) }; const o = r.shuffle([0, 1, 2, 3, 4]); t.start = t.start.map((_, i) => o[i] < 3 ? OLD : round && o[i] === 3 ? PENCIL : OK); if (t.plays.every(x => x.filter(Boolean).length > 1 && x.filter(Boolean).length < 5) && t.plays[0].every((x, i) => x || o[i] !== 0)) return t; } }); };
export const stars = lost => lost <= 5 ? 3 : lost <= 14 ? 2 : 1;
