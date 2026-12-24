import { GAME_ID, JOBS, DAYS, ACCIDENT, TIMES, WEDDINGS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

const PURSE = 150; let games, k = 0, w, plan, sel = null, moves = 0, busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const words = (t, o) => t.replace(/\{(\w)\}/g, (_, q) => o[q]), say = t => { $('#say').textContent = t; }, name = j => JOBS[j].name, low = j => name(j).toLowerCase(), worth = c => Math.max(0, PURSE - c), on = d => plan.indexOf(d);
const F = flow({
  id: GAME_ID, sounds, next: 'Two more weddings', end: 'Who had a reason?', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.lotus,
  speaker: m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.rice}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${A.C.rice}" stroke-width="3" stroke-dasharray=".1 3.500" stroke-linecap="round"/></svg>`,
  party(n, host) { burst({ host, count: 60 * n, ms: 4800, gravity: 90, drag: 1.1, make: (i, W, H) => ({ x: (i % 2) * W, y: H * (0.25 + Math.random() * 0.5), vx: (i % 2 ? -1 : 1) * (120 + Math.random() * W * 0.7), vy: -60 - Math.random() * 260, z: 4 + Math.random() * 10, wait: (i % 6) * 0.35, c: [A.C.pink, A.C.sun, A.C.sky, A.C.leaf, A.C.orange, A.C.rice][i % 6], p: i % 3 }), draw(q, b, t) { q.fillStyle = b.c; if (b.p) { q.globalAlpha = Math.max(0, 0.8 - t * 0.22); for (let i = 0; i < 7; i++) { q.beginPath(); q.arc(Math.cos(i * 2.1) * b.z * (0.4 + t * 0.7), Math.sin(i * 3.3) * b.z * (0.4 + t * 0.7), b.z * 0.22, 0, 7); q.fill(); } } else for (let i = 0; i < 6; i++) { q.beginPath(); q.arc(Math.cos(i * 1.047) * b.z * 0.6, Math.sin(i * 1.047) * b.z * 0.6, b.z * 0.42, 0, 7); q.fill(); } } }); }, reveal,
});
const cover = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, 168]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.hero(...b); }; cover(); addEventListener('resize', cover);
$('#days').innerHTML = Array.from({ length: DAYS }, (_, d) => `<button type="button" class="day" data-d="${d}"><svg viewBox="-46 -46 92 92" aria-hidden="true"></svg><span class="no">Day ${d + 1}</span><b class="cost"></b></button>`).join(''); $$('.day').forEach(b => { b.onclick = () => tap(+b.dataset.d); });

