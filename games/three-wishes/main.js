import { GAME_ID, PAPERS, TIME, MARKS, INK, WISHES, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, k = 0, p, crossed = [], busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const words = (q, o) => q.replace(/\{(\w)\}/g, (_, c) => o[c]), say = q => { $('#say').textContent = q; }, wide = () => innerWidth >= 820;
const F = flow({
  id: GAME_ID, sounds, next: 'Three more wishes', end: 'What was in the paper?', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star,
  speaker: m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.ink}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.rose : A.C.ink}" stroke-width="3"/></svg>`,
  party(n, host) { const c = [A.C.rose, A.C.gold, '#fbf3df', A.C.skin]; burst({ host, count: 22 * n, ms: 4900, gravity: 18, drag: 0.5, make: (i, W) => ({ x: Math.random() * W, y: -20 - Math.random() * 420, vx: 0, vy: 70 + Math.random() * 50, a: Math.random() * 6, va: 1 + Math.random(), z: 7 + i % 4 * 3, c: c[i % 4], p: i }), draw(q, b, t) { q.rotate(-b.a); q.translate(Math.sin(t * 1.7 + b.p) * 22, 0); q.rotate(b.a); q.strokeStyle = A.C.ink; q.lineWidth = 1; for (let i = 0; i < 5; i++) { q.rotate(Math.PI * 0.4); q.fillStyle = b.c; q.beginPath(); q.ellipse(0, -b.z * 0.7, b.z * 0.42, b.z * 0.66, 0, 0, 7); q.fill(); q.stroke(); } q.fillStyle = A.C.gold; q.beginPath(); q.arc(0, 0, b.z * 0.36, 0, 7); q.fill(); } }); }, reveal,
});
const cover = () => { const b = wide() ? [innerWidth / 2, innerHeight] : [innerWidth, 178]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.hero(...b); }; cover(); addEventListener('resize', () => { cover(); if (p) pic(0); });
const pic = mood => { const h = wide() ? 420 : 92; $('#scene').setAttribute('viewBox', `0 0 360 ${h}`); $('#scene').innerHTML = A.scene(WISHES[p.wish][1], mood, 360, h); };

function open(n) { F.turn(); k = n; p = games[F.round][n]; crossed = []; busy = false; next = null; $('#wish').textContent = WISHES[p.wish][0]; $('#stage').textContent = `Paper ${n + 1} of ${PAPERS}`; pic(0); $('#paper').innerHTML = p.lines.map((q, i) => `<li><button type="button" data-l="${i}" aria-pressed="false">${q.text}</button></li>`).join(''); $$('#paper button').forEach(b => { b.onclick = () => cross(+b.dataset.l); }); $('#go').textContent = 'Sign'; $('#go').disabled = false; value(); say(`${wide() ? '' : `${WISHES[p.wish][0]}. `}${F.round ? SAY.ask2 : SAY.ask}`); F.clock(TIME[F.round], () => sign(false)); }
const value = v => { $('#cash').textContent = kept + pts + (v ?? 0); };
function cross(i) { if (busy) return; const b = $(`[data-l="${i}"]`); if (crossed.includes(i)) { crossed = crossed.filter(q => q !== i); sounds.back(); } else if (crossed.length >= MARKS) { sounds.full(); return say(SAY.full); } else { crossed.push(i); sounds.cross(); buzz(12); } b.classList.toggle('cut', crossed.includes(i)); b.setAttribute('aria-pressed', crossed.includes(i)); say(words(SAY.left, { n: crossed.length })); }
$('#go').onclick = () => next ? next() : sign(true);
// Signing: every trouble happens, one after the other
async function sign(hand) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); $('#go').disabled = true; let c = 0; const ok = hand || crossed.length; // time over with crossed lines: signed as it is
  if (ok) { sounds.sign(); say(SAY.sign); $('#paper').classList.add('signed'); let v = 220 - INK * crossed.length; value(v); if (!await F.wait(700)) return off(); for (const q of L.troubles(p, crossed)) { [...q.on, ...q.off].forEach(i => $(`[data-l="${i}"]`).classList.add('hot')); v -= q.cost; value(Math.max(0, v)); pic(1); say(`${q.event} −${q.cost}`); sounds.bad(); buzz([30, 30, 30]); if (!await F.wait(1800)) return off(); $$('.hot').forEach(b => b.classList.replace('hot', 'hurt')); } c = L.coins(p, crossed); } else sounds.idle();
  off(); pts += c; lost += p.top.v - c; log.push({ p, crossed: [...crossed], c, ok }); value(); if (ok) { if (p.top.v - c <= 20) { pic(2); sounds.good(); } say(words(SAY.end, { c })); } else say(SAY.idle); $('#go').disabled = false; $('#go').textContent = k < PAPERS - 1 ? 'Next wish' : 'Close the book'; next = () => { next = null; sounds.tap(); k < PAPERS - 1 ? open(k + 1) : finish(); }; F.clock(12, () => next?.());
}
const off = () => $('#paper').classList.remove('signed');
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, title: ENDS[n][0], line: `${pts} coins from three papers. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => all.reduce((a, q) => a + L.coins(q, f(q)), 0); $('#byline').textContent = `Team ${F.team} earned ${total} coins. The best reader earns ${all.reduce((a, q) => a + q.top.v, 0)}. One who judges each line alone earns ${sum(L.alone)}, and one who only crosses the loud lines ${sum(L.loud)}.`;
  const z = log.length ? log.reduce((a, b) => b.p.top.v - b.c > a.p.top.v - a.c ? b : a) : { p: games[1][0], crossed: [] }, q = z.p, tag = i => { const r = q.rules.find(t => t.on.includes(i)), h = q.rules.find(t => t.on.length && t.off.includes(i)), g = q.rules.find(t => !t.on.length && t.off.includes(i)); if (h) return 'this line saves you from another one'; if (g) return g.real; if (!r) return 'harmless'; return r.off.length ? `${r.real}, but another line stops it` : r.on.length > 1 ? `dangerous together: ${r.real}` : r.real; };
  $('#case').innerHTML = `<b>${WISHES[q.wish][0]}.</b> You: ${z.c ?? 0} coins. Best: ${q.top.v}. A cross shows a crossed line.`; $('#list').innerHTML = `<tr><th>What it said, and what it was</th><th>You</th><th>Best</th></tr>${q.lines.map((l, i) => `<tr><td>${l.text}<br><em>${tag(i)}</em></td><td>${z.crossed.includes(i) ? '✗' : '·'}</td><td>${q.top.crossed.includes(i) ? '✗' : '·'}</td></tr>`).join('')}`; return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
