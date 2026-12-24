// Rules only, no screen code. Three mud houses, one crew, and a sky with sure and unsure weeks.
import { rng } from '../../shared/random.js';
import { VILLAGES, WEEKS, HOUSES, COVER, EARLY, PAY } from './data.js';
// a village: { houses: [{ steps: ['wall', ..., 'roof', 'inside', ...], pay }], sky: chance of rain for each week (0, 0.5, 1), rain: what happens }
export const next = (v, s, h) => v.houses[h].steps[s[h]];
// One week. s: steps done in each house. h: house or -1. Rain washes one wall off every house without a roof
export function week(v, s, w, h, wet, cloth) {
  const out = [...s]; let pay = cloth ? -COVER : 0, note = h < 0 ? 'rest' : '', melt = [];
  if (h >= 0) { const step = next(v, s, h); if (!step) note = 'late'; else if (wet && step !== 'inside' && !cloth) note = 'wet'; else { out[h]++; note = step; if (out[h] === v.houses[h].steps.length) { pay += v.houses[h].pay + EARLY * (WEEKS - 1 - w); note = 'done'; } } }
  if (wet) v.houses.forEach((q, i) => { if (out[i] > 0 && v.houses[i].steps[out[i] - 1] === 'wall' && !(cloth && i === h)) { out[i]--; melt.push(i); } });
  return { s: out, pay, note, melt };
}
// The best average value of every choice, from the last week back to the first
export function solve(v) {
  const memo = new Map(), n = v.houses.map(q => q.steps.length + 1), key = (s, w) => ((s[0] * n[1] + s[1]) * n[2] + s[2]) * (WEEKS + 1) + w;
  const value = (s, w) => { if (w >= WEEKS) return 0; const k = key(s, w); if (memo.has(k)) return memo.get(k); let b = -1e9; for (const c of choices(v, s, w)) b = Math.max(b, worth(s, w, c)); memo.set(k, b); return b; };
  const worth = (s, w, [h, cloth]) => { const p = v.sky[w]; let e = 0; for (const [q, wet] of [[1 - p, false], [p, true]]) if (q) { const r = week(v, s, w, h, wet, cloth); e += q * (r.pay + value(r.s, w + 1)); } return e; };
  return { value, worth };
}
export const choices = (v, s, w) => { const out = [[-1, false]]; for (let h = 0; h < HOUSES; h++) if (next(v, s, h)) { out.push([h, false]); if (v.sky[w] && next(v, s, h) !== 'inside') out.push([h, true]); } return out; };
export const START = [0, 0, 0];
// Plays a whole village with a way of choosing. Gives real coins, and what the choices lost on average
export function run(v, pick, sol = solve(v)) { let s = START, coins = 0, lost = 0; const log = []; for (let w = 0; w < WEEKS; w++) { const c = pick(v, s, w, sol); lost += sol.value(s, w) - sol.worth(s, w, c); const r = week(v, s, w, c[0], v.rain[w], c[1]); coins += r.pay; log.push({ w, c, ...r }); s = r.s; } return { coins, lost, s, log }; }
export const planner = (v, s, w, sol) => choices(v, s, w).reduce((a, c) => sol.worth(s, w, c) > sol.worth(s, w, a) + 1e-9 ? c : a);
const open = (v, s, h) => next(v, s, h) && next(v, s, h) !== 'inside';
export const oneByOne = (v, s) => [[0, 1, 2].find(h => next(v, s, h)) ?? -1, false]; // finish one house, then the next
export const richest = (v, s) => [[0, 1, 2].filter(h => next(v, s, h)).sort((a, b) => v.houses[b].pay - v.houses[a].pay)[0] ?? -1, false];
export const turns = (v, s) => [[0, 1, 2].filter(h => next(v, s, h)).sort((a, b) => s[a] - s[b])[0] ?? -1, false]; // a little everywhere
export const roofs = (v, s, w) => { const wet = v.sky[w] === 1, a = [0, 1, 2]; const o = a.filter(h => open(v, s, h)).sort((x, y) => s[y] - s[x]), i = a.filter(h => next(v, s, h) === 'inside'); return [(wet ? i[0] ?? -1 : o[0] ?? i[0] ?? -1), false]; }; // open work while it is dry, one roof after the other
export function makeVillage(r, round) {
  for (;;) {
    const houses = Array.from({ length: HOUSES }, () => { const walls = r.int(1, 2), inn = r.int(1, 3); return { steps: [...Array(walls).fill('wall'), 'roof', ...Array(inn).fill('inside')], pay: PAY[Math.min(4, walls + inn - 2 + r.int(0, 1))] }; });
    const total = houses.reduce((a, q) => a + q.steps.length, 0); if (total < 12 || total > 13) continue;
    const from = round ? r.int(4, 5) : r.int(7, 8), sky = Array(WEEKS).fill(0); // round 2: early rain, then a dry break, then more rain
    if (!round) for (let w = from; w < WEEKS; w++) sky[w] = w === from ? 0.5 : 1; else { const gap = from + 3; for (let w = from; w < WEEKS; w++) sky[w] = w === from || w === gap + 2 ? 0.5 : w >= gap && w < gap + 2 ? 0 : 1; if (r.int(0, 1)) sky[r.int(1, 2)] = 0.5; }
    const v = { houses, sky, rain: sky.map(p => p === 1 || (p > 0 && r.next() < 0.5)) }, sol = solve(v), top = sol.value(START, 0), bad = [oneByOne, richest, turns].map(f => run(v, f, sol).lost); if (top < 150 || Math.min(...bad) < 25) continue; return { ...v, top, sol };
  }
}
export const makeGame = seed => { const r = rng(seed * 1733 + 8); return [0, 1].map(round => Array.from({ length: VILLAGES }, () => makeVillage(r, round))); };
export const stars = lost => lost <= 30 ? 3 : lost <= 100 ? 2 : 1;
