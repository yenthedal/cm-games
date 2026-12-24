import { GAME_ID, DAYS, TIME, TIMES, KNOWN, FAMILIES, PEOPLE, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, l, day = 0, o, before, sel = -1, busy = false, touched = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const say = x => { $('#say').textContent = x; }, P = i => PEOPLE.find(p => p[0] === l.people[i].id);
const X = [10.500, 38, 65.500], W = 18.500, ROW = 100 / 3; // tile positions in percent of the lab
const F = flow({
  id: GAME_ID, sounds, next: 'Next experiment', end: 'Clean the board', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play(r) { pts = 0; lost = 0; done = false; l = games[r]; day = 0; before = null; o = [0, 1, 2, 3, 4, 5, 6, 7, 8]; build(); open(r ? SAY.ask2 : SAY.ask); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.canvas, A.C.fire),
  party(n, host) { burst({ host, count: 24 * n, ms: 4800, gravity: -130, drag: 0.6, make: (i, W2, H) => ({ x: W2 * (0.1 + 0.8 * Math.random()), y: H + 20, vx: (Math.random() - 0.5) * 60, vy: -60 - Math.random() * 120, va: 0, z: 1, r: 9 + (i % 5) * 6, c: A.TINT[i % 4], t: PEOPLE[i % 12][0], i, wait: (i % 14) * 0.2 }), draw(g, b, t) { g.rotate(-(b.a ?? 0)); g.translate(Math.sin(t * 3 + b.i) * 10, 0); g.fillStyle = b.c; g.strokeStyle = A.C.ink; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, b.r, 0, 7); g.fill(); g.stroke(); if (b.r > 14) { g.fillStyle = A.C.ink; g.font = `800 ${b.r}px Rokkitt`; g.textAlign = 'center'; g.fillText(b.t, 0, b.r * 0.33); } } }); }, reveal,
});
cover(A.hero); finds(sounds);

