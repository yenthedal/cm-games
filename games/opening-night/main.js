import { JOBS, ROUNDS, DUE, STOPS, GAME_ID, SEED, LATER_STOP_SECONDS } from './data.js';
import * as L from './logic.js';
import { makeScene } from './scene.js';
import { sounds } from './sounds.js';
import { $, $$, go, pause, buzz, calm, countUp, hostSkip, load, save } from '../../shared/shell.js';
import { createTimer, mmss } from '../../shared/timer.js';
import { muteButton } from '../../shared/sound.js';
import { burst } from '../../shared/celebrate.js';
import { mountCode } from '../../shared/reveal.js';

const DAYS = 18, rs = n => `₹${n}k`, byId = Object.fromEntries(JOBS.map(j => [j.id, j]));
const scene = makeScene($('#scene'), sounds);
let s = L.newRound(0), finished = [null, null], team = load('cm-team') || '', busy = false, timeUp = false, run = 0, shown = 0, day = 0;

const timer = createTimer({ seconds: 300,
  onTick(sec) {
    $('#time').textContent = mmss(sec);
    const last = sec <= 30 && sec > 0;
    $('#clock').classList.toggle('hurryup', last);
    if (last && sec !== shown && sec % 2 === 0) sounds.heart();
    shown = sec;
  },
  onEnd() { timeUp = true; if (!busy) lock(); } });

/* ---------- the plan ---------- */
$('#ruler').innerHTML = Array.from({ length: DAYS / 2 + 1 }, (_, i) => `<span class="${i * 2 === DUE ? 'due' : ''}" style="left:${i * 2 / DAYS * 100}%">${i * 2}</span>`).join('');
$('#jobs').innerHTML = JOBS.map((j, i) => `<li class="job-row" data-id="${j.id}">
  <div class="lane"><p><b>${j.name}</b> <span>${j.after.length ? 'after ' + j.after.map(a => byId[a].short).join(', ') : 'can start now'}</span></p>
  <div class="track"><div class="ghost"></div><div class="bar" style="--tone:${['#b5432e', '#cf9a35', '#4f7a3a', '#8a5a3c'][i % 4]}"><em></em></div></div></div>
  ${j.max ? `<button type="button" class="back" aria-label="Take back a day on ${j.name}"><b></b></button><button type="button" class="tag" aria-label="Pay ₹${j.cost}k to save a day on ${j.name}"><small>1 day</small><b>${rs(j.cost)}</b></button>` : '<span class="fixed">no rush possible</span>'}
</li>`).join('');

function render() {
  const plan = L.schedule(s.saved, s.extra), b = L.bill(s.saved, s.extra);
  for (const j of JOBS) {
    const row = $(`[data-id="${j.id}"]`), p = plan[j.id], bar = $('.bar', row), n = s.saved[j.id], done = p.finish <= day;
    bar.style.left = `${p.start / DAYS * 100}%`; bar.style.width = `${(p.finish - p.start) / DAYS * 100}%`;
    const g = $('.ghost', row); g.style.left = `${p.finish / DAYS * 100}%`; g.style.width = `${n / DAYS * 100}%`;
    $('em', bar).textContent = done ? 'done' : `${p.finish - p.start}d`;
    row.classList.toggle('done', done);
    if (!j.max) continue;
    const tag = $('.tag', row), back = $('.back', row);
    tag.disabled = !L.canBuy(s, j.id); back.disabled = !L.canUndo(s, j.id);
    $('small', tag).textContent = done ? 'over' : n >= j.max ? 'no more' : tag.disabled ? 'too late' : '1 day';
    $('b', back).textContent = n ? `−${n}` : '';
  }
  $$('#ruler .now').forEach(e => e.remove());
  $('#jobs').style.setProperty('--now', day / DAYS);
  if ($('#opens').textContent !== String(b.opens)) { $('#opens').textContent = b.opens; pop($('.leaf')); }
  $('#late').textContent = b.opens > DUE ? `${b.opens - DUE} late` : 'on time';
  $('.leaf').classList.toggle('islate', b.opens > DUE);
  $('#total').textContent = rs(b.total);
  $('#parts').textContent = `speed ${b.speed} + rent ${b.rent} + late ${b.late}`;
  $('#go').textContent = s.stop < 2 ? `Lock it in. Go to day ${STOPS[s.stop + 1]}` : 'Lock it in. Open the café';
  $('#round').textContent = `round ${s.round + 1}`;
}
const pop = el => { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };

