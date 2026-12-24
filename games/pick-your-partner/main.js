import { GAME_ID, SHOWS, TIME, CALL, FALL, SKILLS, NAMES, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, k = 0, s, sel = -1, called = [], open = false, busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const say = t => { $('#say').textContent = t; };
const F = flow({
  id: GAME_ID, sounds, next: 'The second tour', end: 'Roll up the tent', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; begin(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.black, A.C.red),
  party(n, host) { const c = [A.C.red, A.C.black, A.C.cream, A.C.red]; burst({ host, count: 45 * n, ms: 4800, gravity: 260, drag: 0.5, make: (i, W, H) => ({ x: i % 2 ? -10 : W + 10, y: H * 0.75, vx: (i % 2 ? 1 : -1) * (120 + Math.random() * W * 0.7), vy: -H * (0.5 + Math.random() * 0.5), va: 6 * (Math.random() - 0.5), z: 7 + i % 5 * 3, c: c[i % 4], t: i % 3, wait: (i % 5) * 0.55 }), draw(g, b) { g.fillStyle = b.c; const z = b.z; g.beginPath(); if (b.t === 0) { g.moveTo(-z, z); g.lineTo(z, z); g.lineTo(0, -z); } else if (b.t === 1) g.arc(0, 0, z * 0.8, 0, Math.PI); else g.rect(-z * 1.4, -z * 0.2, z * 2.8, z * 0.4); g.fill(); } }); }, reveal,
});
cover(A.hero); finds(sounds); $('#scene').innerHTML = A.scene(); const wide = matchMedia('(min-width: 820px)'), frame = () => $('#scene').setAttribute('viewBox', wide.matches ? '74 -120 212 262' : '0 0 360 140'); wide.addEventListener('change', frame); frame();

function begin(n) { F.turn(); k = n; s = games[F.round][n]; sel = -1; called = s.men.map(() => false); open = false; busy = false; next = null; $('#stage').textContent = `${n + 1}/${SHOWS}`; $('#act').textContent = s.act; $('#cash').textContent = signed(kept + pts); $('#pay').textContent = s.pay; $('#need').innerHTML = SKILLS.map((q, i) => `<span>${q[1]} <b>${s.need[i]}</b></span>`).join(''); $('#scene').setAttribute('class', 'swing'); $('#go').textContent = 'Jump'; paint(); sounds.show(); say(F.round && !n ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => jump()); }
function paint() {
  $('#men').innerHTML = s.men.map((c, i) => { const sure = !F.round || called[i] || open, m = sure ? L.truth(c) : c.marks, x = L.missing(m, s.need); return `<li class="${sel === i ? 'on' : ''} ${called[i] || open && F.round ? 'told' : ''}"><button type="button" class="man" aria-pressed="${sel === i}" ${busy ? 'disabled' : ''} aria-label="${c.name}, fee ${c.fee}, ${SKILLS.map((q, j) => `${q[1]} ${m[j]}`).join(', ')}. Missing ${x}">${A.face(NAMES.indexOf(c.name), sel === i)}<span class="nm">${c.name}</span><span class="fee">${c.fee}</span><span class="sk">${m.map((v, j) => `<i>${SKILLS[j][1]}</i>${A.marks(v, s.need[j])}`).join('')}</span></button>${F.round ? called[i] || open ? `<p class="call">${c.lie.length ? 'boasted' : 'honest'}</p>` : `<button type="button" class="call" ${busy ? 'disabled' : ''} aria-label="Call about ${c.name}, costs ${CALL}">${A.phone}−${CALL}</button>` : ''}</li>`; }).join('');
  $$('.man').forEach((b, i) => { b.onclick = () => choose(i); }); $$('#men li').forEach((q, i) => { const b = $('button.call', q); if (b) b.onclick = () => call(i); }); $('#go').disabled = !next && (busy || sel < 0);
}
function choose(i) { if (busy) return; sel = i; sounds.sel(i); buzz(12); paint(); say(fill(SAY.sel, { n: s.men[i].name })); }
function call(i) { if (busy || called[i]) return; lost += L.callLoss(s, called, i); called[i] = true; pts -= CALL; $('#cash').textContent = signed(kept + pts); sounds.ring(); sounds.truth(!s.men[i].lie.length); buzz(15); paint(); say(fill(s.men[i].lie.length ? SAY.call1 : SAY.call0, { n: s.men[i].name })); }
$('#go').onclick = () => next ? next() : sel >= 0 && jump();
async function jump() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); paint(); const n = called.filter(Boolean).length;
  if (sel < 0) { say(SAY.idle); sounds.bad(); lost += 40; log.push({ s, sel, called: [...called], c: -CALL * n, fell: false, r: F.round }); return after(); }
  const fell = L.falls(s, sel), c = L.coins(s, sel, n), name = s.men[sel].name; lost += L.pickLoss(s, called, sel); sounds.roll(); $('#scene').setAttribute('class', 'fly'); if (!await F.wait(1100)) return; $('#scene').setAttribute('class', fell ? 'fell' : 'caught'); pts += c + CALL * n; open = true; $('#cash').textContent = signed(kept + pts); fell ? sounds.bad() : sounds.good(); if (fell) buzz(60); paint(); say(fill(fell ? SAY.fall : SAY.ok, { n: name, c: fell ? signed(c) : c })); log.push({ s, sel, called: [...called], c, fell, r: F.round }); if (!await F.wait(500)) return; after();
}
function after() { next = () => { next = null; sounds.tap(); k < SHOWS - 1 ? begin(k + 1) : finish(); }; $('#go').textContent = k < SHOWS - 1 ? 'Next show' : 'Bow'; $('#go').disabled = false; F.clock(14, () => next?.()); }
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(pts)} coins from five shows. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), avg = f => { let t = 0; for (const q of all) { const r = f(q), n = r.called.filter(Boolean).length; t += q.pay - q.men[r.i].fee - n * CALL - FALL * L.risk(L.missing(L.truth(q.men[r.i]), q.need)); } return signed(Math.round(t)); }; $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. With average luck, the best choices earn ${avg(L.best)}. The cheapest catcher earns ${avg(q => L.blind(q, L.cheap))}. The best-looking one earns ${avg(q => L.blind(q, L.star))}.`;
  const pay = (q, i) => Math.round(L.known(q, q.men[i])); $('#list').innerHTML = `<tr><th>You picked</th><th>Fee</th><th>+ falls</th><th>Best in truth</th></tr>${log.map(({ s: q, sel: i }) => { const v = q.men.map((_, j) => pay(q, j)), b = v.indexOf(Math.min(...v)); return `<tr><td>${i < 0 ? 'nobody' : q.men[i].name}</td><td>${i < 0 ? '' : q.men[i].fee}</td><td>${i < 0 ? '' : v[i]}</td><td>${b === i ? 'the same' : `${q.men[b].name}, ${v[b]}`}</td></tr>`; }).join('')}`; return total;
}
