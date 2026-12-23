import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';
import { DAYS, LOOKS } from './data.js';

const poster = { cost: 50, guess: 45, sharp: 49, care: 'quick', out: 0.3, rivals: [{ id: 'raja', guess: 50, ask: 56 }, { id: 'kal', guess: 48, ask: 59 }] };
test('lowest price wins, ties go to you, and you pay the real cost', () => {
  assert.deepEqual([L.settle(poster, 56).won, L.settle(poster, 56).gain], [true, 6]); assert.equal(L.settle(poster, 47).gain, -3);
  const lost = L.settle(poster, 57); assert.deepEqual([lost.won, lost.winner, lost.price, lost.gain], [false, 'raja', 56, 0]);
  assert.equal(L.settle(poster, null).gain, 0); assert.equal(L.settle(poster, 56, true).gain, 5);
});
test('the same code gives the same market, with no job twice', () => { assert.deepEqual(L.makeMarket(5), L.makeMarket(5)); for (let c = 1; c <= 99; c++) { const m = L.makeMarket(c).flat(); assert.equal(new Set(m.map(p => p.id)).size, m.length); assert.ok(m.every(p => Math.abs(p.guess - p.cost) <= p.cost * p.out + 1)); } });
test('more rivals and rougher guesses need a bigger margin', () => { const three = ['auntie', 'babu', 'proper'], six = ['raja', 'bros', 'kal', ...three]; assert.ok(L.wise(three, 0.45).add > L.wise(three, 0.15).add); assert.ok(L.wise(six, 0.45).add > L.wise(three, 0.45).add); });
test('for every code care pays and eagerness does not', () => { for (let c = 1; c <= 99; c++) { const d = L.makeMarket(c), t = d.map((x, i) => L.total(L.careful(x, i ? LOOKS : 0), 0)), e = d.map(x => L.total(L.eager(x), 0)); assert.ok(t[0] >= 10 && t[1] >= 7 && e[0] + e[1] <= -12, `code ${c}: ${t} ${e}`); assert.equal(d[0].length, DAYS[0].length); } });
test('the winner of a crowded poster had usually guessed below the real cost', () => { let low = 0, all = 0; for (let c = 1; c <= 99; c++) for (const p of L.makeMarket(c).flat()) if (p.rivals.length >= 5) { all++; const w = p.rivals.reduce((a, b) => b.ask < a.ask ? b : a); if (w.guess < p.cost) low++; } assert.ok(low / all > 0.8, `${low} of ${all}`); });
