import test from 'node:test';
import assert from 'node:assert/strict';
import { split, cutting, best, chance, cost, expected, bestSpare, makeGame, net, cracks, value, bestValue, stars } from './logic.js';

test('a row is cut piece, whole tiles, cut piece', () => { assert.deepEqual(split(20, 0), { a: 0, full: 3, b: 2 }); assert.deepEqual(split(20, 5), { a: 5, full: 2, b: 3 }); });
test('worked example: three rows of 20', () => {
  assert.equal(cutting([20, 20, 20], [0, 0, 0]).tiles, 12); // three pieces of 2, each from its own tile
  assert.equal(cutting([20, 20, 20], [0, 4, 2]).tiles, 10); // 2+4 and 4+2: nothing is wasted
  assert.equal(cutting([20, 20, 20], [0, 4, 2]).waste, 0); assert.equal(best([20, 20, 20]).tiles, 10); assert.equal(net([20, 20, 20]), 10);
});
test('money: spares, and tiles by night bus', () => { assert.equal(cost(10, 2, 1), 120); assert.equal(cost(10, 1, 3), 170); assert.ok(Math.abs([0, 1, 2, 3, 4].reduce((a, k) => a + chance(4, k, 0.3), 0) - 1) < 1e-9); assert.ok(Math.abs(expected(2, 0, 0.5) - 50) < 1e-9); });
test('every room: sliding saves 2 tiles or more, and some spares are worth it', () => {
  for (let c = 1; c <= 99; c++) { const g = makeGame(c); if (c === 9) assert.deepEqual(g, makeGame(c)); for (const m of g.flat()) { assert.ok(m.best.tiles >= net(m.lens)); assert.ok(m.plain >= m.best.tiles + 2); assert.equal(cutting(m.lens, m.best.offs).tiles, m.best.tiles); const s = bestSpare(m.best.tiles, m.p); assert.ok(s >= 1 && s <= 6); assert.ok(expected(m.best.tiles, s, m.p) <= expected(m.best.tiles, 0, m.p)); assert.ok(bestValue(m) > value(m, m.plain, 0)); assert.ok(cracks(m, m.best.tiles) <= m.best.tiles); } }
});
test('stars', () => assert.deepEqual([stars(90, 100), stars(70, 100), stars(5, 100)], [3, 2, 1]));
