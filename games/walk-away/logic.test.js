import test from 'node:test';
import assert from 'node:assert/strict';
import { drive, ahead, weigh, makeGame, coolStop, spent, endWith, slip, stars, deckAt } from './logic.js';

test('worked example: one stage left', () => {
  const t = { legs: 1, petrol: 4, sell: [10], deck: [1, 0, 1, 0], gift: 25, order: [2] };
  assert.equal(drive(t, t.deck, 0, 25), 16); assert.equal(ahead(t, t.deck, 0, 25), 16); assert.ok(weigh(t, 0).go); // 25 - 4 - half of 10
  assert.equal(spent(t, 1), 14); assert.equal(endWith(t, 1), 71); assert.equal(endWith(t, 0), 70);
});
test('money already spent never changes the right choice', () => { const t = makeGame(5)[0][1], a = weigh(t, 2); const u = { ...t, memo: undefined, order: t.order }; assert.deepEqual(weigh(u, 2), a); assert.equal(deckAt(t, 2).reduce((x, y) => x + y, 0), t.deck.reduce((x, y) => x + y, 0) - 2); });
test('every game has trips to finish after bad luck, and trips to leave after paying', () => {
  for (let c = 1; c <= 99; c++) for (const g of makeGame(c)) { assert.equal(g.length, 4); for (const t of g) { const s = coolStop(t); if (t.kind === 'leave') { assert.ok(s < t.legs && s >= 1); assert.ok(slip(t, t.legs) > 0); } else { assert.equal(s, t.legs); assert.ok(slip(t, 0) > 0); } assert.equal(slip(t, s), 0); } }
});
test('same code, same trips', () => assert.deepEqual(makeGame(8), makeGame(8)));
test('stubborn drivers and quitters both lose to a cool head', () => { let cool = 0, all = 0, none = 0; for (let c = 1; c <= 99; c++) for (const t of makeGame(c).flat()) { cool += endWith(t, coolStop(t)); all += endWith(t, t.legs); none += endWith(t, 0); } assert.ok(cool > all && cool > none, `${cool} ${all} ${none}`); });
test('stars', () => assert.deepEqual([stars(0), stars(20), stars(50)], [3, 2, 1]));
