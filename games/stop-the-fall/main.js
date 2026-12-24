import { GAME_ID, SCENES, TIME, TICKET, EXTRA, KINDS, SCENE, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, k = 0, s, q, picks = [], touched = false, busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const words = (t, o) => t.replace(/\{(\w)\}/g, (_, c) => o[c]), say = t => { $('#say').textContent = t; };
const F = flow({
  id: GAME_ID, sounds, next: 'Reel two', end: 'Behind the camera', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star,
  speaker: m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.white}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${A.C.white}" stroke-width="2.500"/></svg>`,
  party(n, host) { burst({ host, count: 13 * n, ms: 4800, gravity: 260, drag: 0.5, make: (i, W, H) => ({ x: i % 2 ? -20 : W + 20, y: H * (0.2 + Math.random() * 0.5), vx: (i % 2 ? 1 : -1) * (260 + Math.random() * W * 0.5), vy: -220 - Math.random() * 160, a: Math.random() * 6, va: 6, z: 13 + i % 4 * 4, k: i % 3, wait: i * 0.09 }), draw(g, b) { const z = b.z; g.lineWidth = 2; g.strokeStyle = A.C.black; g.fillStyle = b.k ? A.C.white : A.C.light; g.beginPath(); if (b.k === 0) { g.ellipse(0, 0, z * 1.3, z * 0.4, 0, 0, 7); g.fill(); g.stroke(); g.fillRect(-z * 0.7, -z * 0.8, z * 1.4, z * 0.8); g.fillStyle = A.C.black; g.fillRect(-z * 0.7, -z * 0.35, z * 1.4, z * 0.25); } else if (b.k === 1) { for (let i = 0; i < 6; i++) { g.rotate(1.047); g.moveTo(z * 0.4, 0); g.arc(z * 0.55, 0, z * 0.4, 0, 7); } g.fill(); g.fillStyle = A.C.mid; g.beginPath(); g.arc(0, 0, z * 0.35, 0, 7); g.fill(); } else { g.rect(-z, -z * 0.6, z * 2, z * 1.2); g.fill(); g.stroke(); g.fillStyle = A.C.black; for (let i = -1; i < 2; i++) { g.fillRect(i * z * 0.6 - 2, -z * 0.5, 4, 4); g.fillRect(i * z * 0.6 - 2, z * 0.3, 4, 4); } } } }); }, reveal,
});
const cover = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, 178]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.hero(...b); }; cover(); addEventListener('resize', cover);

