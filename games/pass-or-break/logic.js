// Rules only, no screen code. A pot passes four workers. Each may leave a flaw. looks: true for every stage after which you look
import { rng } from '../../shared/random.js';
import { POTS, STAGES, LOOK, FIX, BACK, SALE, RECORDS } from './data.js';
export const seen = (made, at, thick) => at >= made && !(thick && made < 2 && at >= 2); // thick glaze hides clay and paint
export const catcher = (looks, made, thick) => looks.findIndex((l, at) => l && seen(made, at, thick)); // the stage where a flaw is found, or -1
const price = (looks, made, thick) => { const at = catcher(looks, made, thick); return at < 0 ? BACK : FIX[at - made]; };
export const expected = (pot, looks) => SALE - looks.filter(Boolean).length * LOOK - pot.workers.reduce((a, w, i) => a + w.flaws / 20 * price(looks, i, pot.thick), 0);
export const actual = (pot, looks) => SALE - looks.filter(Boolean).length * LOOK - pot.flaw.reduce((a, f, i) => a + (f ? price(looks, i, pot.thick) : 0), 0);
const ways = Array.from({ length: 1 << STAGES }, (_, k) => Array.from({ length: STAGES }, (_, i) => !!(k >> i & 1)));
export const best = pot => ways.reduce((b, w) => expected(pot, w) > expected(pot, b) + 1e-9 ? w : b);
export const NEVER = [false, false, false, false], ALWAYS = [true, true, true, true], ATEND = [false, false, false, true];
export const afterWorst = pot => { const m = Math.max(...pot.workers.map(w => w.flaws)); return pot.workers.map(w => w.flaws === m); };
export const slip = (pot, looks) => expected(pot, best(pot)) - expected(pot, looks);
export function makePot(r, round) { for (;;) { const workers = Array.from({ length: STAGES }, () => ({ who: r.int(0, 2), flaws: r.pick(RECORDS) })), pot = { thick: !!round, workers, flaw: workers.map(w => r.next() < w.flaws / 20), motif: r.int(0, 3), shape: r.int(0, 2) }, sum = workers.reduce((a, w) => a + w.flaws, 0); if (sum < 5 || sum > 16 || expected(pot, best(pot)) < 8) continue; return pot; } }
// In every round the best plans differ from pot to pot
export function makeGame(seed) { const r = rng(seed * 2221 + 38); return [0, 1].map(round => { for (;;) { const p = Array.from({ length: POTS }, () => makePot(r, round)), keys = new Set(p.map(q => best(q).join())); const s = f => p.reduce((a, q) => a + slip(q, f(q)), 0); if (keys.size >= 5 && s(() => ATEND) > 45 && s(() => ALWAYS) > 45 && s(afterWorst) > 24) return p; } }); }
export const stars = lost => lost <= 18 ? 3 : lost <= 55 ? 2 : 1; // coins lost on average by the choices of one round
