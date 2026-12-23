import test from 'node:test';
import assert from 'node:assert/strict';
import { arch, top, dig, play, perfect, makeGame, stars, wetSide } from './logic.js';
import { SOILS, W, H, HOLES } from './data.js';

const all = Array.from({ length: 40 }, (_, s) => makeGame(s + 1)).flat(2), mean = f => all.reduce((a, g) => a + f(g), 0) / all.length;
test('an arch: the top is over the thing, and 3 feet aside a thing 4 feet deep is 5 feet away', () => { const a = { x: 10, d: 4, v: 1, times: 1 }; assert.equal(top(a), 4); assert.equal(arch(a, 13), 5); assert.equal(arch(a, 7), 5); });
test('one hole: whole, cracked, missed, and tricks', () => { const g = { things: [{ kind: 'pot', x: 5, d: 5 * SOILS[2], v: SOILS[2], soil: 2, times: 1 }, { kind: 'tree', x: 12, d: 20, v: 4, times: 1 }] }, k = (x, y, soil, done) => dig(g, { x, y, soil }, done).kind; assert.equal(k(5.5, 5.2, 2), 'pot'); assert.equal(k(5, 5, 3), 'crack'); assert.equal(k(5, 5, 1), 'crack'); assert.equal(k(5, 5, 4), 'miss'); assert.equal(k(12, 5, 2), 'tree'); assert.equal(k(8, 5, 2), 'earth'); assert.equal(k(5, 5, 2, [0]), 'again'); });
test('reading every arch well gives 100', () => { for (const g of all) assert.equal(play(g, perfect(g)), 100); });
test('one soil for the whole garden is not enough after the rain', () => { const second = all.filter(g => wetSide(g)), one = s => g => play(g, perfect(g).map(h => ({ ...h, soil: s(g) }))); const v = second.reduce((a, g) => a + one(q => q.soils[0])(g), 0) / second.length; assert.ok(v < 62, `${v}`); });
test('never changing the width, or digging under every arch from the left, is clearly worse', () => { const mid = mean(g => play(g, perfect(g).map(h => ({ ...h, soil: 2 })))), left = mean(g => play(g, g.things.map(t => ({ x: t.x, y: top(t), soil: Math.max(0, t.soil) })).sort((a, b) => a.x - b.x || a.y - b.y))); assert.ok(mid < 60, `${mid}`); assert.ok(left < 70, `${left}`); });
test('everything fits in the picture', () => { for (const g of all) for (const t of g.things) assert.ok(t.x >= 1.5 && t.x <= W - 1.5 && top(t) > 2.5 && top(t) <= H - 2); assert.equal(HOLES, 5); });
test('same code, same gardens', () => assert.deepEqual(makeGame(8), makeGame(8)));
test('stars', () => assert.deepEqual([stars(188), stars(120), stars(60)], [3, 2, 1]));
