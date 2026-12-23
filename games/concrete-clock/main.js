import { GAME_ID, ROUNDS, DRIVE, TRUCKS, EVENTS, SAY, ENDS, STEP } from './data.js';
import * as L from './logic.js';
import { makeWorld } from './pixels.js';
import { sounds } from './sounds.js';
import { $, $$, go, pause, buzz, calm, countUp, hostSkip, load, save } from '../../shared/shell.js';
import { mmss } from '../../shared/timer.js';
import { muteButton } from '../../shared/sound.js';
import { burst } from '../../shared/celebrate.js';
import { mountCode } from '../../shared/reveal.js';

const world = makeWorld($('#world')), bays = $('#bays');
let mornings, s = null, done = [null, null], team = '', seed = 1, runId = 0, frame = 0, clock = 0, owed = 0, running = false, mood = '', quiet = 0, beat = 0, shown = '', halfSaid = false;

/* ---------- the picture: 12 frames a second, like an old console ---------- */
const size = () => { world.layout(s?.m ?? { cols: 6, rows: 4 }, innerWidth, innerHeight); place(); draw(); };
const draw = () => world.draw(s, calm() ? 0 : frame, { mood, frac: s ? Math.min(0.99, s.t / s.m.seconds) : 0.1 });
addEventListener('resize', size);
setInterval(() => { frame++; if (document.body.dataset.on !== 'reveal') draw(); }, 83);
function place() { $$('button', bays).forEach((b, i) => { const q = world.css(i); for (const k in q) b.style[k] = q[k] + 'px'; }); }
$('main').addEventListener('pointerdown', e => { if (e.target.closest('button, input, a, .sign, .board')) return; const hit = world.poke(e.clientX, e.clientY, s); if (hit) { sounds[hit === 'sun' ? 'sunFx' : hit](); if (hit === 'dog') radio('That is Bolt. He does not work here.'); } });

/* ---------- talking ---------- */
function radio(t, hot = false) { const r = $('#radio'); r.textContent = t; r.classList.toggle('hot', hot); quiet = clock + (hot ? 5 : 3); }
function pop(bay, text, bad) { const q = world.css(bay), d = document.createElement('div'); d.className = 'pop' + (bad ? ' bad' : ''); d.textContent = text; d.style.left = q.left + q.width / 2 + 'px'; d.style.top = q.top + q.height / 2 + 'px'; $('.play').append(d); setTimeout(() => d.remove(), 900); }
function hud() {
  const p = L.score(s).points, left = Math.ceil(s.m.seconds - s.t), key = [p, left, L.free(s), s.flags.join()].join('|'); if (key === shown) return; shown = key;
  $('#points').textContent = p; $('#time').textContent = mmss(left); $('#clockbox').classList.toggle('last', left <= 30);
  $('#left').innerHTML = Array.from({ length: TRUCKS }, (_, i) => `<i class="${i < L.free(s) ? '' : 'out'}"></i>`).join(''); $('#call').setAttribute('aria-label', `Call a truck. ${L.free(s)} of ${TRUCKS} at the plant`);
  $$('button', bays).forEach((b, i) => { const n = s.flags.indexOf(i), y = s.bays[i]; b.setAttribute('aria-label', `Square ${i + 1}, ${y ? (y.age > 40 ? 'filled and dry' : 'filled and wet') : s.job?.bay === i ? 'being filled' : n >= 0 ? `flag ${n + 1}` : 'empty'}`); b.disabled = !!y; });
}

