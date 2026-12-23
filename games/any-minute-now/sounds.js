// Pen on paper, plucked strings and silly crashes.
import { tone, noise, hz } from '../../shared/sound.js';
const pizz = (n, at = 0, v = 0.2) => { tone(hz(n), { type: 'triangle', d: 0.16, v, at }); noise({ ff: 1800, q: 2, d: 0.015, v: v * 0.6, at }); };
const slide = (a, b, d, at = 0) => tone(a, { to: b, a: 0.03, d, v: 0.18, at, vib: 9, vibBy: 0.03 });
export const sounds = {
  pen() { [0, 0.09, 0.18].forEach((at, i) => noise({ ff: 2600 + i * 500, q: 1.6, a: 0.03, d: 0.09, v: 0.22, at })); },
  good() { pizz(67, 0.25); pizz(72, 0.36); },
  bad() { pizz(55, 0.25); pizz(51, 0.42, 0.16); },
  tap() { noise({ ff: 1400, q: 2, d: 0.03, v: 0.25 }); },
  fall() { slide(1100, 240, 0.7); noise({ ff: 200, q: 0.8, d: 0.25, v: 0.5, at: 0.75 }); },
  drop() { slide(900, 300, 0.35); [0.4, 0.5, 0.57, 0.7].forEach((at, i) => noise({ ff: 900 + i * 500, q: 2, d: 0.09, v: 0.4, at })); },
  power() { [0, 0.06, 0.15, 0.2, 0.32].forEach(at => noise({ ff: 3400, q: 0.8, d: 0.03, v: 0.35, at })); tone(140, { to: 50, d: 0.6, v: 0.2, type: 'sawtooth', filter: 'lowpass', ff: 600, at: 0.35 }); },
  move() { [0, 0.18].forEach(at => tone(330, { type: 'square', filter: 'lowpass', ff: 1200, d: 0.12, v: 0.14, at })); noise({ ff: 500, d: 0.12, v: 0.5, at: 0.45 }); },
  ground() { noise({ ff: 260, q: 0.6, a: 0.1, d: 0.6, v: 0.6 }); pizz(43, 0.6); },
  tick() { noise({ ff: 2200, q: 8, d: 0.02, v: 0.25 }); },
  panel(i) { noise({ ff: 700, d: 0.05, v: 0.35 }); pizz([60, 62, 64, 67, 69, 72, 74, 76, 79][i % 9]); },
  star(i) { pizz([72, 76, 79][i], 0, 0.3); noise({ ff: 2800, a: 0.03, d: 0.1, v: 0.15 }); },
  march(n) { [48, 60, 43, 60, 48, 64, 43, 67, 48, 72, 55, 60].slice(0, 4 + n * 3).forEach((k, i) => pizz(k, i * 0.17, i % 2 ? 0.2 : 0.28)); },
};
