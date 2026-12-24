import { GAME_ID, TRIPS, DANGERS, TIME, PURSE, HARBOUR, BEASTS, HOW, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed, lines } from '../../shared/kit.js';

let games, k = 0, t, plan = [], sel = 0, busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const say = x => { $('#say').textContent = x; }, name = d => BEASTS[d.id][0], full = () => plan.map(p => p ?? 'hope');
const F = flow({
  id: GAME_ID, sounds, next: 'A smaller purse', end: 'Fold the map', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.ink, A.C.red),
  party(n, host) { burst({ host, count: 16 * n, ms: 4800, gravity: 0, drag: 0.02, make: (i, W, H) => ({ x: i % 2 ? -30 : W + 30, y: H * (0.05 + Math.random() * 0.8), vx: (i % 2 ? 1 : -1) * W * (0.22 + Math.random() * 0.2), vy: (Math.random() - 0.6) * 60, va: 0, z: 13 + i % 4 * 5, f: Math.random() * 6, wait: Math.random() * 1.6 }), draw(g, b, s) { const z = b.z, y = Math.sin(b.f + s * 9) * z * 0.55; g.rotate(-(b.a ?? 0)); g.strokeStyle = A.C.ink; g.fillStyle = A.C.light; g.lineWidth = 2; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-z, y); g.quadraticCurveTo(-z * 0.4, y * 0.4 - z * 0.35, 0, 0); g.quadraticCurveTo(z * 0.4, y * 0.4 - z * 0.35, z, y); g.quadraticCurveTo(z * 0.3, y * 0.3 + z * 0.05, z * 0.1, z * 0.3); g.quadraticCurveTo(-z * 0.3, y * 0.3 + z * 0.1, -z, y); g.fill(); g.stroke(); } }); }, reveal,
});
cover(A.hero); finds(sounds); $('#chart').innerHTML = A.chart() + `<g id="ship">${A.ship()}</g>`;
const move = ([x, y]) => { $('#ship').style.transform = `translate(${x}px, ${y - 6}px)`; };