function build() { $('#people').innerHTML = l.people.map((p, i) => `<button type="button" class="tile f${p.fam}" data-i="${i}"><i>${A.sign(p.fam)}</i><b></b>${A.face(PEOPLE.findIndex(q => q[0] === p.id))}<span>${P(i)[1]}</span></button>`).join(''); $$('#people button').forEach((b, i) => { b.onclick = () => tap(i); }); $('#chart').innerHTML = `<tr><td></td>${FAMILIES.map((f, i) => `<th class="f${i}" aria-label="${f}">${A.sign(i)}</th>`).join('')}</tr>${FAMILIES.map((f, a) => `<tr><th class="f${a}" aria-label="${f}">${A.sign(a)}</th>${FAMILIES.map((_, b) => b > a ? '<td></td>' : `<td class="v ${l.bonds[a][b] > 0 ? 'plus' : l.bonds[a][b] < 0 ? 'minus' : ''}">${signed(l.bonds[a][b])}</td>`).join('')}</tr>`).join('')}`; }
function open(text) { F.turn(); sel = -1; busy = false; touched = false; next = null; $('#go').textContent = 'Start work'; paint(); say(text); F.clock(TIME[F.round], () => work(false)); }
const met = (a, b) => l.round && day && before && Math.floor(before.indexOf(a) / 3) === Math.floor(before.indexOf(b) / 3);
const box = (x, y, f, c, t) => `<rect x="${x - 14}" y="${y - 11}" width="28" height="22" fill="${f}" stroke="${c}" stroke-width="1.500"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="${c}">${t}</text>`;
function paint() {
  $('#stage').textContent = `Day ${day + 1}/${DAYS}`; $('#cash').textContent = signed(kept + pts); const skill = l.skills[day];
  $$('#people button').forEach((b, i) => { const at = o.indexOf(i); b.style.left = X[at % 3] + '%'; b.style.top = Math.floor(at / 3) * ROW + 1.200 + '%'; b.style.width = W + '%'; b.querySelector('b').textContent = skill[i]; b.classList.toggle('on', sel === i); b.disabled = busy; b.setAttribute('aria-label', `${P(i)[1]}, ${FAMILIES[l.people[i].fam]}, ${skill[i]} today, table ${Math.floor(at / 3) + 1}`); b.setAttribute('aria-pressed', sel === i); });
  const seats = L.seat(o); $('#bonds').innerHTML = seats.map((g, r) => { const y = r * 100, line = (a, b, d, x, ty, wide) => { const v = L.bond(l, a, b), m = met(a, b), col = v > 0 ? A.C.green : v < 0 ? A.C.red : A.C.ink; return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${v < 0 ? 3 : 5}" ${v < 0 ? 'stroke-dasharray="5 5"' : ''}/>${m ? `<path d="${d}" fill="none" stroke="${A.C.canvas}" stroke-width="1.600"/>` : ''}${box(x - (m && wide ? 14 : 0), ty, A.C.canvas, col, signed(v))}${m ? box(wide ? x + 14 : x, wide ? ty : ty + 34, '#f6cf6a', A.C.ink, `+${KNOWN}`) : ''}`; }; return line(g[0], g[2], `M71 ${y + 78}V${y + 89}H269V${y + 78}`, 170, y + 88, 1) + line(g[0], g[1], `M103 ${y + 40}H138`, 120.500, y + 23) + line(g[1], g[2], `M202 ${y + 40}H237`, 219.500, y + 23); }).join('');
  $('#sums').innerHTML = seats.map((g, i) => `<div style="top:${i * ROW}%"><em>×${TIMES[i]}</em><b>${L.table(l, skill, g)}</b></div>`).join(''); const w = L.work(l, day, o), kn = L.known(l, day, o, before); $('#sum').innerHTML = `<b>${signed(w + kn - l.cost)}</b><br>${w}${kn ? ` + ${kn}` : ''} − ${l.cost} lab`; $('#go').disabled = busy && !next;
}
function tap(i) { if (busy) return; if (sel === i) { sel = -1; sounds.tap(); say(''); return paint(); } if (sel < 0) { sel = i; sounds.pick(); buzz(8); say(fill(SAY.pick, { n: P(i)[1] })); return paint(); } const was = L.work(l, day, o) + L.known(l, day, o, before), a = o.indexOf(sel), b = o.indexOf(i); [o[a], o[b]] = [o[b], o[a]]; sel = -1; touched = true; const now = L.work(l, day, o) + L.known(l, day, o, before); sounds.swap(now > was); buzz(14); say(now === was ? 'That changes nothing.' : `This swap: ${now > was ? '+' : ''}${signed(now - was)}.`); paint(); }
$('#go').onclick = () => next ? next() : work(true);
async function work(hand) {
  if (busy) return; if (hand) touched = true; busy = true; sel = -1; F.turn(); F.timer.stop(); const c = [...o], v = touched ? L.work(l, day, c) + L.known(l, day, c, before) - l.cost : 0; const slip = L.loss(l, day, c, before); lost += slip; pts += v; log.push({ slip, r: l.round, day, v, o: c, before }); paint(); sounds.mix(v > 0); if (v < 0) sounds.bang(); $('#lab').classList.add('mixing'); say(touched ? fill(SAY.done, { v: v + l.cost, c: l.cost, p: signed(v) }) : SAY.idle); if (!await F.wait(1100)) return; $('#lab').classList.remove('mixing'); $('#go').textContent = day < DAYS - 1 ? 'Next day' : 'Finish'; next = () => { next = null; sounds.tap(); before = c; if (day < DAYS - 1) { day++; open(l.round ? 'A new day, new moods. Yellow pairs know each other.' : 'A new day, new moods. Look at the numbers.'); } else finish(); }; $('#go').disabled = false; F.clock(14, () => next?.());
}
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(pts)} coins from four days. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), sum = f => signed(games.reduce((a, q) => a + L.run(q, f).coins, 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. The best crews earn ${sum(L.best)}. The three strongest at table 1, the next three at table 2: ${sum(L.HABITS.stars)}. New crews every day, as if nobody ever met: ${sum(L.HABITS.old)}.`;
  const q = log.length ? log.reduce((a, b) => b.slip > a.slip ? b : a) :  { r: 0, day: 0, o: L.HABITS.first(), before: null }, lab = games[q.r], b = L.best(lab, q.day, q.before), row = (t, x) => `<p>${t}: ${L.work(lab, q.day, x) + L.known(lab, q.day, x, q.before)}</p><div class="crews">${L.seat(x).map(g => `<div>${g.map(i => `<span class="f${lab.people[i].fam}"><b>${lab.skills[q.day][i]}</b>${lab.people[i].id}</span>`).join('')}</div>`).join('')}</div>`; $('#both').innerHTML = `<h3>${q.slip > 0.5 ? 'Your costliest day' : 'One of your days'}: experiment ${q.r + 1}, day ${q.day + 1}</h3>${row('You', q.o)}${row('Best', b)}`; return total;
}
