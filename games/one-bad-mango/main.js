import { GAME_ID, CRATES, WIN, HURT, MOST, KINDS, TIMES, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, k = 0, seen, open, busy = false, kept = 0, cash = 0, slip = 0, done = true, log = [[], []];
const say = t => { $('#say').textContent = t; }, signed = v => (v < 0 ? '−' : '') + Math.abs(v), crate = () => games[F.round][k];
const F = flow({
  id: GAME_ID, sounds, next: 'The clever sellers', end: 'Was the crate good?', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = [[], []]; }, play(r) { cash = 0; slip = 0; done = false; bring(0, r ? SAY.twist : SAY.ask); }, partial: () => ({ score: kept + (done ? 0 : cash) }), star: A.seal,
  speaker: m => `<svg viewBox="0 0 30 30" width="26"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.navy}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.red : A.C.navy}" stroke-width="3"/></svg>`,
  party(n, host) { const im = new Image(); im.src = `data:image/svg+xml,${encodeURIComponent(A.mango(0).replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="124" height="128"'))}`; burst({ host, count: 15 * n, ms: 4800, gravity: 900, drag: 0.05, make: (i, W, H) => ({ x: W * Math.random(), y: H + 40, vx: (Math.random() - 0.5) * 260, vy: -H * (1.15 + Math.random() * 0.55), a: Math.random() * 6, va: (Math.random() - 0.5) * 6, wait: Math.floor(i / 5) * 0.35, z: 34 + Math.random() * 38 }), draw(q, b) { q.rotate(b.a); if (im.complete) q.drawImage(im, -b.z / 2, -b.z / 2, b.z, b.z); } }); }, reveal,
});
const hero = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, 186]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.label(...b); }; hero(); addEventListener('resize', hero);
$('#aunty').innerHTML = `<g data-find="fly">${A.aunty()}</g>`;

