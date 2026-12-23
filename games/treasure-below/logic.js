// Treasure Below rules. Pure functions, no screen code. A square is a number: row * COLS + col.
import { COLS, ROWS, BOXES, START, VALUE, HIT, COST, RAIN_AFTER, LINES, STARS } from './data.js';
import { rng } from '../../shared/random.js';

export const at = (c, r) => r * COLS + c;
export const xy = i => [i % COLS, Math.floor(i / COLS)];
const inside = (c, r) => c >= 0 && r >= 0 && c < COLS && r < ROWS;
export const near = i => { const [c, r] = xy(i); return [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]].filter(([a, b]) => inside(a, b)).map(([a, b]) => at(a, b)); };
const across = r => Array.from({ length: COLS }, (_, c) => at(c, r));
const down = c => Array.from({ length: ROWS }, (_, r) => at(c, r));
// Enters from the left on row r, turns down at column c
const bend = (r, c) => [...across(r).slice(0, c + 1), ...down(c).slice(r + 1)];

export function makeGarden(seed, round) {
  const r = rng(5100 + Number(seed) * 10 + round);
  for (;;) {
    let lines, sketch;
    if (round === 0) {
      const row = r.int(2, 5), col = r.int(2, 4), off = col + r.pick([-1, 1]);
      lines = [{ kind: 'iron', cells: across(row), enter: ['left', row] }, { kind: 'wire', cells: down(col), enter: ['top', col] }];
      sketch = [{ kind: 'iron', cells: across(row) }, { kind: 'wire', cells: down(off) }];
    } else {
      const row = r.int(1, 2), turn = r.int(3, 4), low = r.int(4, 6), col = r.pick([1, 5, 6].filter(c => Math.abs(c - turn) > 1)), off = col === 6 ? 5 : col + r.pick([-1, 1]);
      lines = [{ kind: 'iron', cells: bend(row, turn), enter: ['left', row] }, { kind: 'wire', cells: across(low), enter: ['left', low] }, { kind: 'blue', cells: down(col), enter: ['top', col] }];
      sketch = [{ kind: 'wire', cells: across(low) }, { kind: 'blue', cells: down(off) }];
    }
    const taken = new Set(lines.flatMap(l => l.cells)), pc = r.int(0, COLS - 3), pr = r.int(0, ROWS - 3);
    const wet = [0, 1, 2].flatMap(b => [0, 1, 2].map(a => at(pc + a, pr + b)));
    const free = [...Array(COLS * ROWS).keys()].filter(i => !taken.has(i));
    const boxes = [...r.shuffle(free.filter(i => wet.includes(i))).slice(0, 2), ...r.shuffle(free.filter(i => !wet.includes(i))).slice(0, BOXES - 2)];
    // Boxes do not touch each other, and one or two sit beside a line that can be heard.
    const heard = new Set(lines.filter(l => LINES[l.kind].hears).flatMap(l => l.cells)), beside = boxes.filter(b => near(b).some(n => heard.has(n))).length;
    if (boxes.length !== BOXES || boxes.some(b => near(b).some(n => boxes.includes(n))) || beside < 1 || beside > 2) continue;
    return { seed: Number(seed), round, lines, sketch, wet, boxes };
  }
}

