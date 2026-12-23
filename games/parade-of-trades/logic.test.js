import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';
import { DICE, ROUNDS } from './data.js';

const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
test('every dice has the same average, 3.5', () => { for (const k in DICE) assert.equal(avg(DICE[k]), 3.5, k); });
test('a shop passes on what it rolled, but never more than was waiting', () => {
  const m = { days: 2, shops: ['a', 'b', 'c'], faces: [[5, 3, 0], [0, 5, 5]], offers: [[], []], outs: [-1, -1] }; let s = L.roll(m, L.newState(m)); // rolls 6, 4, 1 with 3 waiting
  assert.deepEqual(s.log[0].moved, [6, 3, 1]); assert.deepEqual(s.trays, [Infinity, 6, 5]); assert.equal(s.done, 1); s = L.roll(m, s); assert.deepEqual(s.log[1].moved, [1, 6, 5]); assert.equal(s.done, 6); assert.equal(s.spots - s.used, 2); assert.equal(L.points(s), 18 - L.waiting(s));
});
test('cards: calm, wild, tea for one day, tray; and a power cut', () => {
  const m = { days: 2, shops: ['a', 'b'], faces: [[0, 0], [0, 0]], offers: [[], []], outs: [-1, 1] }, s = L.newState(m);
  assert.equal(L.playCard(s, 'steady', 1).dice[1], 'calm'); assert.equal(L.playCard(s, 'uncle', 1).dice[1], 'wild'); assert.equal(L.playCard(s, 'tray', 1).trays[1], 6); assert.equal(L.playCard(s, 'tray', 0), s); const once = L.playCard(s, 'tray', 1); assert.equal(L.playCard(once, 'tray', 1), once);
  const t = L.roll(m, L.playCard(s, 'tea', 0)); assert.equal(t.log[0].rolls[0], 3); assert.deepEqual(L.roll(m, t).log[1].rolls, [1, 0]);
});
test('the same code gives the same dice', () => { assert.deepEqual(L.makeRound(9, 1), L.makeRound(9, 1)); assert.notDeepEqual(L.makeRound(9, 1).faces, L.makeRound(10, 1).faces); });
test('patience pays: over the codes it beats no cards and beats speed', () => {
  for (const r of [0, 1]) { const uncle = (m, s) => m.offers[s.day].includes('uncle') ? ['uncle', s.day % m.shops.length] : m.offers[s.day].includes('tea') ? ['tea', m.shops.length - 1] : null, a = [], b = [], c = []; let worse = 0;
    for (let code = 1; code <= 99; code += 3) { const m = L.makeRound(code, r), p = L.points(L.patient(m)), n = L.points(L.run(m, () => null)), u = L.points(L.run(m, uncle)); a.push(p); b.push(n); c.push(u); if (p <= Math.max(n, u)) worse++; }
    assert.ok(avg(a) > avg(b) * 1.6 && avg(a) > avg(c) * 1.6, `${avg(a)} ${avg(b)} ${avg(c)}`); assert.equal(worse, 0); assert.ok(L.points(L.calmDays(L.makeRound(1, r))) > avg(b) * 1.5); }
});
test('rounds fit the time: about 20 seconds a day', () => ROUNDS.forEach(r => assert.ok(r.seconds / r.days >= 20)));