function bring(i, text) {
  F.turn(); k = i; busy = false; seen = [0, 0, 0, 0]; open = new Set(); const c = crate(), K = KINDS[F.round]; $('#stage').textContent = `Crate ${k + 1} of ${CRATES}`; $('#cash').textContent = signed(cash); $('#brand').textContent = c.name; $('#past').innerHTML = `${A.record(Math.round(c.past * 10))}<span>${Math.round(c.past * 10)} of the last 10 crates were good</span>`;
  const row = (a, b) => Array.from({ length: b - a }, (_, j) => `<button type="button" class="m" data-m="${a + j}" aria-label="Mango ${a + j + 1}">${A.mango(a + j)}</button>`).join(''); $('#crate').innerHTML = F.round ? `<p class="shelf">On top: ${K.price[0]} coin each</p><div class="lay">${row(0, 12)}</div><p class="shelf">Underneath: ${K.price[1]} coins each</p><div class="lay deep">${row(12, 24)}</div>` : `<p class="shelf">${K.price[0]} coin for each taste</p><div class="lay">${row(0, 24)}</div>`; $$('.m').forEach(b => { b.onclick = () => taste(+b.dataset.m); });
  $('#crate').className = F.round ? 'two' : ''; void $('#crate').offsetWidth; $('#crate').classList.add('in2'); sounds.crate(); count(); say(text); $('#ends').hidden = false; $('#go').hidden = true; F.clock(TIMES[F.round], () => decide(open.size && L.buying(L.trust(F.round, c.past, seen)) > 0 ? 0 : 1, true));
}
function count() { const n = seen[0] + seen[2], s = seen[1] + seen[3]; $('#count').innerHTML = n ? `Tasted <b>${n}</b>: ${n - s} sweet, ${s} sour` : 'Nothing tasted yet'; }
function taste(m) {
  if (busy || open.has(m)) return; if (seen[0] + seen[2] >= MOST) { say(SAY.full); return; } const c = crate(), d = m < 12 ? 0 : 1, j = F.round ? d : 0, o = L.options(F.round, c.past, seen); slip += Math.max(0, Math.max(...o) - o[2 + d]); cash -= KINDS[F.round].price[d]; const bad = c.sour[m]; open.add(m); seen[j * 2]++; seen[j * 2 + 1] += bad; const b = $(`[data-m="${m}"]`); b.innerHTML = A.cut(bad); b.classList.add('cut'); b.setAttribute('aria-label', bad ? 'Sour' : 'Sweet'); bad ? sounds.sour() : sounds.sweet(); buzz(bad ? [20, 20, 20] : 12); $('#cash').textContent = signed(cash); count(); const n = seen[0] + seen[2]; say(n >= MOST ? SAY.full : SAY[bad ? 'sour' : 'sweet'][(m + k) % 4]); $('#aunty').classList.remove('wince', 'nod'); void $('#aunty').getBoundingClientRect(); $('#aunty').classList.add(bad ? 'wince' : 'nod');
}
function decide(a, late) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); const c = crate(), o = L.options(F.round, c.past, seen); slip += Math.max(0, Math.max(...o) - o[a]); const got = a ? 0 : c.good ? WIN : -HURT; cash += got; log[F.round][k] = { a, seen: [...seen], good: c.good }; $('#cash').textContent = signed(cash); $$('.m').forEach((b, m) => { if (!open.has(m)) { b.innerHTML = A.cut(c.sour[m]); b.classList.add('after'); } b.disabled = true; }); if (!a) c.good ? sounds.cash() : sounds.shout(); else c.good ? sounds.lost() : sounds.back(); buzz(got < 0 ? [60, 30, 60] : 20); $('#crate').classList.add(a ? 'away' : c.good ? 'yes' : 'ouch');
  say(`${late ? 'Time! Your aunt decided for you. ' : ''}${a ? c.good ? SAY.goodback : SAY.badback : c.good ? SAY.goodbuy : SAY.badbuy} ${c.sour.filter(x => x).length} of 24 were sour.`); const last = k === CRATES - 1, on = () => last ? finish() : bring(k + 1, SAY.ask); $('#ends').hidden = true; $('#go').hidden = false; $('#go').textContent = last ? 'Close the stall' : 'Next crate'; $('#go').onclick = () => { sounds.tap(); on(); }; F.clock(9, on);
}
$('#buy').onclick = () => decide(0); $('#back').onclick = () => decide(1);
function finish() { done = true; const n = L.stars(slip), from = kept; kept += cash; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(cash)} coins from these eight crates. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : cash), all = f => games.reduce((a, g, r) => a + L.run(r, g, f).coins, 0); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. Careful tasting earns ${signed(all(L.wise))} from the same crates. Sending back every crate with one sour mango earns ${signed(all(L.fussy))}. Buying without tasting earns ${signed(all(L.trusting))}.`;
  const q = log.flat(), n = (a, g) => q.filter(x => x.a === a && x.good === g).length; $('#four').innerHTML = [[0, true, 'Good, and you bought it', 'ok'], [0, false, 'Bad, and you bought it', 'no'], [1, true, 'Good, and you sent it back', 'no'], [1, false, 'Bad, and you sent it back', 'ok']].map(([a, g, t, c]) => `<div class="${c}"><b>${n(a, g)}</b>${t}</div>`).join('');
  $('#grid').innerHTML = `<table><tr><th>Tasted</th>${[0, 1, 2, 3, 4, 5].map(s => `<th>${s} sour</th>`).join('')}</tr>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(t => `<tr><td>${t}</td>${[0, 1, 2, 3, 4, 5].map(s => { if (s > t) return '<td></td>'; const b = L.best(0, 0.6, [t, s, 0, 0]); return `<td class="${['buy', 'back', 'more'][b]}">${['Buy', 'Back', 'Taste'][b]}</td>`; }).join('')}</tr>`).join('')}</table>`; return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
