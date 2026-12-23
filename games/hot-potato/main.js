import { GAME_ID, GOLD, TIMES, WHO, FLEE, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz, calm } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, g, s, gold = 0, kept = 0, slip = 0, busy = false, done = false, log = [[], []];
const words = (t, o) => t.replace(/\{(\w)\}/g, (_, q) => o[q]), say = t => { $('#say').textContent = t; }, signed = n => (n < 0 ? '−' : '') + Math.abs(n), pot = () => g.potatoes[s.i];
// Skipped in the middle: only the troubles already faced count
const sofar = () => kept + (g && !done ? gold - Math.ceil(GOLD * (1 - s.i / g.potatoes.length)) : 0);
const F = flow({
  id: GAME_ID, sounds, next: 'The second palace', end: 'Whose potato was it?', prepare(seed) { games = L.makeGame(seed); kept = 0; log = [[], []]; }, play(r) { g = games[r]; s = L.begin(); gold = GOLD; slip = 0; done = false; next(r ? SAY.talk : SAY.ask); }, partial: () => ({ score: sofar() }), star: A.lampPic,
  speaker: m => `<svg viewBox="0 0 30 30" width="26"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.night}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.red : A.C.night}" stroke-width="3"/></svg>`,
  party(n, host) { burst({ host, count: 16 * n, ms: 4800, gravity: 0, drag: 0, make: (i, W, H) => ({ x: Math.random() * W, y: H * (0.15 + Math.random() * 0.75), wait: Math.floor(i / 5) * 0.32, a: Math.random(), va: 0, z: 24 + Math.random() * 40, c: [A.C.red, A.C.blue, A.C.green][i % 3] }), draw(q, b, t) { const e = Math.min(1, t * 2.4), f = Math.max(0, 1 - t * 0.55); q.globalAlpha = f; for (let r = 0; r < 14; r++) { q.rotate(0.4488); q.fillStyle = r % 2 ? b.c : A.C.night; q.beginPath(); q.ellipse(b.z * e, 0, 7, 3.2, 0, 0, 7); q.fill(); q.beginPath(); q.arc(b.z * e * 0.55, 0, 2.4, 0, 7); q.fill(); } q.globalAlpha = 1; } }); }, reveal,
});
$('#cast').innerHTML = WHO.map((w, i) => `<div style="--i:${i}">${A.puppet(w.id)}</div>`).join(''); $$('.frieze').forEach(f => { f.innerHTML = A.frieze(innerWidth > 820 ? 34 : 9); });
$('#row').innerHTML = WHO.map((w, i) => `<button type="button" class="who" data-w="${i}"><span class="fig">${A.puppet(w.id)}</span><span class="plate"><b>${w.name}</b><span class="role">${w.role}</span><span class="ask"></span><span class="purse"></span></span></button>`).join(''); $$('.who').forEach(b => b.addEventListener('click', () => give(+b.dataset.w)));

function show() { $('#gold').textContent = signed(gold); $$('.who').forEach((b, w) => { const gone = !L.here(s, w), i = Math.min(s.i, g.potatoes.length - 1), f = gone ? 0 : L.fee(s, g.potatoes[i], w); b.classList.toggle('gone', gone); b.disabled = gone; $('.ask', b).innerHTML = gone ? 'gone' : w ? `asks <b>${f}</b>` : 'keep it'; $('.purse', b).innerHTML = gone ? '' : w ? `has ${s.purse[w]}` : 'free'; }); }
function next(text) {
  F.turn(); busy = false; const p = pot(); $('#stage').textContent = `Trouble ${s.i + 1} of ${g.potatoes.length}`; $('#what').textContent = p.t; $('#heat').innerHTML = `Bursts <b>${p.hot} times in 6</b>, and burns <b>${p.burn} gold</b>`; const t = $('#pot'); t.className = ''; t.style.transition = 'none'; t.style.transform = ''; t.innerHTML = A.potato(); void t.offsetWidth; t.classList.add('drop'); show(); say(text); $('#go').hidden = true; F.clock(TIMES[F.round], () => { say(SAY.late); give(0); });
}
async function give(w) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); const p = pot(), pop = L.popped(g, s.i, w), r = L.pass(s, p, w, pop, F.round), want = L.best(g, s); const miss = L.worth(g, s, w) - L.cost(g, s); slip += miss; log[F.round][s.i] = { w, miss, want, pop, pay: r.pay, fled: r.fled }; sounds.pass(); buzz(12);
  const t = $('#pot'), a = t.getBoundingClientRect(), b = $$('.who')[w].getBoundingClientRect(); t.classList.remove('drop'); t.style.transition = calm() ? 'none' : 'transform .45s cubic-bezier(.3,-.35,.7,1)'; t.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height * 0.36 - a.top - a.height / 2}px) rotate(300deg)`; $$('.who').forEach((x, i) => x.classList.toggle('held', i === w));
  if (!await F.wait(480)) return; t.classList.add('sizz'); sounds.sizzle(); if (!await F.wait(620)) return; t.classList.remove('sizz'); gold -= r.pay; const me = $$('.who')[w];
  if (pop) { t.innerHTML = A.bang(); t.classList.add('bang'); sounds.pop(); buzz([60, 30, 90]); me.classList.add('ouch'); if (r.fled) sounds.flee(); say(w === 0 ? words(SAY.me, { n: p.burn }) : r.fled ? `POP! ${words(SAY.flee, { w: `The ${WHO[w].name.toLowerCase()}`, n: r.rest, f: FLEE })}` : words(SAY.pop, { w: `The ${WHO[w].name.toLowerCase()}`, n: p.burn })); } else { t.classList.add('cool'); sounds.cool(); say(SAY.cool[(s.i + F.seed) % 3]); }
  const was = s.i; s = r.state; $('#gold').textContent = signed(gold); if (r.fled) me.classList.add('run'); const last = s.i === g.potatoes.length, on = () => { $$('.who').forEach(x => x.classList.remove('held', 'ouch', 'run')); last ? finish() : next(SAY.ask); }; if (!last) { $$('.who').forEach((b, i) => { if (i && L.here(s, i)) $('.purse', b).textContent = `has ${s.purse[i]}`; }); } $('#go').hidden = false; $('#go').textContent = last ? 'Open the palace' : 'Next trouble'; $('#go').onclick = on; F.clock(9, on);
}
function finish() { done = true; const n = L.stars(slip), from = kept; kept += gold; const v = gold; gold = 0; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(v)} of ${GOLD} gold left from this palace. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = sofar(), cool = games.reduce((a, x) => a + GOLD - L.play(x, L.best).paid, 0), low = games.reduce((a, x) => a + GOLD - L.play(x, L.cheapest).paid, 0), r = log[1].length ? 1 : 0, x = games[r];
  $('#byline').textContent = `Team ${F.team} kept ${signed(total)} gold. The wisest choices, with the same luck, keep ${signed(cool)}. Always taking the lowest fee keeps ${signed(low)}.`;
  $('#table').innerHTML = `<table><tr><th>Trouble</th><th>Who knows it</th><th>Best holder</th><th>You chose</th><th></th></tr>${x.potatoes.map((p, i) => { const l = log[r][i], own = p.who === null ? 'nobody' : WHO[p.who].name; return `<tr class="${l && l.miss > 0.8 ? 'off' : ''}"><td>${p.t}</td><td>${own}</td><td>${l ? WHO[l.want].name : '–'}</td><td>${l ? WHO[l.w].name : '–'}</td><td>${l ? l.fled ? 'ran away' : l.pop ? 'burst' : 'cool' : ''}</td></tr>`; }).join('')}</table>`; return total;
}
