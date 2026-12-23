// Domino City rules. Pure functions, no screen code.
import { PLANS, TOWNS, TOYS, PURSE, GUARD, LATE, JAM, STARS } from './data.js';
import { rng } from '../../shared/random.js';

// When each toy starts and stops, when the bell rings, and how many ticks each toy could lose unnoticed.
export function run(town, jam = {}) {
  const ids = Object.keys(town.toys), out = {};
  for (const id of ids) {
    const t = town.toys[id], start = Math.max(0, ...t.after.map(a => out[a].stop));
    out[id] = { start, stop: start + t.ticks + (jam[id] ?? 0) };
  }
  const bell = Math.max(...ids.map(id => out[id].stop));
  for (const id of [...ids].reverse()) {
    const next = ids.filter(k => town.toys[k].after.includes(id));
    out[id].spare = (next.length ? Math.min(...next.map(k => out[k].start + out[k].spare)) : bell) - out[id].stop;
  }
  return { bell, at: out };
}
export const harm = (town, id) => run(town, { [id]: town.jam }).bell - run(town).bell;
// The crow looks at every unguarded toy and jams the one that hurts most. On a tie he takes the first.
export function crow(town, guards) {
  let pick = null, late = 0;
  for (const id of Object.keys(town.toys)) {
    if (guards.includes(id)) continue;
    const h = harm(town, id);
    if (pick === null || h > late) { pick = id; late = h; }
  }
  return { pick, late };
}
export function score(town, guards) {
  const { pick, late } = crow(town, guards);
  return { pick, late, pay: guards.length * GUARD, fine: late * LATE, left: PURSE - guards.length * GUARD - late * LATE };
}
// Cheapest guard set: guard every toy that would do more than `ok` ticks of harm, for the best value of `ok`.
export function best(town) {
  const ids = Object.keys(town.toys), h = Object.fromEntries(ids.map(id => [id, harm(town, id)]));
  let top = null;
  for (let ok = 0; ok <= town.jam; ok++) {
    const guards = ids.filter(id => h[id] > ok), s = score(town, guards);
    if (!top || s.left > top.left) top = { ...s, set: guards };
  }
  return top;
}
export const chain = town => { const r = run(town); return Object.keys(town.toys).filter(id => r.at[id].spare === 0); };

function build(def, ticks, looks) {
  const plan = PLANS[def.plan], toys = {};
  for (const [id, [step, lane, after]] of Object.entries(plan)) toys[id] = { step, lane, after: [...after], ticks: ticks[id], look: looks[id] };
  return { ...def, toys, jam: JAM[def.round] };
}
// One straight line of toys, from a start to the bell?
const single = (town, set) => set.every(id => set.filter(k => town.toys[k].after.includes(id)).length <= 1 && set.filter(k => town.toys[id].after.includes(k)).length <= 1)
  && set.filter(id => !town.toys[id].after.some(a => set.includes(a))).length === 1;

const FITS = {
  plain: t => { const c = chain(t); return c.length === 3 && single(t, c); },
  slowest: t => { const c = chain(t), top = Math.max(...Object.values(t.toys).map(x => x.ticks)); return c.length <= 4 && single(t, c) && !c.some(id => t.toys[id].ticks === top); },
  twins: t => { const c = chain(t); return !single(t, c) && c.length >= 5 && c.length <= 6; },
  near: t => { const n = Object.keys(t.toys).length, b = best(t); return single(t, chain(t)) && b.late === 0 && b.set.length > chain(t).length && b.set.length <= n - 2; },
};
// Every way to oil one toy so that the longest chain moves and there is only one.
function oiled(def, old) {
  const ids = Object.keys(old.toys), was = chain(old).join(), out = [], of = key => Object.fromEntries(ids.map(k => [k, old.toys[k][key]]));
  for (const id of ids) for (let less = 2; less <= 4 && old.toys[id].ticks - less > 0; less++) {
    const t = build(def, { ...of('ticks'), [id]: old.toys[id].ticks - less }, of('look'));
    if (chain(t).join() !== was && single(t, chain(t))) out.push({ ...t, oiled: { id, from: old.toys[id].ticks, to: t.toys[id].ticks } });
  }
  return out;
}
export function makeTowns(seed) {
  const r = rng(1000 + Number(seed)), towns = [], next = TOWNS.find(d => d.rule === 'oiled');
  for (const def of TOWNS) {
    if (def.rule === 'oiled') { towns.push(r.pick(oiled(def, towns.at(-1)))); continue; }
    const ids = Object.keys(PLANS[def.plan]), looks = r.shuffle(TOYS), named = Object.fromEntries(ids.map((id, i) => [id, looks[i]]));
    for (let tries = 0; ; tries++) {
      if (tries > 5000) throw new Error(`no town for ${def.name}, code ${seed}`);
      const t = build(def, Object.fromEntries(ids.map(id => [id, r.int(1, 6)])), named);
      if (FITS[def.rule](t) && (def.rule !== 'twins' || oiled(next, t).length)) { towns.push(t); break; }
    }
  }
  return towns;
}
export function stars(left, most) { const k = left / most; return k >= STARS[0] ? 3 : k >= STARS[1] ? 2 : 1; }
