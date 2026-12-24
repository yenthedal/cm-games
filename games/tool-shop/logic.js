// Rules only, no screen code. You buy tools, and every job is done by the cheapest tool that can find the thing.
import { rng } from '../../shared/random.js';
import { TRIPS, JOBS, SHELF, PURSE, THINGS, DEPTHS, PAY, TOOLS } from './data.js';
export const tool = id => TOOLS.find(t => t.id === id);
export const price = ids => ids.reduce((a, id) => a + tool(id).price, 0);
// Why a tool cannot find the thing, or '' if it can
export function why(t, job) { if (!t.sees.some(s => THINGS[job.thing].is.includes(s))) return 'kind'; if (job.depth > t.deep) return 'deep'; if (t.soil && !t.soil.includes(job.soil)) return 'soil'; if (t.grip && !job.end) return 'end'; return ''; }
export function finder(ids, job) { const can = ids.map(tool).filter(t => !why(t, job) && (t.each ?? 0) < job.pay).sort((a, b) => (a.each ?? 0) - (b.each ?? 0)); return can[0]?.id ?? null; }
export function gain(trip, ids) { return trip.jobs.reduce((a, j) => { const f = finder(ids, j); return f ? a + j.pay - (tool(f).each ?? 0) : a; }, 0) - price(ids); }
export function best(trip) { let top = { v: 0, ids: [] }; for (let k = 1; k < 1 << trip.shelf.length; k++) { const ids = trip.shelf.filter((_, i) => k >> i & 1); if (price(ids) > PURSE) continue; const v = gain(trip, ids); if (v > top.v || (v === top.v && ids.length < top.ids.length)) top = { v, ids }; } return top; }
const greedy = (trip, f) => { const ids = []; for (const id of [...trip.shelf].sort((a, b) => f(b) - f(a))) if (price([...ids, id]) <= PURSE) ids.push(id); return ids; };
export const dearest = trip => greedy(trip, id => tool(id).price); // the dearest must be the best
export const everything = trip => greedy(trip, id => -tool(id).price); // as many tools as possible
export const one = trip => { const l = trip.shelf.map(id => [id]).sort((a, b) => trip.jobs.filter(j => finder(b, j)).length - trip.jobs.filter(j => finder(a, j)).length); return l[0]; }; // the one that does most jobs
const CART = [[true, false, null], [false, false, null]]; // is the loudest tool part of the best answer? null: either way
export function makeTrip(r, round, k) {
  for (;;) {
    const shelf = r.shuffle(['cart', 'twig', ...r.shuffle(['wand', 'clip', 'hat', 'horn', 'pan', 'vacuum', 'worm']).slice(0, SHELF - 2)]), jobs = Array.from({ length: JOBS }, () => { const thing = r.pick(Object.keys(THINGS)), depth = r.pick(DEPTHS), [lo, hi] = PAY[depth], soil = r.pick(round ? ['wet', 'wet', 'clay', 'sand'] : ['sand', 'stony', 'clay']); return { thing, depth, soil, end: THINGS[thing].is.includes('metal') && r.next() < 0.5, pay: r.int(lo / 5, hi / 5) * 5 }; }), trip = { shelf, jobs };
    const top = best(trip); if (top.ids.length < 2 || top.v < 60 || new Set(jobs.map(j => j.thing)).size < 4 || (CART[round][k] !== null && top.ids.includes('cart') !== CART[round][k])) continue; if ([dearest, everything, one].some(f => gain(trip, f(trip)) > top.v - 15)) continue; return { ...trip, top };
  }
}
export const makeGame = seed => { const r = rng(seed * 2309 + 52); return [0, 1].map(round => Array.from({ length: TRIPS }, (_, k) => makeTrip(r, round, k))); };
export const stars = lost => lost <= 24 ? 3 : lost <= 75 ? 2 : 1; // coins below the best in one round
