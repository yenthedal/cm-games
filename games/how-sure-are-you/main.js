import { GAME_ID, HANDS, TIME, BIG, WHO, BETS, SUITS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let games, k = 0, h, open = [], suit = null, busy = false, touched = false, kept = 0, pts = 0, lost = 0, done = true, log = [], now = 0;
const words = (t, o) => t.replace(/\{(\w)\}/g, (_, c) => o[c]), say = t => { $('#say').textContent = t; }, signed = n => (n < 0 ? '−' : '') + Math.abs(n);
const F = flow({
  id: GAME_ID, sounds, next: 'The second table', end: 'Turn all the cards', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; deal(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star,
  speaker: m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.ink}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.red : A.C.ink}" stroke-width="2.500"/></svg>`,
  party(n, host) { const p = [new Path2D('M0 -11Q12 0 10 5Q7 10 1.500 5L4 11H-4L-1.500 5Q-7 10 -10 5Q-12 0 0 -11Z'), new Path2D('M0 11Q-13 1 -11 -5Q-8 -12 0 -5Q8 -12 11 -5Q13 1 0 11Z'), new Path2D('M0 -12Q4 -5 9 0Q4 5 0 12Q-4 5 -9 0Q-4 -5 0 -12Z'), new Path2D('M-1.500 2A5.200 5.200 0 1 1 -4.500 -4A5.200 5.200 0 1 1 4.500 -4A5.200 5.200 0 1 1 1.500 2L4 11H-4Z')]; burst({ host, count: 17 * n, ms: 4800, gravity: 130, drag: 0.5, make: (i, W, H) => ({ x: W / 2, y: H + 30, vx: (Math.random() - 0.5) * W * 1.1, vy: -H * (0.75 + Math.random() * 0.5), a: Math.random() * 6, va: 2 + Math.random() * 3, s: i % 4, f: Math.random() * 6, wait: i * 0.05 }), draw(g, b, t) { const c = Math.cos(b.f + t * 5); g.scale(Math.max(0.08, Math.abs(c)), 1); g.fillStyle = c > 0 ? A.C.ivory : A.C.red; g.strokeStyle = A.C.ink; g.lineWidth = 1.5; g.fillRect(-19, -27, 38, 54); g.strokeRect(-19, -27, 38, 54); if (c > 0) { g.scale(1.2, 1.2); g.fillStyle = b.s % 3 ? A.C.red : A.C.ink; g.fill(p[b.s]); } else { g.strokeStyle = A.C.ivory; g.strokeRect(-14, -22, 28, 44); } } }); }, reveal,
});
const cover = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, 178]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = A.hero(...b); }; cover(); addEventListener('resize', cover);

