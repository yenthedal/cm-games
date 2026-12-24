import { GAME_ID, DAYS, GUESTS, WAIT, ROOMS, FIXED, OOPS, SAD, RIGHT, RULES, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, d = 0, day, guests = [], i = 0, v = null, ready = false, kept = 0, pts = 0, right = 0, done = true, log = [], touched = false;
const say = q => { $('#say').textContent = q; }, signed = n => (n < 0 ? '−' : '') + Math.abs(n), final = () => touched ? pts : 0;
const F = flow({
  id: GAME_ID, sounds, next: 'The next two days', end: 'Ask Grandma why', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; right = 0; done = false; touched = false; intro(0); }, partial: () => ({ score: kept + (done ? 0 : final()) }), star: A.star,
  speaker: m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.brown}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.red : A.C.brown}" stroke-width="3"/></svg>`,
  party(n, host) { const c = [A.C.red, A.C.mustard, A.C.teal, A.C.moss, A.C.rose]; burst({ host, count: 11 * n, ms: 4800, gravity: 500, drag: 0.05, make: (q, W, H) => ({ x: W * Math.random(), y: -30 - Math.random() * 300, vx: (Math.random() - 0.5) * 140, vy: 60, a: 0, va: 3, z: 12 + q % 4 * 5, c: c[q % 5], H, x0: 0, path: [], wait: q * 0.06 }), draw(g, b) { if (b.y > b.H - b.z && b.vy > 0) b.vy *= -0.72; g.fillStyle = b.c; g.strokeStyle = '#5a3b28'; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, b.z, 0, 7); g.fill(); g.stroke(); g.lineWidth = 2; g.strokeStyle = '#fff8'; for (let q = -1; q < 2; q++) { g.beginPath(); g.ellipse(0, q * b.z * 0.4, b.z * 0.8, b.z * 0.3, 0.3, 3.3, 6.1); g.stroke(); } g.rotate(-b.a); g.strokeStyle = b.c; g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, -b.z); g.bezierCurveTo(b.z * 1.6, -b.z * 2.5, -b.z * 1.4, -b.z * 3.5, Math.sin(b.a * 2) * b.z, -b.z * 5); g.stroke(); } }); }, reveal,
});
const cover = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, 178]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.hero(...b); }; cover(); addEventListener('resize', cover);

