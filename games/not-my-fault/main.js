import { GAME_ID, CASES, DAYS, TIME, RIGHT, WRONG, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, lines, signed } from '../../shared/kit.js';

let games, k = 0, c, days = [], busy = false, touched = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const say = t => { $('#say').textContent = t; };
const F = flow({
  id: GAME_ID, sounds, next: 'Evening edition', end: 'Read the small print', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.ink, A.C.stamp),
  party(n, host) { burst({ host, count: 14 * n, ms: 4800, gravity: 90, drag: 0.7, make: (i, W, H) => ({ x: W * Math.random(), y: H + 40, vx: (Math.random() - 0.5) * 240, vy: -H * (0.6 + Math.random() * 0.5), va: (Math.random() - 0.5) * 4, z: 22 + i % 4 * 7, f: Math.random() * 6, wait: i * 0.08 }), draw(g, b, t) { const s = b.z, y = Math.cos(b.f + t * 4); g.scale(1, Math.max(0.12, Math.abs(y))); g.fillStyle = y > 0 ? '#f6f2e8' : '#cfc8b6'; g.strokeStyle = A.C.ink; g.lineWidth = 1.2; g.fillRect(-s * 0.7, -s, s * 1.4, s * 2); g.strokeRect(-s * 0.7, -s, s * 1.4, s * 2); g.fillStyle = A.C.ink; g.fillRect(-s * 0.55, -s * 0.85, s * 1.1, s * 0.25); g.fillStyle = A.C.grey; g.fillRect(-s * 0.55, -s * 0.45, s * 0.5, s * 0.6); for (let i = 0; i < 6; i++) g.fillRect(s * 0.05, -s * 0.45 + i * s * 0.2, s * 0.5, s * 0.06); for (let i = 0; i < 3; i++) g.fillRect(-s * 0.55, s * 0.3 + i * s * 0.2, s * 0.5, s * 0.06); } }); }, reveal,
});
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${A.defs}</svg>`); cover(A.hero); finds(sounds); $('#days').innerHTML = lines(DAYS, i => `<button type="button" aria-pressed="false" aria-label="Day ${i + 1}">${i + 1}</button>`); $$('#days button').forEach((b, i) => { b.onclick = () => mark(i + 1); });

const paper = judged => { const n = judged ? L.counts(c) : null; $('#news').innerHTML = c.troubles.map((t, i) => { const off = judged ? L.span(t).filter(d => t.who === 'us' || !t.letter || !n[i].includes(d)) : []; return `<li><h3>${t.text}</h3><p class="tags"><span>${A.icon(t.side ? 'side' : 'main')}${t.side ? 'side job' : 'main job'}</span><span>${A.icon(t.letter ? 'letter' : 'none')}${t.letter ? 'letter sent' : 'no letter'}</span>${judged ? `<b>${t.who === 'us' ? 'your fault' : !t.letter ? 'nobody was told' : off.length === t.long ? 'spare days' : off.length ? 'partly spare' : 'counts'}</b>` : ''}</p>${A.strip(t, off)}</li>`; }).join(''); };
function open(n) { F.turn(); k = n; c = games[F.round][n]; days = []; busy = false; touched = false; next = null; $('#stage').textContent = `Case ${n + 1}/${CASES}`; $('#head').textContent = c.head; $('#spare').textContent = c.spare === 1 ? '1 spare day' : `${c.spare} spare days`; $('#cash').textContent = signed(kept + pts); $('#notice').hidden = !F.round; $('#judge').innerHTML = A.bench(0); paper(); $('#days').className = ''; paint(); $('#go').textContent = 'Go to court'; $('#go').disabled = false; sounds.deal(); say(F.round && !n ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => court(false)); }
const paint = () => $$('#days button').forEach((b, i) => { const on = days.includes(i + 1); b.className = on ? 'on' : ''; b.setAttribute('aria-pressed', on); b.disabled = busy; });
function mark(d) { if (busy) return; touched = true; if (days.includes(d)) { days = days.filter(x => x !== d); sounds.clear(); } else { days.push(d); sounds.mark(days.length); } buzz(10); paint(); say(days.length ? `You ask for ${days.length} ${days.length === 1 ? 'day' : 'days'}.` : SAY.ask); }
$('#go').onclick = () => next ? next() : court(true);
async function court(hand) {
  if (busy) return; if (hand) touched = true; busy = true; F.turn(); F.timer.stop(); $('#go').disabled = true; paint(); const g = L.given(c), v = touched ? L.score(c, days) : 0, l = L.loss(c, days); sounds.judge(); if (!await F.wait(450)) return; $('#judge').innerHTML = A.bench(v > 0 && l < 9 ? 1 : l > 16 || v < 0 ? -1 : 0); paper(true);
  $('#days').className = 'judged'; $$('#days button').forEach((b, i) => { const d = i + 1, asked = days.includes(d), ok = g.includes(d); b.className = `${asked ? 'on' : ''} ${ok ? asked ? 'yes' : 'missed' : asked ? 'no' : ''}`; b.setAttribute('aria-label', `Day ${d}: ${ok ? asked ? 'given' : 'you could have asked' : asked ? 'not given' : 'not asked'}`); });
  const r = days.filter(d => g.includes(d)).length; say(!touched ? SAY.idle : !days.length ? SAY.none : v >= 0 ? fill(SAY.win, { n: r, m: g.length, c: v }) : fill(SAY.lose, { c: -v })); l < 9 ? sounds.good() : sounds.bad(); pts += v; lost += l; log.push({ c, days: [...days], v, l, touched, r: F.round }); $('#cash').textContent = signed(kept + pts); if (!await F.wait(600)) return; $('#go').disabled = false; $('#go').textContent = k < CASES - 1 ? 'Next case' : 'Go home'; next = () => { next = null; sounds.tap(); k < CASES - 1 ? open(k + 1) : finish(); }; F.clock(16, () => next?.());
}
function finish() { done = true; const n = L.stars(lost), from = kept; kept += pts; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(pts)} coins from five cases. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => signed(all.reduce((a, q) => a + L.score(q, f(q)), 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. The right days earn ${sum(L.given)}. Asking for every day of others’ trouble earns ${sum(L.blame)}. Looking at each trouble alone earns ${sum(L.alone)}.`;
  const show = l => [...l].sort((a, b) => a - b).join(', ') || 'none'; $('#list').innerHTML = `<tr><th>Case</th><th>You asked for</th><th>Given</th><th>Coins</th></tr>${log.map(q => `<tr><td>${q.c.head}</td><td>${show(q.days)}</td><td>${show(L.given(q.c))}</td><td>${signed(q.v)}</td></tr>`).join('')}`; return total;
}
