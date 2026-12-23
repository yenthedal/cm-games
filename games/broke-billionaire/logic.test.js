import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGame, newBooks, take, close, play, greedy, careful, best, profitOf, stars } from './logic.js';

const y0 = { months: [], bill: null };
test('worked example: a good job can still empty the box', () => {
  const j = { m: 0, spend: 12, get: 24, adv: 0, wait: 3, late: 0 }; let b = take(newBooks(), j); assert.deepEqual([b.box, b.profit], [-2, 12]);
  b = close(y0, b); assert.deepEqual([b.box, b.interest], [-5, 1]); b = close(y0, b); assert.deepEqual([b.box, b.interest], [-9, 2]); b = close(y0, b); assert.deepEqual([b.box, b.paid], [10, 24]); // 12 on paper, nothing in the box
});
test('half paid at the start, and a slow client', () => { const b = take(newBooks(), { m: 1, spend: 8, get: 9, adv: 4, wait: 2, late: 2 }); assert.deepEqual([b.box, b.due[5], b.profit], [6, 9, 5]); });
test('same code, same year', () => assert.deepEqual(makeGame(3), makeGame(3)));
test('saying yes to everything looks rich and ends poor. Care beats it', () => {
  let g = 0, c = 0, paper = 0, n = 0; for (let s = 1; s <= 99; s += 3) for (const y of makeGame(s)) { const a = play(y, greedy), b = play(y, careful); assert.ok(a.profit > a.box + 20); assert.ok(b.low >= 0 || y.bill); assert.ok(a.box <= y.top * 0.45); assert.ok(b.box <= y.top); g += a.box; c += b.box; paper += a.profit - b.profit; n++; }
  assert.ok(c / n > g / n + 10); assert.ok(paper > 0);
});
test('the strong plan really ends with that box', () => { for (const y of makeGame(7)) { const b = best(y); assert.equal(play(y, (q, k, o) => o.filter(j => b.taken.includes(j.id))).box, b.box); } });
test('stars', () => assert.deepEqual([stars(45, 100), stars(20, 100), stars(-5, 100)], [3, 2, 1]));
