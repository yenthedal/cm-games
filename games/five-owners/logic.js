// Five Owners, One Road: rules only, no screen code.
import { rng } from '../../shared/random.js';
import { LANES, PURSE, SHOW, CHECK, HIT_DIGGER, HIT_OWNER, HIT_ALL, BONUS, OLD_WRONG, OWNERS, BLOCKS } from './data.js';
const N = OWNERS.length, B = BLOCKS.length;

// Where every line really runs, what its drawing says, and who digs in each block.
// Each block has 3 or 4 owners' lines, one to a lane, and each owner has 4 lines.
export function makeRoad(seed, round) {
  const r = rng(seed * 401 + round * 37 + 2);
  for (;;) {
    const has = Array.from({ length: B }, () => []), sizes = r.shuffle([3, 3, 3, 3, 4, 4]); let ok = true; const left = Array(N).fill(4);
    for (let b = 0; b < B && ok; b++) { const pool = r.shuffle([...Array(N).keys()]).sort((x, y) => left[y] - left[x]).filter(o => left[o] > 0); if (pool.length < sizes[b]) { ok = false; break; } const pick = pool.slice(0, sizes[b]); pick.forEach(o => left[o]--); has[b] = pick; }
    if (!ok || left.some(x => x)) continue;
    const digs = Array(N).fill(0), diggers = has.map(h => { const o = r.shuffle([...Array(N).keys()].filter(x => !h.includes(x))).sort((x, y) => digs[x] - digs[y])[0]; digs[o]++; return o; }); if (digs.some(d => !d)) continue;
    const lines = [];
    has.forEach((h, b) => { const lanes = r.shuffle([...Array(LANES).keys()]); h.forEach((o, i) => lines.push({ o, b, lane: lanes[i], drawn: lanes[i], old: false, year: 2009 + r.int(0, 14) })); });
    if (round) for (let o = 0; o < N; o++) for (const l of r.shuffle(lines.filter(x => x.o === o)).slice(0, 2)) { l.old = true; l.year = 1958 + r.int(0, 20); if (r.next() < OLD_WRONG) { const step = r.pick([-2, -1, 1, 2]), d = l.lane + step; l.drawn = d < 0 || d >= LANES ? l.lane - step : d; } }
    return { round, lines: lines.map((l, id) => ({ id, ...l })), diggers };
  }
}
export const HIDE = 0, SHOWN = 1, CHECKED = 2;
export const price = c => c === CHECKED ? CHECK : c === SHOWN ? SHOW : 0;
export const seenLane = (l, c) => c === HIDE ? null : c === CHECKED ? l.lane : l.drawn;
export const newPurses = () => Array(N).fill(PURSE);
export const pay = (road, choices, purses) => purses.map((p, o) => p - road.lines.filter(l => l.o === o).reduce((a, l) => a + price(choices[l.id]), 0));

// The dig in block b: hits any line that really runs in that lane.
export function dig(road, choices, purses, b, lane) {
  const here = road.lines.filter(l => l.b === b), hit = here.find(l => l.lane === lane) ?? null, digger = road.diggers[b], full = here.every(l => seenLane(l, choices[l.id]) === l.lane), p = [...purses];
  if (hit) { p.forEach((_, o) => { p[o] -= o === digger ? HIT_DIGGER : o === hit.o ? HIT_OWNER : HIT_ALL; }); } else if (full) here.forEach(l => { p[l.o] += BONUS; });
  return { purses: p, hit, full: full && !hit, digger, hidden: here.filter(l => choices[l.id] === HIDE).length };
}
export const clear = (road, choices, b) => { const seen = road.lines.filter(l => l.b === b).map(l => seenLane(l, choices[l.id])); return [...Array(LANES).keys()].filter(x => !seen.includes(x)); };

// Owners without a player. They share about as often as the players did last time.
export function others(road, people, seed, trust) { const r = rng(seed * 77 + road.round * 13 + 9), c = {}; for (const l of road.lines) { const open = r.next() < trust, careful = r.next() < 0.5 + trust / 2; if (l.o >= people) c[l.id] = !open ? HIDE : l.old && careful ? CHECKED : SHOWN; } return c; }
export const openness = (road, choices, people) => { const mine = road.lines.filter(l => l.o < people); return mine.filter(l => choices[l.id]).length / mine.length; };
export const nextTrust = open => 0.15 + open * 0.8;

export const sum = a => a.reduce((x, y) => x + y, 0);
// What the group gains in a round if a set of choices is made and diggers pick any lane that looks free (average over those lanes).
export function expected(road, choices) {
  let gain = pay(road, choices, Array(N).fill(0));
  for (let b = 0; b < B; b++) { const lanes = clear(road, choices, b), each = lanes.map(x => dig(road, choices, Array(N).fill(0), b, x).purses); gain = gain.map((g, o) => g + sum(each.map(e => e[o])) / lanes.length); }
  return gain;
}
// The best a group can do: show every line, and check the old drawings first.
export const openChoices = road => Object.fromEntries(road.lines.map(l => [l.id, l.old ? CHECKED : SHOWN]));
export const bestGain = road => sum(expected(road, openChoices(road)));
export const stars = (gain, road) => gain >= bestGain(road) * 0.6 ? 3 : gain >= -8 ? 2 : 1;
