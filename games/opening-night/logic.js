// Opening Night rules. Pure functions, no screen code.
import { JOBS, RENT, LATE, DUE, STOPS, ROUNDS, STARS } from './data.js';

const IDS = JOBS.map(j => j.id);
const JOB = Object.fromEntries(JOBS.map(j => [j.id, j]));
export const none = () => Object.fromEntries(IDS.map(id => [id, 0]));

// Start and finish day of every job. `saved` = days bought, `extra` = days added by surprises.
export function schedule(saved = none(), extra = none()) {
  const plan = {};
  for (const j of JOBS) { // JOBS lists every job after the jobs it waits for
    const start = Math.max(0, ...j.after.map(id => plan[id].finish));
    plan[j.id] = { start, finish: start + j.days - (saved[j.id] ?? 0) + (extra[j.id] ?? 0) };
  }
  return plan;
}
export const opensOn = plan => Math.max(...IDS.map(id => plan[id].finish));

export function bill(saved, extra) {
  const opens = opensOn(schedule(saved, extra));
  const speed = IDS.reduce((sum, id) => sum + (saved[id] ?? 0) * JOB[id].cost, 0);
  const rent = opens * RENT, late = Math.max(0, opens - DUE) * LATE;
  return { opens, speed, rent, late, total: speed + rent + late };
}

export const newRound = round => ({ round, stop: 0, extra: none(), locked: none(), saved: none(), done: false });
export const today = s => STOPS[s.stop];
export const unfinished = (s, id) => schedule(s.saved, s.extra)[id].finish > today(s);

export function canBuy(s, id) {
  if (s.done || s.saved[id] >= JOB[id].max || !unfinished(s, id)) return false;
  const next = { ...s.saved, [id]: s.saved[id] + 1 };
  return schedule(next, s.extra)[id].finish > today(s);
}
export const canUndo = (s, id) => !s.done && s.saved[id] > s.locked[id];
export const buy = (s, id) => canBuy(s, id) ? { ...s, saved: { ...s.saved, [id]: s.saved[id] + 1 } } : s;
export const undo = (s, id) => canUndo(s, id) ? { ...s, saved: { ...s.saved, [id]: s.saved[id] - 1 } } : s;

// Locks this stop and moves the clock. Returns the new state and the surprise met, if any.
export function confirm(s) {
  if (s.stop === STOPS.length - 1) return { state: { ...s, locked: s.saved, done: true }, surprise: null };
  const state = { ...s, stop: s.stop + 1, locked: s.saved };
  const found = ROUNDS[s.round].surprises[today(state)];
  if (!found) return { state, surprise: null };
  const lucky = !unfinished(state, found.job);
  if (!lucky) state.extra = { ...state.extra, [found.job]: state.extra[found.job] + found.days };
  return { state, surprise: { ...found, lucky } };
}

// Every allowed set of days saved at this stop.
function* choices(s, i = 0, saved = { ...s.saved }) {
  if (i === IDS.length) {
    const plan = schedule(saved, s.extra), day = today(s);
    if (IDS.every(id => saved[id] === s.saved[id] || plan[id].finish > day)) yield { ...saved };
    return;
  }
  const id = IDS[i], from = s.saved[id], to = unfinished(s, id) ? JOB[id].max : from;
  for (let n = from; n <= to; n++) { saved[id] = n; yield* choices(s, i + 1, saved); }
  saved[id] = from;
}
// Cheapest choice at this stop, using only what is known now. On a tie, the one that buys least.
export function bestStop(s) {
  let best = null;
  for (const saved of choices(s)) {
    const b = bill(saved, s.extra);
    if (!best || b.total < best.b.total || (b.total === best.b.total && b.speed < best.b.speed)) best = { saved, b };
  }
  return { ...s, saved: best.saved };
}
export function bestPath(round) {
  let s = newRound(round); const steps = [];
  while (!s.done) { s = bestStop(s); steps.push({ day: today(s), saved: s.saved, ...bill(s.saved, s.extra) }); s = confirm(s).state; }
  return { steps, state: s, ...bill(s.saved, s.extra) };
}

// Jobs that hold up the opening day: a delay in any of them moves it.
export function chain(saved, extra) {
  const plan = schedule(saved, extra), end = opensOn(plan), hold = new Set();
  for (const j of [...JOBS].reverse()) {
    const next = JOBS.filter(k => k.after.includes(j.id));
    if (next.length ? next.some(k => hold.has(k.id) && plan[k.id].start === plan[j.id].finish) : plan[j.id].finish === end) hold.add(j.id);
  }
  return IDS.filter(id => hold.has(id));
}
export function stars(total, round) {
  const over = total - bestPath(round).total;
  return over <= STARS[0] ? 3 : over <= STARS[1] ? 2 : 1;
}
// Days bought on each job that did not bring the opening day any closer, judged on the final plan.
export function wasted(s) {
  const base = bill(s.saved, s.extra).opens;
  return IDS.filter(id => s.saved[id] > 0 && bill({ ...s.saved, [id]: s.saved[id] - 1 }, s.extra).opens === base);
}
