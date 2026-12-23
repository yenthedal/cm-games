// A small old game console: square waves, short noise, and a bass line that follows the crew.
import { tone, noise, hz } from '../../shared/sound.js';
const sq = (n, at = 0, d = 0.08, v = 0.1) => tone(hz(n), { type: 'square', d, v, at, a: 0.002 });
const BASS = [36, 0, 43, 36, 41, 0, 43, 46], DANCE = [60, 63, 65, 67, 65, 63, 60, 58];
export const sounds = {
  beat(i, mood) { const b = BASS[i % 8]; if (b) tone(hz(b + (Math.floor(i / 16) % 2 ? 5 : 0)), { type: 'triangle', d: 0.16, v: 0.2 }); if (i % 2) noise({ ff: 6000, q: 1, d: 0.02, v: 0.05 }); if (mood === 'dance') sq(DANCE[i % 8] + 12, 0, 0.1, 0.05); if (mood === 'wedding' && i % 2 === 0) { sq([72, 74, 75, 79][(i / 2) % 4], 0, 0.14, 0.05); noise({ ff: 300, q: 2, d: 0.08, v: 0.25 }); } },
  call() { sq(67, 0, 0.09, 0.14); sq(67, 0.12, 0.16, 0.14); }, no() { sq(40, 0, 0.12, 0.12); },
  flag() { sq(79, 0, 0.05); sq(84, 0.05, 0.07); }, unflag() { sq(76, 0, 0.05); sq(71, 0.05, 0.06); },
  arrive() { noise({ ff: 1800, q: 1, d: 0.15, v: 0.12 }); sq(55, 0.02, 0.1, 0.09); },
  fill() { noise({ ff: 500, ffTo: 180, q: 0.8, a: 0.05, d: 0.6, v: 0.25 }); },
  filled() { [72, 76, 79].forEach((n, i) => sq(n, i * 0.06, 0.09, 0.11)); },
  crack() { [0, 0.05, 0.13].forEach(at => noise({ ff: 2600, q: 0.7, d: 0.04, v: 0.4, at })); sq(38, 0.1, 0.25, 0.14); },
  waste() { [60, 55, 50, 43].forEach((n, i) => sq(n, i * 0.1, 0.1, 0.12)); noise({ ff: 120, q: 1, d: 0.35, v: 0.6, at: 0.42 }); },
  soon() { [0, 0.16].forEach(at => { sq(81, at, 0.06, 0.1); sq(76, at + 0.07, 0.06, 0.1); }); },
  wedding() { [72, 74, 75, 79, 75, 74, 72].forEach((n, i) => sq(n, i * 0.13, 0.13, 0.1)); [0, 0.26, 0.52, 0.78].forEach(at => noise({ ff: 220, q: 1.5, d: 0.12, v: 0.5, at })); },
  tea() { [88, 91, 88, 91].forEach((n, i) => sq(n, i * 0.12, 0.08, 0.08)); }, sun() { tone(300, { type: 'square', to: 1200, d: 0.7, v: 0.1 }); }, end() { sq(72, 0, 0.1); sq(67, 0.1, 0.12); },
  tick() { sq(96, 0, 0.03, 0.08); }, sunFx() { sq(84, 0, 0.05); sq(91, 0.06, 0.1); }, bird() { [0, 0.07, 0.15].forEach(at => noise({ ff: 2200, q: 3, d: 0.05, v: 0.2, at })); }, dog() { [0, 0.15].forEach(at => tone(520, { type: 'square', to: 260, d: 0.07, v: 0.14, at })); },
  star(i) { [72, 76, 79][i] && [0, 0.05].forEach((at, j) => sq([72, 76, 79][i] + j * 12, at, 0.14, 0.13)); },
  win(n) { [60, 64, 67, 72, 67, 72, 76, 79, 84].slice(0, 3 + n * 2).forEach((k, i) => { sq(k, i * 0.12, 0.14, 0.12); if (i % 2 === 0) tone(hz(k - 24), { type: 'triangle', d: 0.2, v: 0.2, at: i * 0.12 }); }); },
};
