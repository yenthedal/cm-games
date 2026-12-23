import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';
import { LANES } from './data.js';
const codes = Array.from({ length: 99 }, (_, i) => i + 1), all = (road, c) => Object.fromEntries(road.lines.map(l => [l.id, c]));

test('roads are well formed and repeat for the same code', () => { for (const c of codes) for (const r of [0, 1]) { const road = L.makeRoad(c, r); assert.deepEqual(road, L.makeRoad(c, r)); assert.equal(road.lines.length, 20); for (let o = 0; o < 5; o++) { assert.equal(road.lines.filter(l => l.o === o).length, 4); assert.ok(road.diggers.includes(o)); assert.equal(road.lines.filter(l => l.o === o && l.old).length, r * 2); }
  for (let b = 0; b < 6; b++) { const h = road.lines.filter(l => l.b === b); assert.equal(new Set(h.map(l => l.lane)).size, h.length); assert.ok(!h.some(l => l.o === road.diggers[b])); assert.ok(h.every(l => l.drawn >= 0 && l.drawn < LANES)); } } });
test('a hit costs the digger 4, the owner 4 and the rest 1. A full map earns 2 for each owner there', () => {
  const road = L.makeRoad(1, 0), l = road.lines[0], z = [0, 0, 0, 0, 0], r = L.dig(road, all(road, 0), z, l.b, l.lane); assert.equal(L.sum(r.purses), -11); assert.equal(r.purses[l.o], -4); assert.equal(r.purses[road.diggers[l.b]], -4);
  const open = all(road, 1), f = L.dig(road, open, z, l.b, L.clear(road, open, l.b)[0]); assert.ok(f.full); assert.equal(L.sum(f.purses), 2 * road.lines.filter(x => x.b === l.b).length); assert.equal(L.sum(L.pay(road, open, z)), -20);
});
test('for the group, showing everything and checking old drawings is best: no single change helps', () => {
  for (const c of codes) for (const r of [0, 1]) { const road = L.makeRoad(c, r), best = L.openChoices(road), top = L.bestGain(road); assert.equal(top, r ? 10 : 20); for (const l of road.lines) for (const o of [0, 1, 2]) if (o !== best[l.id] && !(o === 1 && l.old && l.drawn === l.lane)) assert.ok(L.sum(L.expected(road, { ...best, [l.id]: o })) < top); }
});
test('alone, hiding looks clever: with nobody else sharing, one owner loses by going first', () => {
  let worse = 0, n = 0; for (const c of codes) { const road = L.makeRoad(c, 0), none = all(road, 0), base = L.expected(road, none); for (const l of road.lines) { n++; if (L.expected(road, { ...none, [l.id]: 1 })[l.o] < base[l.o]) worse++; } } assert.ok(worse / n > 0.95, `${worse}/${n}`);
  const road = L.makeRoad(1, 0), open = all(road, 1), gain = L.expected(road, open); for (const l of road.lines) assert.ok(L.expected(road, { ...open, [l.id]: 0 })[l.o] < gain[l.o]);
});
test('hiding everything is a disaster for the group', () => { for (const c of codes) assert.ok(L.sum(L.expected(L.makeRoad(c, 0), all(L.makeRoad(c, 0), 0))) < -25); });
