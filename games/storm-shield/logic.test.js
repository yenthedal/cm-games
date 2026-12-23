import test from 'node:test';
import assert from 'node:assert/strict';
import { harm, risk, planks, best, saves, storm, makeGame, run, biggest, likeliest, stars, coins } from './logic.js';
import { PLACES, PLANKS } from './data.js';

const flat = (flood, d = 6, c = 3) => ({ flood, p: PLACES.map(() => ({ damage: d, chance: c, luck: 0.4 })) }), id = n => PLACES.findIndex(p => p.id === n);
test('risk is chance times damage', () => assert.equal(risk(flat(false), 0), 3));
test('a broken dam also costs the places below it', () => { assert.equal(harm(flat(false), id('dam')), 6); assert.equal(harm(flat(true), id('dam')), 18); assert.equal(harm(flat(true), id('bridge')), 6); });
test('covered places cost nothing', () => { const n = flat(false), a = storm(n, 0), b = storm(n, 1); assert.equal(a.loss, 54); assert.equal(b.loss, 48); assert.deepEqual(b.kept, [0]); });
test('the best cover fits the planks and beats both simple habits', () => { let a = 0, b = 0, c = 0; for (let s = 1; s <= 99; s += 2) for (const r of makeGame(s)) { for (const n of r) { assert.ok(planks(best(n)) <= PLANKS); assert.ok(saves(n, best(n)) >= saves(n, biggest(n))); } a += run(r, best).loss; b += run(r, biggest).loss; c += run(r, likeliest).loss; } assert.ok(b > a * 1.2 && c > a * 1.2, `${a} ${b} ${c}`); });
test('same code, same storms', () => assert.deepEqual(makeGame(4), makeGame(4)));
test('stars and coins', () => { assert.deepEqual([stars(0), stars(10), stars(40)], [3, 2, 1]); assert.equal(coins(999), 0); });