const dots = p => `<span class="dots" role="img" aria-label="right ${Math.round(p * 100) / 10} times in 10">${Array.from({ length: 10 }, (_, i) => `<i class="${i + 0.75 <= p * 10 ? 'y' : i + 0.25 < p * 10 ? 'half' : ''}"></i>`).join('')}</span>`;
function deal(n) {
  F.turn(); k = n; h = games[F.round][n]; open = L.free(h); suit = null; busy = false; touched = false; now = 0; $('#stage').textContent = `Card ${n + 1} of ${HANDS}`; $('#cash').textContent = signed(kept + pts); $('#card').innerHTML = A.card(null, h.big); $('#card').className = 'deal'; people(); $$('#suits button').forEach(b => { b.setAttribute('aria-pressed', 'false'); b.classList.remove('on'); }); const m = h.big ? BIG : 1; $('#bets').innerHTML = BETS.map(([t, a, b], i) => `<button type="button" class="bet" data-b="${i}"><b>${t}</b><span>right +${a * m}</span><span>wrong ${b ? '−' : ''}${b * m}</span></button>`).join(''); $$('.bet').forEach(b => { b.onclick = () => bet(+b.dataset.b); }); $('#go').hidden = true; $('#bets').hidden = false; $('#suits').hidden = false; sounds.deal(); say(h.big ? SAY.big : F.round && n < 2 ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], late);
}
function people() {
  $('#people').innerHTML = h.people.map((t, i) => { const w = WHO[t.who], on = open.includes(i); return `<li class="${on ? 'heard' : ''} ${t.echo !== undefined ? 'echo' : ''}"><button type="button" data-i="${i}" ${on ? 'disabled' : ''} aria-label="${w.name}${on ? ` says ${SUITS[t.says]}` : `, ask for ${t.price}`}">${A.who(t.who)}<b>${w.name.replace('The ', '')}</b>${t.echo !== undefined && on ? `<small>asked the ${WHO[h.people[t.echo].who].name.replace('The ', '')}</small>` : `${dots(w.p)}`}<span class="says">${on ? A.suit(t.says) : `Ask <b>${t.price}</b>`}</span></button></li>`; }).join(''); $$('#people button').forEach(b => { b.onclick = () => ask(+b.dataset.i); });
}
function ask(i) { if (busy || open.includes(i)) return; touched = true; now += L.askLoss(h, open, i); open.push(i); sounds.ask(open.length); buzz(12); people(); $$('#people li')[i].classList.add('new'); const t = h.people[i]; $('#cash').textContent = signed(kept + pts - L.spent(h, open)); say(`${WHO[t.who].name}: ${SUITS[t.says]}. −${t.price}`); }
$$('#suits button').forEach((b, i) => { b.innerHTML = A.suit(i); b.onclick = () => { if (busy) return; suit = i; touched = true; sounds.tap(); $$('#suits button').forEach((q, j) => { q.classList.toggle('on', i === j); q.setAttribute('aria-pressed', i === j); }); say(`${SUITS[i]}. How sure are you?`); }; });
const late = () => { if (suit !== null) bet(0); else close(null, null); };
function bet(b) { if (busy) return; if (suit === null) { say(SAY.pick); sounds.tap(); return; } sounds.bet(b); close(suit, b); }
async function close(s, b) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); const played = b !== null, c = played ? L.coins(h, open, s, b) : -L.spent(h, open), won = played && s === h.suit, gain = (h.big ? BIG : 1) * (won ? BETS[b]?.[1] : played ? BETS[b][2] : 0), l = now + (played ? L.betLoss(h, open, s, b) : Math.max(8, L.plan(h, open).v)); pts += c; lost += l; const ch = L.chances(h, open); log.push({ h, open: [...open], suit: s, bet: b, c, l, won, played, p: played ? ch[s] : 0, r: F.round });
  $$('.bet').forEach((q, i) => { q.classList.toggle('on', i === b); q.disabled = true; }); $('#card').className = 'flip'; if (!await F.wait(450)) return; $('#card').innerHTML = A.card(h.suit, h.big); won ? sounds.good() : sounds.bad(); if (won) buzz(20); say(played ? words(won ? SAY.win : gain ? SAY.lose : SAY.zero, { s: SUITS[h.suit], n: gain }) : words(SAY.idle, { s: SUITS[h.suit] })); $('#cash').textContent = signed(kept + pts); if (!await F.wait(650)) return; $('#bets').hidden = true; $('#go').hidden = false; $('#go').textContent = k < HANDS - 1 ? 'Next card' : 'Leave the table'; F.clock(8, on);
}
const on = () => { if ($('#go').hidden) return; $('#go').hidden = true; sounds.tap(); k < HANDS - 1 ? deal(k + 1) : finish(); }; $('#go').onclick = on;
function finish() { done = true; const n = log.some(q => q.r === F.round && q.played) ? L.stars(lost) : 1, from = kept; kept += pts; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(pts)} coins at this table. Stars count good sense, not luck. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => signed(all.reduce((a, q) => { const c = f(q); return a + L.coins(q, c.open, c.suit, c.bet); }, 0)); $('#byline').textContent = `Team ${F.team} has ${signed(total)} coins. The best play earns ${sum(L.best)} with these cards. Counting every voice earns ${sum(L.votes)}. Always swearing earns ${sum(L.swear)}.`;
  $('#list').innerHTML = `<tr><th>Your word</th><th>Said</th><th>Right</th><th>Worth it from</th></tr>${BETS.map(([t], i) => { const l = log.filter(q => q.bet === i); return `<tr><td>${t}</td><td>${l.length}</td><td>${l.filter(q => q.won).length}</td><td>${['any', 'over 4 in 10', 'over 6 in 10', 'over 8 in 10'][i]}</td></tr>`; }).join('')}`;
  const z = log.filter(q => q.played).sort((a, b) => b.l - a.l)[0]; if (z) { const b = L.best(z.h), e = z.h.people.filter((t, i) => t.echo !== undefined && z.open.includes(i)).length, asked = b.open.filter(i => !z.h.people[i].free).map(i => WHO[z.h.people[i].who].name.replace('The', 'the')); $('#case').innerHTML = `<b>One to remember:</b> you said “${BETS[z.bet][0]}” when the chance was about ${Math.round(z.p * 10)} in 10${z.h.big ? ', on a big card' : ''}. ${e ? `${e === 1 ? 'One voice was' : `${e} voices were`} only an echo. ` : ''}${asked.length ? `Better: ask ${asked.join(' and ')} first.` : `Better: “${BETS[b.bet][0]}”, and ask nobody.`}`; } else $('#case').textContent = '';
  return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
