import test from 'node:test';
import assert from 'node:assert/strict';
import { trust, buying, options, best, makeGame, run, wise, fussy, trusting, topper, stars, value } from './logic.js';

test('trust follows the tastes', () => { assert.equal(trust(0, 0.6, [0, 0, 0, 0]), 0.6); assert.ok(Math.abs(trust(0, 0.5, [1, 0, 0, 0]) - 0.9 / 1.45) < 1e-9); assert.ok(Math.abs(trust(0, 0.5, [1, 1, 0, 0]) - 0.1 / 0.55) < 1e-9); });
test('in round 2 a mango on top says nothing', () => { assert.ok(Math.abs(trust(1, 0.6, [8, 1, 0, 0]) - 0.6) < 1e-9); assert.ok(trust(1, 0.6, [0, 0, 3, 0]) > 0.95); });
test('one sour mango is not the end of a crate from a good seller', () => { assert.equal(best(0, 0.8, [4, 1, 0, 0]) === 1, false); assert.equal(best(0, 0.5, [4, 3, 0, 0]), 1); });
test('buying is worth it above 60 percent trust', () => assert.ok(buying(0.61) > 0 && buying(0.59) < 0));
test('the value is never less than walking away', () => { for (const p of [0.4, 0.5, 0.8]) assert.ok(value(0, p, [0, 0, 0, 0]) >= 0); assert.equal(options(0, 0.5, [10, 1, 0, 0])[2], -Infinity); });
test('careful tasting beats each simple habit', () => { const s = [0, 0, 0, 0, 0]; for (let c = 1; c <= 99; c++) makeGame(c).forEach((g, r) => { const w = run(r, g, wise); assert.ok(w.slip < 1e-6); s[0] += w.coins; s[1] += run(r, g, fussy).coins; s[2] += run(r, g, trusting).coins; s[3] += run(r, g, topper).coins; }); assert.ok(s[1] < s[0] * 0.8 && s[2] < s[0] * 0.8 && s[3] < s[0] * 0.8, `${s}`); });
test('same code, same crates', () => assert.deepEqual(makeGame(7), makeGame(7)));
test('stars', () => assert.deepEqual([stars(0), stars(20), stars(80)], [3, 2, 1]));
