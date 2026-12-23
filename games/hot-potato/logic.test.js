import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, chance, fee, pass, makeGame, play, best, cheapest, stars, worth, cost } from './logic.js';

const p = { who: 2, hot: 3, burn: 12 };
test('fees: cool hands, a rich helper and a poor one', () => { const s = begin(); assert.equal(chance(p, 2), 1 / 6); assert.equal(fee(s, p, 2), 3); assert.equal(fee(s, p, 3), 7); s.purse[1] = 2; assert.equal(fee(s, p, 1), 2); assert.equal(fee(s, p, 0), 0); });
test('what happens when it bursts', () => {
  const s = begin(); assert.equal(pass(s, p, 0, true, 0).pay, 12); let r = pass(s, p, 3, true, 1); assert.deepEqual([r.pay, r.state.purse[3], r.state.extra[3]], [7, 6, 2]);
  s.purse[1] = 2; r = pass(s, p, 1, true, 0); assert.deepEqual([r.pay, r.rest, r.fled, r.state.purse[1]], [18, 10, true, null]); // 2 fee, 10 left over, 6 for the fuss
});
test('same code, same potatoes', () => { const a = makeGame(6).map(g => g.potatoes), b = makeGame(6).map(g => g.potatoes); assert.deepEqual(a, b); });
test('the best choices beat the lowest fee, and beat keeping everything', () => { let b = 0, c = 0, k = 0; for (let s = 1; s <= 99; s += 2) for (const g of makeGame(s)) { const x = play(g, best); assert.ok(x.slip < 1e-6); b += x.paid; c += play(g, cheapest).paid; k += play(g, () => 0).paid; } assert.ok(b < c * 0.85 && b < k * 0.85, `${b} ${c} ${k}`); });
test('keeping a trouble you control is right at least once in most games', () => { let n = 0, all = 0; for (let s = 1; s <= 40; s++) for (const g of makeGame(s)) { let q = begin(); all++; for (const t of g.potatoes) { const w = best(g, q); if (w === 0) { n++; break; } q = pass(q, t, w, false, g.round).state; } } assert.ok(n > all * 0.9); });
test('stars', () => assert.deepEqual([stars(0), stars(10), stars(40)], [3, 2, 1]));