function open(n) { F.turn(); k = n; t = games[F.round][n]; plan = Array(DANGERS).fill(null); sel = 0; busy = false; next = null; $('#name').textContent = t.sea; $('#cash').textContent = signed(kept + pts); $('.play').classList.remove('sunk'); move(A.HOME); $('#go').textContent = 'Lift the anchor'; $('#go').disabled = false; paint(); say(F.round && !n ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => go()); }
function paint(steps = []) {
  $('#purse').textContent = steps.length ? steps.at(-1).purse : t.purse - L.spend(t, full()); $('#beasts').innerHTML = t.dangers.map((d, i) => `<button type="button" class="${i === sel && !busy ? 'on' : ''} ${steps[i] ? steps[i].met ? 'met' : 'slept' : ''}" style="left:${A.POS[i][0] / 3.600}%;top:${A.POS[i][1] / 2.200}%" aria-label="${name(d)}, ${plan[i] ? HOW[plan[i]] : 'no plan'}" ${busy ? 'disabled' : ''}>${A.beast(d.id)}<i>${plan[i] ? A.icon(plan[i]) : '?'}</i>${steps[i]?.met ? `<b>${steps[i].h ? '−' + steps[i].h : '0'}</b>` : ''}</button>`).join(''); $$('#beasts button').forEach((b, i) => { b.onclick = () => { sel = i; sounds.look(i); paint(); }; });
  const d = t.dangers[sel], b = BEASTS[d.id], rest = t.purse - L.spend(t, plan.map((p, i) => i === sel ? 'hope' : p ?? 'hope')); $('#who').textContent = b[0]; $('#line').textContent = b[1]; $('#odds').innerHTML = `<span class="ten" aria-hidden="true">${lines(10, i => `<i class="${i < d.p ? 'x' : ''}"></i>`)}</span><span>${d.p} in 10: lose <b>${d.loss}</b></span>`;
  $('#how').innerHTML = L.DO.map(a => `<button type="button" data-a="${a}" class="${plan[sel] === a ? 'on' : ''}" aria-pressed="${plan[sel] === a}" ${busy || L.price(d, a) > rest ? 'disabled' : ''}>${A.icon(a)}<span><b>${a === 'avoid' ? b[2] : a === 'guard' ? b[3] : HOW[a]}</b><small>${a === 'hope' ? 'free' : `pay ${L.price(d, a)}`}, ${L.hit(d, a) ? `then lose ${L.hit(d, a)}` : 'then nothing'}</small></span></button>`).join(''); $$('#how button').forEach(q => { q.onclick = () => set(q.dataset.a); });
}
function set(a) { if (busy) return; plan[sel] = a; sounds.set(a); buzz(12); const n = [1, 2, 3, 4].map(j => (sel + j) % DANGERS).find(j => !plan[j]); paint(); if (n === undefined) say(SAY.ready); else { const at = sel; setTimeout(() => { if (!busy && sel === at && plan[at] === a) { sel = n; paint(); } }, 550); } }
$('#go').onclick = () => next ? next() : go();
async function go() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); $('#go').disabled = true;
  if (plan.every(p => !p)) { say(SAY.idle); paint(); sounds.sleep(); lost += 25; log.push({ t, plan: full(), coins: 0, idle: true }); return after(); }
  const p = full(), r = L.sail(t, p); plan = p; lost += L.loss(t, p); log.push({ t, plan: p, coins: r.coins, lost: r.lost }); paint(); sounds.anchor(); if (!await F.wait(500)) return;
  for (let i = 0; i < r.steps.length; i++) { move(A.POS[i]); sounds.sail(); if (!await F.wait(480)) return; const q = r.steps[i]; paint(r.steps.slice(0, i + 1)); if (q.met) { sounds.met(q.h); buzz(q.h > 20 ? 60 : 20); say(fill(q.h ? SAY.met : SAY.safe, { n: name(t.dangers[i]), c: q.h })); } else { sounds.sleep(); say(fill(SAY.out, { n: name(t.dangers[i]) })); } if (!await F.wait(q.met ? 750 : 260)) return; }
  pts += r.coins; if (r.lost) { $('.play').classList.add('sunk'); sounds.sink(); say(SAY.lost); } else { move(A.END); sounds.home(); say(fill(SAY.home, { c: r.coins + t.purse })); } $('#cash').textContent = signed(kept + pts); if (!await F.wait(700)) return; after();
}
function after() { next = () => { next = null; sounds.tap(); k < TRIPS - 1 ? open(k + 1) : finish(); }; $('#go').disabled = false; $('#go').textContent = k < TRIPS - 1 ? 'Next voyage' : 'Go to the inn'; F.clock(16, () => next?.()); }
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(pts)} coins from three voyages. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => signed(Math.round(all.reduce((a, q) => a + L.mean(q, f(q)), 0))); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. With average luck, the best plans earn ${sum(L.best)}. Hoping earns ${sum(L.brave)}. Being safe everywhere earns ${sum(L.scared)}.`;
  $('#list').innerHTML = `<tr><th>Danger</th><th>Chance × loss</th><th>You</th><th>Better</th></tr>${log.map(q => { const b = L.best(q.t); return `<tr class="sea"><td colspan="4">${q.t.sea}: ${signed(q.coins)}, purse ${q.t.purse}</td></tr>${q.t.dangers.map((d, i) => `<tr><td>${name(d)}</td><td>${d.p} in 10 × ${d.loss}</td><td>${q.idle ? 'none' : A.icon(q.plan[i])}</td><td>${b[i] === q.plan[i] && !q.idle ? 'the same' : A.icon(b[i])}</td></tr>`).join('')}`; }).join('')}`; $('#legend').innerHTML = L.DO.map(a => `<span>${A.icon(a)} ${HOW[a].toLowerCase()}</span>`).join(''); return total;
}
