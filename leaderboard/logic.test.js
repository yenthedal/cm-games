import test from 'node:test';
import assert from 'node:assert/strict';
import { addEntry, rank } from './logic.js';
test('ranks low or high, and ties share a place', () => {
  const l = [['A', 5], ['B', 3], ['C', 5]].map(([team, score]) => ({ game: 4, team, score }));
  assert.deepEqual(rank(l, 'low').map(e => e.team + e.place), ['B1', 'A2', 'C2']);
  assert.deepEqual(rank(l, 'high').map(e => e.team + e.place), ['A1', 'C1', 'B3']);
  assert.equal(addEntry(l, { game: 4, team: 'A', score: 1 }).length, 3);
  assert.equal(addEntry(l, { game: 2, team: 'A', score: 1 }).length, 4);
});
