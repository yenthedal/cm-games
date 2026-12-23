import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGame, slide, live, naps, points, expected, best, stars, finishOf, latest, earliest } from './logic.js';

test('a small day worked out by hand', () => {
  // A(2) then B(3); C(1) alone; the day ends at 6
  const jobs = [{ len: 2, need: [] }, { len: 3, need: [0] }, { len: 1, need: [] }], day = { jobs, end: 6, early: earliest(jobs), late: latest(jobs, 6), knots: [0] };
  assert.deepEqual([day.early, day.late], [[0, 2, 0], [1, 3, 5]]);
  assert.equal(naps(day, day.late), 7); assert.equal(points(day, day.late, [0]), 1); // one hour late costs 6
  assert.equal(points(day, [0, 3, 5], [0]), 6); assert.equal(best(day).value, 6); assert.deepEqual(best(day).starts, [0, 3, 5]);
});
test('same code, same days; every job fits the day', () => {
  for (let c = 1; c <= 99; c++) { const g = makeGame(c); if (c < 6) assert.deepEqual(g, makeGame(c)); for (const d of g.flat()) { assert.equal(finishOf(d, d.late), d.end); assert.ok(d.early.every((e, i) => e <= d.late[i])); assert.equal(live(d, d.late, []).late, 0); } }
});
test('sliding pushes later jobs, and never past the end', () => {
  for (let c = 1; c <= 30; c++) for (const d of makeGame(c).flat()) for (let i = 0; i < 7; i++) { const r = slide(d, d.early, i, 99); assert.equal(r.starts[i], d.late[i]); d.jobs.forEach((j, n) => { assert.ok(r.starts[n] <= d.late[n]); for (const k of j.need) assert.ok(r.starts[n] >= r.starts[k] + d.jobs[k].len); }); }
});
test('without knots, latest is best. With knots, leaving a gap beats pushing everything', () => {
  for (let c = 1; c <= 99; c += 3) { const g = makeGame(c); assert.equal(best(g[0][0]).value, naps(g[0][0], g[0][0].late)); for (const d of [...g[0].slice(1), ...g[1]]) { const b = best(d); assert.ok(b.value >= expected(d, d.late) + 1.5); assert.ok(b.value > 1); } }
});
test('stars', () => assert.deepEqual([stars(10, 10), stars(6, 10), stars(-3, 10)], [3, 2, 1]));
