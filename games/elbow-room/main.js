import { GAME_ID, WALLS, TIME, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, k = 0, wall, z, pick = null, touched = false, busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const words = (t, o) => t.replace(/\{(\w)\}/g, (_, c) => o[c]), say = t => { $('#say').textContent = t; };
const F = flow({
  id: GAME_ID, sounds, next: 'The next street', end: 'Look behind the wall', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star,
  speaker: m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${m ? 'none' : A.C.amber}" stroke="${A.C.amber}" stroke-width="1.500"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.red : A.C.amber}" stroke-width="2.500"/></svg>`,
  party(n, host) { burst({ host, count: 14 * n, ms: 4800, gravity: -30, drag: 0.5, make: (i, W, H) => ({ x: W * Math.random(), y: H * (0.15 + Math.random() * 0.8), vx: (Math.random() - 0.5) * 60, vy: -10, a: Math.random() * 0.8 - 0.4, va: 0.15, z: 15 + i % 4 * 6, k: i % 4, c: A.hue(i), wait: i * 0.09 }), draw(g, b, t) { const s = b.z, o = Math.min(1, (t - b.wait) * 3); g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (b.k === 0) for (let i = 0; i < 11; i++) { const a = i * 0.6283 - 1.57, r = i % 2 ? s * 0.45 : s; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } else if (b.k === 1) { g.arc(0, 0, s * 0.8, 0, 7); g.moveTo(s * 0.4, 0); g.arc(0, 0, s * 0.4, 0, 7); } else if (b.k === 2) { g.moveTo(-s, 0); g.lineTo(s, 0); g.lineTo(s * 0.4, -s * 0.5); g.moveTo(s, 0); g.lineTo(s * 0.4, s * 0.5); } else { g.moveTo(s * 0.2, -s); g.lineTo(-s * 0.5, s * 0.1); g.lineTo(s * 0.3, 0); g.lineTo(-s * 0.2, s); } g.strokeStyle = b.c; for (const [w, q] of [[14, 0.15], [8, 0.3], [4, 1]]) { g.lineWidth = w; g.globalAlpha = q * o; g.stroke(); } g.globalAlpha = o; g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.stroke(); } }); }, reveal,
});
const cover = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, 178]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.hero(...b); }; cover(); addEventListener('resize', cover);

function draw() {
  $('#view').innerHTML = A.plans(wall, z, pick); $$('#view [data-t]').forEach(r => { r.onclick = () => choose(+r.dataset.t); }); const paid = L.moving(wall.tubes, z); $('#paid').textContent = paid;
  $$('#tubes button').forEach((b, i) => { const m = z[i] - wall.tubes[i].z; b.classList.toggle('on', pick === i); b.setAttribute('aria-pressed', pick === i); b.querySelector('small').textContent = m ? `${Math.abs(m)} ${m > 0 ? 'back' : 'front'}` : wall.tubes[i].hot ? 'hot' : ''; }); $('#front').disabled = busy || pick !== null && z[pick] === 1; $('#back').disabled = busy || pick !== null && z[pick] === wall.deep;
}
function open(n) {
  F.turn(); k = n; wall = games[F.round][n]; z = L.start(wall.tubes); pick = null; touched = false; busy = false; next = null; $('#name').textContent = wall.name;
  $('#tubes').innerHTML = wall.tubes.map((t, i) => `<li><button type="button" aria-pressed="false" aria-label="Tube ${A.letter(i)}, ${t.price} coins for each step${t.hot ? ', hot' : ''}" style="--c:${A.hue(i)}"><b>${A.letter(i)}</b><span>${t.price}<small></small></span></button></li>`).join(''); $$('#tubes button').forEach((b, i) => { b.onclick = () => choose(i); }); $('#go').textContent = 'Switch on'; $('#go').disabled = false; $('#cash').textContent = kept + pts; draw(); say(F.round && !n ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => light(false));
}
function choose(i) { if (busy) return; pick = pick === i ? null : i; sounds.tap(); draw(); }
function step(d) { if (busy) return; if (pick === null) { say(SAY.pick); return; } const l = z[pick] + d; if (l < 1 || l > wall.deep) { say(SAY.edge); sounds.edge(); return; } z[pick] = l; touched = true; sounds.move(l); buzz(10); draw(); }
$('#front').onclick = () => step(-1); $('#back').onclick = () => step(1); $('#go').onclick = () => next ? next() : light(true);
addEventListener('keydown', e => { if (busy || $('.play').hidden || !wall) return; if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
async function light(hand) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); pick = null; draw(); $('#go').disabled = true; const T = wall.tubes, played = hand || touched, bad = L.touches(T, z), l = L.cost(T, z) - wall.top.cost, c = played ? L.coins(T, z) : 0;
  $('#view').innerHTML = A.wallView(wall, z, [], false); if (!await F.wait(350)) return; if (played) { $('#view').innerHTML = A.wallView(wall, z, bad); sounds.on(); bad.length ? sounds.zap() : sounds.clean(); if (bad.length) buzz([40, 40, 40]); say(words(bad.length ? bad.length === 1 ? SAY.one : SAY.many : SAY.clean, { n: bad.length, c })); lost += l; } else { say(SAY.idle); sounds.sad(); lost += Math.max(l, 60); }
  pts += c; log.push({ wall, z: [...z], bad, l, c, played, r: F.round }); $('#cash').textContent = kept + pts; if (!await F.wait(500)) return; $('#go').disabled = false; $('#go').textContent = k < WALLS - 1 ? 'Next wall' : 'Go home'; next = () => { next = null; sounds.tap(); k < WALLS - 1 ? open(k + 1) : finish(); }; F.clock(12, () => next?.());
}
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, title: ENDS[n][0], line: `${pts} coins from four signs. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
const said = (w, z) => w.tubes.map((t, i) => [t, z[i] - t.z, i]).filter(q => q[1]).map(([t, m, i]) => `${A.letter(i)} ${Math.abs(m)} ${m > 0 ? 'back' : 'to the front'} (${Math.abs(m) * t.price})`).join(', ') || 'nothing';
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => all.reduce((a, w) => a + L.coins(w.tubes, f(w)), 0); $('#byline').textContent = `Team ${F.team} earned ${total} coins. The best moves earn ${sum(w => w.top.z)}. Moving the cheaper tube each time, without looking again, earns ${sum(w => L.cheaper(w.tubes, w.deep))}.`;
  $('#list').innerHTML = `<tr><th>Sign</th><th>Touches</th><th>You</th><th>Best</th></tr>${log.map(q => `<tr><td>${q.wall.name}</td><td>${q.bad.length}</td><td>${q.c}</td><td>${120 - q.wall.top.cost}</td></tr>`).join('')}`;
  const p = log.filter(q => q.played), q = p.filter(q => q.r).sort((a, b) => b.l - a.l)[0] ?? p[0], w = q?.wall ?? games[1][0]; $('#mine').innerHTML = q ? A.wallView(w, q.z, q.bad) : A.wallView(w, L.start(w.tubes), L.touches(w.tubes, L.start(w.tubes))); $('#best').innerHTML = A.wallView(w, w.top.z); $('#m1').textContent = `${w.name}. ${q ? 'You moved' : 'Before'}: ${q ? said(w, q.z) : 'nothing'}.`; $('#m2').textContent = `Best: ${said(w, w.top.z)}.`; return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
