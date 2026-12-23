import test from 'node:test';
import assert from 'node:assert/strict';
import { rng } from './random.js';
import { makeCode, readCode, cleanTeam } from './result-code.js';
import { createTimer, mmss } from './timer.js';

test('same seed gives the same numbers', () => {
  const a = rng(7), b = rng(7), c = rng(8);
  const x = Array.from({ length: 20 }, () => a.int(1, 6));
  assert.deepEqual(x, Array.from({ length: 20 }, () => b.int(1, 6)));
  assert.notDeepEqual(x, Array.from({ length: 20 }, () => c.int(1, 6)));
  assert.ok(x.every(n => n >= 1 && n <= 6));
});
test('codes survive a round trip', () => {
  for (const score of [0, 226, -14]) {
    const r = readCode(makeCode({ game: 4, team: 'Chai 4 u!', seed: 1, score }));
    assert.deepEqual(r, { ok: true, game: 4, team: 'CHAI4U', seed: 1, score });
  }
  assert.equal(readCode(makeCode({ game: 4, team: '', seed: 1, score: 5 }).toLowerCase().replace(/-/g, ' ')).team, 'TEAM');
  assert.equal(cleanTeam('चाय'), 'TEAM');
});
test('every single wrong character is caught', () => {
  const code = makeCode({ game: 4, team: 'CHAI', seed: 1, score: 226 });
  for (let i = 0; i < code.length; i++) {
    if (code[i] === '-') continue;
    for (const ch of '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
      if (ch !== code[i]) assert.equal(readCode(code.slice(0, i) + ch + code.slice(i + 1)).ok, false, `${i}${ch}`);
    }
  }
});
test('a last letter O typed as zero is accepted', () => {
  assert.equal(readCode('51-CHAI-1-447-O').ok, true); assert.equal(readCode('51-CHAI-1-447-0').ok, true); assert.equal(readCode('51-CHAI-1-448-0').ok, false);
});
test('timer counts by the clock and ends once', () => {
  let t = 0, ended = 0;
  const tm = createTimer({ seconds: 5, now: () => t, onEnd: () => ended++ });
  tm.start(); t = 2000; assert.equal(tm.remaining(), 3);
  tm.stop(); t = 9000; assert.equal(tm.remaining(), 3);
  tm.start(); t = 12001; tm.step(); assert.equal(ended, 1); assert.equal(tm.running(), false);
  assert.equal(mmss(65), '1:05');
});
