import test from 'node:test';
import assert from 'node:assert/strict';
import { path, finish, lane, best, peekValue, slip, parts, look, after, makeGame, coins, bestLane, stars, mass } from './logic.js';
import { W, MAX } from './data.js';

const s = (side, row, col, end, votes = 1) => ({ side, row, col, end, votes }), Y = finish({ stories: [[s('left', 2, 2, 'top'), s('right', 5, 6, 'bottom')]], cost: [40], toll: [10, 20, 60, 10], paved: [], truth: 0 });
test('a pipe comes in, turns once and leaves', () => assert.deepEqual(path(s('left', 2, 2, 'top')), [16, 17, 18, 10, 2]));
test('two stories: a ditch that is wrong half the time', () => { assert.equal(lane(Y, Y.full, 0), 70); assert.equal(lane(Y, Y.full, 1), 80); assert.equal(lane(Y, 1, 0), 50); assert.equal(lane(Y, 2, 0), 90); });
test('one hole tells which story is true: 90 either way, less 4', () => { assert.equal(best(Y).v, 86); assert.equal(peekValue(Y, Y.full, MAX, 16), 86); assert.equal(Object.keys(parts(Y, Y.full, 0)).length, 1); assert.equal(slip(Y, Y.full, MAX, { lane: 1 }), 6); assert.equal(after(Y, Y.full, 16), 1); });
test('votes change the chances', () => { const y = finish({ ...Y, stories: [[s('left', 2, 2, 'top', 3), s('right', 5, 6, 'bottom')]], memo: undefined, useful: undefined }); assert.equal(lane(y, y.full, 0), 60); });
const all = Array.from({ length: 6 }, (_, i) => makeGame(i + 1)).flat(2);
test('the best plan beats a guess by 8 or more, in every yard', () => { for (const y of all) { const b = best(y); assert.ok(b.cell !== undefined && b.v - lane(y, y.full, bestLane(y, y.full)) >= 8); assert.ok(slip(y, y.full, MAX, b) < 1e-6); assert.ok(y.truth >= 0); } });
test('coins at the end are the coins that were expected, on average', () => { for (const y of all) { const k = bestLane(y, y.full), t = y.truth; let v = 0; y.worlds.forEach((_, i) => { y.truth = i; v += coins(y, k, []) * y.weight[i]; }); y.truth = t; assert.ok(Math.abs(v / mass(y, y.full) - lane(y, y.full, k)) < 1e-9); } });
test('a hole never lies', () => { for (const y of all) for (let c = 0; c < W * W; c++) assert.ok(after(y, y.full, c) >> y.truth & 1, look(y, c, y.truth)); });
test('same code, same yards', () => assert.deepEqual(makeGame(3), makeGame(3)));
test('stars', () => assert.deepEqual([stars(6), stars(20), stars(40)], [3, 2, 1]));