export const newGame = g => ({ g, coins: START, seen: {}, found: 0, acts: 0, rained: g.round === 1, over: false, bill: { listen: 0, peek: 0, dig: 0, hits: 0 } });
export const lineAt = (g, i) => g.lines.find(l => l.cells.includes(i));
export const isWet = (s, i) => s.rained && s.g.wet.includes(i);
export const canUse = (s, tool, i) => {
  if (s.over || s.coins < COST[tool]) return false;
  const was = s.seen[i]?.how;
  return tool === 'dig' ? was !== 'dug' : tool === 'peek' ? was !== 'dug' && was !== 'peek' : was === undefined;
};
// Uses a tool on a square. Returns the new state and what was learned.
export function act(s, tool, i) {
  if (!canUse(s, tool, i)) return { s, out: null };
  const line = lineAt(s.g, i), box = s.g.boxes.includes(i), n = { ...s, coins: s.coins - COST[tool], acts: s.acts + 1, bill: { ...s.bill, [tool]: s.bill[tool] + 1 }, seen: { ...s.seen } };
  let out;
  if (tool === 'listen') {
    const hard = !isWet(s, i) && (box || s.g.lines.some(l => l.cells.includes(i) && LINES[l.kind].hears));
    out = hard ? 'hard' : 'soft'; n.seen[i] = { how: 'heard', out };
  } else if (tool === 'peek') { out = box ? 'box' : line ? line.kind : 'empty'; n.seen[i] = { how: 'peek', out }; }
  else {
    out = box ? 'box' : line ? line.kind : 'empty'; n.seen[i] = { how: 'dug', out };
    if (box) { n.found++; n.coins += VALUE; } else if (line) { n.coins = Math.max(0, n.coins - HIT); n.bill.hits++; }
  }
  if (n.found === BOXES || n.coins < COST.listen) n.over = true;
  return { s: n, out };
}
export const rainDue = s => !s.rained && s.acts >= RAIN_AFTER;
export const rain = s => ({ ...s, rained: true });

// The careful neighbour: plays with only what a player can see.
export function neighbour(g) {
  let s = newGame(g); const steps = [];
  const use = (tool, i) => { const r = act(s, tool, i); if (r.out) steps.push([tool, i]); s = r.s; if (rainDue(s)) s = rain(s); return r.out; };
  const hard = i => ['iron', 'wire'].includes(s.seen[i]?.out) || s.seen[i]?.out === 'hard' || (s.seen[i]?.out === 'box' && s.seen[i].how !== 'dug');
  const signs = g.lines.map(l => ({ kind: l.kind, way: l.enter[0] === 'left' ? across(l.enter[1]) : down(l.enter[1]) }));
  const known = new Set(signs.filter(x => x.kind === 'blue').flatMap(x => x.way)); // cannot be heard, so trust the sign
  const cells = [...Array(COLS * ROWS).keys()];
  // Three hard sounds in a straight row are taken to be a line, not boxes.
  const run = i => { const [c, r] = xy(i); return [[1, 0], [0, 1]].some(([a, b]) => { let n = 1; for (const d of [1, -1]) for (let k = 1; inside(c + a * k * d, r + b * k * d) && (hard(at(c + a * k * d, r + b * k * d))); k++) n++; return n >= 3; }); };
  for (const i of cells) {
    if (s.over || isWet(s, i) || known.has(i) || s.seen[i]) continue;
    const sign = signs.find(x => x.kind !== 'blue' && x.way.includes(i)), k = sign?.way.indexOf(i) ?? 0;
    if (sign && k >= 3 && sign.way.slice(k - 3, k).every(j => hard(j) || known.has(j))) { known.add(i); continue; }
    use('listen', i);
  }
  for (const i of cells) {
    if (s.over || s.seen[i]?.out !== 'hard' || known.has(i) || run(i)) continue;
    const alone = near(i).every(n => !hard(n) && !known.has(n) && s.seen[n]) && !signs.some(x => x.way.includes(i));
    if (alone || use('peek', i) === 'box') use('dig', i);
  }
  // Wet squares: peek only while the chance of a box is worth the price.
  for (;;) {
    const left = cells.filter(i => !s.seen[i] && !known.has(i) && !signs.some(x => x.way.includes(i)));
    if (s.over || !left.length || (BOXES - s.found) / left.length * (VALUE - COST.dig) <= COST.peek || s.coins < COST.peek + COST.dig) break;
    if (use('peek', left[0]) === 'box') use('dig', left[0]);
  }
  return { ...s, steps };
}
// Digging with no information, in a random order, until the money or the boxes run out.
export function blind(g, k = 0) {
  let s = newGame(g);
  for (const i of rng(g.seed * 77 + k).shuffle([...Array(COLS * ROWS).keys()])) { if (s.over || s.coins < COST.dig) break; s = act(s, 'dig', i).s; }
  return s;
}
export const stars = (coins, target) => coins >= target * STARS[0] ? 3 : coins >= target * STARS[1] ? 2 : 1;