const show = (pose, x) => { $('#film').innerHTML = A.film(q.id, pose, x, picks); }, cash = v => { $('#cash').textContent = kept + pts + (v ?? 0); };
const pips = t => Array.from({ length: 10 }, (_, i) => `<i class="${i < t.stops * 10 ? 'full' : ''}"></i>`).join('');
function open(n) {
  F.turn(); k = n; s = games[F.round][n]; q = SCENE.find(t => t.id === s.id); picks = []; touched = false; busy = false; next = null; $('#name').textContent = q.name; $('#takes').textContent = s.takes; $('#harm').textContent = s.harm; $('#marks').innerHTML = Array.from({ length: s.takes }, () => '<i></i>').join(''); show('walk', 70);
  $('#cards').innerHTML = Object.keys(s.cards).map(c => `<li><button type="button" data-k="${c}" aria-pressed="false">${A.help(c)}<span class="nm"><span class="t">${q[c]}</span><span class="pips" role="img" aria-label="stops ${KINDS[c].stops * 10} of 10 falls">${pips(KINDS[c])}</span>${KINDS[c].fade < 1 ? `<small>${c === 'rule' ? 'forgotten more each take' : 'wears out slowly'}</small>` : ''}</span><b>${s.cards[c]}</b></button></li>`).join(''); $$('#cards button').forEach(b => { b.onclick = () => buy(b); }); $('#go').textContent = 'Action!'; $('#go').disabled = false; cash(); say(`${innerWidth < 820 ? `${q.name}. ` : ''}${F.round && !n ? SAY.ask2 : SAY.ask}`); F.clock(TIME[F.round], () => roll(false));
}
function buy(b) { if (busy) return; const c = b.dataset.k; touched = true; if (picks.includes(c)) { picks = picks.filter(t => t !== c); sounds.back(); } else { picks.push(c); sounds.buy(); buzz(12); } b.classList.toggle('on', picks.includes(c)); b.setAttribute('aria-pressed', picks.includes(c)); show('walk', 70); say(picks.length ? words(SAY.set, { p: L.price(s, picks) }) : SAY.none); }
$('#go').onclick = () => next ? next() : roll(true);
async function roll(hand) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); $('#go').disabled = true; let c = 0; const played = hand || touched, mine = L.ORDER.filter(t => picks.includes(t)), l = L.cost(s, mine) - L.cost(s, s.top);
  if (played) { const r = L.real(s, mine), step = Math.min(260, 1900 / s.takes); let v = EXTRA + TICKET * s.takes - L.price(s, mine), quick = false; sounds.roll(); for (let i = 0; i < s.takes; i++) { if (!quick) { show('walk', A.FALLX[q.id] - 70); const t = performance.now(); if (!await F.wait(step * 0.45)) return; quick = performance.now() - t < step * 0.3 && step > 80; } $$('#marks i')[i].className = r[i] ? 'bad' : 'ok'; if (r[i]) v -= s.harm; cash(Math.max(0, v)); show(r[i] ? 'fall' : 'stand', A.FALLX[q.id] + (r[i] ? 0 : 50)); if (!quick) { r[i] ? sounds.fall() : sounds.ok(i); if (!await F.wait(step * 0.55)) return; } } c = L.coins(s, mine); const f = r.filter(Boolean).length; say(words(f === 1 ? SAY.one : SAY.end, { f: f || 'No', n: s.takes, c })); l < 12 ? sounds.good() : sounds.bad(); lost += l; } else { say(SAY.idle); sounds.bad(); lost += Math.max(l, 40); }
  pts += c; log.push({ s, q, mine, c, l, played, r: F.round }); cash(); $('#go').disabled = false; $('#go').textContent = k < SCENES - 1 ? 'Next scene' : 'The End'; next = () => { next = null; sounds.tap(); k < SCENES - 1 ? open(k + 1) : finish(); }; F.clock(9, () => next?.());
}
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, title: ENDS[n][0], line: `${pts} coins from five scenes. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
const REAL = { away: ['Elimination', 'take the danger away'], swap: ['Substitution', 'use something less dangerous'], rail: ['Engineering controls', 'put something solid between'], rule: ['Administrative controls', 'signs, rules, training'], wear: ['Protective equipment', 'the last line'] };
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), avg = f => Math.round(all.reduce((a, t) => a + Math.max(0, EXTRA + TICKET * t.takes - L.cost(t, f(t))), 0)); $('#byline').textContent = `Team ${F.team} earned ${total} coins. The best help earns about ${avg(t => t.top)}. Only signs and padded clothes earn about ${avg(L.cheap)}.`;
  const by = r => L.ORDER.map(c => log.filter(t => t.r === r && t.mine.includes(c)).length), a = by(0), b = by(1), best = r => L.ORDER.map(c => games[r].filter(t => t.top.includes(c)).length), x = best(0), y = best(1);
  $('#list').innerHTML = `<tr><th>Kind of help, strongest first</th><th>You: reel 1, 2</th><th>Best: reel 1, 2</th></tr>${L.ORDER.map((c, i) => `<tr><td style="padding-left:${i * 0.7}em">${A.help(c)} <b>${REAL[c][0]}</b><br><small>${REAL[c][1]}</small></td><td>${a[i]}, ${b[i]}</td><td>${x[i]}, ${y[i]}</td></tr>`).join('')}`;
  const z = log.filter(t => t.played).sort((m, n) => n.l - m.l)[0]; $('#case').innerHTML = z ? `<b>${z.q.name}, ${z.s.takes} takes.</b> You: ${z.mine.map(c => z.q[c].toLowerCase()).join(' and ') || 'no help'}. Best: ${z.s.top.map(c => z.q[c].toLowerCase()).join(' and ') || 'no help'}.` : ''; return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
