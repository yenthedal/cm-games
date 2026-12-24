// Rules only, no screen code. Some troubles stop the work for some days. Which of these days does the judge give you?
import { rng } from '../../shared/random.js';
import { CASES, DAYS, RIGHT, WRONG, NEWS, HEADS } from './data.js';
// trouble: {who, from, long, letter, side}. side: it hits a side job, and all side jobs of the case share the same spare days
export const span = t => Array.from({ length: t.long }, (_, i) => t.from + i);
// Days of the trouble that really move the end. The first days of a side job only use up the spare days
export function counts(c) { let left = c.spare; const used = new Set(); return c.troubles.map(t => span(t).filter(d => { if (!t.side) return true; if (used.has(d)) return false; if (left > 0) { left--; used.add(d); return false; } return true; })); }
export const given = c => { const n = counts(c), days = new Set(); c.troubles.forEach((t, i) => { if (t.who !== 'us' && t.letter) n[i].forEach(d => days.add(d)); }); return [...days].sort((a, b) => a - b); };
export const score = (c, days) => { const g = given(c); return days.reduce((s, d) => s + (g.includes(d) ? RIGHT : -WRONG), 0); };
export const loss = (c, days) => given(c).length * RIGHT - score(c, days);
// Habits. blame: every day somebody else was late. alone: looks at each trouble as if it were the only one
export const blame = c => [...new Set(c.troubles.filter(t => t.who !== 'us').flatMap(span))];
export const alone = c => { const own = new Set(c.troubles.filter(t => t.who === 'us').flatMap(span)); return [...new Set(c.troubles.flatMap(t => given({ ...c, troubles: [t] })))].filter(d => !own.has(d)); };
export const all = c => [...new Set(c.troubles.flatMap(span))];
export function makeCase(r, round, head, news) {
  for (;;) {
    const n = round ? 3 : r.int(2, 3), troubles = Array.from({ length: n }, () => { const long = r.int(2, round ? 5 : 4); return { who: r.pick(['client', 'client', 'sky', 'us']), from: r.int(1, DAYS - long + 1), long, letter: r.next() < 0.7, side: r.next() < (round ? 0.6 : 0.45) }; }).sort((a, b) => a.from - b.from), c = { head, troubles, spare: r.int(1, round ? 3 : 2) };
    const sides = troubles.filter(t => t.side).length, meet = troubles.some((t, i) => troubles.some((u, j) => j > i && span(t).some(d => span(u).includes(d)))); if (!sides || (round ? !meet : meet || sides > 1)) continue;
    const g = given(c).length; if (g < 1 || g > 6 || troubles.every(t => t.who === 'us') || loss(c, blame(c)) < 8 || (round && loss(c, alone(c)) < 5)) continue;
    troubles.forEach(t => { t.text = news[t.who].next(); }); return c;
  }
}
export const makeGame = seed => { const r = rng(seed * 4787 + 18), h = r.shuffle(HEADS), news = Object.fromEntries(Object.entries(NEWS).map(([k, l]) => { const s = r.shuffle(l); let i = 0; return [k, { next: () => s[i++ % s.length] }]; })); return [0, 1].map(round => Array.from({ length: CASES }, (_, i) => makeCase(r, round, h[round * CASES + i], news))); };
export const stars = lost => lost <= 16 ? 3 : lost <= 45 ? 2 : 1;