function coins(from, to, n) {
  if (calm()) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i'); c.className = 'coin'; $('#fly').append(c);
    const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2;
    c.animate([{ transform: `translate(${x0}px,${y0}px) rotate(0)` }, { transform: `translate(${(x0 + x1) / 2 + (i - 1) * 16}px,${Math.min(y0, y1) - 40}px) rotate(200deg)`, offset: 0.5 }, { transform: `translate(${x1}px,${y1}px) rotate(420deg) scale(.6)` }],
      { duration: 340, delay: i * 45, easing: 'ease-in', fill: 'both' }).onfinish = () => c.remove();
  }
}
$('#jobs').addEventListener('click', e => {
  const btn = e.target.closest('button'), row = e.target.closest('.job-row');
  if (!btn || busy) return;
  const id = row.dataset.id, add = btn.classList.contains('tag');
  const next = add ? L.buy(s, id) : L.undo(s, id);
  if (next === s) return;
  s = next; buzz(12);
  if (add) { sounds.buy(); coins($('.bill'), $('.bar', row), 3); scene.hurry(); } else { sounds.undo(); coins($('.bar', row), $('.bill'), 3); }
  pop(row); pop($('.bill')); render();
});
const news = (t, cls = '') => { const n = $('#news'); n.className = 'news ' + cls; n.textContent = t; pop(n); };

/* ---------- a round ---------- */
async function startRound(round) {
  const me = ++run;
  $$('#stage canvas').forEach(c => c.remove());
  s = L.newRound(round); day = 0; busy = true; timeUp = false;
  go('play'); scene.reset(); scene.shutter(false); scene.setDay(0, s.saved, s.extra); render();
  timer.set(ROUNDS[round].seconds); $('#time').textContent = mmss(ROUNDS[round].seconds);
  news(round ? 'Same café, same prices. Different luck.' : 'Tap a price tag to save a day on that job.');
  sounds.shutter(); sounds.street(); requestAnimationFrame(() => scene.shutter(true)); await pause(700);
  if (me !== run) return;
  busy = false; timer.start();
}
async function passTo(target, me) {
  while (day < target) {
    sounds.tick(); await scene.passDay(target - day > 5 ? 260 : 420);
    if (me !== run) return false;
    day++; scene.setDay(day, s.saved, s.extra); render();
  }
  return true;
}
async function lock() {
  if (busy) return;
  busy = true; timer.stop(); $('#side').classList.add('busy'); sounds.tap(); buzz(20);
  const me = run, res = L.confirm(s);
  if (res.state.done) {
    s = res.state; render();
    const ok = await passTo(L.bill(s.saved, s.extra).opens, me);
    $('#side').classList.remove('busy');
    if (ok) finishRound(me);
    return;
  }
  const ok = await passTo(L.today(res.state), me);
  if (!ok) { $('#side').classList.remove('busy'); return; }
  s = res.state; const q = res.surprise;
  if (q) {
    news(q.text, 'bad'); sounds[q.act](); buzz([30, 40, 30]); await scene.act(q.act);
    if (me !== run) return;
    if (q.lucky) { news(`${q.text} Lucky! Already done.`, 'good'); sounds.lucky(); await scene.act('lucky'); }
    else news(`${q.text} ${byId[q.job].name} takes ${q.days} more days.`, 'bad');
    if (me !== run) return;
  }
  scene.setDay(day, s.saved, s.extra); render();
  $('#side').classList.remove('busy'); busy = false;
  if (timeUp || timer.remaining() <= 0) { timeUp = false; timer.set(LATER_STOP_SECONDS); }
  timer.start();
}
$('#go').addEventListener('click', lock);

const LINES = {
  3: ['Full house!', 'The queue has reached the tailor. The landlady has asked for a table, and a discount.'],
  2: ['A busy night', 'Good crowd. Someone has already asked for the wifi password.'],
  1: ['Well, you are open', 'The coffee is good. Try again?'],
};
async function finishRound(me) {
  finished[s.round] = s;
  const b = L.bill(s.saved, s.extra), n = L.stars(b.total, s.round);
  sounds.shutter(); scene.setDay(99, s.saved, s.extra);
  go('result'); $('#rtitle').textContent = ''; $('#stars').innerHTML = ''; $('#stars').setAttribute('aria-label', `${n} of 3 stars`);
  $('#rtotal').textContent = ''; $('#rline').textContent = ''; $('#next').hidden = true;
  await scene.opening(n); sounds.open(n); if (me !== run) return;
  party(n);
  $('#rtitle').textContent = LINES[n][0];
  countUp($('#rtotal'), b.total, { show: v => `${rs(v)} spent`, ms: 900 });
  for (let i = 0; i < 3; i++) {
    $('#stars').insertAdjacentHTML('beforeend', `<span class="${i < n ? 'on' : ''}"><svg viewBox="0 0 40 40"><path d="M20 2l5 12 13 1-10 9 3 13-11-7-11 7 3-13L2 15l13-1z"/></svg></span>`);
    if (i < n) { sounds.star(i); buzz(18); await pause(330); if (me !== run) return; }
  }
  $('#rline').textContent = `Opened on day ${b.opens}. ${LINES[n][1]}`;
  $('#next').textContent = s.round === 0 ? 'One more try, with new surprises' : 'Read the morning paper';
  $('#next').hidden = false;
}
$('#next').addEventListener('click', () => { sounds.tap(); if (s.round === 0) startRound(1); else reveal(); });

