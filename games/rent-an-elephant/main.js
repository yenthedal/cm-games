import { GAME_ID, SEASONS, WEEKS, HALF, TIME, TIME2, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill } from '../../shared/kit.js';

let games, k = 0, s, a = [], b = [], now = 0, busy = false, touched = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const say = t => { $('#say').textContent = t; };
const F = flow({
  id: GAME_ID, sounds, next: 'The next year', end: 'Count the elephants', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.black, A.C.madder),
  party(n, host) { const c = [A.C.madder, A.C.ochre, A.C.leaf, A.C.black]; burst({ host, count: 40 * n, ms: 4800, gravity: 60, drag: 0.9, make: (i, W) => ({ x: Math.random() * W, y: -20 - Math.random() * 60, vx: (Math.random() - 0.5) * 70, vy: 90, va: (Math.random() - 0.5) * 3, z: 5 + i % 4 * 2, c: c[i % 4], wait: i * 0.04 }), draw(g, q, t) { g.fillStyle = q.c; g.rotate(Math.sin(t * 3) * 0.6); for (let i = 0; i < 6; i++) { g.rotate(1.047); g.beginPath(); g.ellipse(0, -q.z, q.z * 0.45, q.z, 0, 0, 7); g.fill(); } g.fillStyle = A.C.cloth; g.beginPath(); g.arc(0, 0, q.z * 0.35, 0, 7); g.fill(); } }); }, reveal,
});
cover(A.hero); finds(sounds); $('#key').innerHTML = A.key();

const have = () => now ? b : a;
function open(n) { F.turn(); k = n; s = games[F.round][n]; s.gone = false; a = [0, 0, 0, 0]; b = [0, 0, 0, 0]; now = 0; busy = false; touched = false; next = null; $('#name').textContent = s.name; $('#cash').textContent = kept + pts; $('#pay').textContent = s.pay; $('#odds').textContent = s.p < 1 ? `Last 5 weeks: ${s.p * 10} chances in 10` : 'All 10 weeks are booked'; $('#go').textContent = 'Open the gate'; $('#go').disabled = false; rows(); say(F.round && !n ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => run(false)); }
function rows() {
  $('#kinds').innerHTML = s.kinds.map((q, i) => { const n = have()[i], low = now ? a[i] : 0; return `<li><div class="who">${A.stamp(q.id)}</div><div class="mid">${A.weeks(q, n, s, now)}<p>buy <b>${q.price}</b>, food <b>${q.food}</b>, rent <b>${q.rent}</b></p></div><div class="step"><button type="button" data-i="${i}" data-d="1" aria-label="Own one more ${q.name}" ${n >= L.TOP || busy ? 'disabled' : ''}>+</button><b aria-label="${q.name}: you own ${n}">${n}</b><button type="button" data-i="${i}" data-d="-1" aria-label="Own one ${q.name} less" ${n <= low || busy ? 'disabled' : ''}>−</button></div></li>`; }).join(''); $$('#kinds button').forEach(q => { q.onclick = () => change(+q.dataset.i, +q.dataset.d); });
}
function change(i, d) { if (busy) return; const h = have(), n = h[i] + d; if (n < (now ? a[i] : 0) || n > L.TOP) return; h[i] = n; touched = true; d > 0 ? sounds.buy(n) : sounds.sell(); buzz(12); rows(); const q = $$('#kinds li')[i]; q.classList.add('thump'); $$('button', q)[d > 0 ? 0 : 1].focus({ preventScroll: true }); }
$('#go').onclick = () => next ? next() : run(true);
async function walk(from, to) { for (let w = from; w < to; w++) { sounds.week(w); $('#walk').style.setProperty('--w', (w + 1) / WEEKS); $('#paid').textContent = part(w + 1); if (!await F.wait(190)) return false; } return true; }
const part = w => Math.round(s.kinds.reduce((c, q, i) => c + (w > HALF ? b[i] : a[i]) * q.price + a[i] * q.food * Math.min(w, HALF) + b[i] * q.food * Math.max(0, w - HALF) + q.need.slice(0, w).reduce((t, v, j) => t + Math.max(0, v - (j < HALF ? a : b)[i]) * q.rent, 0), 0));
async function run(hand) {
  if (busy) return; if (hand) touched = true; busy = true; F.turn(); F.timer.stop(); $('#go').disabled = true; rows();
  if (!touched) { say(SAY.idle); sounds.bad(); lost += 60; log.push({ s, a: [...a], b: [...a], c: 0, l: 60, played: false, r: F.round }); return after(); }
  if (!now) { b = [...a]; $('#walk').hidden = false; if (!await walk(0, HALF)) return; if (s.p < 1) { if (s.comes) { say(SAY.yes); sounds.yes(); now = 1; busy = false; $('#odds').textContent = 'The last 5 weeks are booked'; $('#go').disabled = false; $('#go').textContent = 'Go on'; rows(); F.clock(TIME2, () => run(false)); return; } s.gone = true; $('#odds').textContent = 'The last 5 weeks are cancelled'; say(SAY.no); sounds.no(); rows(); if (!await F.wait(1500)) return; } }
  if (s.comes && !await walk(HALF, WEEKS)) return; const c = L.coins(s, a, b), l = L.loss(s, a, b), top = s.p < 1 ? Math.round(L.mean(s, L.pick(s))) : L.cost(s, L.pick(s), L.pick(s)); pts += c; lost += l; log.push({ s, a: [...a], b: [...b], c, l, played: true, r: F.round }); say(fill(s.p < 1 ? SAY.luck : SAY.end, { n: L.cost(s, a, b), b: top })); l < 14 ? sounds.good() : sounds.bad(); after();
}
function after() { busy = true; $('#cash').textContent = kept + pts; $('#go').disabled = false; $('#go').textContent = k < SEASONS - 1 ? 'Next season' : 'Go home'; next = () => { next = null; $('#walk').hidden = true; $('#paid').textContent = 0; sounds.tap(); k < SEASONS - 1 ? open(k + 1) : finish(); }; F.clock(14, () => next?.()); }
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, title: ENDS[n][0], line: `${pts} coins from three seasons. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => all.reduce((c, q) => { const x = f(q); return c + L.coins(q, x, x); }, 0), top = all.reduce((c, q) => { const x = L.pick(q); return c + L.coins(q, x, L.pick2(q, x)); }, 0); $('#byline').textContent = `Team ${F.team} earned ${total} coins. The best plan earns ${top}. Renting everything earns ${sum(L.never)}. Owning for the busiest week earns ${sum(L.peak)}.`;
  $('#list').innerHTML = `<tr><th>Season</th><th>You owned</th><th>Best to own</th><th>Coins</th></tr>${log.map(q => `<tr><td>${q.s.name}</td><td>${q.a.join(', ')}</td><td>${L.pick(q.s).join(', ')}</td><td>${q.c}</td></tr>`).join('')}`;
  const q = games[0][0], x = q.kinds[0], at = (x.price + WEEKS * x.food) / x.rent; $('#even').innerHTML = `<b>One elephant, ${q.name}.</b> Buying: ${x.price} + 10 weeks × ${x.food} = ${x.price + WEEKS * x.food}. Renting: ${x.rent} for each week of work. Buying is better when it works more than <b>${at.toFixed(1)} weeks of 10</b>.`; $('#wk').innerHTML = A.weeks(x, L.pick(q)[0], q, 1); return total;
}