const house = (target, trouble) => { $('#house').innerHTML = A.house(day, guests, ROOMS, target, trouble); };
const pair = (a, b, m) => `<span>${A.sign(a)}<b>${m}</b>${A.sign(b)}</span>`;
// A new day starts with its new rule. The clock opens the door when nobody does
function intro(n) { F.turn(); d = n; day = games[F.round][n]; guests = []; i = 0; v = null; ready = false; const l = day.level; $('#stage').textContent = `Day ${l + 1}`; $('#rules').innerHTML = pair('fire', 'straw', '✗') + pair('noise', 'sleep', '✗') + pair('water', 'wires', '✗') + (l ? pair('fire', 'bucket', '+') + pair('climb', 'rope', '+') : ''); $('#rules').className = l ? 'five' : ''; house(); $('#who').innerHTML = A.defs + `<g transform="translate(60 118) scale(1.200)">${A.grandma()}</g>`; $('#ask').textContent = `${RULES[l][0]} ${RULES[l][1]}`; say(''); $('#yes').hidden = $('#no').hidden = true; $('#go').hidden = false; $('#bar').style.width = '0'; score(); if (l) sounds.rule(); F.clock(12, () => begin()); }
const score = () => { $('#cash').textContent = signed(kept + final()); $('#left').textContent = GUESTS - i; };
$('#go').onclick = () => begin();
function begin() { if ($('#go').hidden) return; $('#go').hidden = true; $('#yes').hidden = $('#no').hidden = false; sounds.tap(); come(); }
function come() {
  F.turn(); v = day.visitors[i]; ready = true; house(v.room); $('#who').innerHTML = `${A.defs}<g class="come"><g transform="translate(54 118) scale(1.180)">${A.guest(v.face, day.level && v.gear ? { fire: 'bucket', climb: 'rope' }[v.kind] : '')}</g></g>`; $('#ask').innerHTML = `<i>${A.sign(v.kind)}</i> “I want to ${v.wish} in the <b>${ROOMS[v.room]}</b>.”`; say(''); score(); sounds.come(); const b = $('#bar'); b.style.transition = 'none'; b.style.width = '100%'; void b.offsetWidth; b.style.transition = `width ${WAIT[F.round]}s linear`; b.style.width = '0'; F.clock(Math.ceil(WAIT[F.round]), () => reply(null));
}
$('#yes').onclick = () => reply(true); $('#no').onclick = () => reply(false); addEventListener('keydown', e => { if (!ready || $('#yes').hidden) return; if (e.key === 'ArrowRight' || e.key === 'y') reply(true); if (e.key === 'ArrowLeft' || e.key === 'n') reply(false); });
async function reply(yes) {
  if (!ready) return; ready = false; F.turn(); F.timer.stop(); const b = $('#bar'); b.style.width = getComputedStyle(b).width; b.style.transition = 'none'; if (yes !== null) touched = true; const a = L.answer(day, guests, v, yes), c = a.check; pts += a.points; right += a.right; log.push({ day, v, yes, a, guests, before: i });
  const where = c.foe ? `${ROOMS[c.at]}: ${day.fixed[c.at] === c.foe ? FIXED[c.foe] : 'one of your guests'}.` : ''; guests = a.guests; let t;
  if (yes === null) { t = SAD.late; sounds.sad(); } else if (a.right) { t = yes ? RIGHT.yes[i % 2] : c.foe ? `${RIGHT.clash} ${where}` : RIGHT.gear; yes ? sounds.yes() : sounds.no(); buzz(12); } else if (yes) { t = `${OOPS[c.why]} −20${c.foe ? ` (${where})` : ''}`; sounds.oops(c.why); buzz([40, 30, 40]); } else { t = SAD.ok; sounds.sad(); }
  say(t); $('#say').className = a.right ? 'good' : 'bad'; house(v.room, yes && !a.right ? c.at : undefined); $('#who').innerHTML = `${A.defs}<g transform="translate(54 118) scale(1.180)"><g class="${yes ? 'enter' : 'leave'}">${A.guest(v.face, '', yes && a.right ? 0 : -1)}</g></g>`; i++; score(); if (!await F.wait(a.right ? 900 : 1900)) return; $('#say').className = ''; if (i < GUESTS) come(); else if (d < DAYS - 1) intro(d + 1); else finish();
}
function finish() { done = true; const p = final(), n = L.stars(p), from = kept; kept += p; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${right} of ${GUESTS * DAYS} answers were right. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : final()), sum = f => games.flat().reduce((a, q) => a + L.run(q, f).points, 0); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} points. All right answers earn ${sum(L.perfect)}. One who only looks at the room, and never at the guests, earns ${sum(L.room)}.`;
  const played = log.filter(q => q.yes !== null), of = t => { const l = played.filter(t), g = l.filter(q => q.a.right); return `${g.length} of ${l.length}`; }, rows = [['The room itself', q => q.a.check.ok || (q.a.check.foe && q.a.check.at === q.v.room && q.day.fixed[q.v.room] === q.a.check.foe)], ['Something to carry', q => ['bucket', 'rope'].includes(q.a.check.why)], ['A guest you let in before', q => q.a.check.foe && q.day.fixed[q.a.check.at] !== q.a.check.foe], ['The room next door', q => q.a.check.foe && q.a.check.at !== q.v.room]]; $('#list').innerHTML = `<tr><th>What had to be checked</th><th>Right</th></tr>${rows.map(([n, t]) => `<tr><td>${n}</td><td>${of(t)}</td></tr>`).join('')}`;
  const z = log.filter(q => q.yes && !q.a.right).pop() ?? log.filter(q => !q.a.right).pop(); $('#case').innerHTML = z ? `<b>One to remember, day ${z.day.level + 1}:</b> ${z.v.wish} in the ${ROOMS[z.v.room]}. ${z.a.check.ok ? 'It was safe.' : z.a.check.foe ? `The ${ROOMS[z.a.check.at]} had ${FIXED[z.a.check.foe]} or a guest like that.` : `The ${z.a.check.why} was missing.`}` : ''; if (z) { const g = guests, dd = day; day = z.day; guests = z.guests; $('#map').innerHTML = A.house(day, guests, ROOMS, z.v.room, z.a.check.at); guests = g; day = dd; } $('#map').style.display = z ? '' : 'none'; return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
