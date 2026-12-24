// Rules only, no screen code. Six rooms, some with something in them. Visitors ask for a room. From round 2 the guests stay for a while.
import { rng } from '../../shared/random.js';
import { DAYS, GUESTS, STAY, GOOD, HURT, ROOMS, PAIRS, NEEDS, WISH } from './data.js';
export const near = r => ROOMS.map((_, i) => i).filter(i => i !== r && (Math.abs(i - r) === 3 || (Math.abs(i - r) === 1 && Math.floor(i / 3) === Math.floor(r / 3))));
// level 0: rooms. 1: and things to carry. 2: and guests who stay. 3: and the rooms next door
export const things = (day, guests, r) => [day.fixed[r], ...(day.level > 1 ? guests.filter(g => g.room === r).map(g => g.kind) : [])].filter(Boolean);
export function check(day, guests, v) {
  if (day.level > 0 && NEEDS[v.kind] && !v.gear) return { ok: false, why: NEEDS[v.kind], at: v.room };
  const foe = PAIRS[v.kind]; if (foe) for (const r of [v.room, ...(day.level > 2 ? near(v.room) : [])]) if (things(day, guests, r).includes(foe)) return { ok: false, why: { fire: 'fire', straw: 'fire', noise: 'noise', sleep: 'noise', water: 'water', wires: 'water' }[v.kind], at: r, foe };
  return { ok: true };
}
// One answer. guests: who is inside now, with the number of visitors they still stay
export function answer(day, guests, v, yes) {
  const c = check(day, guests, v), after = guests.map(g => ({ ...g, left: g.left - 1 })).filter(g => g.left > 0); if (yes && c.ok) after.push({ kind: v.kind, room: v.room, left: STAY });
  return { right: yes === null ? false : yes === c.ok, points: yes === null ? 0 : yes === c.ok ? GOOD : yes ? -HURT : 0, check: c, guests: after };
}
export function run(day, how) { let guests = [], points = 0, right = 0; day.visitors.forEach((v, i) => { const a = answer(day, guests, v, how(day, guests, v, i)); guests = a.guests; points += a.points; right += a.right; }); return { points, right }; }
// Habits. perfect: every rule. room: looks only at what the room itself always had. yes, no: always the same
export const perfect = (d, g, v) => check(d, g, v).ok;
export const room = (d, g, v) => check({ ...d, level: Math.min(1, d.level) }, [], v).ok;
export const here = (d, g, v) => check({ ...d, level: Math.min(2, d.level) }, g, v).ok; // forgets the doors
export const yes = () => true, no = () => false;
export function makeDay(r, level) {
  for (;;) {
    const kinds = Object.keys(PAIRS), spots = r.shuffle([0, 1, 2, 3, 4, 5]), fixed = Array(6).fill(null), n = level > 2 ? 2 : level > 1 ? 3 : 4, f = r.shuffle(kinds).slice(0, n); f.forEach((k, i) => { fixed[spots[i]] = k; });
    const day = { level, fixed, visitors: [] }; let guests = [], ok = 0, last = null; const used = {};
    for (let i = 0; i < GUESTS; i++) { const want = r.next() < 0.5, tries = []; for (let t = 0; t < 40; t++) { const kind = r.pick(level ? [...kinds, 'climb', 'fire'] : kinds), v = { kind, room: r.int(0, 5), gear: NEEDS[kind] ? r.next() < 0.6 : false }; if (kind === last) continue; const c = check(day, guests, v); if (c.ok === want) { tries.push([v, c]); if (want || level < 2 || t > 25 || !check({ ...day, level: 1 }, [], v).ok === false) break; } } if (!tries.length) break; const [v, c] = tries[tries.length - 1]; used[v.kind] = (used[v.kind] ?? r.int(0, 3)) + 1; v.wish = WISH[v.kind][used[v.kind] % 4]; v.face = r.int(0, 5); last = v.kind; day.visitors.push(v); guests = answer(day, guests, v, c.ok).guests; ok += c.ok; }
    if (day.visitors.length < GUESTS || ok < 5 || ok > 8) continue; const max = GOOD * GUESTS; if (level > 1 && run(day, room).points > max - 100) continue; if (level > 2 && run(day, here).points > max - 60) continue; return day;
  }
}
export const makeGame = seed => { const r = rng(seed * 6007 + 40); return [0, 1].map(round => Array.from({ length: DAYS }, (_, d) => makeDay(r, round * 2 + d))); };
export const TOP = GOOD * GUESTS * DAYS;
export const stars = points => points >= TOP * 0.8 ? 3 : points >= TOP * 0.45 ? 2 : 1;
