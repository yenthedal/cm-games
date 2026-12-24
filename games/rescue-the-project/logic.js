// Rules only, no screen code. Three boats sail nine weeks. After each of the first eight weeks, one repair is possible.
import { rng } from '../../shared/random.js';
import { BOATS, WEEKS, PLAN, SLOW, LEAK, LATE, COAL } from './data.js';
// day.troubles: { week, boat, kind: 0 engine or 1 boiler, size }. A repair {boat, kind} after week w helps from week w + 1
export function sail(river, fixes) {
  const state = Array.from({ length: BOATS }, () => [0, 0]), sum = Array.from({ length: BOATS }, () => ({ plan: 0, done: 0, spent: 0 })), log = []; let cost = 0;
  for (let w = 0; w <= WEEKS; w++) {
    const f = w && fixes[w - 1]; if (f) state[f.boat][f.kind] = 0; for (const t of river.troubles) if (t.week === w) state[t.boat][t.kind] = t.size;
    const now = state.map(([e, b], i) => { const done = PLAN - e + river.wind[w][i], spent = done + b; sum[i].plan += PLAN; sum[i].done += done; sum[i].spent += spent; cost += e * LATE + b * COAL; return { done, spent }; });
    log.push({ boats: sum.map((s, i) => ({ ...s, week: now[i] })), state: state.map(s => [...s]), cost });
  }
  return log;
}
export const cost = (river, fixes) => sail(river, fixes)[WEEKS].cost;
const play = (river, choose) => { const fixes = []; for (let w = 0; w < WEEKS; w++) fixes.push(choose(sail(river, fixes)[w])); return fixes; };
const top = (list, f) => list.reduce((b, x) => f(x) > f(b) ? x : b);
const each = Array.from({ length: BOATS * 2 }, (_, i) => ({ boat: i >> 1, kind: i & 1 }));
// Every repair takes one week, so the dearest trouble always comes first
export const best = river => play(river, s => top(each, f => s.state[f.boat][f.kind] * (f.kind ? COAL : LATE)));
export const byCoal = river => play(river, s => ({ boat: s.boats.reduce((b, x, i) => x.spent - x.plan > s.boats[b].spent - s.boats[b].plan ? i : b, 0), kind: 1 })); // only spent against the plan
export const byLate = river => play(river, s => ({ boat: s.boats.reduce((b, x, i) => x.done < s.boats[b].done ? i : b, 0), kind: 0 })); // only the last boat
export const byTotal = river => play(river, s => top(each, f => { const b = s.boats[f.boat]; return f.kind ? (b.spent - b.done) * COAL : (b.plan - b.done) * LATE; })); // totals, without asking what is new
export const saved = (river, fixes) => cost(river, []) - cost(river, fixes);
export function makeRiver(r, round) {
  for (;;) {
    const calm = r.int(0, BOATS - 1), both = (calm + r.int(1, 2)) % BOATS, third = 3 - calm - both, e = r.int(1, 2), troubles = [{ week: 0, boat: both, kind: 0, size: SLOW[e] }, { week: 0, boat: both, kind: 1, size: LEAK[e - 1] }, { week: 0, boat: third, kind: r.int(0, 1), size: 0 }]; troubles[2].size = (troubles[2].kind ? LEAK : SLOW)[r.int(0, 1)];
    for (const w of round ? [1, 2, 3, 4, 5, 6] : [2, 3, 5]) { const kind = r.int(0, 1); troubles.push({ week: w, boat: r.int(0, BOATS - 1), kind, size: (kind ? LEAK : SLOW)[r.int(0, 2)] }); }
    const river = { troubles, wind: Array.from({ length: WEEKS + 1 }, () => Array.from({ length: BOATS }, () => r.pick([-1, 0, 0, 1]))), loud: r.shuffle([0, 1, 2, 3, 4, 5, 6, 7]) }, c = cost(river, best(river)); if ([byCoal, byLate, byTotal].some(f => cost(river, f(river)) - c < (f === byTotal ? 20 : 90))) continue; return river;
  }
}
export const makeGame = seed => { const r = rng(seed * 1933 + 16); return [makeRiver(r, 0), makeRiver(r, 1)]; };
export const stars = lost => lost <= 30 ? 3 : lost <= 90 ? 2 : 1; // coins above the best repairs in one round
