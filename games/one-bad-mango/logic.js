// Rules only, no screen code. seen = [tasted on top, sour on top, tasted underneath, sour underneath]
import { rng } from '../../shared/random.js';
import { KINDS, CRATES, WIN, HURT, MOST, SELLERS } from './data.js';

const like = (p, n, s) => p ** s * (1 - p) ** (n - s);
// Chance that the crate is good, after what was tasted
export function trust(round, past, seen) { const k = KINDS[round], g = past * like(k.good[0], seen[0], seen[1]) * like(k.good[1], seen[2], seen[3]), b = (1 - past) * like(k.bad[0], seen[0], seen[1]) * like(k.bad[1], seen[2], seen[3]); return g / (g + b); }
export const buying = t => t * WIN - (1 - t) * HURT;
const memo = new Map();
// Average coins from here on, when every later choice is the best one
export function value(round, past, seen) { const key = `${round}|${past}|${seen}`; let v = memo.get(key); if (v === undefined) { v = Math.max(...options(round, past, seen)); memo.set(key, v); } return v; }
// [buy, send back, taste on top, taste underneath]
export function options(round, past, seen) {
  const t = trust(round, past, seen), k = KINDS[round], out = [buying(t), 0, -Infinity, -Infinity]; if (seen[0] + seen[2] >= MOST) return out;
  for (const d of round ? [0, 1] : [0]) { if (seen[d * 2] >= (round ? 12 : 24)) continue; const p = t * k.good[d] + (1 - t) * k.bad[d], a = [...seen], b = [...seen]; a[d * 2]++; b[d * 2]++; b[d * 2 + 1]++; out[2 + d] = -k.price[d] + (1 - p) * value(round, past, a) + p * value(round, past, b); }
  if (!round) out[3] = out[2]; return out;
}
export const best = (round, past, seen) => { const o = options(round, past, seen); return o.indexOf(Math.max(...o)); };
// Plays one crate with a rule that returns 0 buy, 1 send back, 2 top, 3 underneath
export function play(round, c, rule) { let seen = [0, 0, 0, 0], cost = 0, slip = 0; const next = [0, 12]; for (;;) { const o = options(round, c.past, seen), a = rule(round, c, seen); slip += Math.max(...o) - o[a]; if (a < 2) return { coins: (a ? 0 : c.good ? WIN : -HURT) - cost, slip, buy: a === 0, tastes: seen[0] + seen[2] }; const d = a - 2; cost += KINDS[round].price[d]; const m = c.sour[next[d]++]; seen = [...seen]; const j = round ? d : 0; seen[j * 2]++; seen[j * 2 + 1] += m; } }
export const wise = (r, c, s) => best(r, c.past, s), fussy = (r, c, s) => s[1] + s[3] ? 1 : s[0] + s[2] >= 3 ? 0 : 2, trusting = () => 0, topper = (r, c, s) => s[0] < 5 ? 2 : s[1] >= 2 ? 1 : 0;
export function makeGame(seed) {
  const r = rng(seed * 1009 + 39), names = r.shuffle(SELLERS); return [0, 1].map(round => { for (;;) { const crates = Array.from({ length: CRATES }, (_, i) => { const past = r.pick([4, 5, 5, 6, 6, 7, 8]) / 10, good = r.next() < past, k = KINDS[round], p = good ? k.good : k.bad; return { name: names[(i + round * 5) % names.length], past, good, sour: Array.from({ length: 24 }, (_, j) => r.next() < p[j < 12 ? 0 : 1]) }; }), g = crates.filter(c => c.good).length; if (g < 3 || g > 6 || !crates.some(c => c.good && c.sour.slice(0, 3).some(x => x))) continue; const n = c => c.sour.filter(x => x).length; if (crates.some(c => c.good ? n(c) > 5 : n(c) < 6)) continue; return crates; } });
}
export const run = (round, crates, rule) => crates.reduce((a, c) => { const p = play(round, c, rule); return { coins: a.coins + p.coins, slip: a.slip + p.slip }; }, { coins: 0, slip: 0 });
export const stars = slip => slip <= 12 ? 3 : slip <= 32 ? 2 : 1;
