import test from 'node:test';
import assert from 'node:assert/strict';
import { JOBS } from './data.js';
import * as L from './logic.js';

const run = (round, plan = [{}, {}, {}]) => {
  let s = L.newRound(round); const met = [];
  for (const want of plan) {
    for (const [id, n] of Object.entries(want)) for (let i = 0; i < n; i++) { const t = L.buy(s, id); assert.notEqual(t, s, `cannot buy ${id}`); s = t; }
    const r = L.confirm(s); s = r.state; if (r.surprise) met.push(r.surprise);
  }
  return { s, met, ...L.bill(s.saved, s.extra) };
};
const all = Object.fromEntries(JOBS.map(j => [j.id, j.max]));
const is = (r, opens, total) => assert.deepEqual([r.opens, r.total], [opens, total]);

test('no surprises, buy nothing', () => is(L.bill(L.none(), L.none()), 15, 108));
test('round 1, buy nothing', () => is(run(0), 17, 132));
test('round 1, buy everything at day 0', () => is(run(0, [all, {}, {}]), 10, 136));
test('round 2, buy nothing', () => is(run(1), 17, 132));
test('round 2, buy everything at day 0', () => is(run(1, [all, {}, {}]), 13, 160));
test('best path in round 1', () => {
  const b = L.bestPath(0);
  assert.deepEqual(b.steps.map(s => [s.opens, s.total]), [[12, 89], [12, 99], [13, 117]]);
  assert.deepEqual(b.state.saved, { ...L.none(), A: 1, E: 2, H: 1, D: 2, G: 1 });
  is(b, 13, 117);
});
test('best path in round 2', () => {
  const b = L.bestPath(1);
  assert.deepEqual(b.steps.map(s => [s.opens, s.total]), [[12, 89], [13, 109], [13, 109]]);
  assert.deepEqual(b.state.saved, { ...L.none(), A: 1, E: 2, H: 1, F: 2 });
  is(b, 13, 109);
});
test('painter surprise: lucky on the best path, and harmless if nothing was bought', () => {
  assert.equal(run(1, [{ A: 1, E: 2, H: 1 }, { F: 2 }, {}]).met[1].lucky, true);
  const r = run(1); assert.equal(r.met[1].lucky, false); assert.equal(r.opens, 17);
});
test('cannot sell back a locked day, finish in the past, or pass the limit', () => {
  let s = L.buy(L.newRound(0), 'A');
  assert.equal(L.canBuy(s, 'A'), false);
  assert.equal(L.canUndo(s, 'A'), true);
  s = L.confirm(s).state;
  assert.equal(L.canUndo(s, 'A'), false);
  assert.equal(L.canBuy(s, 'A'), false);
  assert.equal(L.canBuy(L.newRound(0), 'I'), false);
  // Day 8, delivery would finish on day 10 (8 + 2): one day can go, not two.
  s = run(0, [{}, {}]).s; s = L.buy(s, 'D');
  assert.equal(L.schedule(s.saved, s.extra).D.finish, 9);
  assert.equal(L.canBuy(s, 'D'), false);
});
test('stars and chain', () => {
  assert.deepEqual([117, 122, 123, 127, 128].map(t => L.stars(t, 0)), [3, 3, 2, 2, 1]);
  assert.deepEqual(L.chain(L.none(), L.none()), ['A', 'B', 'E', 'G', 'I']);
  assert.deepEqual(L.wasted(run(0, [{ C: 2 }, {}, {}]).s), ['C']);
});
