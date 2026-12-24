import { GAME_ID, WINDOWS, LEADS, VALUE, TIME, NAMES, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import { LAYOUTS } from './layouts.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, k = 0, win, polys, lead = [], turn = 0, tries = [], busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const words = (q, o) => q.replace(/\{(\w)\}/g, (_, c) => o[c]), say = q => { $('#say').textContent = q; };
const F = flow({
  id: GAME_ID, sounds, next: 'Two butterflies', end: 'Why did it all break?', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star,
  speaker: m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="#f3ead5"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? '#ff8f7a' : '#f3ead5'}" stroke-width="3"/></svg>`,
  party(n, host) { burst({ host, count: 14 * n + 6, ms: 4800, gravity: 0, drag: 0, make: (i, W, H) => ({ x: Math.random() * W, y: H + 20 + Math.random() * H * 0.7, vx: (Math.random() - 0.5) * 90, vy: -110 - Math.random() * 110, a: 0, va: (Math.random() - 0.5) * 0.5, z: 1 + Math.random() * 1.7, c: i % 5 }), draw(q, b, t) { const o = 0.35 + 0.65 * Math.abs(Math.sin(t * 5 + b.z * 9)), p = new Path2D('M0 -1Q-4 -11 -11 -9Q-14 -3 -5 1Q-12 3 -9 9Q-3 10 0 3Q3 10 9 9Q12 3 5 1Q14 -3 11 -9Q4 -11 0 -1Z'); q.scale(b.z * o, b.z); q.fillStyle = ['#d8404b', '#4a90d6', '#2fa57a', '#f6b93b', '#c97a3d'][b.c]; q.strokeStyle = A.LINE; q.lineWidth = 1.6; q.fill(p); q.stroke(p); } }); }, reveal,
});
const demo = LAYOUTS[0][0], cover = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, 178]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.hero(...b, demo, L.shapes(demo)); }; cover(); addEventListener('resize', cover);

const draw = (down = [], fresh = []) => { $('#window').innerHTML = `<path class="wall" d="M-5 125V32Q-2 14 16 4Q34 -4 50 -5Q66 -4 84 4Q102 14 105 32V125Z"/>${A.win(win, polys, { lead, down, fresh, tap: true })}`; $('#bars').innerHTML = Array.from({ length: LEADS }, (_, i) => A.lead(i < LEADS - lead.length)).join(''); $('#cash').textContent = kept + pts; };
function open(n) { k = n; win = games[F.round][n]; polys = L.shapes(win.pts); tries = []; turn = 0; $('#stage').textContent = `${NAMES[F.round * 3 + n]}`; start(F.round && !n ? SAY.two : SAY.ask); }
function start(text) { F.turn(); busy = false; next = null; lead = []; draw(); $('#go').disabled = true; $('#go').textContent = 'Let it land'; $('#go2').hidden = true; say(text); F.clock(TIME[F.round][turn], () => land()); }
$('#window').addEventListener('click', e => { const g = e.target.closest('[data-i]'); if (!g || busy) return; const i = +g.dataset.i; if (win.first.includes(i)) { sounds.no(); return say(SAY.broke); } if (lead.includes(i)) { lead = lead.filter(j => j !== i); sounds.off(); } else if (lead.length < LEADS) { lead.push(i); sounds.lead(); buzz(15); } else { sounds.no(); return say(SAY.left[0]); } draw(); $('#go').disabled = !lead.length; say(SAY.left[LEADS - lead.length]); });
$('#go').onclick = () => next ? next() : land(); $('#go2').onclick = () => { sounds.tap(); after(); };
async function land() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); $('#go').disabled = true; const waves = L.crash(win, lead), down = [], idle = !lead.length; sounds.first(); $$('.fly').forEach(f => f.classList.add('land')); if (!await F.wait(500)) return;
  for (const w of waves) { down.push(...w); draw(down, w); sounds.wave(w.length); buzz(w.length * 8); say(`${down.length} broken`); if (!await F.wait(Math.max(230, 420 - waves.length * 20))) return; }
  const n = down.length; tries.push({ n, lead: [...lead] }); const low = Math.min(...tries.map(t => t.n)), text = words(SAY.end, { b: n, n: win.pts.length, w: win.all }); n < win.all * 0.6 ? sounds.good() : sounds.bad(); $('#go').disabled = false;
  if (!turn && !idle && n > win.top.n) { say(`${text} ${SAY.again}`); $('#go').textContent = 'Try once more'; $('#go2').hidden = false; $('#go2').textContent = 'Keep this'; next = () => { sounds.tap(); turn = 1; start(SAY.ask); }; F.clock(11, () => next?.()); return; }
  say(`${text}${low < n ? ` ${SAY.better}` : n === win.top.n ? ` ${SAY.same}` : ''}`); $('#go').textContent = k < WINDOWS - 1 ? 'Next window' : 'Sweep up'; next = after; F.clock(9, () => next?.());
}
function after() { next = null; const t = tries.reduce((a, b) => b.n < a.n ? b : a); pts += Math.max(0, win.all - t.n) * VALUE; lost += t.n - win.top.n; log.push({ win, ...t }); $('#go2').hidden = true; k < WINDOWS - 1 ? (sounds.tap(), open(k + 1)) : finish(); }
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, title: ENDS[n][0], line: `${pts / VALUE} panes saved in three windows. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => all.reduce((a, w) => a + Math.max(0, w.all - f(w)), 0) * VALUE; $('#byline').textContent = `Team ${F.team} earned ${total} coins. The best places earn ${sum(w => w.top.n)}. Lead right beside the butterfly earns ${sum(w => L.broken(w, L.beside(w)))}, and lead on the weakest panes ${sum(w => L.broken(w, L.weakest(w)))}.`; const z = log.length ? log.reduce((a, b) => b.n - b.win.top.n > a.n - a.win.top.n ? b : a) : { win: all[0], lead: [], n: all[0].all }, s = L.shapes(z.win.pts), fig = (l, t, id) => `<figure><svg viewBox="-3 -3 106 126">${A.win(z.win, s, { lead: l, down: L.crash(z.win, l).flat(), id, plain: true })}</svg><figcaption>${t}: ${L.broken(z.win, l)} broken</figcaption></figure>`; $('#pair').innerHTML = fig([], 'No lead', 'a') + fig(z.lead, 'Yours', 'b') + fig(z.win.top.lead, 'The best', 'c'); return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
