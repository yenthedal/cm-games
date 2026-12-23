// Any Minute Now rules. Pure functions, no screen code.
import { PLACES, COUNT, RIGHT, WRONG, INKS, FUSE, STARS, KINDS } from './data.js';
import { rng } from '../../shared/random.js';

const byLevel = n => Object.keys(PLACES).filter(id => PLACES[id].level === n);
// Which 9 places are bad in each round, in the order they will happen (easy ones first).
export function makeDays(seed) {
  const r = rng(3500 + Number(seed)), one = [], two = [];
  for (const n of [1, 2, 3]) {
    const all = r.shuffle(byLevel(n)), first = all.slice(0, 3), rest = all.slice(3);
    one.push(...first); two.push(...r.shuffle([...rest.slice(0, 2), r.pick(first)]));
  }
  return [one, two];
}
export const newRound = (bad, round) => ({ round, bad, state: {}, circles: [], points: 0, ink: INKS, over: false });
export const fuse = (round, i) => FUSE[round].first + FUSE[round].every * i;
export const left = s => s.bad.filter(id => !s.state[id]);
const settle = s => ({ ...s, over: left(s).length === 0 || s.ink === 0 });

// Circles a place in the drawing. `spots` gives each place its centre and size; `extra` widens them for small screens.
export function circle(s, x, y, spots, extra = 0) {
  if (s.over || s.ink === 0) return { s, id: null, good: false, used: false };
  let id = null, near = Infinity;
  for (const [k, p] of Object.entries(spots)) { const d = Math.hypot(x - p.at[0], y - p.at[1]) / (p.r + extra); if (d <= 1 && d < near) { near = d; id = k; } }
  if (id && s.state[id]) return { s, id, good: false, used: false }; // already settled: free
  const good = !!id && s.bad.includes(id);
  const n = { ...s, ink: s.ink - 1, points: Math.max(0, s.points + (good ? RIGHT : -WRONG)), circles: [...s.circles, { x, y, good }] };
  if (good) n.state = { ...s.state, [id]: 'found' };
  return { s: settle(n), id, good, used: true };
}
// The places whose time has come, `t` seconds into the round.
export function happen(s, t) {
  const due = s.bad.filter((id, i) => !s.state[id] && t >= fuse(s.round, i));
  return due.length ? { s: settle({ ...s, state: { ...s.state, ...Object.fromEntries(due.map(id => [id, 'missed'])) } }), due } : { s, due };
}
export const finish = s => ({ ...s, over: true, state: { ...Object.fromEntries(s.bad.map(id => [id, 'missed'])), ...s.state } });
export const stars = p => p >= STARS[0] ? 3 : p >= STARS[1] ? 2 : 1;
export const best = COUNT * RIGHT;
// Found and total for each kind, over all rounds
export function tally(rounds) {
  return Object.entries(KINDS).map(([k, v]) => { const all = rounds.flatMap(s => s.bad.filter(id => PLACES[id].kind === k).map(id => s.state[id])); return { kind: k, name: v.name, total: all.length, found: all.filter(x => x === 'found').length }; });
}
