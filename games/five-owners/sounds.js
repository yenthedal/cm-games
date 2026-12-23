// A station: chimes before each announcement, a marker pen, a drill, and five ways for a pipe to complain.
import { tone, noise, hz } from '../../shared/sound.js';
const chime = (n, at = 0, d = 0.9, v = 0.14) => { tone(hz(n), { a: 0.01, d, v, at }); tone(hz(n) * 2, { a: 0.01, d: d * 0.5, v: v * 0.35, at }); };
export const sounds = {
  call() { [76, 72, 67].forEach((n, i) => chime(n, i * 0.22)); }, ding() { chime(79, 0, 0.5); }, dong() { chime(67, 0, 0.6); },
  tap() { tone(700, { d: 0.03, v: 0.16, type: 'triangle' }); }, draw(i = 0) { noise({ ff: 2600 + i * 220, q: 4, a: 0.05, hold: 0.22, d: 0.12, v: 0.16 }); chime(60 + [0, 4, 7, 11, 14][i % 5], 0.12, 0.7, 0.1); },
  hide() { tone(320, { to: 210, d: 0.09, v: 0.16 }); }, show() { chime(74, 0, 0.25); }, check() { chime(74, 0, 0.2); chime(81, 0.09, 0.35); },
  drill() { tone(74, { type: 'sawtooth', filter: 'lowpass', ff: 620, vib: 24, vibBy: 0.14, a: 0.04, hold: 0.42, d: 0.12, v: 0.3 }); noise({ ff: 800, q: 0.7, a: 0.04, hold: 0.42, d: 0.12, v: 0.2 }); },
  water() { for (let i = 0; i < 8; i++) noise({ ff: 700 + (i % 3) * 600, q: 0.7, a: 0.04, d: 0.18, v: 0.3, at: i * 0.1 }); }, power() { [0, 0.06, 0.15, 0.24].forEach(at => noise({ ff: 4200, q: 0.8, d: 0.03, v: 0.35, at })); tone(130, { to: 40, type: 'sawtooth', filter: 'lowpass', ff: 500, d: 0.7, v: 0.3, at: 0.3 }); },
  gas() { noise({ ff: 5200, q: 0.5, a: 0.08, hold: 0.7, d: 0.4, v: 0.2 }); }, phone() { [0, 0.35, 0.7].forEach(at => { tone(480, { d: 0.05, hold: 0.16, v: 0.12, at }); tone(620, { d: 0.05, hold: 0.16, v: 0.12, at }); }); }, drain() { [0, 0.18, 0.33, 0.5].forEach((at, i) => tone(170 - i * 12, { to: 60, d: 0.14, v: 0.4, at })); },
  clean() { chime(72); chime(76, 0.1); }, full() { [60, 64, 67, 71, 74, 79].forEach((n, i) => chime(n, i * 0.09, 1.1, 0.12)); }, tick() { tone(1200, { d: 0.02, v: 0.1, type: 'square' }); },
  icon(i) { [() => { sounds.tap(); chime(55, 0.05, 1.2); }, () => tone(300, { to: 900, d: 0.09, v: 0.2 }), () => { chime(91, 0, 0.6); chime(91, 0.2, 0.6); }, () => [0, 0.05, 0.1, 0.15, 0.2].forEach(at => noise({ ff: 1500, q: 3, d: 0.02, v: 0.25, at })), () => [0, 0.13, 0.25].forEach(at => tone(2500, { d: 0.14, v: 0.08, at })), () => { tone(310, { type: 'square', filter: 'lowpass', ff: 900, hold: 0.1, d: 0.06, v: 0.16 }); tone(310, { type: 'square', filter: 'lowpass', ff: 900, hold: 0.2, d: 0.06, v: 0.16, at: 0.24 }); }][i](); },
  star(i) { chime(67 + i * 5, 0, 0.8, 0.2); }, win(n) { [60, 67, 72, 76, 74, 76, 79, 84, 88].slice(0, 3 + n * 2).forEach((k, i) => { chime(k, i * 0.17, 0.7, 0.14); tone(hz(k - 24), { type: 'triangle', d: 0.18, v: 0.18, at: i * 0.17 }); }); },
};
