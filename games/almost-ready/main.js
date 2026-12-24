import { GAME_ID, TURNS, TIME, HELPERS, PLACES, BOASTS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, y, t = 0, left, plan, fresh, got, busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], said = 0;
const say = x => { $('#say').textContent = x; }, used = () => plan.reduce((a, b) => a + b, 0), live = i => t < y.spots[i].due && left[i] > 0;
const F = flow({
  id: GAME_ID, sounds, next: 'The next feast', end: 'Let them in', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play(r) { pts = 0; lost = 0; done = false; y = games[r]; t = 0; left = L.start(y); plan = [0, 0, 0, 0]; got = [null, null, null, null]; fresh = [0, 0, 0, 0]; open(r ? SAY.ask2 : SAY.ask); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.white, A.C.gold),
  party(m, host) { const col = [A.C.white, A.C.gold, A.C.red, A.C.green]; burst({ host, count: 60 * m, ms: 4800, gravity: 0, drag: 1.600, make(i, W, H) { const k = i % 5, a = i * 2.39996, v = 90 + (i * 37) % 260; return { x: W * [0.2, 0.8, 0.5, 0.15, 0.85][k], y: H * [0.2, 0.25, 0.85, 0.7, 0.72][k], vx: Math.cos(a) * v, vy: Math.sin(a) * v, va: 2, z: 1, c: col[(i + k) % 4], wait: k * 0.55, i }; }, draw(g, b, s) { g.globalAlpha = Math.max(0, Math.min(1, 3 - s)) * 0.9; g.fillStyle = b.c; const r = 5 + (b.i % 4) * 2.5; g.beginPath(); g.moveTo(0, r); g.quadraticCurveTo(-r, 0, 0, -r); g.quadraticCurveTo(r, 0, 0, r); g.fill(); g.globalAlpha = 1; } }); }, reveal,
});
cover(A.hero); finds(sounds);

function open(text) { F.turn(); busy = false; plan = plan.map((h, i) => live(i) ? Math.min(h, left[i]) : 0); paint(); say(text); F.clock(TIME[F.round], go); }
function paint() {
  $('#stage').textContent = `${Math.min(TURNS, t + 1)}/${TURNS}`; $('#cash').textContent = signed(kept + pts); const free = HELPERS - used(); $('#free').innerHTML = Array.from({ length: HELPERS }, (_, i) => `<span class="${i < free ? '' : 'out'}">${A.helper(i)}</span>`).join('');
  $('#yard').innerHTML = y.spots.map((s, i) => { const o = L.open(s, left[i]), shut = t >= s.due, n = s.due - t, all = s.inner + s.outer; return `<div class="spot ${shut ? 'shut' : ''} ${left[i] ? '' : 'full'}"><button type="button" class="add" data-i="${i}" ${busy || !live(i) ? 'disabled' : ''} aria-label="${PLACES[i]}: ${o} of ${all} petals open, guests in ${n} turns, worth ${s.pay}, ${plan[i]} helpers. Add a helper">${A.spot(s, left[i], i, fresh[i])}<span class="tag"><b>${PLACES[i]}</b><i>${shut ? 'guests here' : `guests in ${n}`}</i></span><span class="pay">${shut ? `+${got[i]}` : s.pay}</span><span class="pace">${s.pace > 1 ? `${s.pace - 1}–${s.pace}` : '0–1'} a turn</span><span class="crew">${Array.from({ length: plan[i] }, (_, j) => A.helper(j)).join('')}</span></button>${plan[i] && !busy ? `<button type="button" class="less" data-i="${i}" aria-label="Take a helper from ${PLACES[i]}">−</button>` : ''}${shut ? `<svg class="feet" viewBox="-80 -30 160 60" aria-hidden="true">${A.feet(6)}</svg>` : ''}</div>`; }).join('');
  $$('#yard .add').forEach(b => { b.onclick = () => { const i = +b.dataset.i; if (busy) return; if (used() >= HELPERS || plan[i] >= left[i]) { sounds.full(); return say(used() >= HELPERS ? SAY.none : 'More hands than petals.'); } plan[i]++; sounds.add(); buzz(12); fresh = [0, 0, 0, 0]; say(''); paint(); $(`#yard .add[data-i="${i}"]`).focus({ preventScroll: true }); }; });
  $$('#yard .less').forEach(b => { b.onclick = () => { if (busy) return; plan[+b.dataset.i]--; sounds.less(); fresh = [0, 0, 0, 0]; say(''); paint(); }; }); $('#go').disabled = busy;
}
$('#go').onclick = () => go();
async function go() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); lost += L.loss(y, t, left, plan); const was = left; left = L.turn(y, t, left, plan); fresh = left.map((d, i) => was[i] - d); sounds.work(fresh.reduce((a, b) => a + b, 0)); buzz(15); const i = y.spots.findIndex(s => s.due === t + 1); t++; let text = '';
  if (i >= 0) { const v = L.earn(y.spots[i], left[i]), n = L.open(y.spots[i], left[i]); got[i] = v; pts += v; log.push({ r: y.round, i, n, v, pay: y.spots[i].pay }); n ? sounds.late() : sounds.ready(); text = fill(n ? SAY.late : SAY.full, { p: PLACES[i], v, n }); } else { const l = y.spots.map((_, j) => j).filter(j => live(j)); if (l.length) text = `${PLACES[l[said % l.length]]}: “${BOASTS[said++ % BOASTS.length]}”`; }
  paint(); say(text); if (!await F.wait(i >= 0 ? 1500 : 800)) return; if (t >= TURNS) return finish(); open(text);
}
function finish() { done = true; const m = L.stars(lost), from = kept; kept += pts; F.result({ stars: m, score: kept, from, show: signed, title: ENDS[m][0], line: `${signed(pts)} coins from four floors. ${ENDS[m][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), sum = f => signed(games.reduce((a, q) => a + L.run(q, f).coins, 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. Same teams, best plan: ${sum(L.best)}. Always helping the next guests: ${sum(L.HABITS.next)}. One helper for each: ${sum(L.HABITS.even)}. No help at all: ${sum(L.HABITS.none)}.`;
  $('#list').innerHTML = `<tr><th>Feast</th><th>Floor</th><th>Open petals</th><th>Coins</th></tr>${log.map(x => `<tr><td>${x.r ? 'Second' : 'First'}</td><td>${PLACES[x.i]}</td><td>${x.n || 'none'}</td><td>${x.v} of ${x.pay}</td></tr>`).join('')}`; return total;
}
