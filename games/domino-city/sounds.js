// Clockwork: ratchets, tin taps, a small bell and a music box.
import { tone, noise, tune, hz } from '../../shared/sound.js';
const tink = (f, v = 0.12, at = 0) => { tone(f, { d: 0.09, v, at, type: 'triangle' }); tone(f * 2.76, { d: 0.05, v: v * 0.5, at }); };
const box = { type: 'sine', d: 0.5, v: 0.16 };
export const sounds = {
  tick() { noise({ ff: 4200, q: 6, d: 0.018, v: 0.22 }); },
  clack() { noise({ ff: 1500, q: 3, d: 0.03, v: 0.35 }); tink(740, 0.08); },
  guard() { tink(980, 0.16); tink(1310, 0.13, 0.07); noise({ ff: 2200, d: 0.03, v: 0.25 }); },
  lift() { tink(760, 0.14); tink(560, 0.12, 0.07); },
  wind() { for (let i = 0; i < 7; i++) noise({ ff: 2600 + i * 180, q: 5, d: 0.02, v: 0.25, at: i * 0.055 }); },
  caw() { [0, 0.22].forEach(at => tone(560, { to: 380, type: 'sawtooth', filter: 'bandpass', ff: 1300, q: 2, d: 0.15, v: 0.3, at })); },
  jam() { noise({ ff: 700, q: 1, d: 0.12, v: 0.5 }); [500, 430, 370].forEach((f, i) => tone(f, { type: 'square', filter: 'bandpass', ff: 1800, d: 0.05, v: 0.14, at: 0.05 + i * 0.08 })); },
  bell(late) { const f = late ? 440 : 660; [1, 2.76, 5.4].forEach((k, i) => tone(f * k, { d: 1.3 / (i + 1), v: 0.2 / (i + 1) })); },
  oil() { tone(300, { to: 900, d: 0.18, v: 0.14 }); tone(420, { to: 1200, d: 0.14, v: 0.12, at: 0.18 }); },
  tap() { tink(620, 0.12); },
  star(i) { tink([880, 1108, 1320][i], 0.2); },
  parade(n) { tune([[79, 0], [76, 1], [72, 2], [76, 3], [79, 4], [84, 6], [83, 7], [84, 8], [88, 9], [84, 10]].slice(0, 4 + n * 2).map(([k, t]) => [hz(k), t]), 0.17, box); for (let i = 0; i < 8; i++) noise({ ff: i % 2 ? 2600 : 900, q: 3, d: 0.03, v: 0.2, at: i * 0.17 }); },
};
