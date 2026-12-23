import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

const small = { jam: 1, toys: { A: { ticks: 3, after: [] }, B: { ticks: 2, after: [] }, C: { ticks: 4, after: ['A', 'B'] } } };
test('a small town by hand', () => {
  const r = L.run(small);
  assert.equal(r.bell, 7); assert.equal(r.at.B.spare, 1); assert.deepEqual(L.chain(small), ['A', 'C']);
  assert.deepEqual(L.score(small, []), { pick: 'A', late: 1, pay: 0, fine: 20, left: 30 });
  assert.equal(L.score(small, ['A', 'C']).left, 44);
  assert.equal(L.score(small, ['A', 'B']).left, 24); // misses C
  assert.equal(L.harm({ ...small, jam: 2 }, 'B'), 1);
});
test('codes 1 to 99: towns exist, repeat exactly, and the best guard set beats every other set', () => {
  const lazy = [];
  for (let seed = 1; seed <= 99; seed++) {
    const towns = L.makeTowns(seed);
    assert.equal(towns.length, 7);
    if (seed % 20 === 1) assert.deepEqual(towns, L.makeTowns(seed));
    for (const t of towns) {
      const ids = Object.keys(t.toys), h = ids.map(id => L.harm(t, id)); let top = -999;
      for (let m = 0; m < 1 << ids.length; m++) { let n = 0, late = 0; ids.forEach((_, i) => { if (m >> i & 1) n++; else late = Math.max(late, h[i]); }); top = Math.max(top, 50 - 3 * n - 20 * late); }
      const b = L.best(t); assert.equal(b.left, top); assert.equal(b.late, 0);
      assert.ok(b.left >= L.score(t, ids).left + 2, 'guarding everything is worse');
      assert.ok(b.left > L.score(t, []).left, 'guarding nothing is worse');
    }
    for (const round of [0, 1]) { const ts = towns.filter(t => t.round === round), sum = f => ts.reduce((n, t) => n + f(t), 0); lazy.push(L.stars(sum(t => L.score(t, Object.keys(t.toys)).left), sum(t => L.best(t).left))); }
    // Town 4: leaving yesterday's guards standing is not the best plan
    assert.ok(L.score(towns[3], L.best(towns[2]).set).left < L.best(towns[3]).left);
    // Round 2: guarding only the longest chain is not enough
    for (const t of towns.slice(4)) assert.ok(L.score(t, L.chain(t)).left < L.best(t).left);
  }
  assert.ok(lazy.every(n => n === 1), 'guarding everything earns one star');
});
