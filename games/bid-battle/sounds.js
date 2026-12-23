// The market: a rubber stamp, wooden letters, slapped paper, a hand bell and a crowd.
import { tone, noise, hz } from '../../shared/sound.js';
const thud = (at = 0, v = 0.6) => { tone(120, { to: 48, d: 0.13, v, at }); noise({ ff: 700, q: 0.6, d: 0.04, v: v * 0.6, at }); };
const drum = (at, hi, v = 0.35) => { tone(hi ? 330 : 140, { to: hi ? 240 : 70, d: hi ? 0.09 : 0.2, v, at }); noise({ ff: hi ? 1800 : 400, q: 1, d: 0.03, v: v * 0.4, at }); };
export const sounds = {
  type(up) { noise({ ff: up ? 1900 : 1400, q: 5, d: 0.03, v: 0.45 }); tone(up ? 420 : 330, { d: 0.03, v: 0.12, type: 'triangle' }); },
  stamp() { thud(); }, small(i = 0) { thud(0, 0.3 + i * 0.03); },
  slap() { noise({ ff: 1200, ffTo: 300, q: 0.5, d: 0.12, v: 0.5 }); }, brush() { [0, 0.18].forEach(at => noise({ ff: 900, q: 0.7, a: 0.05, d: 0.12, v: 0.22, at })); },
  bell() { [2100, 3170, 4480].forEach((f, i) => tone(f, { d: 0.7 - i * 0.18, v: 0.1 / (i + 1) })); }, 
  crowd(n = 3) { for (let i = 0; i < n * 3; i++) noise({ ff: 350 + (i * 173) % 700, q: 5, a: 0.06, d: 0.16, v: 0.1, at: i * 0.07 }); },
  sold() { thud(0, 0.8); sounds.bell(); }, gain() { [0, 0.07, 0.15, 0.2].forEach((at, i) => tone(1500 + i * 190, { type: 'triangle', d: 0.12, v: 0.14, at })); },
  loss() { tone(200, { to: 90, type: 'sawtooth', filter: 'lowpass', ff: 500, d: 0.5, v: 0.28 }); }, look() { [0, 0.11, 0.22, 0.33].forEach((at, i) => noise({ ff: 500 + i * 60, q: 3, d: 0.04, v: 0.35, at })); },
  news() { [0, 0.15, 0.3, 0.38].forEach((at, i) => drum(at, i % 2)); }, tick() { noise({ ff: 1000, q: 8, d: 0.03, v: 0.3 }); }, goat() { tone(410, { to: 350, type: 'sawtooth', filter: 'bandpass', ff: 1100, vib: 11, vibBy: 0.09, a: 0.03, hold: 0.35, d: 0.15, v: 0.3 }); },
  star(i) { thud(0, 0.5); tone(hz(67 + i * 4), { type: 'triangle', d: 0.4, v: 0.2 }); },
  win(n) { for (let i = 0; i < 4 + n * 4; i++) drum(i * 0.14, i % 3 === 1 || i % 4 === 3); [62, 66, 69, 74, 69, 74, 78].slice(0, 1 + n * 2).forEach((k, i) => tone(hz(k), { type: 'sawtooth', filter: 'lowpass', ff: 1500, d: 0.24, v: 0.14, at: i * 0.28 })); },
};
