// A small street: coins, steel shutters, chai glasses and a harmonium-like reed for the tunes.
import { tone, noise, tune, hz } from '../../shared/sound.js';
const reed = { type: 'sawtooth', filter: 'lowpass', ff: 1400, a: 0.03, d: 0.25, v: 0.13 };
export const sounds = {
  street() { for (let i = 0; i < 4; i++) noise({ at: i * 0.7, ff: 500, q: 0.6, a: 0.4, d: 0.5, v: 0.03 }); tone(1900, { to: 2500, d: 0.09, v: 0.05, at: 0.5 }); tone(2100, { to: 2600, d: 0.08, v: 0.05, at: 0.75 }); },
  buy() { [2300, 3100, 2700].forEach((f, i) => tone(f, { type: 'triangle', d: 0.13, v: 0.12, at: i * 0.055 })); noise({ ff: 700, ffTo: 2600, q: 1.4, a: 0.05, d: 0.14, v: 0.14, at: 0.12 }); noise({ ff: 1900, d: 0.03, v: 0.3, at: 0.3 }); },
  undo() { tone(380, { to: 720, d: 0.09, v: 0.22 }); },
  tap() { noise({ ff: 1500, d: 0.03, v: 0.2 }); },
  no() { tone(170, { d: 0.1, v: 0.2, type: 'triangle' }); },
  tick() { noise({ ff: 3200, q: 5, d: 0.03, v: 0.28 }); noise({ ff: 1100, q: 4, d: 0.05, v: 0.25, at: 0.16 }); tone(240, { d: 0.04, v: 0.12, at: 0.28, type: 'square' }); },
  shutter() { for (let i = 0; i < 13; i++) noise({ at: i * 0.05, ff: 900 + i * 90, q: 2, d: 0.05, v: 0.2 }); noise({ at: 0.68, ff: 300, d: 0.16, v: 0.4 }); },
  truck() { for (let i = 0; i < 9; i++) tone(95 - i * 5, { type: 'sawtooth', filter: 'lowpass', ff: 420, d: 0.07, v: 0.28, at: i * (0.08 + i * 0.013) }); noise({ at: 1.3, ff: 2600, q: 0.5, a: 0.05, d: 0.6, v: 0.13 }); },
  parts() { noise({ ff: 500, d: 0.1, v: 0.3 }); [820, 1240, 690, 1500, 930, 560].forEach((f, i) => tone(f, { type: 'triangle', d: 0.12, v: 0.16, at: 0.45 + i * 0.1 + (i % 2) * 0.03 })); },
  staff() { tone(1568, { d: 0.5, v: 0.12 }); tone(1245, { d: 0.6, v: 0.12, at: 0.22 }); noise({ at: 1.1, ff: 220, q: 0.8, d: 0.2, v: 0.6 }); },
  painter() { noise({ ff: 900, ffTo: 2400, q: 1, a: 0.5, d: 0.08, v: 0.1 }); noise({ at: 0.85, ff: 1800, ffTo: 500, q: 0.7, d: 0.3, v: 0.5 }); tone(520, { to: 190, at: 0.85, d: 0.25, v: 0.16, type: 'sawtooth' }); },
  lucky() { tune([[hz(76), 0], [hz(81), 1], [hz(85), 2]], 0.09, { type: 'triangle', d: 0.35, v: 0.2 }); },
  heart() { tone(62, { d: 0.12, v: 0.4 }); tone(55, { d: 0.14, v: 0.3, at: 0.2 }); },
  star(i) { tone(hz([72, 76, 79][i]), { type: 'triangle', d: 0.5, v: 0.25 }); noise({ ff: 2500, d: 0.05, v: 0.2 }); },
  open(stars) {
    tone(1568, { d: 0.5, v: 0.1, at: 0.6 }); tone(1245, { d: 0.6, v: 0.1, at: 0.8 });
    const song = [[62, 0], [66, 1], [69, 2], [74, 3], [73, 4], [74, 5], [69, 6], [71, 7], [74, 8]].slice(0, 3 + stars * 2);
    tune(song.map(([n, b]) => [hz(n), b]), 0.19, { ...reed, at: 0.9 });
    song.forEach((_, i) => { noise({ at: 0.9 + i * 0.19, ff: i % 2 ? 380 : 160, q: 3, d: 0.08, v: 0.3 }); });
    for (let i = 0; i < stars * 3; i++) noise({ at: 0.8 + i * 0.3, ff: 1100 + (i % 3) * 350, q: 0.7, a: 0.12, d: 0.4, v: 0.05 * stars });
  },
  boom() { noise({ ff: 180, q: 0.7, d: 0.5, v: 0.4 }); noise({ at: 0.15, ff: 3500, q: 0.6, d: 0.5, v: 0.08 }); },
  meow() { tone(620, { to: 430, a: 0.08, d: 0.35, v: 0.16, type: 'sawtooth', filter: 'bandpass', ff: 1100, vib: 6 }); },
  honk() { [0, 0.2].forEach(at => { tone(415, { type: 'square', filter: 'lowpass', ff: 1500, d: 0.1, hold: 0.05, v: 0.12, at }); tone(520, { type: 'square', filter: 'lowpass', ff: 1500, d: 0.1, hold: 0.05, v: 0.1, at }); }); },
  shutters() { noise({ ff: 700, d: 0.05, v: 0.3 }); noise({ ff: 500, d: 0.06, v: 0.3, at: 0.13 }); },
};
