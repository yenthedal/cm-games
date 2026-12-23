import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';
import { LIFE } from './data.js';

const codes = Array.from({ length: 99 }, (_, i) => i + 1), rounds = [0, 1];
const pts = s => L.score(s).points;
test('the same code gives the same morning', () => { assert.deepEqual(L.makeMorning(7, 1), L.makeMorning(7, 1)); assert.notDeepEqual(L.makeMorning(7, 0), L.makeMorning(8, 0)); });
test('one load: arrives, fills one square, scores 10', () => {
  let s = L.flag(L.call(L.newRound(L.makeMorning(1, 0))), 0); while (!s.bays[0]) s = L.step(s).s;
  assert.ok(s.t >= 26 && s.t <= 33); assert.equal(pts(s), 10);
});
test('a load with no flag goes hard and costs 10, and a late neighbour cracks', () => {
  let s = L.call(L.newRound(L.makeMorning(1, 0))); while (s.t < LIFE + 1) s = L.step(s).s; assert.equal(s.wasted, 1);
  s = L.flag(L.call(L.newRound(L.makeMorning(1, 0))), 0); while (!s.bays[0]) s = L.step(s).s; while (s.bays[0].age < 41) s = L.step(s).s;
  s = L.flag(L.call(s), 1); while (!s.bays[1]) s = L.step(s).s; assert.deepEqual(s.cracks, [[0, 1]]); assert.equal(pts(s), 16);
});
test('flags: at most 3, tap again to remove', () => { let s = L.newRound(L.makeMorning(1, 0)); for (const b of [0, 1, 2, 3]) s = L.flag(s, b); assert.deepEqual(s.flags, [0, 1, 2]); assert.deepEqual(L.flag(s, 1).flags, [0, 2]); });
test('well-timed calls are nearly perfect for every code, and beat the obvious plans', () => {
  for (const r of rounds) for (const c of codes) {
    const m = L.makeMorning(c, r), b = pts(L.best(m)), all = pts(L.play(m, () => true)), one = pts(L.play(m, s => !s.trucks.some(k => k.state !== 'back')));
    assert.ok(b >= L.most(m) * 0.88, `code ${c} round ${r}: best ${b}`); assert.ok(all < b * 0.85, `call all ${c}/${r}: ${all} vs ${b}`); assert.ok(one < b * 0.4, `one by one ${c}/${r}: ${one} vs ${b}`);
  }
});
