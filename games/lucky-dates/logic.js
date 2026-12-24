// Rules only, no screen code. A job has one or two teams. Each team does its steps one after the other.
import { rng } from '../../shared/random.js';
import { JOBS, BAG, PRIZE, STEP, LATE, LAST, STORIES } from './data.js';
const add = (a, b) => { const o = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { o[i + j] += x * y; })); return o; };
export const line = step => { const o = Array(step[2] + 1).fill(0), all = BAG.reduce((a, b) => a + b); step.forEach((d, i) => { o[d] += BAG[i] / all; }); return o; };
export const team = steps => steps.map(line).reduce(add, [1]);
// Chance that the whole job is done by each day: with two teams, both must be ready
export function done(job) { const by = Array.from({ length: LAST + 1 }, () => 1); for (const t of job.teams) { const p = team(t); let c = 0; for (let d = 0; d <= LAST; d++) { c += p[d] ?? 0; by[d] *= Math.min(1, c); } } return by; }
export const prize = day => Math.max(0, PRIZE - STEP * day);
export const value = (job, day) => { const p = done(job)[day]; return p * prize(day) - (1 - p) * LATE; };
export const best = job => { let b = 0; for (let d = 1; d <= LAST; d++) if (value(job, d) > value(job, b) + 1e-9) b = d; return b; };
export const usual = job => Math.max(...job.teams.map(t => t.reduce((a, s) => a + s[1], 0))); // adding up the usual days of the longer team
export const worst = job => Math.max(...job.teams.map(t => t.reduce((a, s) => a + s[2], 0)));
export const real = job => Math.max(...job.draw.map((t, k) => t.reduce((a, m, i) => a + job.teams[k][i][m], 0)));
export const pay = (job, day) => real(job) <= day ? prize(day) : -LATE;
export const slip = (job, day) => value(job, best(job)) - (day === null ? 0 : value(job, day));
export function makeJob(r, round, k, story) {
  for (;;) {
    const wild = r.int(0, 2), step = () => { const m = r.int(3, 6), lo = Math.max(1, m - r.int(1, 2)), hi = m + [r.int(1, 2), r.int(3, 5), r.int(5, 8)][wild]; return [lo, m, hi]; }, teams = Array.from({ length: round ? 2 : 1 }, () => Array.from({ length: 3 }, step)), job = { ...story, teams }; if (worst(job) > LAST || (round && Math.abs(teams[0].reduce((a, s) => a + s[1], 0) - teams[1].reduce((a, s) => a + s[1], 0)) > 2)) continue;
    const b = best(job); if (value(job, b) < 6 || b - usual(job) < 1) continue; const total = BAG.reduce((x, y) => x + y), mark = () => { let n = r.int(1, total); return BAG.findIndex(w => (n -= w) <= 0); }; job.draw = teams.map(t => t.map(mark)); return job;
  }
}
export const makeGame = seed => { const r = rng(seed * 1709 + 7), s = r.shuffle(STORIES); return [0, 1].map(round => Array.from({ length: JOBS }, (_, k) => makeJob(r, round, k, s[round * JOBS + k]))); };
export const stars = lost => lost <= 10 ? 3 : lost <= 28 ? 2 : 1; // average coins lost by the promises of one round
