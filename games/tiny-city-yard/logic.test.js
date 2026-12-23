import test from 'node:test';
import assert from 'node:assert/strict';
import { walks, route, steps, best, swap, points, makeGame, later, climber, smoky, stars } from './logic.js';
import { W, H, MOVE } from './data.js';

test('people walk around what is in the way', () => { const b = Array(W * H).fill(0); b[1] = b[W + 1] = 1; assert.equal(walks(b, 0)[2], 6); assert.equal(route({ blocked: b }, 0, 2).length, 7); });
test('the least walk is never beaten by a thousand random plans', () => { for (const s of [1, 2, 3]) { const y = makeGame(s)[0][0]; let p = y.start; assert.equal(steps(y, best(y).plan), y.least); for (let i = 0; i < 1000; i++) { p = swap(p, (i * 7) % 9, (i * 5 + 3) % 9); assert.ok(steps(y, p) >= y.least); } } });
test('a month later: moves cost, the tent spot is closed', () => { const c = makeGame(5)[1], y = later(c[1], c[0].start); assert.ok(!y.start.includes(y.shut)); const b = best(y); assert.ok(!b.plan.includes(y.shut)); const i = y.start[0], j = y.start[1]; const q = { ...y, from: undefined }, p = swap(y.start, i, j); assert.equal(steps(y, p) - steps(q, p), 2 * MOVE); });
test('same code, same yards; starts are poor', () => { assert.deepEqual(makeGame(9), makeGame(9)); for (const y of makeGame(9)[0]) assert.ok(points(y, y.start, y.least) < 65); });
test('the best plan keeps fuel away from the kitchen', () => { let n = 0; for (let s = 1; s <= 20; s++) for (const y of makeGame(s)[0]) n += smoky(y, best(y).plan); assert.ok(n <= 2, n); });
test('single swaps get close, but not always all the way', () => { let a = 0, full = 0; for (let s = 1; s <= 20; s++) { const y = makeGame(s)[0][0], p = points(y, climber(y), y.least); a += p; full += p === 100; } assert.ok(a / 20 > 85 && full < 18, `${a / 20} ${full}`); });
test('stars', () => assert.deepEqual([stars(196), stars(170), stars(120)], [3, 2, 1]));
