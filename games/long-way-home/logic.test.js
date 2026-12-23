import test from 'node:test';
import assert from 'node:assert/strict';
import { costAt, average, makeGame, play, wise, inOrder, stars, known, arrival, total, advise } from './logic.js';

test('one coin a week in the yard, four when missing', () => { assert.deepEqual([costAt(8, 5), costAt(8, 8), costAt(8, 10)], [3, 0, 8]); assert.equal(average({ way: 'ship', t: 6, need: 8 }, 1), (1 + 0 + 4) / 3); });
test('a storm slows ships only, and only for letters posted later', () => { const g = { goods: [{ id: 'a', way: 'ship', t: 6, need: 12, late: 1 }, { id: 'b', way: 'train', t: 2, need: 9, late: 0 }], news: { storm: 3, early: 5, what: 'b' } }; assert.equal(arrival(g, 0, 2), 9); assert.equal(arrival(g, 0, 3), 12); assert.equal(arrival(g, 1, 3), 5); assert.equal(known(g, 5)[1].need, 7); assert.equal(total(g, [2, 4]), 3 + 1); });
test('same code, same orders', () => assert.deepEqual(makeGame(8), makeGame(8)));
test('ordering whatever is needed next is much worse than looking at travel time', () => { let a = 0, b = 0; for (let s = 1; s <= 25; s++) for (const g of makeGame(s)) { const w = play(g, wise); assert.ok(w.slip < 1e-6); a += w.cost; b += play(g, inOrder).cost; } assert.ok(b > a * 2, `${a} ${b}`); });
test('the advice is the least of all choices', () => { const g = makeGame(3)[0], q = advise(g, 1, 255); assert.equal(q.v.length, 9); assert.ok(q.v.every(x => x >= q.min)); });
test('stars', () => assert.deepEqual([stars(0), stars(12), stars(50)], [3, 2, 1]));
