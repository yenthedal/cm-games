// Rules only, no screen code. A scene is shot many times. Help stops some falls, and some help fades with every take.
import { rng } from '../../shared/random.js';
import { SCENES, FALL, TICKET, EXTRA, TAKES, HARM, KINDS, SCENE } from './data.js';
export const ORDER = ['away', 'swap', 'rail', 'rule', 'wear'];
// Chance of a fall in take t (0, 1, ...) with this help
export const slip = (picks, t) => picks.reduce((p, k) => p * (1 - KINDS[k].stops * KINDS[k].fade ** t), FALL);
export const falls = (s, picks) => { let e = 0; for (let t = 0; t < s.takes; t++) e += slip(picks, t); return e; };
export const price = (s, picks) => picks.reduce((a, k) => a + s.cards[k], 0);
export const cost = (s, picks) => price(s, picks) + s.harm * falls(s, picks); // what a choice costs on average
export const sets = s => { const k = Object.keys(s.cards); return Array.from({ length: 1 << k.length }, (_, m) => k.filter((_, i) => m >> i & 1)); };
export const best = s => sets(s).reduce((a, p) => cost(s, p) < cost(s, a) - 1e-9 ? p : a, []);
export const real = (s, picks) => s.luck.slice(0, s.takes).map((l, t) => l < slip(picks, t)); // true: this take ends on the floor
export const coins = (s, picks) => Math.max(0, EXTRA + TICKET * s.takes - price(s, picks) - s.harm * real(s, picks).filter(Boolean).length);
// Habits. cheap: a rule and something to wear, always. dear: always the strongest. all: buys everything
export const cheap = s => Object.keys(s.cards).filter(k => k === 'rule' || k === 'wear');
export const dear = s => [ORDER.find(k => s.cards[k])];
export const everything = s => Object.keys(s.cards);
export const nothing = () => [];
export function makeScene(r, round, id) {
  for (;;) {
    const drop = r.pick([null, 'swap', 'rail', round ? 'rail' : 'away']), cards = {}; for (const k of ORDER) if (k !== drop) cards[k] = r.int(...KINDS[k].price); const s = { id, takes: r.int(...TAKES[round]), harm: r.int(...HARM[round]), cards }; s.luck = Array.from({ length: 16 }, () => r.next()); s.top = best(s);
    const v = cost(s, s.top), gap = sets(s).map(p => cost(s, p) - v).sort((a, b) => a - b)[1]; if (gap < 1.5) continue; if (cost(s, round ? cheap(s) : dear(s)) - v < 10) continue; return s;
  }
}
export const makeGame = seed => { const r = rng(seed * 2903 + 36), ids = r.shuffle(SCENE.map(q => q.id)); return [0, 1].map(round => Array.from({ length: SCENES }, (_, i) => makeScene(r, round, ids[round * SCENES + i]))); };
export const stars = lost => lost <= 40 ? 3 : lost <= 110 ? 2 : 1;
