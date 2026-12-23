import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGame, plan, byDue, score, busy, cooksAt, canStart, earn, worth, most, stars } from './logic.js';
import { SHIFT } from './data.js';

const d = { cooks: 3, len: 10, due: 30 };
test('what a dish earns', () => { assert.equal(worth(d), 8); assert.deepEqual([earn(d, 20), earn(d, 10), earn(d, 9), earn(d, 21), earn(d, null)], [8, 8, 4, 0, 0]); });
test('who can start', () => { const m = { cooks: 5, dishes: [d, { cooks: 3, len: 5, due: 60 }], out: { from: 40, to: 50, n: 3 } }; assert.equal(canStart(m, [null, null], 0, 0), null); assert.equal(canStart(m, [0, null], 1, 5), 'few'); assert.equal(canStart(m, [0, null], 1, 10), null); assert.equal(canStart(m, [0, null], 1, 45), 'few'); assert.equal(canStart(m, [null, null], 0, 25), 'late'); });
test('same code, same orders', () => assert.deepEqual(makeGame(4), makeGame(4)));
test('the strong plan keeps to the rules and beats cooking the next order first', () => {
  let better = 0, all = 0;
  for (let c = 1; c <= 99; c += 4) makeGame(c).flat().forEach((m, k) => { const p = plan(m); for (let t = 0; t < SHIFT; t++) assert.ok(busy(m, p.starts, t) <= cooksAt(m, t)); assert.ok(p.value <= most(m)); assert.ok(m.dishes.every(x => x.due <= SHIFT && x.len < x.due)); assert.ok(m.rows <= 5); if (k) { all++; if (score(m, byDue(m)) <= p.value - 6) better++; } });
  assert.ok(better >= all * 0.97, `${better} of ${all}`);
});
test('stars', () => assert.deepEqual([stars(85, 100), stars(60, 100), stars(10, 100)], [3, 2, 1]));
