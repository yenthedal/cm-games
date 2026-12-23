import test from 'node:test';
import assert from 'node:assert/strict';
import { work, best, makeGame, run, crowd, busy, stars } from './logic.js';
import { SHIFT, MAX } from './data.js';

test('one truck: load 6, drive 10, tip 2, drive 10', () => { const r = work({ road: 10, earth: 99, bridge: 0 }, 1, 0); assert.equal(r.loads, 8); assert.equal(r.queue, 0); assert.equal(r.profit, 80 - 35 - 40); });
test('more trucks than the digger can fill only make a line', () => { const d = { road: 10, earth: 99, bridge: 0 }, a = work(d, 5, 0), b = work(d, 9, 0); assert.ok(b.loads - a.loads <= 1); assert.ok(b.queue > a.queue + 500); });
test('never more loads than there is earth', () => assert.equal(work({ road: 5, earth: 20, bridge: 0 }, 9, 1).loads, 20));
test('the bridge caps the day, whatever the digger does', () => { const d = { road: 8, earth: 99, bridge: 4 }; assert.ok(work(d, 9, 1).loads <= SHIFT / 8); assert.equal(best(d).big, 0); });
test('each truck’s day has no gaps or overlaps', () => { const w = work({ road: 9, earth: 60, bridge: 3 }, 7, 1); for (const l of w.line) for (let i = 1; i < l.length; i++) assert.equal(l[i][1], l[i - 1][2]); });
test('the best beats “more trucks”, and the “digger never waits” rule once there is a bridge', () => { let b = 0, c = 0, u = 0, b2 = 0; for (let s = 1; s <= 40; s++) { const g = makeGame(s); for (const d of g) { b += run(d, best); c += run(d, crowd); } b2 += run(g[1], best); u += run(g[1], busy); } assert.ok(c < b * 0.75, `${b} ${c}`); assert.ok(u < b2 * 0.9, `${b2} ${u}`); });
test('same code, same days', () => assert.deepEqual(makeGame(7), makeGame(7)));
test('stars', () => assert.deepEqual([stars(0), stars(120), stars(500), MAX], [3, 2, 1, 9]));
