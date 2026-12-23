import test from 'node:test';
import assert from 'node:assert/strict';
import { PLACES, FUSE, ROUND_SECONDS } from './data.js';
import { SPOTS, CALM, W, H } from './building.js';
import * as L from './logic.js';

test('codes 1 to 99: a fair mix, and round 2 has at least 6 new places', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 99; seed++) {
    const [a, b] = L.makeDays(seed); assert.deepEqual([a, b], L.makeDays(seed));
    for (const d of [a, b]) { assert.equal(new Set(d).size, 9); assert.deepEqual(d.map(id => PLACES[id].level), [1, 1, 1, 2, 2, 2, 3, 3, 3]); d.forEach(id => seen.add(id)); }
    assert.ok(b.filter(id => !a.includes(id)).length >= 6);
  }
  assert.equal(seen.size, Object.keys(PLACES).length);
});
test('every place is in the drawing, and their centres do not collide', () => {
  assert.deepEqual(Object.keys(SPOTS).sort(), Object.keys(PLACES).sort());
  const all = Object.entries(SPOTS);
  for (const [id, p] of all) { assert.ok(p.at[0] > 0 && p.at[0] < W && p.at[1] > 0 && p.at[1] < H); for (const [k, q] of all) if (k !== id) assert.ok(Math.hypot(p.at[0] - q.at[0], p.at[1] - q.at[1]) > 74, `${id} and ${k}`); }
  // Tapping the middle of a harmless joke never counts as a real place
  for (const c of CALM) assert.ok(all.every(([, p]) => Math.hypot(p.at[0] - c.at[0], p.at[1] - c.at[1]) > p.r), c.say);
});
test('points, ink and time', () => {
  const [bad] = L.makeDays(1); let s = L.newRound(bad, 0);
  for (const id of bad) { const r = L.circle(s, ...SPOTS[id].at, SPOTS); assert.ok(r.good, id); s = r.s; }
  assert.equal(s.points, L.best); assert.ok(s.over); assert.equal(L.stars(s.points), 3);
  s = L.newRound(bad, 0); const r = L.circle(s, 800, 40, SPOTS); assert.equal(r.good, false); assert.equal(r.s.points, 0); assert.equal(r.s.ink, 14);
  let k = s; for (let i = 0; i < 15; i++) k = L.circle(k, 800, 40, SPOTS).s; assert.ok(k.over);
  assert.deepEqual(L.happen(s, 99).due, []); assert.deepEqual(L.happen(s, 100).due, [bad[0]]);
  assert.ok(L.happen(s, 300).s.over);
  assert.equal(L.fuse(0, 8), ROUND_SECONDS[0]); assert.equal(L.fuse(1, 8), ROUND_SECONDS[1]);
  assert.equal(L.tally([L.finish(s)]).reduce((n, t) => n + t.total, 0), 9);
});
