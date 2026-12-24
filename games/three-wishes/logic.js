// Rules only, no screen code. A paper has seven lines. Trouble comes from a line, from two lines together, or from a crossed gift.
import { rng } from '../../shared/random.js';
import { PAPERS, WORTH, INK, MARKS, TRAPS, NOISE, GIFTS, PAIRS, WISHES } from './data.js';
// rule: { on: lines that must still be there, off: lines that must be crossed, cost, event, real }. healed: a rule that another line stops
export const troubles = (paper, crossed) => paper.rules.filter(q => q.on.every(i => !crossed.includes(i)) && q.off.every(i => crossed.includes(i)));
export const coins = (paper, crossed) => Math.max(0, WORTH - INK * crossed.length - troubles(paper, crossed).reduce((a, q) => a + q.cost, 0));
export const ways = n => { const out = [[]]; for (let i = 0; i < n; i++) for (const w of [...out]) if (w.length < MARKS) out.push([...w, i]); return out; };
export const best = paper => ways(paper.lines.length).reduce((a, w) => { const v = coins(paper, w); return v > a.v ? { v, crossed: w } : a; }, { v: -1, crossed: [] });
// Ways to read. loud: crosses what shouts. alone: judges every line by itself. nobody: signs at once
export const nobody = () => [];
export const loud = paper => paper.lines.map((q, i) => [q, i]).filter(([q]) => /[A-Z]{4}/.test(q.text)).map(q => q[1]).slice(0, MARKS);
export const alone = paper => paper.lines.map((q, i) => [q.fear ?? 0, i]).filter(q => q[0]).sort((a, b) => b[0] - a[0]).map(q => q[1]).slice(0, MARKS);
export function makePaper(r, round, wish) {
  for (;;) {
    const lines = [], rules = [], traps = r.shuffle(TRAPS), noise = r.shuffle(NOISE), gifts = r.shuffle(GIFTS), pairs = r.shuffle(PAIRS), put = (text, fear) => lines.push({ text, fear }) - 1, trap = t => { const i = put(t.trap, t.cost); rules.push({ on: [i], off: [], cost: t.cost, event: t.event, real: t.real }); return i; }, gift = g => { const i = put(g.text); rules.push({ on: [], off: [i], cost: g.cost, event: g.event, real: g.real }); };
    if (!round) { const n = r.int(3, 4); traps.slice(0, n).forEach(trap); put(traps[n].safe); gift(gifts[0]); while (lines.length < 7) put(noise[lines.length]); if (!lines.some(q => /[A-Z]{4}/.test(q.text))) lines[lines.findIndex(q => q.text === traps[n].safe)] = { text: noise[0] }; }
    else { const h = traps.find(t => t.heal), rest = traps.filter(t => t !== h), p = pairs[0], i = trap(h), j = put(h.heal); rules[rules.length - 1].off = [j]; void i; trap(rest[0]); const a = put(p.a), b = put(p.b); rules.push({ on: [a, b], off: [], cost: p.cost, event: p.event, real: p.real }); gift(gifts[0]); put(r.int(0, 1) ? noise[0] : r.pick([pairs[1].a, rest[1].safe])); }
    const order = r.shuffle(lines.map((_, i) => i)); if (round) { const [x, y] = rules.find(q => q.on.length === 2).on.map(i => order.indexOf(i)); const last = lines[order[6]].text.startsWith('Last line'), isLast = lines.some(q => q.text.startsWith('Last line')); if (Math.abs(x - y) < 2 || (isLast && !last)) continue; if (x > y) continue; }
    const at = i => order.indexOf(i), paper = { wish, lines: order.map(i => lines[i]), rules: rules.map(q => ({ ...q, on: q.on.map(at), off: q.off.map(at) })) }; paper.top = best(paper); return paper;
  }
}
export const makeGame = seed => { const r = rng(seed * 4007 + 19), w = r.shuffle(WISHES.map((_, i) => i)); return [0, 1].map(round => Array.from({ length: PAPERS }, (_, k) => makePaper(r, round, w[round * PAPERS + k]))); };
export const stars = lost => lost <= 60 ? 3 : lost <= 210 ? 2 : 1;
