import { GAME_ID, NIGHTS, TIME, RIDE, CHECK, TICKETS, BAND, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, t, n = 0, k, old = 0, give = 0, looked = false, busy = false, marks = [], kept = 0, pts = 0, lost = 0, done = true, log = [];
const say = x => { $('#say').textContent = x; }, has = i => give >> i & 1, names = m => BAND.filter((_, i) => m >> i & 1).map(b => b[1]).join(', ');
const F = flow({
  id: GAME_ID, sounds, next: 'Second movement', end: 'Final bow', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = [[], []]; }, play(r) { pts = 0; lost = 0; done = false; t = games[r]; n = 0; k = L.fresh(r); old = t.first; marks = []; open(r ? SAY.ask2 : SAY.ask); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.ink, A.C.red),
  party(m, host) { burst({ host, count: 16 * m, ms: 4800, gravity: 60, drag: 0.7, make: (i, W) => ({ x: W * Math.random(), y: -30, vx: (Math.random() - 0.5) * 70, vy: 60 + Math.random() * 90, va: 0, z: 0.8 + (i % 3) * 0.35, i, r: i % 6 === 0, wait: (i % 12) * 0.22 }), draw(g, b, s) { g.rotate(Math.sin(s * 2.4 + b.i) * 0.6 - (b.a ?? 0)); g.scale(b.z, b.z); if (b.i % 3) { g.fillStyle = A.C.paper; g.strokeStyle = A.C.ink; g.lineWidth = 1.500; g.fillRect(-13, -18, 26, 36); g.strokeRect(-13, -18, 26, 36); g.beginPath(); for (let j = 0; j < 5; j++) { g.moveTo(-9, -11 + j * 5); g.lineTo(9, -11 + j * 5); } g.lineWidth = 0.8; g.stroke(); } g.fillStyle = g.strokeStyle = b.r ? A.C.red : A.C.ink; g.beginPath(); g.ellipse(-3, 4, 6, 4.4, -0.35, 0, 7); g.fill(); g.lineWidth = 2; g.beginPath(); g.moveTo(3, 2); g.lineTo(3, -18); g.lineTo(10, -10); g.stroke(); } }); }, reveal,
});
cover(A.hero); finds(sounds);

const status = x => x === L.OLD ? ['old page', 'bad'] : x === 0 ? ['right', 'ok'] : [x === 1 ? '✓ last night' : `✓ ${x} nights ago`, 'maybe'];
function open(text) { F.turn(); give = 0; looked = false; busy = false; paint(); say(text); F.clock(TIME[F.round], play); }
function paint() {
  $('#stage').textContent = `${n + 1}/${NIGHTS}`; $('#cash').textContent = signed(kept + pts); $('#score').style.setProperty('--n', n);
  $('#score').innerHTML = BAND.map(([id, name], i) => { const [w, c] = has(i) ? ['new page', 'ok'] : status(k.a[i]), v = t.plays[n][i]; return `<button type="button" class="row ${c} ${has(i) ? 'give' : ''}" data-i="${i}" aria-pressed="${!!has(i)}" aria-label="${name}: ${w}. Tonight ${v ? `a wrong page costs ${v}` : 'silent'}" ${busy ? 'disabled' : ''}><span class="who">${A.tool(id)}<b>${name}</b><i>${w}</i></span><span class="bars">${A.stave()}${t.plays.map((p, m) => `<span class="${m === n ? 'now' : m < n ? 'past' : ''} ${marks[m]?.[i] === 'bad' ? 'x' : ''}">${A.bar(p[i], [3, 1, 4, 2][(i + m * 3) % 4], marks[m]?.[i] ?? '')}${p[i] ? `<em>${p[i]}</em>` : ''}</span>`).join('')}</span></button>`; }).join('');
  $$('#score .row').forEach((b, i) => { b.onclick = () => { if (busy) return; if (!has(i) && k.a[i] === 0) return say(`${BAND[i][1]} has the right page.`); give ^= 1 << i; has(i) ? sounds.give() : sounds.back(); buzz(12); say(has(i) ? `${BAND[i][1]} gets a new page. −${RIDE}.` : ''); paint(); $$('#score .row')[i].focus({ preventScroll: true }); }; });
  const c = L.count(give) * RIDE + (looked ? CHECK : 0); $('#spend').textContent = c; $('#look').disabled = busy || looked || !k.a.some(x => x && x !== L.OLD); $('#go').disabled = busy;
}
$('#look').onclick = () => { if (busy || looked) return; lost += L.look(t, n, k) - L.solve(t, n, k).v; looked = true; k = L.clean(t.round, L.learn(t.round, k, L.FULL, old)); give &= ~L.bits(k.a.map(x => x === 0)); sounds.look(); buzz(20); say(fill(SAY.look, { l: old ? `old is ${names(old)}` : SAY.sure })); paint(); };
$('#go').onclick = () => play();
async function play() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); lost += L.play(t, n, k, give) - L.solve(t, n, k, looked).v; old &= ~give; const see = L.bits(t.plays[n]), bad = old & see, c = L.pay(t, n, old), v = TICKETS - c - L.count(give) * RIDE - (looked ? CHECK : 0); pts += v; log[t.round].push({ v, bad, c }); marks[n] = t.plays[n].map((x, i) => x ? bad >> i & 1 ? 'bad' : 'ok' : ''); k = L.learn(t.round, L.send(t.round, k, give), see, old); give = 0; t.plays[n].forEach((x, i) => { if (x) sounds.note(i, !(bad >> i & 1)); }); if (bad) buzz(50); paint(); $('#score').classList.add('playing'); const text = bad ? fill(SAY.wrong, { l: names(bad), c }) : SAY.clean; say(`${text} ${signed(v)}.`); if (!await F.wait(1700)) return; $('#score').classList.remove('playing');
  if (n === NIGHTS - 1) { if (await F.wait(500)) finish(); return; } old = L.night(t, n, old); k = L.morning(t.round, k); n++; open(`Last night: ${text}`);
}
function finish() { done = true; const m = L.stars(lost), from = kept; kept += pts; F.result({ stars: m, score: kept, from, show: signed, title: ENDS[m][0], line: `${signed(pts)} coins from eight evenings. ${ENDS[m][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), sum = f => signed(games.reduce((a, q) => a + L.run(q, f).coins, 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. Same evenings, best messenger: ${sum(L.HABITS.best)}. New pages for everybody who plays: ${sum(L.HABITS.all)}. Only after somebody played wrong: ${sum(L.HABITS.after)}.`;
  $('#list').innerHTML = log.map((l, r) => l.length ? `<tr><th>${r ? 'Second' : 'First'} week</th>${l.map(x => `<td class="${x.bad ? 'x' : ''}">${x.bad ? '✗' : '♪'}<br>${signed(x.v)}</td>`).join('')}</tr>` : '').join(''); return total;
}
