// Rules only, no screen code. A few old sales of the same kind of thing, and one new thing to price.
import { rng } from '../../shared/random.js';
import { THINGS, RISE, NETS, MOODS, KINDS } from './data.js';
export const fair = (kind, size, age = 0) => kind.base * size ** kind.power / (1 + RISE) ** age;
const cdf = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
// How many coins this net earns on average, if the price wobbles around its fair value
export const worth = (t, guess, net) => { const f = x => cdf(Math.log(x / t.mid) / MOODS[t.mood].s); return NETS[net].pay * Math.max(0, f(guess * (1 + NETS[net].w)) - f(guess * (1 - NETS[net].w))); };
export const caught = (t, guess, net) => Math.abs(t.price - guess) <= guess * NETS[net].w + 0.5;
export const best = t => NETS.map((_, net) => ({ net, guess: Math.round(t.mid), v: worth(t, t.mid, net) })).reduce((a, b) => b.v > a.v ? b : a);
export const lost = (t, guess, net) => net === null ? best(t).v : Math.max(0, best(t).v - worth(t, guess, net));
// Ways to guess. careful: adjusts size and year of every sale. metre: average price for each metre, times the size
const mean = a => a.reduce((x, y) => x + y, 0) / a.length, NET = [0, 1, 2];
export const careful = t => ({ guess: Math.exp(mean(t.sales.map(q => Math.log(q.price * (1 + RISE) ** q.age * (t.size / q.size) ** 0.65)))), net: NET[t.mood] });
export const metre = t => ({ guess: mean(t.sales.map(q => q.price / q.size)) * t.size, net: NET[t.mood] });
export const copy = t => ({ guess: [...t.sales].sort((a, b) => Math.abs(a.size - t.size) - Math.abs(b.size - t.size))[0].price, net: NET[t.mood] });
export const between = t => { const [a, b] = [...t.sales].sort((x, y) => Math.abs(x.size - t.size) - Math.abs(y.size - t.size)).slice(0, 2).sort((x, y) => x.size - y.size); return { guess: Math.max(1, a.price + (b.price - a.price) * (t.size - a.size) / (b.size - a.size)), net: NET[t.mood] }; }; // a straight line through two sales
export function makeThing(r, round, kind, mood) {
  for (;;) {
    const z = [0.02, 0.18, 0.42, round ? 0.55 : 1].map(f => Math.round(kind.a + (kind.b - kind.a) * Math.min(1, Math.max(0, f + (r.next() - 0.5) * 0.08)))), size = Math.round(kind.a + (kind.b - kind.a) * (round ? 0.88 + r.next() * 0.12 : 0.55 + r.next() * 0.2)), wob = () => { let g = 0; for (let i = 0; i < 6; i++) g += r.next(); return Math.exp((g - 3) / 0.7071 * MOODS[mood].s); };
    const sales = z.map(s => { const age = round ? r.int(2, 8) : r.int(0, 1) ; return { size: s, age, price: Math.round(fair(kind, s, age) * wob()) }; }); if (new Set(z).size < 4 || z.includes(size)) continue;
    const t = { kind: KINDS.indexOf(kind), mood, size, sales: r.shuffle(sales), mid: fair(kind, size), price: Math.round(fair(kind, size) * wob()) }, c = careful(t), m = metre(t); if (lost(t, c.guess, c.net) > 14 || Math.abs(m.guess / t.mid - 1) < 0.12) continue; const v = [...sales.map(q => q.price), t.price, t.mid]; if (sales.some((a, i) => sales.some((b, j) => j < i && Math.abs(a.price - b.price) < Math.max(...v) * 0.02))) continue; t.max = Math.ceil(Math.max(...v, m.guess * 0.9) * 1.2 / 50) * 50; return t;
  }
}
export const makeGame = seed => { const r = rng(seed * 3121 + 9), kinds = r.shuffle(KINDS.map((_, i) => i)); return [0, 1].map(round => { const moods = r.shuffle([0, 0, 1, 1, 2]); return Array.from({ length: THINGS }, (_, i) => makeThing(r, round, KINDS[kinds[round * THINGS + i]], moods[i])); }); };
export const stars = sum => sum <= 130 ? 3 : sum <= 240 ? 2 : 1;
