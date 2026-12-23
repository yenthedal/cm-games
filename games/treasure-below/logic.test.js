import test from 'node:test';
import assert from 'node:assert/strict';
import { BOXES, START, COLS, ROWS } from './data.js';
import * as L from './logic.js';

test('tools cost what they should and tell the truth', () => {
  const g = L.makeGarden(1, 0); let s = L.newGame(g), out;
  const pipe = g.lines[0].cells[0], box = g.boxes.find(b => !g.wet.includes(b));
  ({ s, out } = L.act(s, 'listen', box)); assert.equal(out, 'hard'); assert.equal(s.coins, START - 1);
  assert.equal(L.act(s, 'listen', box).out, null, 'cannot listen twice');
  ({ s, out } = L.act(s, 'peek', box)); assert.equal(out, 'box'); assert.equal(s.coins, START - 4);
  ({ s, out } = L.act(s, 'dig', box)); assert.equal(s.coins, START - 8 + 40); assert.equal(s.found, 1);
  ({ s, out } = L.act(s, 'dig', pipe)); assert.equal(s.coins, START + 32 - 29); assert.equal(s.bill.hits, 1);
});
test('wet clay and plastic are silent', () => {
  const g = L.makeGarden(1, 1), s = L.newGame(g), wetBox = g.boxes.find(b => g.wet.includes(b));
  assert.equal(L.act(s, 'listen', wetBox).out, 'soft');
  const blue = g.lines[2].cells.find(i => !g.lines[0].cells.includes(i) && !g.lines[1].cells.includes(i));
  assert.equal(L.act(s, 'listen', blue).out, 'soft'); assert.equal(L.act(s, 'peek', blue).out, 'blue');
});
test('codes 1 to 99: gardens are legal and the careful neighbour is a fair target', () => {
  const low = [], sum = [0, 0];
  for (let seed = 1; seed <= 99; seed++) for (const round of [0, 1]) {
    const g = L.makeGarden(seed, round); assert.deepEqual(g, L.makeGarden(seed, round));
    const taken = new Set(g.lines.flatMap(l => l.cells));
    assert.equal(new Set(g.boxes).size, BOXES); assert.ok(g.boxes.every(b => !taken.has(b) && b >= 0 && b < COLS * ROWS));
    for (const l of g.lines) l.cells.slice(1).forEach((c, i) => assert.ok(L.near(c).includes(l.cells[i]), 'lines are continuous'));
    const n = L.neighbour(g); assert.equal(n.bill.hits, 0, `hit in ${seed}/${round}`);
    const blind = [0, 1, 2, 3, 4].reduce((a, k) => a + L.blind(g, k).coins, 0) / 5;
    assert.ok(n.coins > blind + 40, `${seed}/${round}: ${n.coins} against ${blind}`);
    low.push(n.coins); sum[round] += n.coins / 99;
  }
  console.log('neighbour: lowest', Math.min(...low), 'highest', Math.max(...low), 'average', sum.map(Math.round));
});
