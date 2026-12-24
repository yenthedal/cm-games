// An old phone: one voice only, square waves and nothing below the speaker's courage.
import { tone, noise } from '../../shared/sound.js';
const p = (f, at = 0, d = 0.07, v = 0.13) => tone(f, { type: 'square', filter: 'bandpass', ff: 1900, q: 0.5, a: 0.002, hold: d, d: 0.012, v, at }), tune = (l, d = 0.1) => l.forEach((f, i) => f && p(f, i * d, d * 0.8));
export const sounds = {
  start() { tune([1319, 1175, 880, 988, 0, 1319, 1568, 1760], 0.09); }, tap() { p(1480, 0, 0.03); }, tick() { p(2093, 0, 0.02, 0.08); }, step(i) { p(880 + i * 22, 0, 0.025, 0.1); }, back() { p(660, 0, 0.03); }, bonk() { p(220, 0, 0.09, 0.2); }, close() { p(415, 0, 0.05); p(392, 0.07, 0.07); }, done() { tune([1047, 1319, 1568, 2093, 1568, 2093], 0.07); }, bad() { tune([659, 622, 587, 554], 0.13); },
  frog() { [0, 0.12].forEach(at => { p(300, at, 0.03); p(360, at + 0.04, 0.03); }); }, heart() { p(784, 0, 0.05); p(784, 0.16, 0.08); noise({ ff: 200, q: 1, d: 0.05, v: 0.2 }); }, bird() { tune([2637, 2349, 2794], 0.05); }, star(i) { p(1319 + i * 260, 0, 0.12); }, win(n) { tune([1047, 0, 1319, 1568, 0, 2093, 1976, 1568, 1760, 0, 1568, 2093, 1568, 2093, 2637].slice(0, 5 + n * 4), 0.12); },
};
