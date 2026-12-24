// Rules only, no screen code. Four musicians, pages that change overnight, and you only know what you saw or heard. Exact best by looking ahead.
import { rng } from '../../shared/random.js';
import { NIGHTS, RIDE, CHECK, TICKETS, CHANGE, PLAYS, BAND } from './data.js';
export const N = BAND.length, OLD = 99, FULL = (1 << N) - 1;
// What you know: { a: [nights since the page was surely right, or OLD], free, sure }
// Round 1: each page changes on its own. Round 2: one change for all. free = no change in the last free nights, sure = there was one in the last sure nights (OLD = unknown)
const q = round => 1 - CHANGE[round];
export const know = (round, a, free = 0, sure = OLD) => round ? { a: a.map(x => x === OLD || x >= sure ? OLD : x <= free ? 0 : x), free, sure } : { a, free: 0, sure: OLD };
export const fresh = round => know(round, Array(N).fill(1));
// All possible truths: [bits of old pages, chance]
export function truths(round, k) {
  const r = q(round); if (!round) { let l = [[0, 1]]; k.a.forEach((x, i) => { const p = x === OLD ? 1 : 1 - r ** x; l = l.flatMap(([m, v]) => p === 0 ? [[m, v]] : p === 1 ? [[m | 1 << i, v]] : [[m, v * (1 - p)], [m | 1 << i, v * p]]); }); return l; }
  const must = k.a.reduce((m, x, i) => x === OLD ? m | 1 << i : m, 0), ages = [...new Set(k.a.filter(x => x && x !== OLD))].sort((x, y) => x - y), l = []; let from = k.free; const top = k.sure === OLD ? 0 : r ** (k.sure - k.free); // the last change happened from+1 .. x nights ago
  for (const x of ages) { const p = r ** (from - k.free) - r ** (x - k.free); l.push([must | k.a.reduce((m, y, i) => y !== OLD && y >= x ? m | 1 << i : m, 0), p / (1 - top), from, x]); from = x; } l.push([must, (r ** (from - k.free) - top) / (1 - top), from, k.sure]); return l.filter(t => t[1] > 1e-12);
}
export const chance = (round, k, i) => truths(round, k).reduce((s, [m, p]) => s + (m >> i & 1 ? p : 0), 0);
// You see or hear the pages in the bits see; old = what is really old
export function learn(round, k, see, old) { if (!round) return know(0, k.a.map((x, i) => see >> i & 1 ? old >> i & 1 ? OLD : 0 : x)); let { free, sure } = k; k.a.forEach((x, i) => { if (!(see >> i & 1) || x === OLD || x === 0) return; if (old >> i & 1) sure = Math.min(sure, x); else free = Math.max(free, x); }); return know(1, k.a, free, sure); }
export const send = (round, k, pick) => ({ ...k, a: k.a.map((x, i) => pick >> i & 1 ? 0 : x) });
export const dawn = (round, k) => round ? { a: k.a.map(x => x === OLD ? OLD : x ? x + 1 : 1), free: 0, sure: k.sure === OLD ? OLD : k.sure + 1, was: k.free } : { a: k.a.map(x => x === OLD ? OLD : x + 1), free: 0, sure: OLD };
export const bits = l => l.reduce((m, x, i) => x ? m | 1 << i : m, 0), pay = (t, n, old) => t.plays[n].reduce((s, x, i) => s + (old >> i & 1 ? x : 0), 0), count = m => { let c = 0; for (; m; m &= m - 1) c++; return c; };
// group the truths by what can be seen
const groups = (round, k, see) => { const g = new Map(); for (const [m, p] of truths(round, k)) { const s = m & see, x = g.get(s); if (x) x.p += p; else g.set(s, { p, old: m }); } return [...g.values()]; };
const memo = new WeakMap(), key = (n, k) => n + '|' + k.a.join() + '|' + k.free + '|' + (k.a.some(x => x && x !== OLD) ? k.sure : OLD);
export function clean(round, k) { if (!round) return k; const live = k.a.some(x => x && x !== OLD); return live ? know(1, k.a, k.free, k.sure) : { a: k.a, free: 0, sure: OLD }; }
const later = (t, n, k) => n === NIGHTS - 1 ? 0 : solve(t, n + 1, morning(t.round, k)).v;
// Round 2: pages that are right stay on one common clock overnight
export function morning(round, k) { if (!round) return dawn(0, k); const c = clean(1, k); return { a: c.a.map(x => x === OLD ? OLD : x === 0 ? 1 : x - c.free + 1), free: 0, sure: c.sure === OLD ? OLD : c.sure - c.free + 1 }; }
// average cost of sending pick now, playing, and going on well
export function play(t, n, k, pick) { const s = send(t.round, k, pick), see = bits(t.plays[n]); let v = count(pick) * RIDE; for (const g of groups(t.round, s, see)) v += g.p * (pay(t, n, g.old & see) + later(t, n, learn(t.round, s, see, g.old))); return v; }
export function look(t, n, k) { let v = CHECK; for (const g of groups(t.round, k, FULL)) v += g.p * solve(t, n, clean(t.round, learn(t.round, k, FULL, g.old)), true).v; return v; }
export function solve(t, n, k, looked = false) {
  let m = memo.get(t); if (!m) memo.set(t, m = new Map()); const id = (looked ? 'L' : '') + key(n, k), h = m.get(id); if (h) return h; let v = 1e9, act = 0; const may = bits(k.a.map(x => x !== 0));
  for (let p = 0; p <= FULL; p++) if ((p & ~may) === 0) { const x = play(t, n, k, p); if (x < v - 1e-9) { v = x; act = p; } } if (!looked && k.a.some(x => x && x !== OLD)) { const x = look(t, n, k); if (x < v - 1e-9) { v = x; act = -1; } } const r = { v, act }; m.set(id, r); return r;
}
export const night = (t, n, old) => { const r = t.rolls[n]; return t.round ? (r[0] < CHANGE[1] ? FULL : old) : old | bits(r.map(x => x < CHANGE[0])); };
const uncertain = k => k.a.some(x => x && x !== OLD), aged = (k, d) => bits(k.a.map(x => x >= d));
export const HABITS = {
  best: (t, n, k, l) => solve(t, n, k, l).act, none: () => 0, all: (t, n, k) => bits(t.plays[n]) & bits(k.a), after: (t, n, k) => bits(k.a.map(x => x === OLD)), check: (t, n, k, l) => !l && uncertain(k) ? -1 : bits(k.a.map((x, i) => x === OLD && t.plays[n][i] > RIDE)),
  two: (t, n, k) => aged(k, 2) & bits(t.plays[n]), loud: (t, n, k) => bits(k.a.map((x, i) => chance(t.round, k, i) * t.plays[n][i] > RIDE)),
};
export function run(t, who) {
  let k = fresh(t.round), old = t.first, lost = 0, coins = 0, looks = 0, sent = 0, own = Array(N).fill(1);
  for (let n = 0; n < NIGHTS; n++) { let c = 0, a = who(t, n, k, false, own); if (a < 0) { looks++; lost += look(t, n, k) - solve(t, n, k).v; k = clean(t.round, learn(t.round, k, FULL, old)); own = own.map((_, i) => old >> i & 1 ? OLD : 0); c += CHECK; a = who(t, n, k, true, own); if (a < 0) a = 0; lost += play(t, n, k, a) - solve(t, n, k, true).v; } else lost += play(t, n, k, a) - solve(t, n, k).v; sent += count(a); k = send(t.round, k, a); old &= ~a; own = own.map((x, i) => a >> i & 1 ? 0 : x); c += count(a) * RIDE + pay(t, n, old); const see = bits(t.plays[n]); k = morning(t.round, learn(t.round, k, see, old)); own = own.map((x, i) => (see >> i & 1 ? old >> i & 1 ? OLD : 0 : x)).map(x => x === OLD ? OLD : x + 1); coins += TICKETS - c; old = night(t, n, old); } return { lost, coins, looks, sent };
}
// round 1 habit in round 2: every musician on his own
export const old = t => { const u = { ...t, round: 0 }; return (_, n, k, l, own) => solve(u, n, { a: own, free: 0, sure: OLD }, l).act; };
export const makeGame = seed => { const r = rng(seed * 5503 + 43); return [0, 1].map(round => { for (;;) { const t = { round, plays: Array.from({ length: NIGHTS }, () => Array.from({ length: N }, () => r.next() < PLAYS ? r.int(3, 12) : 0)), rolls: Array.from({ length: NIGHTS }, () => Array.from({ length: N }, () => r.next())), first: 0 }; t.first = night(t, 0, 0); t.rolls[0] = Array.from({ length: N }, () => r.next()); if (t.plays.every(x => x.some(Boolean) && !x.every(Boolean))) return t; } }); };
export const stars = lost => lost <= 4 ? 3 : lost <= 12 ? 2 : 1;
