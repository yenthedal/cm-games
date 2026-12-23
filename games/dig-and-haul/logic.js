// Rules only, no screen code. One day is played minute by minute: trucks load one at a time, drive, tip, and drive back.
import { rng } from '../../shared/random.js';
import { DIGGERS, DAYS, SHIFT, MAX, PAY, TRUCK, TIP } from './data.js';

// day: { road: minutes each way, earth: loads to move, bridge: minutes to cross (0 = no bridge) }
export function work(day, trucks, big) {
  const L = DIGGERS[big].load, free = { dig: 0, span: 0 }, line = Array.from({ length: trucks }, () => []), half = day.road / 2; let given = 0, done = 0, queue = 0, dug = 0;
  const jobs = line.map((_, i) => ({ i, t: 0, step: 0, tie: i })); let tie = trucks; const add = (i, what, a, b) => { if (b > a) line[i].push([what, a, b]); };
  const cross = (i, t, name) => { const s = Math.max(t, free.span); add(i, `${name}wait`, t, s); queue += Math.min(SHIFT, s) - Math.min(SHIFT, t); free.span = s + day.bridge; add(i, `${name}span`, s, s + day.bridge); return s + day.bridge; };
  while (jobs.length) {
    jobs.sort((a, b) => a.t - b.t || a.tie - b.tie); const j = jobs.shift(), { i, t } = j; if (t >= SHIFT) continue; let n = t;
    if (j.step === 0) { if (given === day.earth) { add(i, 'rest', t, SHIFT); continue; } const s = Math.max(t, free.dig); if (s >= SHIFT) { add(i, 'pit', t, SHIFT); queue += SHIFT - t; continue; } given++; add(i, 'pit', t, s); queue += s - t; add(i, 'load', s, s + L); free.dig = n = s + L; dug += Math.min(L, SHIFT - s); }
    else if (j.step === 1 || j.step === 4) { n = t + (day.bridge ? half : day.road); add(i, j.step === 1 ? 'out1' : 'back1', t, n); }
    else if (j.step === 2 || j.step === 5) { if (day.bridge) { const c = cross(i, t, j.step === 2 ? 'out' : 'back'); n = c + half; add(i, j.step === 2 ? 'out2' : 'back2', c, n); } }
    else { n = t + TIP; add(i, 'tip', t, n); if (n <= SHIFT) done++; }
    // After tipping, a truck drives home. After driving home, it joins the line again
    jobs.push({ i, t: n, step: (j.step + 1) % 6, tie: tie++ });
  }
  const cost = trucks * TRUCK + DIGGERS[big].rent; return { line, loads: done, queue: Math.round(queue), idle: Math.max(0, Math.round(SHIFT - dug)), earn: done * PAY, cost, profit: done * PAY - cost };
}
export function best(day) { let b = { profit: -1e9 }; for (const big of [0, 1]) for (let n = 1; n <= MAX; n++) { const p = work(day, n, big).profit; if (p > b.profit) b = { n, big, profit: p }; } return b; }
export const crowd = () => ({ n: MAX, big: 1 }), few = () => ({ n: 3, big: 0 });
// Enough trucks that the digger never waits
export const busy = day => { const c = [0, 1].map(big => { const L = DIGGERS[big].load, n = Math.min(MAX, Math.ceil((L + 2 * day.road + TIP + 2 * day.bridge) / L)); return { n, big }; }); return c[day.earth > 38 ? 1 : 0]; };
export const run = (days, f) => days.reduce((a, d) => { const c = f(d); return a + work(d, c.n, c.big).profit; }, 0);

export function makeGame(seed) {
  const r = rng(seed * 907 + 31), good = (d, k) => { const b = best(d); return b.profit >= 60 && (!k || (b.profit - work(d, MAX, 1).profit > 70)); };
  return [0, 1].map(round => { for (;;) { let road = r.int(5, 8); const days = Array.from({ length: DAYS }, (_, i) => { if (i) road = Math.max(5, Math.min(20, road + r.pick([-3, 2, 3, 4, 5]))); return { road, earth: r.int(4, 14) * 5, bridge: round ? r.pick([2, 3, 3, 4]) : 0 }; }); if (!days.every((d, i) => good(d, i % 2))) continue; const b = days.map(best); if (new Set(b.map(x => x.n)).size < 4 || (!round && new Set(b.map(x => x.big)).size < 2)) continue; return days; } });
}
export const stars = lost => lost <= 60 ? 3 : lost <= 190 ? 2 : 1;