/* ---------- playing ---------- */
$('#call').addEventListener('click', () => { if (!running) return; if (!L.canCall(s)) { sounds.no(); if (!L.free(s)) radio(SAY.empty); return; } s = L.call(s); sounds.call(); buzz(12); $('#call').classList.remove('nudge'); hud(); });
function tapBay(i) { if (!running) return; const was = s.flags.length; s = L.flag(s, i); if (s.flags.length === was) { sounds.no(); return; } (s.flags.length > was ? sounds.flag : sounds.unflag)(); buzz(8); hud(); draw(); }
function show(list) {
  for (const e of list) {
    if (e.type === 'arrive') { sounds.arrive(); if (!s.flags.length && !s.job) radio(SAY.noflag, true); }
    if (e.type === 'fill') sounds.fill();
    if (e.type === 'filled') { sounds.filled(); buzz(15); pop(e.bay, '+10'); const n = s.bays.filter(Boolean).length; if (!halfSaid && n * 2 >= s.bays.length) { halfSaid = true; radio(SAY.half); } if (n === s.bays.length - 1) radio(SAY.last); }
    if (e.type === 'crack') { sounds.crack(); buzz([40, 30, 40]); if (!calm()) world.fx.shake = 5; pop(e.bay, `-${4 * e.with.length}`, true); radio(SAY.crack, true); }
    if (e.type === 'waste') { sounds.waste(); buzz([80, 40, 80]); radio(SAY.waste + ' Minus 10.', true); }
  }
}
function tick(dt) {
  if (!running) return; owed += dt; let steps = 0;
  while (owed >= STEP && running && steps++ < 40) {
    owed -= STEP; const from = s.t, r = L.step(s); s = r.s; clock = s.t; show(r.happened);
    for (const n of L.news(s.m, from, s.t)) { const e = EVENTS[n.kind]; radio(e[n.when], n.when !== 'end'); sounds[n.when === 'soon' ? 'soon' : n.when === 'now' ? n.kind : 'end'](); }
    const idle = !s.job && !L.active(s.m, 'tea', s.t) && s.calls > 0 && !s.trucks.some(k => k.state === 'gate'); wait = idle ? wait + STEP : 0; if (wait === 4) radio(SAY.wait); mood = wait >= 4 ? 'dance' : '';
    if (Number.isInteger(s.t * (s.m.seconds - s.t < 30 ? 4 : 2)) && !s.over) sounds.beat(beat++, L.active(s.m, 'wedding', s.t) ? 'wedding' : mood);
    if (Number.isInteger(s.t) && s.m.seconds - s.t <= 10) sounds.tick();
    if (s.over) finish();
  }
  if (running) { if (clock > quiet && !s.over) { const m = s.m, d = Math.round(DRIVE * (L.active(m, 'wedding', s.t) ? 2 : 1)), t = `The drive takes about ${d} seconds now. ${s.job ? `This square: ${Math.ceil(s.job.left)} to go.` : 'The crew is free.'}`, r = $('#radio'); if (r.textContent !== t) { r.textContent = t; r.classList.remove('hot'); } } hud(); }
}
let wait = 0, last = Date.now();
setInterval(() => { const now = Date.now(), dt = Math.min(5, (now - last) / 1000); last = now; tick(dt); }, 60);

async function startRound(round) {
  ++runId; s = L.newRound(mornings[round]); owed = 0; mood = ''; wait = 0; clock = 0; beat = 0; halfSaid = false; shown = ''; Object.assign(world.fx, { dog: null, paws: [], shake: 0 });
  bays.innerHTML = s.bays.map(() => '<button type="button"></button>').join(''); $$('button', bays).forEach((b, i) => b.addEventListener('click', () => tapBay(i)));
  go('play'); size(); hud(); radio(round ? 'Next floor up. Smaller floor, less time, and the forecast says “sun”.' : SAY.start, true); $('#call').classList.add('nudge'); last = Date.now(); running = true;
}
async function finish() {
  running = false; const me = runId, round = s.m.round; done[round] = s; hud(); $('#call').classList.remove('nudge'); mood = 'dance'; await pause(1100); if (me !== runId) return; result(round);
}
const STAR = on => `<svg viewBox="0 0 11 11" shape-rendering="crispEdges"><path fill="${on ? '#ffc400' : '#3b2a3f'}" d="M5 0h1v1h1v3h4v1h-1v1H9v1H8v1h1v3H8v-1H7V9H4v1H3v1H2V8h1V7H2V6H1V5H0V4h4V1h1z"/></svg>`;
async function result(round) {
  const me = ++runId, r = L.score(s), n = L.stars(r.points, s.m), end = ENDS[n]; go('result'); mood = n > 1 ? 'dance' : '';
  $('#rtitle').textContent = end[0]; $('#rline').textContent = end[1]; $('#rfacts').textContent = `${r.filled} of ${s.bays.length} squares. ${r.cracks} ${r.cracks === 1 ? 'crack' : 'cracks'}. ${r.wasted} ${r.wasted === 1 ? 'load' : 'loads'} gone hard.`;
  $('#on').textContent = round ? 'How the trucks ran' : 'Next floor'; $('#on').onclick = () => (round ? reveal() : startRound(1)); $('#stars').setAttribute('aria-label', `${n} of 3 stars`); $('#stars').innerHTML = [0, 1, 2].map(() => `<i>${STAR(false)}</i>`).join('');
  countUp($('#rpoints'), r.points, { ms: 1200 }); if (n > 1) { sounds.win(n); burst({ host: $('#party'), count: n * 45, ms: 4500, gravity: 300, make: (i, W, H) => ({ x: Math.random() * W, y: -20 - Math.random() * H * 0.7, vx: (Math.random() - 0.5) * 60, vy: 60, va: 0, a: 0, c: ['#ffc400', '#e8702a', '#fff1cf', '#a9a8a6'][i % 4] }), draw: (g, b) => { g.fillStyle = b.c; g.fillRect(0, 0, 12, 12); } }); }
  for (let i = 0; i < n; i++) { await pause(380, { skip: false }); if (me !== runId) return; const q = $$('#stars i')[i]; q.innerHTML = STAR(true); q.className = 'in'; sounds.star(i); buzz(20); }
}