function party(n) {
  const host = $('#stage'), cols = ['#b5432e', '#f4e4c1', '#4f7a3a', '#cf9a35', '#d9775c'];
  const scrap = (g, b, t) => { g.scale(Math.cos(t * b.fl), 1); g.fillStyle = b.c; g.beginPath(); g.moveTo(-b.s, -b.s * 0.5); g.lineTo(b.s, -b.s * 0.7); g.lineTo(b.s * 0.8, b.s * 0.6); g.lineTo(-b.s * 0.9, b.s * 0.5); g.fill(); };
  const piece = () => ({ c: cols[Math.random() * 5 | 0], s: 4 + Math.random() * 5, fl: 3 + Math.random() * 5 });
  if (n > 1) burst({ host, count: n === 3 ? 150 : 60, ms: 4600, gravity: 130, drag: 0.9, draw: scrap, make: (i, w) => ({ ...piece(), x: Math.random() * w, y: -20, vx: (Math.random() - 0.5) * 90, vy: 40 + Math.random() * 80, wait: Math.random() * 1.6 }) });
  if (n === 3) [0.5, 1.4, 2.3].forEach((wait, k) => {
    if (!calm()) setTimeout(sounds.boom, wait * 1000);
    burst({ host, count: 46, ms: 4400, gravity: 90, drag: 1.5, draw: scrap, make: (i, w, h) => { const a = i / 46 * 6.283, v = 130 + (i % 3) * 60; return { ...piece(), c: cols[(k * 2 + i % 2) % 5], x: w * [0.25, 0.74, 0.5][k], y: h * [0.2, 0.14, 0.1][k], vx: Math.cos(a) * v, vy: Math.sin(a) * v, wait }; } });
  });
}

/* ---------- the reveal ---------- */
function mini(st, title) {
  const plan = L.schedule(st.saved, st.extra), hold = new Set(L.chain(st.saved, st.extra)), b = L.bill(st.saved, st.extra);
  return `<div class="mini"><h5>${title}<b>${rs(b.total)}</b></h5><ul>${JOBS.map(j => `<li><span class="mb ${hold.has(j.id) ? 'hold' : ''}" style="left:${plan[j.id].start / DAYS * 100}%;width:${(plan[j.id].finish - plan[j.id].start) / DAYS * 100}%"></span><em style="left:${plan[j.id].finish / DAYS * 100}%">${st.saved[j.id] ? '−' + st.saved[j.id] : ''}</em></li>`).join('')}</ul><p>opens day ${b.opens}</p></div>`;
}
function reveal() {
  $$('#stage canvas').forEach(c => c.remove());
  run++; timer.stop(); busy = false; $('#side').classList.remove('busy');
  // Rounds the host skipped are finished with no more buying.
  [0, 1].forEach(i => { if (!finished[i]) { let t = s.round === i ? s : L.newRound(i); t.skipped = true; while (!t.done) t = { ...L.confirm(t).state, skipped: true }; finished[i] = t; } });
  const score = finished.reduce((n, t) => n + L.bill(t.saved, t.extra).total, 0);
  $('#byline').textContent = `Team ${team || 'TEAM'} spent ${rs(score)} over two openings. The cheapest way was ${rs(L.bestPath(0).total + L.bestPath(1).total)}.`;
  $('#compare').innerHTML = finished.map((t, i) => {
    const w = L.wasted(t).map(id => byId[id].name.toLowerCase());
    return `<section class="cmp"><h4>Round ${i + 1}</h4><div class="cols"><ul class="names">${JOBS.map(j => `<li>${j.name}</li>`).join('')}</ul>${mini(t, 'You')}${mini(L.bestPath(i).state, 'Cheapest')}</div><p class="why">${t.skipped ? 'This round was cut short, so nothing more was bought. ' : ''}${w.length ? `Days that did not bring opening closer: <b>${w.join(', ')}</b>.` : 'Every day you paid for brought opening closer.'}</p></section>`;
  }).join('');
  mountCode($('#code'), { game: GAME_ID, team, seed: SEED, score });
  scene.reset(); scene.setDay(99, L.none(), L.none()); scene.svg.classList.add('up');
  go('reveal'); sounds.lucky();
}

/* ---------- start ---------- */
$('#team').value = team;
$('#begin').addEventListener('submit', e => { e.preventDefault(); team = $('#team').value.toUpperCase().replace(/[^A-Z0-9]/g, '') || 'TEAM'; save('cm-team', team); finished = [null, null]; document.activeElement?.blur(); startRound(0); });
$('#again').addEventListener('click', () => { finished = [null, null]; scene.reset(); go('start'); });
hostSkip($('#host'), () => { if (document.body.dataset.on !== 'reveal') reveal(); });
muteButton($('#mute'), m => `<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><path d="M5 15h8l10-8v26l-10-8H5z" fill="currentColor"/>${m ? '<path d="M27 15l9 10m0-10l-9 10" stroke="currentColor" stroke-width="3.5"/>' : '<path d="M27 14q5 6 0 12M31 10q9 10 0 20" fill="none" stroke="currentColor" stroke-width="3"/>'}</svg>`);
scene.setDay(0, s.saved, s.extra);
