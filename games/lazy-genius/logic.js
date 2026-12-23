// Rules only, no screen code. Jobs are listed so that a job always comes after the jobs it needs.
import { rng } from '../../shared/random.js';
import { DAYS, KNOTS, LATE } from './data.js';

export const finishOf = (day, s) => Math.max(...day.jobs.map((j, i) => s[i] + j.len));
export function earliest(jobs) { const s = []; jobs.forEach((j, i) => { s[i] = Math.max(0, ...j.need.map(k => s[k] + jobs[k].len)); }); return s; }
export function latest(jobs, end) { const s = jobs.map(j => end - j.len); for (let i = jobs.length - 1; i >= 0; i--) for (const k of jobs[i].need) s[k] = Math.min(s[k], s[i] - jobs[k].len); return s; }

// Moves one job. Later jobs are pushed along; a job never goes before the ones it needs, or past the end of the day.
export function slide(day, starts, i, to) {
  const s = [...starts], low = Math.max(0, ...day.jobs[i].need.map(k => s[k] + day.jobs[k].len)), at = Math.min(day.late[i], Math.max(low, to));
  s[i] = at; day.jobs.forEach((j, n) => { for (const k of j.need) s[n] = Math.max(s[n], s[k] + day.jobs[k].len); });
  return { starts: s, stuck: to > at ? 'late' : to < at ? 'early' : null };
}
// The day as it really goes. `extra` holds the jobs whose knot turned out to be real.
export function live(day, starts, extra) {
  const at = [], len = day.jobs.map((j, i) => j.len + (extra.includes(i) ? 1 : 0));
  day.jobs.forEach((j, i) => { at[i] = Math.max(starts[i], ...j.need.map(k => at[k] + len[k])); });
  const done = Math.max(...at.map((a, i) => a + len[i]));
  return { at, len, done, late: Math.max(0, done - day.end) };
}
export const naps = (day, starts) => starts.reduce((a, s, i) => a + s - day.early[i], 0);
export const points = (day, starts, extra) => naps(day, starts) - LATE * live(day, starts, extra).late;
const subsets = a => a.reduce((o, x) => [...o, ...o.map(s => [...s, x])], [[]]);
// The average result of a plan if every knot is a coin toss.
export function expected(day, starts) { const all = subsets(day.knots); return all.reduce((a, x) => a + points(day, starts, x), 0) / all.length; }

// The best plan before anyone knows which knots are real. Tries every allowed plan.
export function best(day) {
  const n = day.jobs.length, all = subsets(day.knots); let top = { value: -1e9, starts: null };
  const s = [];
  const go = i => {
    if (i === n) { let v = 0; for (const x of all) v += points(day, s, x); v /= all.length; if (v > top.value + 1e-9) top = { value: v, starts: [...s] }; return; }
    const low = Math.max(0, ...day.jobs[i].need.map(k => s[k] + day.jobs[k].len));
    for (let a = low; a <= day.late[i]; a++) { s[i] = a; go(i + 1); }
  };
  go(0); return top;
}
export function makeDay(plan, r, knots) {
  for (let tries = 0; ; tries++) {
    const jobs = plan.jobs.map(([name, pic, need]) => ({ name, pic, need, len: r.int(1, 3) })), early = earliest(jobs), long = Math.max(...jobs.map((j, i) => early[i] + j.len)), end = long + (knots ? 1 : 0);
    if (end < 6 || end > 9) continue;
    const day = { name: plan.name, who: plan.end, jobs, end, early, late: latest(jobs, end) }, room = jobs.map((_, i) => day.late[i] - early[i]), total = room.reduce((a, b) => a + b, 0);
    if (total < 9 || total > 17) continue;
    const ids = r.shuffle(jobs.map((_, i) => i)); day.knots = ids.slice(0, knots).sort((a, b) => a - b); day.extra = day.knots.filter(() => r.next() < 0.5);
    if (knots && tries < 3000) { const b = best(day), push = expected(day, day.late); if (b.value < push + 2 || !live(day, day.late, day.extra).late) continue; }
    return day;
  }
}
export function makeGame(seed) { const r = rng(seed * 733 + 3), order = r.shuffle([...DAYS.keys()]); return KNOTS.map((k, a) => k.map((n, b) => makeDay(DAYS[order[a * 3 + b]], r, n))); }
export const stars = (got, top) => got >= top * 0.85 ? 3 : got >= top * 0.5 ? 2 : 1;
// What the best plans really collect, with the knots that came up.
export const sumBest = (days, tops) => days.flat().reduce((a, d, i) => a + points(d, tops.flat()[i].starts, d.extra), 0);
