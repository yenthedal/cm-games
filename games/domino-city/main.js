import { GAME_ID, PURSE, GUARD, ROUND_SECONDS, LATER_SECONDS, TOY_NAMES } from './data.js';
import * as L from './logic.js';
import { drawTown, sketch, wide } from './map.js';
import { toy, tower, defs, crow as crowArt } from './toys.js';
import { sounds } from './sounds.js';
import { $, $$, go, pause, buzz, calm, countUp, hostSkip, load, save } from '../../shared/shell.js';
import { createTimer, mmss } from '../../shared/timer.js';
import { muteButton } from '../../shared/sound.js';
import { burst } from '../../shared/celebrate.js';
import { mountCode } from '../../shared/reveal.js';

let towns, n = 0, guards = [], played = [], team = '', seed = 1, map, phase = 'plan', runId = 0, timeUp = false, shown = -1;
const town = () => towns[n], say = (t, c = '') => { $('#say').textContent = t; $('#say').className = 'say ' + c; };
const timer = createTimer({ seconds: 300,
  onTick(s) { $('#time').textContent = mmss(s); const last = s <= 30 && s > 0; $('#watch').classList.toggle('last', last); if (last && s !== shown) sounds.tick(); shown = s; },
  onEnd() { timeUp = true; if (phase === 'plan') letCrow(); } });

/* ---------- a town ---------- */
function openTown() {
  phase = 'plan'; runId++;
  const t = town(), first = towns.findIndex(x => x.round === t.round), total = towns.filter(x => x.round === t.round).length;
  if (!t.oiled) guards = [];
  map = drawTown(t, $('#table')); wire();
  $('#name').textContent = t.name; $('#count').textContent = `round ${t.round + 1}, town ${n - first + 1} of ${total}`; $('#tick').textContent = 'tick 0';
  $('#next').hidden = true; $('#test').hidden = $('#crow').hidden = false;
  paint();
  if (t.oiled) { const o = t.oiled; say(`The ${TOY_NAMES[t.toys[o.id].look].toLowerCase()} was oiled last night: ${o.from} ticks is now ${o.to}. Your guards are still at their posts.`, 'note'); sounds.oil(); $(`[data-toy="${o.id}"]`).classList.add('fresh'); }
  else if (n === first && t.round === 1) say('The crow bought a bigger spanner. He now jams a toy for 2 ticks.', 'note');
  else if (n === 0) say('Tap a toy to post a guard. Tap again to call him back.');
  else say(['Test runs are free. The crow is not.', 'The crow has a clipboard now. That is new.', 'He is sharpening the spanner. Nobody sharpens a spanner.'][n % 3]);
  if (timeUp || timer.remaining() <= 0) { timeUp = false; timer.set(LATER_SECONDS); }
  timer.start();
}
function paint() {
  $$('#table .toy').forEach(e => { const on = guards.includes(e.dataset.toy); e.classList.toggle('guarded', on); e.setAttribute('aria-pressed', on); });
  $('#coins').textContent = PURSE - guards.length * GUARD;
}
function wire() {
  $$('#table .toy').forEach(e => {
    const hit = () => {
      if (phase !== 'plan') return;
      const id = e.dataset.toy, on = guards.includes(id);
      guards = on ? guards.filter(g => g !== id) : [...guards, id];
      on ? sounds.lift() : sounds.guard(); buzz(12);
      const p = $('.purse'); p.classList.remove('knock'); void p.offsetWidth; p.classList.add('knock'); paint();
    };
    e.addEventListener('click', hit); e.addEventListener('keydown', k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); hit(); } });
  });
}
// Runs the clockwork on screen, one tick at a time.
async function clockwork(jam, ms, canSkip) {
  const me = ++runId, t = town(), r = L.run(t, jam), ids = Object.keys(t.toys);
  $$('#table .toy').forEach(e => { e.classList.remove('go', 'done'); $('.when', e).textContent = ''; $('.dial', e).setAttribute('stroke-dasharray', '0 100'); });
  $$('.rod').forEach(e => e.classList.remove('hit')); $('#table [data-bell]').classList.remove('ring', 'late');
  let fast = calm(); const hurry = () => { fast = true; };
  if (canSkip) addEventListener('pointerdown', hurry, { once: true });
  for (let k = 0; k <= r.bell; k++) {
    $('#tick').textContent = `tick ${k}`;
    let clack = false;
    for (const id of ids) {
      const e = $(`[data-toy="${id}"]`), a = r.at[id];
      if (a.stop === k) { e.classList.remove('go'); e.classList.add('done'); $('.when', e).textContent = `done at ${k}`; $$(`.rod[data-rod^="${id}"]`).forEach(x => x.classList.add('hit')); clack = true; }
      else if (a.start <= k && a.stop > k) e.classList.add('go');
      if (a.start <= k) $('.dial', e).setAttribute('stroke-dasharray', `${Math.min(100, (Math.min(k + 1, a.stop) - a.start) / (a.stop - a.start) * 100)} 100`);
    }
    if (!fast) { clack ? sounds.clack() : sounds.tick(); await new Promise(f => setTimeout(f, ms)); if (me !== runId) { removeEventListener('pointerdown', hurry); return null; } }
  }
  removeEventListener('pointerdown', hurry);
  return r;
}
$('#test').addEventListener('click', async () => {
  if (phase !== 'plan') return; sounds.wind();
  const r = await clockwork({}, 230); if (!r) return;
  $('#table [data-bell]').classList.add('ring'); sounds.bell(false); say(`No crow, no trouble. The bell rings at tick ${r.bell}.`);
});
async function letCrow() {
  if (phase !== 'plan') return;
  phase = 'crow'; timer.stop(); const t = town(), s = L.score(t, guards), base = L.run(t).bell; let me = ++runId;
  $('#test').hidden = $('#crow').hidden = true; buzz(25); say('Here he comes.'); sounds.caw();
  const pos = $('.crowpos'), bird = $('.crow');
  if (s.pick) {
    const [x, y] = map.pos[s.pick]; pos.setAttribute('transform', `translate(${x - 38} ${y - 44})`); bird.classList.add('in'); await pause(850); if (me !== runId) return;
    $(`[data-toy="${s.pick}"]`).classList.add('stuck'); sounds.jam(); buzz([20, 30, 60]);
  } else { say('Guards on everything. The crow goes home, and so does your money.'); }
  const r = await clockwork(s.pick ? { [s.pick]: t.jam } : {}, Math.min(130, 1700 / (base + 2)), true); if (!r) return;
  me = runId; const bell = $('#table [data-bell]'); bell.classList.add('ring'); bell.classList.toggle('late', s.late > 0); sounds.bell(s.late > 0);
  played[n] = { guards: [...guards], ...s };
  const who = s.pick && TOY_NAMES[t.toys[s.pick].look].toLowerCase();
  say(`${s.late ? `He jammed the ${who}. The bell was ${s.late} tick${s.late > 1 ? 's' : ''} late.` : who ? `He jammed the ${who}. The bell rang on time anyway.` : 'The bell rang on time.'} ${PURSE} − ${s.pay} for guards − ${s.fine} for lateness = ${s.left} coins.`, s.late ? 'bad' : 'good');
  countUp($('#coins'), s.left, { from: PURSE - s.pay, ms: 500 });
  phase = 'after'; const last = !towns[n + 1] || towns[n + 1].round !== t.round;
  $('#next').textContent = last ? 'Count the coins' : 'Next town'; $('#next').hidden = false; $('#next').focus({ preventScroll: true });
  if (!timeUp) timer.start();
}
$('#crow').addEventListener('click', letCrow);
$('#next').addEventListener('click', () => { if (phase !== 'after') return; sounds.tap(); const r = town().round; if (!towns[n + 1] || towns[n + 1].round !== r) finishRound(r); else { n++; openTown(); } });

