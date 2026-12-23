// Thread through cloth, a plucked string for each hour, snores for Golu.
import { tone, noise, hz } from '../../shared/sound.js';
const pluck = (n, at = 0, v = 0.22, d = 0.5) => { tone(hz(n), { type: 'triangle', a: 0.003, d, v, at }); tone(hz(n + 12), { a: 0.002, d: d * 0.3, v: v * 0.3, at }); };
const SC = [55, 57, 60, 62, 64, 67, 69, 72, 74, 76, 79];
export const sounds = {
  start() { [60, 64, 67, 72].forEach((k, i) => pluck(k, i * 0.12)); }, tap() { pluck(67, 0, 0.12, 0.15); }, tick() { tone(900, { d: 0.02, v: 0.08, type: 'square' }); },
  slide(h) { noise({ ff: 3200, q: 2, d: 0.05, v: 0.12 }); pluck(SC[Math.min(10, h)], 0, 0.16, 0.3); }, stuck() { tone(180, { to: 120, type: 'triangle', d: 0.12, v: 0.25 }); }, hour(h) { pluck(SC[h % 11], 0, 0.14, 0.35); },
  knot() { noise({ ff: 1400, q: 1, d: 0.18, v: 0.3 }); tone(500, { to: 180, type: 'sawtooth', filter: 'lowpass', ff: 900, d: 0.25, v: 0.2 }); }, bell() { [0, 0.18].forEach(at => { tone(1320, { d: 0.5, v: 0.15, at }); tone(1980, { d: 0.3, v: 0.07, at }); }); }, snore() { noise({ ff: 240, q: 2, a: 0.35, d: 0.4, v: 0.35 }); noise({ ff: 1100, q: 3, a: 0.2, d: 0.3, v: 0.08, at: 0.7 }); },
  meow() { tone(620, { to: 880, a: 0.05, d: 0.15, v: 0.15, type: 'triangle' }); tone(880, { to: 500, d: 0.3, v: 0.15, type: 'triangle', at: 0.15 }); }, star(i) { pluck(72 + i * 4, 0, 0.3, 0.8); }, win(n) { [60, 64, 67, 72, 71, 72, 76, 79, 84].slice(0, 3 + n * 2).forEach((k, i) => { pluck(k, i * 0.15, 0.24, 0.6); pluck(k - 12, i * 0.15, 0.14, 0.4); }); },
};
