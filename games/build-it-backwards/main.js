import { GAME_ID, TAPES, TIME, CREWS, COLS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz, calm } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, k = 0, t, order = [], busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const say = x => { $('#say').textContent = x; }, gone = () => order.reduce((m, i) => m | 1 << i, 0), last = () => order.length ? t.parts[order.at(-1)].crew : -1;
const F = flow({
  id: GAME_ID, sounds, next: 'Side B', end: 'Eject', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.cream, A.C.orange),
  party(n, host) { const col = [A.C.orange, A.C.gold, A.C.teal, A.C.cream]; burst({ host, count: 16 * n, ms: 4800, gravity: 90, drag: 0.4, make: (i, W, H) => ({ x: W * Math.random(), y: -20, vx: (Math.random() - 0.5) * 60, vy: 40 + Math.random() * 90, va: 0, z: 0.8 + (i % 3) * 0.3, c: i % 5 ? A.C.black : col[i % 4], i, wait: (i % 12) * 0.2 }), draw(g, b, s) { g.scale(b.z, b.z); g.strokeStyle = b.c; g.lineWidth = 5; g.beginPath(); for (let j = 0; j < 16; j++) { const y = j * 7 - 56, x = Math.sin(j * 0.6 + s * 3 + b.i) * 14; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }); }, reveal,
});
cover(A.hero); finds(sounds);

function open(n) { F.turn(); k = n; t = games[F.round][n]; order = []; busy = false; next = null; $('#stage').textContent = `${n + 1}/${TAPES}`; $('#name').textContent = t.name; $('#pay').textContent = t.pay; $('#cash').textContent = signed(kept + pts); $('#back').innerHTML = A.back(n + F.round * 4) + `<g id="crane" transform="translate(326 288) scale(.93)">${A.crane()}</g>`; $('#osd').textContent = '◄◄ REW'; $('.tv').classList.remove('play-on'); $('#go').textContent = 'Play'; draw(); paint(); say(F.round && !n ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => play(false)); }
function draw() { $('#house').innerHTML = t.parts.map((p, i) => `<button type="button" class="${p.hang ? 'hang' : ''}" data-i="${i}" style="left:${p.x / COLS * 100}%;bottom:${p.y * 20}%;width:${p.w / COLS * 100}%" aria-label="${CREWS[p.crew][0]}, floor ${p.y + 1}${p.hang ? ', hanging' : ''}">${A.part(p, i)}</button>`).join(''); $$('#house button').forEach((b, i) => { b.onclick = () => take(i, b); }); }
function paint() { const g = gone(); $$('#house button').forEach((b, i) => { const off = !!(g >> i & 1); b.classList.toggle('off', off); b.disabled = off || busy; }); const f = g & t.cranes; $('#crane').classList.toggle('on', !!(t.round && f && f !== t.cranes)); $('#cost').textContent = L.cost(t, order); $('#film').innerHTML = order.map((i, j) => `<span class="${!j || t.parts[order[j - 1]].crew !== t.parts[i].crew ? 'new' : ''}">${A.chip(t.parts[i].crew)}</span>`).join('') + '<em></em>'.repeat(t.parts.length - order.length); $('#undo').disabled = busy || !order.length; $('#go').disabled = !next && (busy || order.length < t.parts.length); $('#count').textContent = `0:${String(t.parts.length - order.length).padStart(2, '0')}`; }
function take(i, b) {
  if (busy) return; const g = gone(); if (!L.free(t, g, i)) { const w = L.blockers(t, g, i); sounds.held(); buzz(30); say(w.some(j => t.parts[j].hang) && !w.some(j => !t.parts[j].hang) ? SAY.hang : SAY.held); for (const j of w) { const e = $(`#house [data-i="${j}"]`); e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); } return; }
  const c = t.parts[i].crew, n = c !== last(); order.push(i); sounds.off(c); if (n) sounds.change(); buzz(12); say(n ? fill(SAY.change, { c: CREWS[c][1] }) : ''); paint(); if (order.length === t.parts.length) { say('The start of the tape. Now play it.'); $('#go').focus({ preventScroll: true }); }
}
$('#undo').onclick = () => { if (busy || !order.length) return; order.pop(); sounds.undo(); say(''); paint(); };
$('#go').onclick = () => next ? next() : play(true);
async function play(hand) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); const touched = order.length > 0, auto = order.length < t.parts.length; if (auto) order = L.HABITS.left(t).length && L.finish(t, order, (q, g) => q.parts.map((_, i) => i).filter(i => L.free(q, g, i)).sort((a, b) => q.parts[a].x - q.parts[b].x || q.parts[b].y - q.parts[a].y)[0]); const c = L.cost(t, order), v = touched ? t.pay - c : 0, l = L.loss(t, order); lost += l; pts += v; log.push({ t, order: [...order], v, touched }); paint(); $('#go').disabled = true; $('#osd').textContent = '► PLAY'; $('.tv').classList.add('play-on'); sounds.play(); say(auto && touched ? SAY.auto : '');
  const list = [...order].reverse(); for (let j = 0; j < list.length; j++) { if (!calm() && !await F.wait(110)) return; const e = $(`#house [data-i="${list[j]}"]`); e.classList.remove('off'); if (!calm()) sounds.build(j); $('#count').textContent = `0:${String(j + 1).padStart(2, '0')}`; }
  l ? sounds.bad() : sounds.good(); $('#cash').textContent = signed(kept + pts); say(!touched ? SAY.idle : fill(l ? SAY.more : SAY.best, { p: t.pay, c, v: signed(v), b: c - l })); if (!await F.wait(500)) return; $('#osd').textContent = '■ STOP'; $('#go').disabled = false; $('#go').textContent = k < TAPES - 1 ? 'Next' : 'Stop'; next = () => { next = null; sounds.tap(); k < TAPES - 1 ? open(k + 1) : finish(); }; F.clock(14, () => next?.());
}
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(pts)} coins from four tapes. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => signed(all.reduce((a, q) => a + q.pay - L.cost(q, f(q)), 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. The best tapes earn ${sum(L.best)}. Floor by floor earns ${sum(L.HABITS.top)}. Staying with one crew as long as possible earns ${sum(L.HABITS.greedy)}.`;
  const w = log.filter(q => q.touched).sort((a, b) => L.loss(b.t, b.order) - L.loss(a.t, a.order))[0] ?? { t: all[0], order: L.HABITS.top(all[0]) }, row = (o, n) => { const r = [...o].reverse(); return `<p>${n}: ${L.cost(w.t, o)}</p><div class="film">${r.map((i, j) => `<span class="${!j || w.t.parts[r[j - 1]].crew !== w.t.parts[i].crew ? 'new' : ''}">${A.chip(w.t.parts[i].crew)}</span>`).join('')}</div>`; }; $('#both').innerHTML = `<h3>${w.t.name}, played forwards</h3>${row(w.order, 'You')}${row(L.best(w.t), 'Best')}`; return total;
}