/* ---------- round result ---------- */
const parade = s => { $('#parade').innerHTML = `<svg viewBox="0 0 720 130"><defs>${defs}</defs>${['drummer', 'elephant', 'train', 'fire', 'boat', 'tram'].slice(0, s * 2).map((k, i) => `<g transform="translate(${620 - i * 112} 112)"><g class="toy go">${toy(k)}</g></g>`).join('')}${s === 1 ? `<g transform="translate(330 104)">${crowArt}</g>` : ''}</svg>`; };
const SAY = { 3: ['Like clockwork', 'The crow has written a formal complaint.'], 2: ['Mostly on time', 'The mayor heard the bell and only frowned once.'], 1: ['The crow had fun', 'He keeps a scrapbook. You are in it. Have another go?'] };
async function finishRound(r) {
  timer.stop(); phase = 'result'; const me = ++runId;
  const in_ = towns.map((t, i) => [t, i]).filter(([t]) => t.round === r), left = in_.reduce((k, [, i]) => k + played[i].left, 0), top = in_.reduce((k, [t]) => k + L.best(t).left, 0), st = L.stars(left, top);
  go('result'); parade(st); sounds.parade(st); $('#rtitle').textContent = SAY[st][0]; $('#rline').textContent = SAY[st][1]; $('#on').hidden = true; $('#stars').innerHTML = ''; $('#stars').setAttribute('aria-label', `${st} of 3 stars`);
  countUp($('#rcoins'), left, { ms: 900 });
  if (st > 1) burst({ host: document.body, count: st * 45, ms: 4500, gravity: 260, drag: 0.5, make: (i, w, h) => ({ x: Math.random() * w, y: -30, vy: 60, vx: (Math.random() - 0.5) * 80, wait: Math.random() * 1.800, s: 7 + Math.random() * 7, c: ['#dda321', '#1f7a78', '#c9371f', '#b4b8b5'][i % 4], teeth: i % 3 }),
    draw: (g, b) => { g.fillStyle = b.c; g.strokeStyle = '#262b2b'; g.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283, q = b.teeth ? (k % 4 < 2 ? b.s : b.s * 0.72) : (k % 2 ? b.s : b.s * 0.5); g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#6b4526'; g.beginPath(); g.arc(0, 0, b.s * 0.25, 0, 7); g.fill(); } });
  for (let i = 0; i < 3; i++) { $('#stars').insertAdjacentHTML('beforeend', `<span class="${i < st ? 'on' : ''}"></span>`); if (i < st) { sounds.star(i); buzz(18); await pause(320); if (me !== runId) return; } }
  $('#on').textContent = r === 0 ? 'Round 2, with a bigger spanner' : 'Open the manual'; $('#on').hidden = false;
}
$('#on').addEventListener('click', () => { sounds.tap(); if (towns[n + 1]) { n++; timeUp = false; timer.set(ROUND_SECONDS[1]); go('play'); openTown(); } else reveal(); });

/* ---------- the ending ---------- */
function reveal() {
  runId++; timer.stop(); phase = 'reveal'; $$('body > canvas').forEach(c => c.remove());
  if (!towns) towns = L.makeTowns(seed);
  const all = towns.map((t, i) => played[i] ?? { guards: i === n ? guards : [], ...L.score(t, i === n ? guards : []), skipped: true });
  const score = all.reduce((k, p) => k + p.left, 0), top = towns.reduce((k, t) => k + L.best(t).left, 0);
  $('#byline').textContent = `Team ${team || 'TEAM'} kept ${score} coins. The most possible was ${top}.`;
  $('#sheets').innerHTML = towns.map((t, i) => { const r = L.run(t), b = L.best(t), p = all[i], extra = b.set.filter(id => !L.chain(t).includes(id)).length;
    return `<figure><h4>${t.name}</h4>${sketch(t, { on: L.chain(t), ...r }, p.guards)}<figcaption>You: ${p.guards.length} guards, ${p.left} coins${p.skipped ? ' (cut short)' : ''}.<br>Best: ${b.set.length} guards, ${b.left} coins.${extra ? ` It also guards ${extra} toy${extra > 1 ? 's' : ''} just off the chain.` : ''}</figcaption></figure>`; }).join('');
  mountCode($('#code'), { game: GAME_ID, team, seed, score });
  go('reveal'); sounds.parade(1);
}

/* ---------- start ---------- */
$('#deco').innerHTML = `<svg viewBox="0 0 420 100"><defs>${defs}</defs>${['tram', 'elephant', 'wheel'].map((k, i) => `<g transform="translate(${58 + i * 100} 86)"><g class="toy" tabindex="-1">${toy(k)}</g></g>`).join('')}<g transform="translate(365 86) scale(.9)" class="tower">${tower}</g></svg>`;
$$('#deco .toy').forEach(t => t.addEventListener('click', () => { t.classList.add('go'); sounds.wind(); setTimeout(() => t.classList.remove('go'), 1500); }));
$('#deco .tower').addEventListener('click', e => { const t = e.currentTarget; t.classList.remove('ring'); void t.getBoundingClientRect(); t.classList.add('ring'); sounds.bell(false); });
$('#team').value = load('cm-team') || '';
$('#begin').addEventListener('submit', e => {
  e.preventDefault(); team = $('#team').value.toUpperCase().replace(/[^A-Z0-9]/g, '') || 'TEAM'; save('cm-team', team);
  seed = Math.min(99, Math.max(1, parseInt($('#seed').value, 10) || 1)); towns = L.makeTowns(seed); n = 0; played = []; guards = []; timeUp = false; timer.set(ROUND_SECONDS[0]); document.activeElement?.blur(); sounds.wind(); go('play'); openTown();
});
$('#again').addEventListener('click', () => { towns = null; go('start'); });
hostSkip($('#host'), () => { if (phase !== 'reveal' || !towns) reveal(); });
muteButton($('#mute'), m => `<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><path d="M6 15h7l10-8v26l-10-8H6z" fill="currentColor"/>${m ? '<path d="M27 14l9 12m0-12l-9 12" stroke="currentColor" stroke-width="4"/>' : '<path d="M28 13v14M34 9v22" stroke="currentColor" stroke-width="4"/>'}</svg>`);
let was = wide(); addEventListener('resize', () => { if (wide() !== was) { was = wide(); if (document.body.dataset.on === 'play' && phase === 'plan') { map = drawTown(town(), $('#table')); wire(); paint(); } } });
