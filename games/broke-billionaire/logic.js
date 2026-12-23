// Rules only, no screen code.
import { rng } from '../../shared/random.js';
import { MONTHS, START, RENT, INTEREST, LATE, SLOW, SLIP, KINDS, JOBS, BILLS } from './data.js';

export function makeYear(round, r) {
  const names = Object.fromEntries(Object.entries(JOBS).map(([k, v]) => [k, r.shuffle(v)])), used = { quick: 0, mid: 0, big: 0 };
  const months = Array.from({ length: MONTHS }, (_, m) => {
    const left = MONTHS - 1 - m, pool = ['quick', 'mid', 'big'].filter(k => KINDS[k].wait <= left), kinds = m === 0 ? ['big', 'mid', 'quick'] : pool.length ? Array.from({ length: left ? 3 : 0 }, (_, i) => pool[(i + r.int(0, 1)) % pool.length]) : [];
    return kinds.map((kind, i) => { const K = KINDS[kind], slow = r.next() < SLOW[round][m], spend = r.int(...K.spend), profit = r.int(...K.profit) + (slow ? r.int(1, 3) : 0), adv = round && kind !== 'quick' && r.next() < 0.3 ? Math.round(spend / 2) : 0; return { id: m * 3 + i, m, kind, name: names[kind][used[kind]++ % names[kind].length], spend, get: spend + profit - adv, adv, wait: K.wait, slow, late: slow && r.next() < SLIP ? LATE : 0 }; });
  });
  return { round, months, bill: round ? { m: r.int(3, 5), n: r.int(4, 5), why: r.pick(BILLS) } : null };
}
export function makeGame(seed) { const r = rng(seed * 911 + 12); return [0, 1].map(a => { for (;;) { const y = makeYear(a, r), b = best(y).box, g = play(y, greedy).box; if (b >= 28 && g <= b * 0.45) return { ...y, top: b }; } }); }

export const newBooks = () => ({ m: 0, box: START, due: Array(MONTHS + LATE + 4).fill(0), profit: 0 });
export const profitOf = j => j.adv + j.get - j.spend;
// Taking a job: money goes out at once, and a promise is written in the book
export function take(b, j) { const due = [...b.due]; due[j.m + j.wait + (j.late ?? 0)] += j.get; return { ...b, box: b.box - j.spend + j.adv, due, profit: b.profit + profitOf(j) }; }
// The month ends: interest on any loan, then rent, bills, and whatever clients really pay at the start of the next month
export function close(year, b) { const debt = b.box < 0 ? Math.ceil(-b.box * INTEREST) : 0, m = b.m + 1, bill = year.bill && year.bill.m === m ? year.bill.n : 0; return { ...b, m, box: b.box - debt - RENT - bill + b.due[m], interest: debt, bill, paid: b.due[m] }; }
// A way of playing: `choose(year, books, offers)` gives the jobs to take
export function play(year, choose) { let b = newBooks(), low = b.box; const taken = []; for (let m = 0; m < MONTHS; m++) { for (const j of choose(year, b, year.months[m])) { b = take(b, j); taken.push(j.id); } low = Math.min(low, b.box); if (m < MONTHS - 1) b = close(year, b); } return { box: b.box, low, taken, profit: b.profit }; }
export const greedy = (y, b, offers) => offers; // says yes to everything
// Careful: takes the best return for the time, only while the box stays above zero, and expects slow clients to be late
export function careful(y, b, offers) { let q = { ...b, due: [...b.due] }; const out = []; for (const j of [...offers].sort((p, r) => profitOf(r) / (r.spend - r.adv) / (r.wait + (r.slow ? 1 : 0)) - profitOf(p) / (p.spend - p.adv) / (p.wait + (p.slow ? 1 : 0)))) { const guess = { ...j, late: j.slow ? LATE : 0 }; if (j.m + j.wait + guess.late >= MONTHS) continue; const t = take(q, guess); let box = t.box, ok = box >= 0; for (let m = b.m + 1; m < MONTHS && ok; m++) { box += t.due[m] - RENT; ok = box >= 0; } if (ok) { q = t; out.push(j); } } return out; }

// Strong play that knows everything in advance: keeps the most promising books each month
export function best(year, width = 700) {
  let beam = [{ b: newBooks(), t: [] }];
  for (let m = 0; m < MONTHS; m++) {
    const next = new Map(); for (const { b, t } of beam) for (let mask = 0; mask < 1 << year.months[m].length; mask++) { let q = b; const ids = []; year.months[m].forEach((j, i) => { if (mask >> i & 1) { q = take(q, j); ids.push(j.id); } }); if (q.box < -14) continue; if (m < MONTHS - 1) q = close(year, q); const key = q.box + '|' + q.due.slice(q.m + (m < MONTHS - 1 ? 1 : 0), MONTHS).join(); if (!next.has(key)) next.set(key, { b: q, t: [...t, ...ids] }); }
    const val = ({ b }) => b.box * 1.25 + b.due.slice(b.m + 1, MONTHS).reduce((a, x) => a + x, 0) - (b.box < 0 ? -b.box : 0); beam = [...next.values()].sort((a, c) => val(c) - val(a)).slice(0, width);
  }
  const top = beam.reduce((a, c) => c.b.box > a.b.box ? c : a); return { box: top.b.box, taken: top.t };
}
export const stars = (box, top) => box >= top * 0.45 ? 3 : box >= top * 0.2 ? 2 : 1;