const link = (l, i, extra = '') => `<li data-i="${i}">${extra}<p><b>${name(l.a)}</b> before <b>${low(l.b)}</b><span>${l.who}: ${l.why}</span></p></li>`;
function open(n) { F.turn(); k = n; w = games[F.round][n]; plan = JOBS.map((_, j) => (j * 3 + 2) % DAYS); sel = null; moves = 0; busy = false; next = null; $('#stage').textContent = WEDDINGS[F.round * 2 + n]; $('#links').innerHTML = w.links.map((l, i) => link(l, i, '<i></i>')).join(''); draw(); say(SAY.ask); $('#go').textContent = 'Let them start'; F.clock(TIMES[F.round], () => run(true)); }
function draw(upto = -1) {
  $$('.day').forEach((b, d) => { const j = on(d), show = sel === null ? j : sel, c = w.price[show][d], cheap = sel !== null && c === Math.min(...w.price[sel]); $('svg', b).innerHTML = `${A.plate(d, sel === j)}${A.job(JOBS[j].id)}`; $('.cost', b).textContent = c; b.classList.toggle('sel', sel === j); b.classList.toggle('ask', sel !== null && sel !== j); b.classList.toggle('low', cheap); b.classList.toggle('went', d <= upto); b.setAttribute('aria-label', `Day ${d + 1}: ${name(j)}, ${w.price[j][d]}`); });
  $('#cash').textContent = L.price(w, plan); $$('#links li').forEach((e, i) => { const l = w.links[i], ok = !L.broken(l, plan); e.classList.toggle('broke', !ok); e.classList.toggle('hot', sel === l.a || sel === l.b); $('i', e).innerHTML = A.mark(ok); $('i', e).setAttribute('aria-label', ok ? 'yes' : 'no'); });
}
function tap(d) { if (busy) return; const j = on(d); buzz(10); if (sel === null) { sel = j; sounds.pick(); draw(); return say(words(SAY.day, { j: name(j) })); } if (sel !== j) { plan[j] = plan[sel]; plan[sel] = d; moves++; sounds.put(); say(words(SAY.put, { j: name(sel), d: d + 1, c: w.price[sel][d] })); } else { sounds.tap(); say(SAY.ask); } sel = null; draw(); const e = $$('.day')[d]; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); }
$('#go').onclick = () => next ? next() : run(false);
async function run(late) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); sel = null; const lazy = late && !moves, bad = L.accidents(w, plan), cost = L.cost(w, plan), got = lazy ? 0 : worth(cost); $('#go').disabled = true; draw(); let shown = L.price(w, plan);
  for (let d = 0; d < DAYS; d++) { if (!await F.wait(170, { skip: false })) return; draw(d); $('#cash').textContent = shown; sounds.day(d); const hit = bad.filter(l => plan[l.b] === d); if (hit.length) { shown += ACCIDENT * hit.length; $('#cash').textContent = shown; $$('.day')[d].classList.add('oops'); sounds.oops(); buzz([30, 30, 60]); const l = hit[0]; say(words(l.gap && plan[l.b] > plan[l.a] ? SAY.dry : SAY.bad, { b: name(l.b), w: l.why, c: ACCIDENT * hit.length })); if (!await F.wait(1500)) return; $$('.day')[d].classList.remove('oops'); } }
  const n = w.links.filter(l => !l.real && L.broken(l, plan)).length; pts += got; lost += lazy ? 99 : cost - w.top.cost; log.push({ w, plan: [...plan], cost, got }); sounds.done(); say(`${lazy ? SAY.late : bad.length ? `${bad.length} ${bad.length > 1 ? 'accidents' : 'accident'}.` : SAY.fine}${n && !lazy ? ` ${words(SAY.cry, { n, h: n > 1 ? 'customs' : 'custom' })}` : ''} ${got} saved.`); $('#go').disabled = false; $('#go').textContent = k ? 'Eat some sweets' : 'Next wedding'; next = () => { next = null; sounds.tap(); k ? finish() : open(1); }; F.clock(12, () => next?.());
}
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, title: ENDS[n][0], line: `${pts} saved from two purses of ${PURSE}. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  $('#go').disabled = false; const total = kept + (done ? 0 : pts), all = games.flat(), best = all.reduce((a, q) => a + worth(q.top.cost), 0), meek = all.reduce((a, q) => a + worth(L.best(q, () => true).cost), 0); $('#byline').textContent = `Team ${F.team} saved ${total} from four purses. The best plans save ${best}. Obeying everybody saves ${meek}.`;
  const z = log.length ? log.reduce((a, b) => b.cost - b.w.top.cost > a.cost - a.w.top.cost ? b : a) : { w: all[0], plan: null }, q = z.w, row = (p, t, c) => `<tr><th>${t}</th>${Array.from({ length: DAYS }, (_, d) => { const j = p.indexOf(d); return `<td><svg viewBox="-30 -30 60 60" role="img" aria-label="${name(j)}">${A.job(JOBS[j].id)}</svg>${q.price[j][d]}</td>`; }).join('')}<td class="sum">${c}</td></tr>`;
  $('#plans').innerHTML = `<tr><td></td>${Array.from({ length: DAYS }, (_, d) => `<td>${d + 1}</td>`).join('')}<td class="sum">Cost</td></tr>${z.plan ? row(z.plan, 'Yours', z.cost) : ''}${row(q.top.plan, 'Best', q.top.cost)}`; const li = r => q.links.filter(l => l.real === r).map((l, i) => link(l, i)).join(''); $('#real').innerHTML = li(true); $('#habit').innerHTML = li(false); return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
