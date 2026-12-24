import { GAME_ID, WEEKS, TIME, INCOME, POT, TWICE, PICKLES, BLAME, DRY, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, g, s, n = 0, pots = [], past = [], owed = 0, busy = false, opened = false, kept = 0, lost = 0, done = true, log = [], next = null;
const say = t => { $('#say').textContent = t; }, shelf = () => pots.reduce((a, p) => a + p.v, 0), now = () => opened ? s.jar + shelf() - owed : 0;
const F = flow({
  id: GAME_ID, sounds, next: 'The next year', end: 'Taste the pickles', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { g = games[F.round]; s = L.start(); pots = []; past = []; owed = 0; lost = 0; done = false; opened = false; log.push([]); week(); }, partial: () => ({ score: kept + (done ? 0 : now()) }), star: A.star, speaker: speaker(A.C.ink, A.C.chilli),
  party(k, host) { const c = [A.C.mango, A.C.lime, A.C.chilli, A.C.carrot, A.C.sun, A.C.wash]; burst({ host, count: 26 * k, ms: 4800, gravity: 0, drag: 1.5, make: (i, W, H) => ({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, va: 0, z: 16 + Math.random() * 46, c: c[i % 6], wait: Math.random() * 2.6 }), draw(q, b, t) { const r = b.z * Math.min(1, 0.25 + Math.max(0, t) * 1.3); q.globalAlpha = 0.3 * Math.max(0, 1 - t / 3); q.fillStyle = b.c; for (let j = 0; j < 3; j++) { q.beginPath(); for (let a = 0; a < 6.3; a += 0.45) { const d = r * (0.86 + 0.14 * Math.sin(a * 3 + b.z + j)); q.lineTo(Math.cos(a) * d + j * 2, Math.sin(a) * d - j); } q.fill(); } q.globalAlpha = 1; } }); }, reveal,
});
cover(A.hero); finds(sounds);

const chance = t => Math.round(L.chance(g, t, t === s.t && s.wet) * 10);
function paint(mood) {
  $('#scene').innerHTML = A.shop(pots, s.jar - (busy ? 0 : n * POT), mood); $('#cash').textContent = signed(kept + now()); $('#jar').textContent = s.jar - (busy ? 0 : n * POT); $('#n').textContent = n; $('#less').disabled = busy || !n; $('#more').disabled = busy || (n + 1) * POT > s.jar;
  $('#sky').innerHTML = g.sky.map((q, t) => { const p = past[t], st = p === undefined ? 'may' : p ? 'wet' : 'dry'; return `<li class="${t === s.t && p === undefined ? 'now' : ''} ${p !== undefined ? 'past' : ''}" aria-label="Week ${t + 1}: ${p === undefined ? `${chance(t)} in 10 for rain, costs ${q.cost}` : p ? `rain, ${q.cost}` : 'dry'}">${A.sky(q, st)}<b>${p === false ? '0' : '−' + q.cost}</b><span>${p === undefined ? `${chance(t)} in 10` : p ? 'rain' : 'dry'}</span></li>`; }).join('');
}
function week() { F.turn(); n = 0; busy = false; next = null; $('#stage').textContent = `Week ${s.t + 1}/${WEEKS}`; $('#worth').textContent = L.worth(s.t); $('#go').textContent = 'Close the lid'; $('#go').disabled = false; paint(past.at(-1) ? 'dull' : ''); if (F.round && !s.t) say(SAY.ask2); else if (!s.t) say(SAY.ask); F.clock(TIME[F.round], () => weather(false)); }
const step = d => { if (busy || n + d < 0 || (n + d) * POT > s.jar) return; n += d; opened = true; d > 0 ? sounds.more(n) : sounds.less(); buzz(10); paint(); say(''); };
$('#more').onclick = () => step(1); $('#less').onclick = () => step(-1); $('#go').onclick = () => { if (next) return next(); opened = true; weather(true); };
async function weather() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); $('#go').disabled = true; const t = s.t, rain = L.rains(g, t, s.wet), x = L.week(g, t, s.jar, n, rain), want = L.best(g, t, s.jar, s.wet), before = s.jar; lost += L.loss(g, t, s.jar, s.wet, n);
  for (let i = 0; i < n; i++) pots.push({ k: PICKLES[(t + i) % 4][0], v: L.worth(t), fresh: true }); s.jar -= n * POT; paint(''); if (n) { sounds.fill(n); if (!await F.wait(650)) return; } pots.forEach(p => { p.fresh = false; });
  past[t] = rain; s.jar = x.jar; owed += TWICE * x.owe; log.at(-1).push({ t, before, n, want, rain, owe: x.owe }); paint(rain ? 'wet' : 'dry'); rain ? sounds.wet() : sounds.dry(); if (x.owe) { sounds.owe(); buzz(50); } say(!opened && t === WEEKS - 1 ? SAY.idle : x.owe ? fill(SAY.borrow, { n: x.owe, m: TWICE * x.owe }) : rain ? `${BLAME[(t + F.seed) % BLAME.length]} −${x.bill}` : DRY[(t + F.seed) % DRY.length]); if (!await F.wait(900)) return;
  const end = t === WEEKS - 1; $('#go').disabled = false; $('#go').textContent = end ? 'Count' : `Next week: +${INCOME}`; next = () => { next = null; sounds.tap(); s.t++; s.wet = rain; if (end) return finish(); s.jar += INCOME; week(); }; F.clock(9, () => next?.());
}
function finish() { done = true; const v = now(), k = opened ? L.stars(lost) : 1, from = kept; kept += v; F.result({ stars: k, score: kept, from, show: signed, title: ENDS[k][0], line: opened ? `${s.jar} in the jar, ${shelf()} on the shelf${owed ? `, ${owed} for Aunt Sharada` : ''}. ${ENDS[k][1]}` : SAY.idle }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : now()), sum = f => signed(games.reduce((a, q) => a + L.run(q, f).coins, 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. With the same weather, the best plan earns ${sum(L.best)}. An empty jar earns ${sum(L.HABITS.all)}. A full jar earns ${sum(L.HABITS.none)}.`;
  const W = 330, H = 130, X = t => 22 + t * 41, line = (l, f) => l.map((q, i) => `${i ? 'L' : 'M'}${X(q.t)} ${H - 6 - Math.min(92, f(q)) * 1.28}`).join(''); $('#jars').innerHTML = log.map((l, r) => `<figure><figcaption>Year ${r + 1}: coins left in the jar each week</figcaption><svg viewBox="0 0 ${W} ${H + 18}" role="img" aria-label="Your jar beside the best jar"><path d="M14 ${H - 6}H${W - 6}" stroke="${A.C.ink}" stroke-width="1.200"/>${games[r].sky.map((q, t) => A.wash(`M${X(t) - 13} ${H - 6}V${H - 6 - q.cost * 1.28}H${X(t) + 13}V${H - 6}Z`, A.C.wash, { a: 0.12 + q.p * 0.035, e: 0.25 }) + `<text x="${X(t)}" y="${H + 11}" text-anchor="middle" font-size="15" fill="${A.C.ink}">${l[t] ? l[t].rain ? 'rain' : 'dry' : ''}</text>`).join('')}<path d="${line(l, q => q.before - q.want * POT)}" fill="none" stroke="#5d7a26" stroke-width="4" stroke-dasharray="7 5"/><path d="${line(l, q => q.before - q.n * POT)}" fill="none" stroke="${A.C.chilli}" stroke-width="3"/></svg></figure>`).join(''); return total;
}
