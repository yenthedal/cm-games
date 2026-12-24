// Rules only, no screen code. A crane stands on one spot. It turns to a parcel, hooks it, and turns to the parcel's place.
import { rng } from '../../shared/random.js';
import { JOBS, PARCELS, SPOTS, PAY, TURN, HOOK, REACH, WIND } from './data.js';
const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const angle = (s, p) => (Math.atan2(p[0] - s[0], s[1] - p[1]) * 180 / Math.PI + 360) % 360; // 0 is up, clockwise
export const turn = (a, b) => ((b - a + 540) % 360) - 180; // the short way, below zero is to the left
// parcel: { from, to, weight 0..2, kite, under: the parcel that must be there before, or -1 }
export const reach = (job, spot, i) => Math.max(far(job.spots[spot], job.parcels[i].from), far(job.spots[spot], job.parcels[i].to)) <= REACH[job.parcels[i].weight];
export const fresh = () => ({ at: 0, time: 0, done: [] });
export function why(job, spot, st, i) { const p = job.parcels[i]; if (st.done.includes(i)) return 'done'; if (!reach(job, spot, i)) return 'far'; if (p.under >= 0 && !st.done.includes(p.under)) return 'below'; if (p.kite && st.time >= job.wind) return 'wind'; return ''; }
export function lift(job, spot, st, i) { const s = job.spots[spot], p = job.parcels[i], a = angle(s, p.from), b = angle(s, p.to); return { at: b, time: st.time + (Math.abs(turn(st.at, a)) + Math.abs(turn(a, b))) / TURN + HOOK, done: [...st.done, i] }; }
export const coins = st => st.done.length ? Math.max(0, Math.round(st.done.length * PAY - st.time)) : 0;
const value = st => st.done.length * PAY - st.time;
// Exact: for every set of placed parcels and every last parcel, only the quickest way matters
export function bestFrom(job, spot) {
  const n = job.parcels.length, s = job.spots[spot], A = job.parcels.map(p => angle(s, p.from)), B = job.parcels.map(p => angle(s, p.to)), own = A.map((a, i) => Math.abs(turn(a, B[i]))), ok = A.map((_, i) => reach(job, spot, i)), size = 1 << n, time = new Float64Array(size * n).fill(Infinity), prev = new Int8Array(size * n).fill(-1); let top = { v: 0, set: 0, last: -1 };
  const step = (set, last, t0) => { for (let i = 0; i < n; i++) { const p = job.parcels[i]; if (set & (1 << i) || !ok[i] || (p.under >= 0 && !(set & (1 << p.under))) || (p.kite && t0 >= job.wind)) continue; const t = t0 + (Math.abs(turn(last < 0 ? 0 : B[last], A[i])) + own[i]) / TURN + HOOK, q = (set | (1 << i)) * n + i; if (t < time[q]) { time[q] = t; prev[q] = last; } } }; step(0, -1, 0);
  for (let set = 1; set < size; set++) { let c = 0; for (let v = set; v; v &= v - 1) c++; for (let l = 0; l < n; l++) { const t = time[set * n + l]; if (t === Infinity) continue; if (c * PAY - t > top.v) top = { v: c * PAY - t, set, last: l }; step(set, l, t); } }
  const order = []; for (let set = top.set, l = top.last; l >= 0;) { order.unshift(l); const q = prev[set * n + l]; set &= ~(1 << l); l = q; } return { spot, st: order.reduce((st, i) => lift(job, spot, st, i), fresh()), value: top.v };
}
export const best = job => job.spots.map((_, s) => bestFrom(job, s)).reduce((a, b) => b.value > a.value ? b : a);
const follow = (job, spot, pick) => { let st = fresh(); for (;;) { const can = job.parcels.map((_, i) => i).filter(i => !why(job, spot, st, i)); if (!can.length) return st; st = lift(job, spot, st, pick(can, st)); } };
export const nearest = (job, spot) => { const s = job.spots[spot]; return follow(job, spot, (can, st) => can.reduce((b, i) => Math.abs(turn(st.at, angle(s, job.parcels[i].from))) < Math.abs(turn(st.at, angle(s, job.parcels[b].from))) ? i : b)); };
export const inOrder = (job, spot) => follow(job, spot, can => can[0]);
export const middle = job => job.spots.reduce((b, s, i) => { const d = q => job.parcels.reduce((a, p) => a + far(q, p.from) + far(q, p.to), 0); return d(s) < d(job.spots[b]) ? i : b; }, 0); // the spot that is close to everything on average
export function makeJob(r, round) {
  const put = (list, gap, box) => { for (let k = 0; k < 200; k++) { const p = [r.int(box[0], box[1]), r.int(box[2], box[3])]; if (list.every(([q, g]) => far(p, q) >= Math.max(gap, g))) { list.push([p, gap]); return p; } } return null; };
  for (;;) {
    const used = [], spots = Array.from({ length: SPOTS }, () => put(used, 24, [22, 78, 26, 88])); if (spots.includes(null)) continue; used.forEach(u => { u[1] = 13; }); const home = spots[r.int(0, SPOTS - 1)], heavy = (a, b) => { const d = Math.max(far(home, a), far(home, b)), can = [2, 1, 0].filter(w => d <= REACH[w]); return can.length ? r.next() < 0.6 ? can[0] : r.pick(can) : 9; }, places = Array.from({ length: 5 }, () => put(used, 14.5, [8, 92, 9, 103])), from = Array.from({ length: PARCELS }, () => put(used, 14.5, [8, 92, 9, 103])); if (places.includes(null) || from.includes(null)) continue;
    const seat = [0, 1, 2, 3, 4, 0, 1], parcels = from.map((f, i) => ({ from: f, to: places[seat[i]], weight: heavy(f, places[seat[i]]), kite: false, under: i > 4 ? i - 5 : -1 })); if (parcels.some(p => p.weight === 9) || !parcels.some(p => p.weight === 2)) continue; if (round) for (const i of r.shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 3)) { parcels[i].kite = true; parcels[i].weight = 0; } const ids = r.shuffle([0, 1, 2, 3, 4, 5, 6]), mixed = ids.map(i => ({ ...parcels[i], under: parcels[i].under < 0 ? -1 : ids.indexOf(parcels[i].under) })); // letters say nothing about the order
    const job = { spots, parcels: mixed, wind: round ? r.int(...WIND) : 999 }, can = job.spots.map((_, s) => job.parcels.filter((_, i) => reach(job, s, i)).length); if (!can.includes(PARCELS) || Math.min(...can) === PARCELS) continue; const all = job.spots.map((_, s) => bestFrom(job, s)), top = all.reduce((a, b) => b.value > a.value ? b : a); if (top.st.done.length < PARCELS || all.filter(a => a.value > top.value - 8).length > 1 || all.filter(a => a.value > 20).length < 2) continue; if (value(nearest(job, top.spot)) > top.value - 8 || value(inOrder(job, top.spot)) > top.value - 14) continue; return { ...job, top };
  }
}
export const makeGame = seed => { const r = rng(seed * 2111 + 29); return [0, 1].map(round => Array.from({ length: JOBS }, () => makeJob(r, round))); };
export const stars = lost => lost <= 16 ? 3 : lost <= 50 ? 2 : 1; // coins below the best, in one round
