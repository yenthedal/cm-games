// Earth and kitchen things: crumbling soil, a wooden stick, tin lids, rain and a thumb piano.
import { tone, noise, hz } from '../../shared/sound.js';
const pluck = (n, at = 0, v = 0.22) => { tone(hz(n), { d: 0.5, v, at }); tone(hz(n) * 3.02, { d: 0.08, v: v * 0.35, at }); };
export const sounds = {
  pick() { noise({ ff: 420, q: 2, d: 0.05, v: 0.4 }); },
  hard() { [0, 0.13].forEach(at => { tone(300, { to: 240, d: 0.06, v: 0.4, at, type: 'triangle' }); noise({ ff: 1300, q: 4, d: 0.025, v: 0.3, at }); }); },
  soft() { tone(95, { to: 60, d: 0.12, v: 0.4 }); noise({ ff: 260, q: 1, d: 0.09, v: 0.25 }); },
  dig() { [0, 0.12, 0.24].forEach((at, i) => { noise({ ff: 700 - i * 150, q: 0.7, a: 0.01, d: 0.11, v: 0.4, at }); noise({ ff: 2300, q: 1, d: 0.05, v: 0.1, at: at + 0.03 }); }); },
  peek() { noise({ ff: 900, q: 1, a: 0.04, d: 0.1, v: 0.3 }); noise({ ff: 700, q: 1, a: 0.03, d: 0.1, v: 0.25, at: 0.15 }); },
  box() { [880, 1174, 1568].forEach((f, i) => tone(f, { type: 'triangle', d: 0.3, v: 0.13, at: i * 0.05 })); pluck(67, 0.12); pluck(71, 0.22); pluck(74, 0.32); },
  empty() { pluck(55, 0, 0.15); },
  water() { for (let i = 0; i < 7; i++) noise({ ff: 900 + (i % 3) * 700, q: 0.7, a: 0.05, d: 0.2, v: 0.3, at: i * 0.12 }); },
  spark() { [0, 0.07, 0.16, 0.3].forEach(at => noise({ ff: 3800, q: 0.8, d: 0.03, v: 0.35, at })); tone(110, { to: 40, d: 0.7, v: 0.35, type: 'sawtooth', filter: 'lowpass', ff: 500, at: 0.35 }); },
  rain() { noise({ ff: 3000, q: 0.4, a: 0.4, hold: 0.8, d: 0.7, v: 0.13 }); for (let i = 0; i < 12; i++) tone(700 + (i * 137) % 600, { to: 400, d: 0.05, v: 0.07, at: 0.1 + i * 0.13 }); noise({ ff: 90, q: 0.6, a: 0.1, d: 0.9, v: 0.6, at: 0.2 }); },
  hen() { [0, 0.12, 0.24, 0.42].forEach((at, i) => tone(i === 3 ? 760 : 520, { to: i === 3 ? 480 : 430, type: 'sawtooth', filter: 'bandpass', ff: 1500, d: 0.07, v: 0.2, at })); },
  tick() { noise({ ff: 600, q: 6, d: 0.04, v: 0.3 }); },
  star(i) { pluck([67, 71, 74][i], 0, 0.3); },
  win(n) { [55, 62, 67, 71, 74, 79, 78, 74, 79, 83].slice(0, 4 + n * 2).forEach((k, i) => { pluck(k, i * 0.16); if (i % 2) noise({ ff: 300, q: 2, d: 0.06, v: 0.25, at: i * 0.16 }); }); },
};
