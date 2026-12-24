// Rules only, no screen code. Each week you promise jobs (8 hours at most) and call for next week. A job works only if everything it needs is there.
import { rng } from '../../shared/random.js';
import { WEEKS, JOBS, HOURS, PAY, BREAK, CALLS, MAYBE, NAMES } from './data.js';
// job: { name, hours, needs: [{ kind, state: 'yes' | 'maybe' | 'no', from? }] }. clear: set of "job.need" that a call has cleared. from: job of the week before that must be done
export const state = (n, i, j, clear, did) => n.kind === 'after' ? (did.includes(n.from) ? 'yes' : 'no') : clear.includes(i * 4 + j) ? 'yes' : n.state;
export const chance = (job, i, clear, did, maybe) => job.needs.reduce((p, n, j) => p * { yes: 1, maybe, no: 0 }[state(n, i, j, clear, did)], 1);
export const worth = (job, p) => job.hours * (p * PAY - (1 - p) * BREAK);
export const hours = (jobs, pick) => pick.reduce((a, i) => a + jobs[i].hours, 0);
const subsets = n => Array.from({ length: 1 << n }, (_, m) => Array.from({ length: n }, (_, i) => i).filter(i => m >> i & 1));
export const callable = jobs => jobs ? jobs.flatMap((q, i) => q.needs.flatMap((n, j) => n.kind !== 'after' && n.state !== 'yes' ? [i * 4 + j] : [])) : [];
export const callSets = jobs => { const c = callable(jobs); if (c.length <= CALLS) return [c]; return c.flatMap((a, i) => c.slice(i + 1).map(b => [a, b])); };
export function solve(plan, maybe) {
  const memo = new Map();
  const value = (w, clear, did) => { if (w >= plan.length) return 0; const k = `${w}|${clear}|${did}`; if (memo.has(k)) return memo.get(k).v; const b = { v: -1e9 }; memo.set(k, b); for (const pick of subsets(plan[w].length)) if (hours(plan[w], pick) <= HOURS) for (const calls of callSets(plan[w + 1])) { const v = act(w, clear, did, pick, calls); if (v > b.v + 1e-9) Object.assign(b, { v, pick, calls }); } return b.v; };
  const act = (w, clear, did, pick, calls) => { const jobs = plan[w], p = pick.map(i => chance(jobs[i], i, clear, did, maybe)); let e = pick.reduce((a, i, q) => a + worth(jobs[i], p[q]), 0); const link = (plan[w + 1] ?? []).flatMap(q => q.needs.filter(n => n.kind === 'after').map(n => n.from)), l = pick.map((i, q) => [i, p[q]]).filter(([i]) => link.includes(i)); const c = [...calls].sort((a, b) => a - b); for (const s of subsets(l.length)) { const pr = l.reduce((a, [, x], q) => a * (s.includes(q) ? x : 1 - x), 1); if (pr) e += pr * value(w + 1, c, s.map(q => l[q][0])); } return e; };
  const choice = (w, clear, did) => { value(w, clear, did); return memo.get(`${w}|${clear}|${did}`); };
  return { value, act, choice };
}
// Ways to play. all: the biggest jobs, no questions, calls at random. busy: everything that is not impossible. sure: only what is ready, never calls
const fill = (jobs, order) => { const out = []; for (const i of order) if (hours(jobs, [...out, i]) <= HOURS) out.push(i); return out; }, big = jobs => jobs.map((_, i) => i).sort((a, b) => jobs[b].hours - jobs[a].hours);
export const all = (plan, w) => ({ pick: fill(plan[w], big(plan[w])), calls: callable(plan[w + 1]).slice(0, CALLS) });
export const busy = (plan, w, clear, did, maybe) => ({ pick: fill(plan[w], big(plan[w]).filter(i => chance(plan[w][i], i, clear, did, maybe) > 0)), calls: callable(plan[w + 1]).slice(0, CALLS) });
export const sure = (plan, w, clear, did, maybe) => ({ pick: fill(plan[w], big(plan[w]).filter(i => chance(plan[w][i], i, clear, did, maybe) === 1)), calls: [] });
export const wise = (plan, w, clear, did, maybe, sol) => sol.choice(w, clear, did);
// Plays a round. luck[w][i]: a number from 0 to 1 for each job
export function run(g, how) { let clear = [], did = [], points = 0, lost = 0, kept = 0, made = 0; for (let w = 0; w < WEEKS; w++) { const c = how(g.plan, w, clear, did, g.maybe, g.sol); lost += g.sol.value(w, clear, did) - g.sol.act(w, clear, did, c.pick, c.calls); did = c.pick.filter(i => g.luck[w][i] < chance(g.plan[w][i], i, clear, did, g.maybe)); made += c.pick.length; kept += did.length; points += c.pick.reduce((a, i) => a + g.plan[w][i].hours * (did.includes(i) ? PAY : -BREAK), 0); clear = [...c.calls].sort((a, b) => a - b); } return { points, lost, kept, made }; }
export function makeRound(r, round, names) {
  for (;;) {
    const plan = Array.from({ length: WEEKS }, (_, w) => Array.from({ length: JOBS }, () => { const kinds = r.shuffle(['who', 'thing', 'place']), n = r.int(1, 2), needs = kinds.slice(0, n).map(kind => { const x = r.next(), a = w ? (round ? 0.3 : 0.4) : 0.65; return { kind, state: x < a ? 'yes' : x < a + (round ? 0.4 : 0.42) ? 'maybe' : 'no' }; }); return { hours: r.int(2, 5), needs }; }));
    for (let w = 1; w < WEEKS; w++) { const i = r.int(0, JOBS - 1), small = plan[w - 1].map((q, k) => [q.hours, k]).sort((a, b) => a[0] - b[0])[r.int(0, 1)][1]; plan[w][i].hours = Math.max(4, plan[w][i].hours); plan[w][i].needs = [{ kind: 'after', state: 'no', from: small }, ...plan[w][i].needs.slice(0, 1)]; }
    if (plan.some(q => hours(q, [0, 1, 2, 3]) < 12)) continue; const g = { plan, maybe: MAYBE[round], luck: plan.map(q => q.map(() => r.next())) }; g.sol = solve(plan, g.maybe); g.top = g.sol.value(0, [], []); if (g.top < 200) continue; const l = [all, busy, sure].map(f => run(g, f).lost); if (Math.min(l[0], l[2]) < 60 || (round && l[1] < 80)) continue;
    plan.flat().forEach(q => { q.name = names.pop(); }); return g;
  }
}
export const makeGame = seed => { const r = rng(seed * 5009 + 33), names = r.shuffle(NAMES); return [0, 1].map(round => makeRound(r, round, names)); };
export const stars = lost => lost <= 45 ? 3 : lost <= 110 ? 2 : 1;
