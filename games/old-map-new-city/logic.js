// Rules only, no screen code. Four papers say where the pipe is. You learn from every street which paper to believe.
import { rng } from '../../shared/random.js';
import { STREETS, SPOTS, DIG, PRIZE, RIGHT, NAMES } from './data.js';
export const P = 4;
const perms = l => l.length < 2 ? [l] : l.flatMap((x, i) => perms([...l.slice(0, i), ...l.slice(i + 1)]).map(r => [x, ...r]));
// what could be true about the papers: right = how often each is right, copy = [copy, original] or null
export const WORLDS = [perms(RIGHT[0]).map(right => ({ right, copy: null })), [0, 1, 2, 3].flatMap(c => [0, 1, 2, 3].filter(o => o > c).flatMap(o => perms(RIGHT[1]).map(r => { const right = [...r]; right.splice(o, 0, null); right[o] = right[c]; return { right, copy: [o, c] }; })))];
export const fresh = round => WORLDS[round].map(() => 1 / WORLDS[round].length);
// chance of what the papers say if the pipe is at spot s
export const says = (w, say, s) => { let p = 1; for (let i = 0; i < P; i++) { if (w.copy && i === w.copy[0]) { if (say[i] !== say[w.copy[1]]) return 0; continue; } p *= say[i] === s ? w.right[i] : (1 - w.right[i]) / (SPOTS - 1); } return p; };
export const where = (round, belief, say) => { const q = Array.from({ length: SPOTS }, (_, s) => WORLDS[round].reduce((a, w, i) => a + belief[i] * says(w, say, s), 0)), t = q.reduce((a, b) => a + b, 0); return q.map(x => x / t); };
export const learn = (round, belief, say, s) => { const q = belief.map((b, i) => b * says(WORLDS[round][i], say, s)), t = q.reduce((a, b) => a + b, 0); return q.map(x => x / t); };
// best from here: holes already dug are out. returns { v, spot } with spot -1 = leave it
export function value(q, dug = []) { const left = q.map((_, i) => i).filter(i => !dug.includes(i)), t = left.reduce((a, i) => a + q[i], 0); if (!left.length || t < 1e-12) return { v: 0, spot: -1 }; const o = left.sort((a, b) => q[b] - q[a]); let v = 0; for (let j = o.length - 1; j >= 0; j--) { const rest = o.slice(j).reduce((a, i) => a + q[i], 0); if (rest < 1e-12) continue; const p = q[o[j]] / rest; v = Math.max(0, p * PRIZE + (1 - p) * v - DIG); } return { v, spot: v > 1e-9 ? o[0] : -1 }; }
export const digValue = (q, dug, s) => { const t = q.reduce((a, x, i) => a + (dug.includes(i) ? 0 : x), 0), p = t < 1e-12 ? 1 : q[s] / t; return p * PRIZE - DIG + (1 - p) * value(q, [...dug, s]).v; };
export const loss = (q, dug, s) => value(q, dug).v - (s < 0 ? 0 : digValue(q, dug, s));
const tally = (h, i) => h.filter(x => x.say[i] === x.at).length, votes = (say, f) => Array.from({ length: SPOTS }, (_, s) => say.reduce((a, x, i) => a + (x === s ? f(i) : 0), 0)), top = (v, dug) => { let b = -1; v.forEach((x, i) => { if (!dug.includes(i) && x > 0 && (b < 0 || x > v[b])) b = i; }); return b; };
export const HABITS = {
  best: (t, q, dug) => value(q, dug).spot, most: (t, q, dug) => top(votes(t.say, () => 1), dug), first: (t, q, dug) => dug.length ? -1 : t.say[0], none: () => -1, all: (t, q, dug) => [0, 1, 2, 3, 4, 5].find(i => !dug.includes(i)) ?? -1,
  score: (t, q, dug, h) => top(votes(t.say, i => (tally(h, i) + 0.5) / (h.length + 1)), dug), once: (t, q, dug, h) => dug.length ? -1 : top(votes(t.say, i => (tally(h, i) + 0.5) / (h.length + 1)), dug),
};
export function run(c, who) { let b = fresh(c.round), lost = 0, coins = 0, holes = 0; const h = []; for (const t of c.streets) { const q = where(c.round, b, t.say), dug = []; for (;;) { const s = who(t, q, dug, h); lost += loss(q, dug, s); if (s < 0) break; coins -= DIG; holes++; dug.push(s); if (s === t.at) { coins += PRIZE; break; } } b = learn(c.round, b, t.say, t.at); h.push(t); } return { lost, coins, holes }; }
export function makeCity(r, round, names) { for (;;) { const world = r.pick(WORLDS[round]), streets = names.map(name => { const at = r.int(0, SPOTS - 1), say = world.right.map(p => r.next() < p ? at : (at + r.int(1, SPOTS - 1)) % SPOTS); if (world.copy) say[world.copy[0]] = say[world.copy[1]]; return { name, at, say }; }), n = world.right.map((_, i) => streets.filter(t => t.say[i] === t.at).length); if (n.some((x, i) => Math.abs(x - world.right[i] * STREETS) > 1.7) || (round && new Set(streets.slice(0, 2).map(t => t.say.join())).size < 2)) continue; return { round, world, streets }; } }
export const makeGame = seed => { const r = rng(seed * 6029 + 55), n = r.shuffle(NAMES); return [0, 1].map(k => makeCity(r, k, n.slice(k * STREETS, (k + 1) * STREETS))); };
export const stars = lost => lost <= 5 ? 3 : lost <= 16 ? 2 : 1;
