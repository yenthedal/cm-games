import { GAME_ID, WISHES, TIME, MAX, LATE, BASE, OUT, WORDS, EXTRA, ASK, NUM, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed, lines } from '../../shared/kit.js';

let games, g, i = 0, s, w, extra = [], busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const say = t => { $('#say').textContent = t; }, many = (k, n) => `${NUM[n]} ${WORDS[k][n === 1 ? 0 : 1]}`, days = n => n === 1 ? '1 day' : `${n} days`;
const F = flow({
  id: GAME_ID, sounds, next: 'The king comes back', end: 'Count the whales', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { g = games[F.round]; pts = BASE; lost = 0; done = false; extra = []; s = L.start(); $('#plan').innerHTML = Object.entries(g.plan).map(([k, n]) => `<li aria-label="${many(k, n)}">${A.pic(k)}<b>${n}</b></li>`).join(''); $('#scene').innerHTML = A.castle(g.plan, extra); wish(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.white, A.C.red),
  party(n, host) { const c = [A.C.yellow, A.C.pink, A.C.sky, A.C.green, A.C.orange, A.C.red]; burst({ host, count: 34 * n, ms: 4800, gravity: 170, drag: 0.6, make: (i, W, H) => ({ x: W * (0.1 + 0.8 * Math.random()), y: -30, vx: (Math.random() - 0.5) * 80, vy: 40 + Math.random() * 90, va: (Math.random() - 0.5) * 4, z: 8 + i % 4 * 4, c: c[i % 6], k: i % 3, wait: Math.random() * 2.4 }), draw(q, b) { const z = b.z; q.strokeStyle = b.c; q.lineWidth = z * 0.32; q.lineCap = 'round'; q.beginPath(); if (b.k === 0) for (let j = 0; j < 6; j++) q.lineTo(-z + j * z * 0.4, j % 2 ? -z * 0.7 : z * 0.7); else if (b.k === 1) for (let t = 0; t < 12; t += 0.4) q.lineTo(Math.cos(t) * z * t / 12, Math.sin(t) * z * t / 12); else { q.moveTo(-z, 0); q.lineTo(z, 0); q.moveTo(0, -z); q.lineTo(0, z); } q.stroke(); } }); }, reveal,
});
cover(A.hero); finds(sounds);

const info = () => { $('#cash').textContent = signed(kept + pts); $('#mood').innerHTML = lines(MAX, j => A.heart(j < s.mood)); $('#mood').setAttribute('aria-label', `${s.mood} of ${MAX} hearts`); $('#spare').textContent = days(s.days); $('#king').innerHTML = A.face(s.mood); };
function wish(n) {
  F.turn(); i = n; w = g.list[n]; busy = false; next = null; $('#stage').textContent = `${n + 1}/${WISHES}`; info(); $('#what').textContent = EXTRA[w.id] ? EXTRA[w.id][2] : fill(ASK[w.ask], { n: many(w.id, w.count) }); $('#pic').innerHTML = A.pic(w.id); const c = L.cost(w, s, F.round); $('#size').textContent = `If it is new: ${days(w.days)}`; $('#gift small').textContent = `−${c}, +1 heart`; $('#price small').textContent = `+${L.profit(c)}, −1 heart`; $('#no small').textContent = '−1 heart'; $$('.ans button').forEach(b => { b.disabled = false; b.classList.remove('mine'); }); $('.ans').hidden = false; $('#next').hidden = true; sounds.wish(n); say(!n ? F.round ? SAY.ask2 : '' : ''); $('#bubble').classList.remove('pop'); void $('#bubble').offsetWidth; $('#bubble').classList.add('pop'); F.clock(TIME[F.round], () => answer('gift', true));
}
L.DO.forEach(d => { $(`#${d}`).onclick = () => answer(d); }); $('#next').onclick = () => next?.();
async function answer(d, auto) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); $$('.ans button').forEach(b => { b.disabled = true; }); $(`#${d}`).classList.add('mine'); buzz(15); const c = L.cost(w, s, F.round), r = L.step(s, w, d, F.round), v = r.coins - LATE * r.late; lost += L.loss(i, s, w, d, F.round) + (auto && w.inside ? 6 : 0); log.push({ w, d, v, want: L.best(i, s, w, F.round), r: F.round }); s = r.s; pts += v;
  let t = w.inside ? d === 'gift' ? SAY.in : SAY.angry : fill(SAY[d], { c: d === 'price' ? L.profit(c) : c }); if (r.late) t += ' ' + fill(SAY.late, { n: `${days(r.late)}: −${LATE * r.late}` }); if (auto) t = SAY.idle; say(t); w.inside ? d === 'gift' ? sounds.inside() : sounds.angry() : sounds[d](); if (r.late) sounds.late();
  if (!w.inside && d !== 'no') { extra.push(w.id); $('#scene').innerHTML = A.castle(g.plan, extra, w.id); } else if (w.inside) $$('#plan li')[Object.keys(g.plan).indexOf(w.id)].classList.add('here'); info(); if (!await F.wait(700)) return;
  const out = s.mood <= 0, end = out || i === WISHES - 1; if (out) { pts += OUT; info(); say(`${SAY.out} ${signed(OUT)}`); sounds.angry(); } $('.ans').hidden = true; $('#next').hidden = false; $('#next').textContent = end ? 'Leave the palace' : 'Yes, your majesty?'; next = () => { next = null; sounds.tap(); $$('#plan .here').forEach(q => q.classList.remove('here')); end ? finish(out) : wish(i + 1); }; F.clock(12, () => next?.());
}
function finish(out) { done = true; const n = out ? 1 : L.stars(lost), from = kept, tip = out ? 0 : L.finish(s); pts += tip; kept += pts; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(pts)} coins${tip ? `, with ${tip} for ${s.mood} ${s.mood === 1 ? 'heart' : 'hearts'}` : ''}. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), sum = f => signed(games.reduce((a, q, r) => a + L.run(q.list, r, f).coins, 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. Good answers earn ${sum(L.best)}. Giving everything earns ${sum(L.HABITS.kind)}. A price for everything earns ${sum(L.HABITS.dealer)}.`;
  const word = { gift: 'gift', price: 'price', no: 'no' }, name = q => WORDS[q.id] ? many(q.id, q.count) : { moat: 'a river', croc: 'a crocodile', swing: 'a swing', slide: 'a slide', moon: 'a moon', cannon: 'a cannon', whale: 'a whale', statue: 'a statue' }[q.id]; $('#list').innerHTML = `<tr><th>Wish</th><th>In the drawing</th><th>You</th><th>Better</th></tr>${log.map(q => `<tr><td>${name(q.w)}</td><td>${q.w.inside ? 'yes' : 'no'}</td><td>${q.w.inside && q.d === 'gift' ? 'yes' : word[q.d]}</td><td>${q.want === q.d ? 'the same' : q.w.inside ? 'yes' : word[q.want]}</td></tr>`).join('')}`; return total;
}
