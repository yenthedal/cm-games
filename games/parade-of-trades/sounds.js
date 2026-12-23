// On the table: dice on wood, wooden houses, card, a spoon in a tea glass, and a small harmonium.
import { tone, noise, hz } from '../../shared/sound.js';
const knock = (at = 0, f = 900, v = 0.35) => { tone(f, { to: f * 0.8, type: 'triangle', d: 0.045, v: v * 0.7, at }); noise({ ff: f * 2.2, q: 2, d: 0.025, v, at }); };
const reed = (n, at = 0, d = 0.35, v = 0.07) => { tone(hz(n), { type: 'sawtooth', filter: 'lowpass', ff: 1300, a: 0.05, hold: d * 0.5, d: d * 0.6, v, at }); tone(hz(n) * 1.004, { type: 'square', filter: 'lowpass', ff: 900, a: 0.05, hold: d * 0.5, d: d * 0.6, v: v * 0.6, at }); };
export const sounds = {
  card() { noise({ ff: 2600, ffTo: 1200, q: 0.8, a: 0.01, d: 0.08, v: 0.25 }); }, place() { noise({ ff: 1500, q: 0.7, d: 0.05, v: 0.35 }); knock(0.03, 420, 0.25); },
  shake() { for (let i = 0; i < 8; i++) knock(i * 0.055 + (i * 37 % 10) / 400, 1100 + (i * 173) % 700, 0.2); },
  land(i) { knock(0, 620 + i * 40, 0.42); knock(0.07, 760 + i * 40, 0.22); knock(0.12, 800 + i * 30, 0.12); }, tap(i = 0) { knock(0, 480 + (i % 5) * 45, 0.28); },
  done() { knock(0, 700, 0.3); reed(79, 0.02, 0.2, 0.06); }, short() { knock(0, 260, 0.4); tone(180, { to: 130, d: 0.18, v: 0.2 }); }, out() { tone(420, { to: 60, d: 0.6, v: 0.2, type: 'sawtooth', filter: 'lowpass', ff: 700 }); },
  tea() { [0, 0.13, 0.27, 0.38].forEach((at, i) => tone(2500 + (i % 2) * 260, { d: 0.18, v: 0.09, at })); }, tray() { [0, 0.09, 0.18].forEach((at, i) => knock(at, 450 + i * 70, 0.35)); }, uncle() { [57, 57, 64, 60].forEach((n, i) => reed(n, i * 0.13, 0.12, 0.12)); }, steady() { reed(67, 0, 0.3); reed(72, 0.12, 0.4); },
  bite() { [0, 0.06, 0.1].forEach(at => noise({ ff: 3200, q: 1, d: 0.03, v: 0.35, at })); }, tick() { knock(0, 1400, 0.12); }, day() { reed(72, 0, 0.12, 0.04); },
  star(i) { knock(0, 600, 0.4); reed(67 + i * 4, 0, 0.35, 0.09); }, win(n) { [60, 64, 67, 72, 71, 72, 76, 74, 79].slice(0, 3 + n * 2).forEach((k, i) => { reed(k, i * 0.19, 0.2, 0.1); knock(i * 0.19, i % 2 ? 900 : 420, 0.3); }); },
};
