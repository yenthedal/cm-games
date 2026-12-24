// Rules only, no screen code. A plan gives the day (0 to 7) of every job.
import { rng } from '../../shared/random.js';
import { JOBS, DAYS, REAL, HABIT, TELLERS, ACCIDENT } from './data.js';
const N = JOBS.length, at = id => JOBS.findIndex(j => j.id === id);
export const broken = (link, plan) => plan[link.b] < plan[link.a] + 1 + (link.gap ?? 0);
export const price = (w, plan) => plan.reduce((a, d, j) => a + w.price[j][d], 0);
export const accidents = (w, plan) => w.links.filter(l => l.real && broken(l, plan));
export const cost = (w, plan) => price(w, plan) + accidents(w, plan).length * ACCIDENT;
// Tries every order of the jobs, day by day, and keeps the cheapest way for each set of finished jobs. obey: which links must hold
export function best(w, obey = l => l.real) {
  const links = w.links.filter(obey), memo = new Map(); // state: jobs done, and the job of the day before (for the drying days)
  const go = (done, last, day) => { if (day === DAYS) return { v: 0, order: [] }; const key = done * 16 + last + 1; if (memo.has(key)) return memo.get(key); let b = { v: Infinity, order: [] }; for (let j = 0; j < N; j++) { if (done >> j & 1 || links.some(l => l.b === j && (!(done >> l.a & 1) || (l.gap && last === l.a)))) continue; const r = go(done | 1 << j, j, day + 1), v = r.v + w.price[j][day]; if (v < b.v) b = { v, order: [j, ...r.order] }; } memo.set(key, b); return b; };
  const r = go(0, -1, 0); return { cost: r.v, plan: r.order.length ? JOBS.map((_, j) => r.order.indexOf(j)) : null };
}
const free = (links, a, b) => { const seen = new Set([b]), q = [b]; while (q.length) { const x = q.pop(); if (x === a) return false; for (const l of links) if (l.a === x && !seen.has(l.b)) { seen.add(l.b); q.push(l.b); } } return true; };
export function makeWedding(r, round) {
  for (;;) {
    const links = [], say = r.shuffle(TELLERS), used = new Set(), real = r.shuffle(REAL).filter(l => { const k = l.a + l.b; if (used.has(k) || used.has(`${l.b}${l.a}`)) return false; used.add(k); return true; }).slice(0, round ? 4 : 3); for (const l of real) links.push({ a: at(l.a), b: at(l.b), gap: l.gap ?? 0, why: l.why, real: true }); if (round && !links.some(l => l.gap)) continue;
    const why = r.shuffle(HABIT); let guard = 0; while (links.length < (round ? 7 : 5) && guard++ < 99) { const a = r.int(0, N - 1), b = r.int(0, N - 1); if (a === b || links.some(l => (l.a === a && l.b === b) || (l.a === b && l.b === a)) || !free(links, a, b)) continue; links.push({ a, b, gap: 0, why: why[links.length], real: false }); } if (links.length < (round ? 7 : 5)) continue;
    // each job has a cheap time: help comes to the village on some days
    const price = JOBS.map(() => { const low = r.int(0, DAYS - 1), base = r.int(3, 6), step = r.int(2, 4); return Array.from({ length: DAYS }, (_, d) => base + Math.min(14, Math.abs(d - low) * step)); }), w = { links: r.shuffle(links).map((l, i) => ({ ...l, who: say[i] })), price }, b = best(w), all = best(w, () => true), none = best(w, () => false); if (!b.plan || !all.plan) continue; w.top = b;
    if (all.cost - b.cost < 14 || cost(w, none.plan) - b.cost < 14) continue; return w;
  }
}
export const makeGame = seed => { const r = rng(seed * 1511 + 1); return [0, 1].map(k => [0, 1].map(() => makeWedding(r, k))); };
export const stars = lost => lost <= 14 ? 3 : lost <= 38 ? 2 : 1; // paid more than the best, both weddings of a round
