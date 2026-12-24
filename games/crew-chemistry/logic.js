// Rules only, no screen code. Nine people, three tables of three. A table is worth its skills plus the three bonds between its people.
import { rng } from '../../shared/random.js';
import { DAYS, TIMES, KNOWN, SKILL, MOOD, BOND, PEOPLE, FAMILIES } from './data.js';
export const N = 9;
// all 280 ways to make three groups of three
export const SPLITS = (() => { const l = []; for (let a = 1; a < 9; a++) for (let b = a + 1; b < 9; b++) { const r = [1, 2, 3, 4, 5, 6, 7, 8].filter(x => x !== a && x !== b); for (let c = 1; c < 6; c++) for (let d = c + 1; d < 6; d++) { const g = [r[0], r[c], r[d]]; l.push([[0, a, b], g, r.filter(x => !g.includes(x))]); } } return l; })();
const pairs = g => [[g[0], g[1]], [g[1], g[2]], [g[0], g[2]]], mask = g => g.reduce((m, x) => m | 1 << x, 0);
const MASKS = SPLITS.map(s => s.map(mask)), C3 = Array.from({ length: 512 }, (_, m) => { let c = 0; for (; m; m &= m - 1) c++; return c * (c - 1) / 2; });
// pairs that stay together from one split to the other
export const stay = (a, b) => { let n = 0; for (const x of a) for (const y of b) n += C3[x & y]; return n; };
export const STAY = MASKS.map(a => Uint8Array.from(MASKS, b => stay(a, b)));
// lab: { round, people [{id, fam, base}], bonds [4][4], skills [day][9], cost }
export const bond = (l, a, b) => l.bonds[l.people[a].fam][l.people[b].fam];
export const table = (l, skill, g) => g.reduce((s, x) => s + skill[x], 0) + pairs(g).reduce((s, [a, b]) => s + bond(l, a, b), 0);
export const seat = o => [o.slice(0, 3), o.slice(3, 6), o.slice(6, 9)]; // order of nine -> tables
export const work = (l, day, o) => seat(o).reduce((s, g, i) => s + TIMES[i] * table(l, l.skills[day], g), 0);
export const known = (l, day, o, before) => l.round && day && before ? KNOWN * stay(seat(before).map(mask), seat(o).map(mask)) : 0;
export const split = o => { const m = seat(o).map(mask); return MASKS.findIndex(s => s.every(x => m.includes(x))); };
const bondsOf = l => SPLITS.map(s => s.map(g => pairs(g).reduce((a, [x, y]) => a + bond(l, x, y), 0)));
const values = (l, B, skill) => Float64Array.from(SPLITS, (s, i) => { const v = s.map((g, j) => B[i][j] + skill[g[0]] + skill[g[1]] + skill[g[2]]).sort((a, b) => b - a); return v[0] * TIMES[0] + v[1] * TIMES[1] + v[2] * TIMES[2]; });
const SAMPLES = 60, memo = new WeakMap();
export const mood = (r, base) => Math.max(1, base + r.pick([-MOOD, 0, MOOD]));
// later[day][split of that day] = average of all later days with the best play, over 60 drawn days
function plan(l) {
  let p = memo.get(l); if (p) return p; const B = bondsOf(l), later = Array.from({ length: DAYS }, () => new Float64Array(SPLITS.length)); if (l.round) { const r = rng(4811), days = Array.from({ length: SAMPLES }, () => values(l, B, l.people.map(x => mood(r, x.base)))); for (let d = DAYS - 2; d >= 0; d--) for (const v of days) { const w = v.map((x, i) => x + later[d + 1][i]), top = Math.max(...w), l2 = [...w.keys()].filter(i => w[i] > top - 9 * KNOWN - 1e-9); for (let i = 0; i < SPLITS.length; i++) { let b = -1e9; const s = STAY[i]; for (const j of l2) { const x = w[j] + KNOWN * s[j]; if (x > b) b = x; } later[d][i] += b / SAMPLES; } } }
  p = { B, later }; memo.set(l, p); return p;
}
const order = (l, day, i) => [...SPLITS[i]].sort((a, b) => table(l, l.skills[day], b) - table(l, l.skills[day], a)).flat();
export const worth = (l, day, o, before) => work(l, day, o) + known(l, day, o, before) + (l.round ? plan(l).later[day][split(o)] : 0);
export function best(l, day, before) { const { B, later } = plan(l), v = values(l, B, l.skills[day]), s = l.round && day && before ? STAY[split(before)] : null; let b = -1e9, k = 0; v.forEach((x, i) => { const w = x + (s ? KNOWN * s[i] : 0) + (l.round ? later[day][i] : 0); if (w > b + 1e-9) { b = w; k = i; } }); return order(l, day, k); }
export const loss = (l, day, o, before) => worth(l, day, best(l, day, before), before) - worth(l, day, o, before);
export const HABITS = {
  best, first: () => [0, 1, 2, 3, 4, 5, 6, 7, 8], stars: (l, d) => [...Array(9).keys()].sort((a, b) => l.skills[d][b] - l.skills[d][a]), old: (l, d) => best({ ...l, round: 0 }, d, null), keep: (l, d, before) => d && before ? order(l, d, split(before)) : best({ ...l, round: 0 }, d, null),
  family: (l, d) => [...Array(9).keys()].sort((a, b) => l.people[a].fam - l.people[b].fam || l.skills[d][b] - l.skills[d][a]),
};
export function run(l, who) { let before = null, lost = 0, coins = 0; for (let d = 0; d < DAYS; d++) { const o = who(l, d, before); lost += loss(l, d, o, before); coins += work(l, d, o) + known(l, d, o, before) - l.cost; before = o; } return { lost, coins }; }
export function makeLab(r, round, ids) {
  for (;;) { const fam = r.shuffle([0, 0, 1, 1, 2, 2, 3, 3, r.int(0, 3)]), people = ids.map((id, i) => ({ id, fam: fam[i], base: r.int(...SKILL) })), bonds = Array.from({ length: 4 }, () => [0, 0, 0, 0]); for (let a = 0; a < 4; a++) for (let b = a; b < 4; b++) bonds[a][b] = bonds[b][a] = r.int(...BOND); const all = [0, 1, 2, 3].flatMap(a => [0, 1, 2, 3].filter(b => b >= a).map(b => bonds[a][b])); if (all.filter(x => x >= 4).length < 2 || all.filter(x => x <= -3).length < 3 || all.filter(x => x >= 4).length > 4) continue;
    const l = { round, people, bonds, skills: Array.from({ length: DAYS }, () => people.map(p => mood(r, p.base))), cost: 0 }; let s = 0; for (let k = 0; k < 60; k++) s += work(l, k % DAYS, r.shuffle([...Array(9).keys()])); l.cost = Math.round(s / 60); return l; }
}
export const makeGame = seed => { const r = rng(seed * 5923 + 48), a = r.shuffle(PEOPLE.map(p => p[0])), b = r.shuffle(PEOPLE.map(p => p[0])); return [makeLab(r, 0, a.slice(0, 9)), makeLab(r, 1, b.slice(0, 9))]; };
export const stars = lost => lost <= 16 ? 3 : lost <= 60 ? 2 : 1;
