import test from 'node:test';
import assert from 'node:assert/strict';
import { best, smoke, wrong, usual, makeGame, points, climber, below, cost, stars } from './logic.js';
import { STUFF, FLOORS } from './data.js';

const H = { stuff: STUFF, bath: 2, purse: 25, least: 1 };
test('five floors of concrete: 45 above, 19 below the ground', () => { const p = usual(H); assert.equal(below(H, p), 19); assert.equal(smoke(H, p), 64); assert.equal(cost(H, p), 20); assert.deepEqual(wrong(H, p), []); });
test('what can go wrong', () => { const id = n => STUFF.findIndex(s => s.id === n), c = id('concrete'); assert.deepEqual(wrong(H, [c, c, id('bamboo'), c, c]).map(w => w.kind), ['crush', 'wet']); assert.deepEqual(wrong({ ...H, purse: 19 }, usual(H)), [{ kind: 'dear', n: 1 }]); assert.ok(wrong(H, [id('mud'), id('mud'), c, c, id('mud')]).some(w => w.kind === 'stock')); });
test('the best house stands, and no other house has less smoke', () => { for (const h of makeGame(2).flat()) { const b = best(h); assert.deepEqual(wrong(h, b.plan), []); assert.equal(smoke(h, b.plan), h.least); const n = h.stuff.length; for (let i = 0; i < n ** FLOORS; i++) { let q = i; const p = Array.from({ length: FLOORS }, () => { const m = q % n; q = (q - m) / n; return m; }); if (smoke(h, p) < h.least) assert.ok(wrong(h, p).length); } } });
test('changing one floor at a time gets stuck', () => { for (let s = 1; s <= 30; s++) for (const h of makeGame(s).flat()) { assert.ok(points(h, climber(h)) < 100); assert.ok(points(h, usual(h)) < 66); } });
test('same code, same houses', () => assert.deepEqual(makeGame(5), makeGame(5)));
test('stars', () => assert.deepEqual([stars(196), stars(170), stars(120)], [3, 2, 1]));