/* ---------- the reveal ---------- */
function chart(run, title) {
  const X = 340 / run.m.seconds, rows = run.log, H = Math.max(rows.length, run.bays.length) * 6 + 2, b = (x0, x1, y, f) => x1 > x0 ? `<rect x="${(x0 * X).toFixed(1)}" y="${y}" width="${((x1 - x0) * X).toFixed(1)}" height="4" fill="${f}"/>` : '', r = L.score(run);
  const bars = rows.map((l, i) => { const y = i * 6 + 1, t = run.t, end = l.fill ?? l.wasted ?? t, arr = Math.min(l.arrived ?? end, end); return b(l.called, arr, y, '#e8702a') + b(arr, end, y, 'url(#wait)') + (l.fill ? b(l.fill, l.done ?? t, y, '#a9a8a6') : '') + (l.wasted ? `<rect x="${(end * X).toFixed(1)}" y="${y - 1}" width="6" height="6" fill="#ffc400"/><path d="M${(end * X + 1).toFixed(1)} ${y}l4 4m0 -4l-4 4" stroke="#1d1a26" stroke-width="1.4"/>` : ''); }).join('');
  const ev = run.m.events.filter(e => e.at < run.t).map(e => `<rect x="${(e.at * X).toFixed(1)}" y="0" width="${((e.to - e.at) * X).toFixed(1)}" height="${H + 9}" fill="#1d1a26" opacity=".55"/><text x="${((e.at + e.to) / 2 * X).toFixed(1)}" y="${H + 7}" text-anchor="middle" font-size="8" fill="#fff1cf">${{ wedding: 'wedding', tea: 'tea', sun: 'sun' }[e.kind]}</text>`).join('');
  return `<div class="chart"><h4>${title}: ${r.points}</h4><svg viewBox="0 0 340 ${H + 10}" shape-rendering="crispEdges" role="img" aria-label="${title}. One line for each truck, from call to floor"><defs><pattern id="wait" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="2" height="4" fill="#fff1cf"/></pattern></defs>${ev}${bars}</svg><p>${r.filled} squares, ${r.cracks} cracks, ${r.wasted} hard loads. The crew waited ${mmss(Math.round(r.idle))}.</p></div>`;
}
function reveal() {
  ++runId; running = false; const runs = mornings.map((m, i) => done[i] ?? L.newRound(m)), total = runs.reduce((a, r) => a + L.score(r).points, 0), tops = mornings.map(L.best), top = tops.reduce((a, r) => a + L.score(r).points, 0);
  $('#byline').textContent = `Team ${team} scored ${total}. A well-timed morning scores ${top}${total >= top ? ', and you matched it' : ''}.`;
  $('#charts').innerHTML = [0, 1].map(i => chart(runs[i], `Your floor ${i + 1}`) + chart(tops[i], `Well timed ${i + 1}`)).join('');
  mountCode($('#code'), { game: GAME_ID, team, seed, score: total }); go('reveal'); sounds.end();
}
$('#begin').addEventListener('submit', e => { e.preventDefault(); team = ($('#team').value.trim() || 'TEAM').toUpperCase(); seed = Math.min(99, Math.max(1, parseInt($('#seed').value, 10) || 1)); save('cm-team', team); mornings = ROUNDS.map((_, i) => L.makeMorning(seed, i)); done = [null, null]; startRound(0); });
$('#again').addEventListener('click', () => { ++runId; s = null; mood = ''; go('start'); size(); });
hostSkip($('#host'), () => { if (!mornings) return; if (running) done[s.m.round] = s; reveal(); });
muteButton($('#mute'), m => `<svg viewBox="0 0 12 12" width="28" shape-rendering="crispEdges"><path fill="#1d1a26" d="M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5z"/><path fill="#1d1a26" d="${m ? 'M7 4h1v1H7zM8 5h2v2H8zM10 4h1v1h-1zM7 7h1v1H7zM10 7h1v1h-1z' : 'M7 5h1v2H7zM9 3h1v6H9z'}"/></svg>`);
$('#team').value = load('cm-team') ?? '';
size(); document.fonts?.ready.then(draw);
// Lets the test scripts read the morning and play it.
globalThis.concreteClock = () => s;
