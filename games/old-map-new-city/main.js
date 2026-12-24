import { GAME_ID, STREETS, TIME, SPOTS, DIG, PRIZE, PAPERS, SAY, JUNK, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, c, t, n = 0, belief, q, dug = [], past = [], busy = false, over = false, kept = 0, pts = 0, now = 0, lost = 0, done = true, log = [], junk = 0, next = null, drawn = '', before = 0;
const say = x => { $('#say').textContent = x; };
const F = flow({
  id: GAME_ID, sounds, next: 'Across the river', end: 'Fill the holes', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play(r) { pts = 0; lost = 0; done = false; c = games[r]; belief = L.fresh(r); past = []; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.pencil, A.C.red),
  party(m, host) { burst({ host, count: 14 * m, ms: 4800, gravity: 30, drag: 0.8, make: (i, W, H) => ({ x: W * Math.random(), y: i % 2 ? -20 : H * Math.random() * 0.8, vx: (Math.random() - 0.5) * 60, vy: i % 2 ? 60 : 8, va: 0, z: 0.9 + (i % 3) * 0.3, i, c: A.COL[i % 4], wait: (i % 14) * 0.17 }), draw(g, b, s) { if (s <= 0) return; g.rotate(-(b.a ?? 0)); g.scale(b.z, b.z); g.globalAlpha = Math.max(0, Math.min(0.85, 3 - s)); g.strokeStyle = b.c; g.lineCap = 'round'; const len = Math.min(1, s * 1.6) * 90; for (let j = 0; j < 2; j++) { g.lineWidth = 5 - j * 2; g.beginPath(); for (let k = 0; k <= len; k += 4) { const a = k * 0.16 + b.i, r = 6 + k * 0.32; const x = Math.cos(a) * r + j, y = Math.sin(a) * r - j; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.globalAlpha = 1; } }); }, reveal,
});
cover(A.hero); finds(sounds);

function open(i) { F.turn(); n = i; t = c.streets[i]; before = lost; q = L.where(c.round, belief, t.say); dug = []; now = 0; busy = false; over = false; next = null; $('#base').innerHTML = A.street(i + c.round * 3); paint(); $('#trace').classList.remove('lay'); void $('#trace').getBoundingClientRect(); $('#trace').classList.add('lay'); sounds.sheet(); say(i ? '' : c.round ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => leave(false)); }
function paint() {
  $('#stage').textContent = `${n + 1}/${STREETS}`; $('#name').textContent = t.name; $('#cash').textContent = signed(kept + pts); $('#trace').innerHTML = A.claims(t.say); const pit = dug.map(s => A.hole(s, s === t.at)).join('') + (over ? A.pipe(t.at, !dug.includes(t.at)) : ''); if (pit !== drawn) $('#holes').innerHTML = drawn = pit;
  $('#spots').innerHTML = Array.from({ length: SPOTS }, (_, s) => { const who = t.say.map((x, i) => x === s ? PAPERS[c.round][i][1] : '').filter(Boolean); return `<button type="button" data-s="${s}" ${busy || over || dug.includes(s) ? 'disabled' : ''} aria-label="Dig at place ${s + 1}. ${who.length ? who.join(', ') : 'No paper'} says here"><span>${s + 1}</span></button>`; }).join(''); $$('#spots button').forEach(b => { b.onclick = () => dig(+b.dataset.s); });
  $('#papers').innerHTML = PAPERS[c.round].map(([k, name], i) => `<div style="--c:${A.COL[i]}"><i>${'ABCD'[i]}</i>${A.icon(k)}<b>${name}</b><em>says ${t.say[i] + 1}</em><p aria-label="${past.filter(x => x.say[i] === x.at).length} of ${past.length} right">${Array.from({ length: STREETS }, (_, j) => j < past.length ? `<u class="${past[j].say[i] === past[j].at ? 'y' : 'n'}">${past[j].say[i] === past[j].at ? '✓' : '✗'}</u>` : '<u></u>').join('')}</p></div>`).join(''); $('#go').textContent = over ? n < STREETS - 1 ? 'Next street' : 'Finish' : 'Leave it'; $('#go').disabled = busy; $('#go').classList.toggle('quiet', !over);
}
async function dig(s) {
  if (busy || over || dug.includes(s)) return; busy = true; lost += L.loss(q, dug, s); dug.push(s); now -= DIG; pts -= DIG; const hit = s === t.at; if (hit) { now += PRIZE; pts += PRIZE; } sounds.dig(); hit ? sounds.found() : sounds.miss(); buzz(hit ? 20 : 45); if (hit) return close(fill(SAY.found, { a: PRIZE, c: dug.length * DIG, v: signed(now) })); paint(); if (!await F.wait(450)) return; busy = false; if (dug.length > SPOTS - 2) return leave(true); paint(); say(fill(SAY.miss, { t: JUNK[junk++ % JUNK.length] })); $('#go').focus({ preventScroll: true });
}
function leave(hand) { if (busy || over) return; lost += L.loss(q, dug, -1); sounds.leave(); close(fill(hand ? SAY.leave : SAY.late, { n: t.at + 1, v: signed(now) })); }
async function close(text) { busy = true; over = true; F.turn(); F.timer.stop(); belief = L.learn(c.round, belief, t.say, t.at); past.push(t); log.push({ slip: lost - before, best: L.value(q).spot, r: c.round, t, dug: [...dug], v: now }); paint(); say(text); if (!await F.wait(700)) return; busy = false; next = () => { next = null; sounds.tap(); n < STREETS - 1 ? open(n + 1) : finish(); }; paint(); F.clock(14, () => next?.()); }
$('#go').onclick = () => over ? next?.() : leave(true);
function finish() { done = true; const m = L.stars(lost), from = kept; kept += pts; F.result({ stars: m, score: kept, from, show: signed, title: ENDS[m][0], line: `${signed(pts)} coins from eight streets. ${ENDS[m][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), sum = f => signed(games.reduce((a, x) => a + L.run(x, f).coins, 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. Same streets, best reading of the papers: ${sum(L.HABITS.best)}. Going with the majority: ${sum(L.HABITS.most)}. Trusting always the first paper: ${sum(L.HABITS.first)}.`;
  $('#list').innerHTML = `<tr><th>Paper</th><th>Right on average</th><th>Right today</th></tr>${games.map((x, r) => PAPERS[r].map(([, name], i) => `<tr><td>${name}</td><td>${x.world.copy?.[0] === i ? `copy of ${PAPERS[r][x.world.copy[1]][1]}` : `${Math.round(x.world.right[i] * 100)} in 100`}</td><td>${x.streets.filter(s => s.say[i] === s.at).length} of ${STREETS}</td></tr>`).join('')).join('')}`; const z = log.length ? log.reduce((a, b) => b.slip > a.slip ? b : a) : null, at = s => s < 0 ? 'leave it' : `dig at ${s + 1}`;
  $('#worst').textContent = z?.slip > 0.5 ? `Your costliest decision: ${z.t.name}, round ${z.r + 1}. You ${z.dug.length ? `dug at ${z.dug.map(s => s + 1).join(', then ')}` : 'left it'}. After all the ticks so far, the best choice was to ${at(z.best)}${z.dug[0] === z.best && z.dug.length ? ' and then stop or change' : ''}. The pipe was at ${z.t.at + 1}.` : z ? 'You read the papers as well as anybody could.' : ''; return total;
}
