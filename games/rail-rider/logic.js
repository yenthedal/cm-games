// Rules only, no screen code. Four trains use one track in a fixed order. Each has a start minute and a speed.
import { rng } from '../../shared/random.js';
import { STOPS, GAP, WAIT, HALT, RENT, SPEEDS, TRAINS } from './data.js';
const N = TRAINS.length;
// When does train i leave station s? cows: extra minutes at one station for one train. A train that comes too close stands at a red light
export function run(day, plan, cows = day.cows) {
  const out = [], reds = [];
  for (let i = 0; i < N; i++) { const p = day.pace[i][plan[i].speed], t = [plan[i].start]; for (let s = 0; s < STOPS; s++) { const cow = cows.find(c => c.train === i && c.stop === s); let at = t[s]; if (i && at < out[i - 1][s + 1] + GAP - p && s < STOPS) { const need = out[i - 1][s + 1] + GAP - p; if (need > at + 1e-9) { reds.push({ train: i, stop: s, wait: need - at }); at = need + HALT / STOPS; } } t[s] = at; t.push(at + p + (cow ? cow.wait : 0)); } out.push(t); }
  return { times: out, reds, end: out[N - 1][STOPS] };
}
export const fuel = (day, plan) => plan.reduce((a, p, i) => a + day.fuel[i][p.speed], 0);
export const cost = (day, plan, cows) => { const r = run(day, plan, cows); return Math.round(r.end * RENT + r.reds.length * WAIT + fuel(day, plan)); };
// The earliest start for each train that never meets a red light, with the cows known
export function starts(day, speeds, cows = day.cows) { const plan = []; speeds.forEach((speed, i) => { if (!i) return plan.push({ start: 0, speed }); let start = 0; for (;; start++) { const r = run({ ...day }, [...plan, { start, speed }, ...speeds.slice(i + 1).map(s => ({ start: 9999, speed: s }))], cows); if (!r.reds.some(q => q.train === i)) break; } plan.push({ start, speed }); }); return plan; }
export const allSpeeds = f => { const p = []; const go = i => { if (i === N) return f([...p]); for (const s of SPEEDS) { p[i] = s; go(i + 1); } }; go(0); };
export function best(day, cows = day.cows) { let b = { cost: Infinity }; allSpeeds(s => { const plan = starts(day, s, cows), c = cost(day, plan, cows); if (c < b.cost) b = { cost: c, plan }; }); return b; }
export function makeDay(r, round) {
  for (;;) {
    const base = r.shuffle([6, 9, 12, 15]), pace = base.map(b => [b + 3, b, b - 3]), fuel = pace.map(() => { const a = r.int(4, 8); return [a, a + r.int(5, 9), a + r.int(16, 24)]; }), cows = round ? [{ train: r.int(0, 2), stop: r.int(1, 4), wait: r.int(8, 14) }] : [], day = { pace, fuel, cows, }; if (round && r.int(0, 1)) cows.push({ train: 3, stop: r.int(1, 4), wait: r.int(6, 10) }); day.top = best(day); const fast = cost(day, starts(day, [2, 2, 2, 2])), slow = cost(day, starts(day, [0, 0, 0, 0])); if (Math.min(fast, slow) - day.top.cost < 12 || cost(day, starts(day, [1, 1, 1, 1])) - day.top.cost < 6) continue; return day;
  }
}
export const makeGame = seed => { const r = rng(seed * 1601 + 6); return [0, 1].map(k => [0, 1].map(() => makeDay(r, k))); };
export const stars = lost => lost <= 14 ? 3 : lost <= 40 ? 2 : 1;
