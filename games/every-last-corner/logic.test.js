import test from 'node:test';
import assert from 'node:assert/strict';
import { sees, edges, makeGame, best, greedy, coins, count, seen, everywhere, joined, spotsIn, stars } from './logic.js';
import { W, H, PLATE, PIECE, RETURN } from './data.js';

const G = [1, 2, 3].map(makeGame);
test('an empty room shows its walls, a block hides what is behind it', () => { const s = Array(W * H).fill(0); assert.equal(edges(s).length, 2 * (W + H)); const c = 5 * W + 3, e = { x: 0, y: 5.5, nx: 1, ny: 0 }; assert.ok(sees(s, c, e)); s[5 * W + 1] = 1; assert.ok(!sees(s, c, e)); });
test('too far or too sideways is not seen', () => { const s = Array(W * H).fill(0); assert.ok(!sees(s, 0, { x: 9.5, y: 12, nx: 0, ny: -1 })); assert.ok(!sees(s, 0, { x: 5.5, y: 0, nx: 0, ny: 1 })); });
test('coins count wall pieces, photos and a second visit', () => { const s = G[0][0][0], b = s.top; assert.equal(b.coins, count(s, b.set) * PIECE - spotsIn(b.set).length * PLATE); assert.equal(coins(s, b.set, true), b.coins - RETURN); assert.equal(seen(s, b.set).filter(x => x).length, count(s, b.set)); });
test('the best set beats going step by step, and going everywhere', () => { for (const s of G.flat(2)) { assert.ok(coins(s, greedy(s)) < s.top.coins); assert.ok(coins(s, everywhere(s)) < s.top.coins - 20); } });
test('in round 2 a loose photo does not count', () => { const s = G[1][1][0]; assert.equal(joined(s, s.top.set), s.top.set); for (let a = 0; a < s.spots.length; a++) for (let b = 0; b < s.spots.length; b++) if (a !== b && !(s.links[a] >> b & 1)) { assert.equal(spotsIn(joined(s, 1 << a | 1 << b)).length, 1); return; } });
test('best agrees with itself, and the same code gives the same forts', () => { assert.deepEqual(best(G[2][0][1]), G[2][0][1].top); assert.deepEqual(makeGame(3), G[2]); });
test('stars', () => assert.deepEqual([stars(10), stars(50), stars(200)], [3, 2, 1]));
