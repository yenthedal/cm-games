import { GAME_ID, TRIPS, JOBS, PURSE, TIME, THINGS, SOILS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, k = 0, trip, cart = [], busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const words = (q, o) => q.replace(/\{(\w)\}/g, (_, c) => o[c]), say = q => { $('#say').textContent = q; }, signed = v => (v < 0 ? '−' : '') + Math.abs(v);
const F = flow({
  id: GAME_ID, sounds, next: 'The rainy catalogue', end: 'Read the small print', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star,
  speaker: m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.ink}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.red : A.C.ink}" stroke-width="3"/></svg>`,
  party(n, host) { const say = ['SOLD!', '★', 'NEW!', '%', 'WOW!', '❦']; burst({ host, count: 20 * n, ms: 4800, gravity: 30, drag: 0.9, make: (i, W) => ({ x: Math.random() * W, y: -40 - Math.random() * 500, vx: (Math.random() - 0.5) * 120, vy: 90, a: (Math.random() - 0.5) * 0.8, va: (Math.random() - 0.5) * 1.6, w: say[i % say.length], z: 15 + (i % 3) * 5, red: i % 2 }), draw(q, b, t) { q.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(t * 1.8 + b.z))); q.font = `${b.z}px Abril`; const w = q.measureText(b.w).width + 16; q.fillStyle = A.C.paper; q.fillRect(-w / 2, -b.z, w, b.z * 1.7); q.strokeStyle = b.red ? A.C.red : A.C.ink; q.lineWidth = 2; q.strokeRect(-w / 2, -b.z, w, b.z * 1.7); q.fillStyle = b.red ? A.C.red : A.C.ink; q.textAlign = 'center'; q.fillText(b.w, 0, b.z * 0.25); } }); }, reveal,
});
const cover = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, 178]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.hero(...b); }; cover(); addEventListener('resize', cover);

const line = j => `<svg viewBox="-19 -14 38 28" aria-hidden="true">${A.THING[j.thing]}</svg><span class="what"><b>${THINGS[j.thing].name}</b><small>${j.depth} m deep, ${SOILS[j.soil]}${THINGS[j.thing].is.includes('metal') ? j.end ? ', open end' : ', no end' : ''}</small></span>`;
function open(n) {
  F.turn(); k = n; trip = games[F.round][n]; cart = []; busy = false; next = null; $('#stage').textContent = `Page ${n + 1} of ${TRIPS}`; $('#jobs').innerHTML = trip.jobs.map(j => `<li>${line(j)}<b class="pay">+${j.pay}</b></li>`).join('');
  $('#shelf').innerHTML = trip.shelf.map(id => { const t = L.tool(id); return `<button type="button" class="ad" data-t="${id}" aria-pressed="false"><svg viewBox="-30 -26 62 48" aria-hidden="true">${A.tool(id)}</svg><b class="tn">${t.name}</b><span class="cost">${t.price}</span><em>${t.boast}</em><small>${t.small}</small></button>`; }).join(''); $$('.ad').forEach(b => { b.onclick = () => buy(b); }); money(); $('#go').textContent = 'Send the crew'; $('#go').disabled = true; say(F.round && !n ? SAY.rain : SAY.ask); F.clock(TIME[F.round], () => send());
}
const money = () => { $('#purse').textContent = PURSE - L.price(cart); $('#cash').textContent = signed(kept + pts); };
function buy(b) { if (busy) return; const id = b.dataset.t; if (cart.includes(id)) { cart = cart.filter(i => i !== id); sounds.back(); } else if (L.price([...cart, id]) > PURSE) { sounds.poor(); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return say(SAY.poor); } else { cart.push(id); sounds.buy(); buzz(12); } b.classList.toggle('on', cart.includes(id)); b.setAttribute('aria-pressed', cart.includes(id)); money(); $('#go').disabled = !cart.length; say(words(SAY.left, { n: PURSE - L.price(cart) })); }
$('#go').onclick = () => next ? next() : send();
// The most telling reason: how far did the closest tool come?
const reason = j => { const w = cart.map(id => [L.why(L.tool(id), j), id]), f = c => w.find(q => q[0] === c); const s = f('soil'), d = f('deep'), e = f('end'), v = f(''); return s ? `${L.tool(s[1]).name}: blind in ${SOILS[j.soil]}` : e ? `${L.tool(e[1]).name}: no open end` : d ? `${L.tool(d[1]).name}: too deep` : v ? 'Costs more than it pays' : SAY.lost; };
async function send() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); $('#go').disabled = true; $('#shelf').classList.add('off'); const idle = !cart.length; if (!idle) { say(SAY.send); const rows = $$('#jobs li'); let c = 0; for (let i = 0; i < JOBS; i++) { if (!await F.wait(i ? 330 : 250)) return $('#shelf').classList.remove('off'); const j = trip.jobs[i], f = L.finder(cart, j), row = rows[i]; row.classList.add(f ? 'yes' : 'no'); $('small', row).textContent = f ? `Found by ${L.tool(f).name}` : reason(j); $('.pay', row).textContent = f ? `✓ ${j.pay - (L.tool(f).each ?? 0)}` : '✗ 0'; if (f) c++; f ? sounds.found() : sounds.lost(); } const g = L.gain(trip, cart); pts += g; lost += trip.top.v - g; log.push({ trip, cart: [...cart], g }); g > trip.top.v * 0.6 ? sounds.good() : sounds.bad(); say(`${c} of ${JOBS} found. After paying ${L.price(cart)} for tools: ${signed(g)} coins.`); } else { lost += trip.top.v; log.push({ trip, cart: [], g: 0 }); sounds.bad(); say(SAY.idle); }
  money(); $('#shelf').classList.remove('off'); $('#go').disabled = false; $('#go').textContent = k < TRIPS - 1 ? 'Turn the page' : 'Close the book'; next = () => { next = null; sounds.tap(); k < TRIPS - 1 ? open(k + 1) : finish(); }; F.clock(14, () => next?.());
}
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(pts)} coins from three pages. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => signed(all.reduce((a, t) => a + L.gain(t, f(t)), 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. The best bags earn ${sum(t => t.top.ids)}. The dearest tools earn ${sum(L.dearest)}, and as many tools as possible ${sum(L.everything)}.`; const z = log.length ? log.reduce((a, b) => b.trip.top.v - b.g > a.trip.top.v - a.g ? b : a) : { trip: all[0], cart: [], g: 0 }, t = z.trip, list = ids => ids.map(i => L.tool(i).name).join(' and ') || 'nothing'; $('#case').innerHTML = `<b>You bought</b> ${list(z.cart)}: ${signed(z.g)} coins. <b>Best:</b> ${list(t.top.ids)}: ${t.top.v} coins.`; const mark = (ids, j) => { const f = L.finder(ids, j); return f ? `✓ ${L.tool(f).name}` : '✗'; }; $('#list').innerHTML = `<tr><th>Under the ground</th><th>Yours</th><th>Best</th></tr>${t.jobs.map(j => `<tr><td>${THINGS[j.thing].name}<br><small>${j.depth} m, ${SOILS[j.soil]}</small></td><td>${mark(z.cart, j)}</td><td>${mark(t.top.ids, j)}</td></tr>`).join('')}`; return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
