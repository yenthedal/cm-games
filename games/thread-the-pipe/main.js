import { GAME_ID, STREETS, TIME, W, THINGS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, k = 0, s, line = [], busy = false, kept = 0, pts = 0, gone = 0, done = true, log = [], next = null, held = null;
const words = (t, o) => t.replace(/\{(\w)\}/g, (_, c) => o[c]), say = t => { $('#say').textContent = t; };
const F = flow({
  id: GAME_ID, sounds, next: 'Level two', end: 'Look at the map', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; gone = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star,
  speaker: m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.dark}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.lamp : A.C.dark}" stroke-width="3"/></svg>`,
  party(n, host) { burst({ host, count: 9 * n, ms: 4800, gravity: 0, drag: 0, make: (i, w, h) => { const u = Math.max(6, Math.round(w / 90)), up = i % 2; return { x: up ? u * 4 * Math.floor(Math.random() * w / u / 4) : -u * 12, y: up ? h + u * 12 : u * 4 * Math.floor(Math.random() * h / u / 4), vx: up ? 0 : u * 40, vy: up ? -u * 40 : 0, a: 0, va: 0, u, up, len: 4 + i % 5, wait: i * 0.12 }; }, draw(g, b, t) { const u = b.u, f = Math.floor(t * 6) % 2; g.fillStyle = A.C.dot; if (b.up) g.rotate(-1.5708); for (let i = 0; i < b.len; i++) { const y = (i + f) % 2 ? u : 0; g.fillRect(-i * u * 2.2, y, u * 2, u * 2); } g.fillRect(u * 2.2, -u * 0.5 + (f ? 0 : u), u * 2.4, u * 2.4); g.fillStyle = A.C.lcd; g.fillRect(u * 3.4, (f ? 0 : u), u * 0.7, u * 0.7); } }); }, reveal,
});
const cover = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, 178]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.hero(...b); }; cover(); addEventListener('resize', cover);

function draw(wet) { $('#lcd').innerHTML = A.lcd(s, line, wet); $('#paid').textContent = L.cost(s, line); }
function open(n) { F.turn(); release(); k = n; s = games[F.round][n]; line = [[0, s.from]]; busy = false; next = null; $('#stage').textContent = `Street ${n + 1}/${STREETS}`; $('#cash').textContent = kept + pts; $('#go').hidden = true; $('#pad').hidden = false; $('#pad [data-d="2"]').classList.toggle('off', s.down); $('#best').hidden = true; draw(); say(F.round && !n ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => end(false)); }
const DIR = [[1, 0], [0, 1], [0, -1], [-1, 0]];
function step(d) {
  if (busy) return false; const [x, y] = line[line.length - 1], nx = x + DIR[d][0], ny = y + DIR[d][1], p = line[line.length - 2]; if (p && p[0] === nx && p[1] === ny) return erase(); if (s.down && d === 2) { say(SAY.up); sounds.bonk(); return false; } const t = L.hit(s, nx, ny);
  if (t && nx < W) { say(words(SAY.hit, { t: THINGS[t.id].name })); sounds.bonk(); buzz(40); $('#lcd').classList.remove('bump'); void $('#lcd').getBoundingClientRect(); $('#lcd').classList.add('bump'); return false; } if (!L.allowed(s, x, y, d)) { say(SAY.wall); sounds.bonk(); return false; } if (line.some(q => q[0] === nx && q[1] === ny)) { say(SAY.self); sounds.bonk(); return false; }
  line.push([nx, ny]); const c = L.close(s, nx, ny); if (c) { say(words(SAY.close, { t: THINGS[c.id].name })); sounds.close(); } else { if (line.length > 2) say(''); sounds.step(line.length); } buzz(8); draw(); if (L.finished(s, line)) { end(true); return false; } return true;
}
function erase() { if (busy || line.length < 2) return false; line.pop(); sounds.back(); say(''); draw(); return true; }
// Keys repeat while they are held
function release() { clearTimeout(held); held = null; $$('#pad button').forEach(b => b.classList.remove('press')); }
$$('#pad button').forEach(b => { const go = () => b.dataset.d === 'c' ? erase() : step(+b.dataset.d); b.addEventListener('pointerdown', e => { e.preventDefault(); release(); b.classList.add('press'); const run = w => { if (go()) held = setTimeout(() => run(105), w); }; run(330); }); b.addEventListener('click', e => { if (e.detail === 0) go(); }); }); for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, release);
addEventListener('keydown', e => { if (!s || $('.play').hidden || busy) return; const d = { ArrowRight: 0, ArrowDown: 1, ArrowUp: 2, ArrowLeft: 3, 6: 0, 8: 1, 2: 2, 4: 3 }[e.key]; if (d !== undefined) { e.preventDefault(); step(d); } else if (e.key === 'Backspace' || e.key === 'c') erase(); });
async function end(ok) {
  if (busy) return; busy = true; release(); F.turn(); F.timer.stop(); const c = L.coins(s, line), l = L.lost(s, line); pts += c; gone += l; log.push({ s, line: [...line], c, l, ok, r: F.round }); $('#cash').textContent = kept + pts; if (ok) { sounds.done(); say(words(SAY.done, { c, b: L.coins(s, s.top.line) })); for (let i = 0; i < 9; i++) { draw(i); if (!await F.wait(130)) return; } if (l > 4) { $('#best').hidden = false; $('#lcd').innerHTML = A.lcd(s, s.top.line, 0); } } else { sounds.bad(); say(SAY.late); if (!await F.wait(900)) return; }
  $('#pad').hidden = true; $('#go').hidden = false; $('#go').textContent = k < STREETS - 1 ? 'Next street' : 'High scores'; next = () => { next = null; sounds.tap(); k < STREETS - 1 ? open(k + 1) : finish(); }; F.clock(10, () => next?.());
}
$('#go').onclick = () => next?.();
function finish() { done = true; const n = L.stars(gone), from = kept; kept += pts; F.result({ stars: n, score: kept, from, title: ENDS[n][0], line: `${pts} coins from four streets. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => all.reduce((a, q) => { const l = f(q); return a + (l ? L.coins(q, l) : 0); }, 0); $('#byline').textContent = `Team ${F.team} earned ${total} coins. The best lines earn ${sum(q => q.top.line)}. One who looks only five squares ahead earns ${sum(q => L.near(q))}.`;
  const n = (q, l) => l.filter(([x, y]) => L.close(q, x, y)).length; $('#list').innerHTML = `<tr><th>Street</th><th>Too close: you, best</th><th>Coins: you, best</th></tr>${log.map(q => `<tr><td>Level ${q.r + 1}, street ${games[q.r].indexOf(q.s) + 1}</td><td>${n(q.s, q.line)}, ${n(q.s, q.s.top.line)}</td><td>${q.c}, ${L.coins(q.s, q.s.top.line)}</td></tr>`).join('')}`;
  const z = log.filter(q => q.line.length > 1).sort((a, b) => b.l - a.l)[0], q = z?.s ?? games[1][0], line2 = z?.line ?? [[0, q.from]]; $('#mine').innerHTML = A.lcd(q, line2); $('#top').innerHTML = A.lcd(q, q.top.line); $('#m1').textContent = z ? z.ok ? `Yours cost ${L.cost(q, line2)}.` : 'Yours was not finished.' : 'No line was drawn.'; $('#m2').textContent = `The best cost ${q.top.cost}.`; return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
