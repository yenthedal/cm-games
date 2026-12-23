import { GAME_ID, PLACES, KINDS, NOTHING, INKS, COUNT, ROUND_SECONDS } from './data.js';
import * as L from './logic.js';
import { SPOTS, CALM, W, H, drawBase, drawSpot, drawCalm } from './building.js';
import { sounds } from './sounds.js';
import { $, $$, go, pause, buzz, calm, countUp, hostSkip, load, save } from '../../shared/shell.js';
import { createTimer, mmss } from '../../shared/timer.js';
import { muteButton } from '../../shared/sound.js';
import { burst } from '../../shared/celebrate.js';
import { mountCode } from '../../shared/reveal.js';

const desk = $('#desk'), world = $('#world'), lens = $('#lens'), nib = $('#nib');
$('#base').innerHTML = drawBase(); $('#calm').innerHTML = drawCalm();
$('#spots').innerHTML = Object.keys(SPOTS).map(id => `<g data-spot="${id}">${drawSpot(id, false)}</g>`).join('');
let days, s, done = [null, null], team = '', seed = 1, runId = 0, shown = -1, wrongs = 0, target = null;
const setSpot = (id, bad) => { $(`[data-spot="${id}"]`).innerHTML = drawSpot(id, bad); };

/* ---------- looking around ---------- */
const view = { x: 0, y: 0, k: 1, near: true };
const fit = () => Math.min(innerWidth / W, innerHeight / H), roomy = () => innerWidth >= 900;
const FOOT = 84, SKY = 125; // on a wide screen: room for the caption, and sky we can lose
const scaleOf = near => roomy() ? (document.body.dataset.on === 'play' ? Math.min(innerWidth / W, (innerHeight - FOOT) / (H - SKY)) : Math.max(innerWidth / W, innerHeight / H)) : near ? Math.max(0.78, innerHeight / 760) : fit();
function show(glide) {
  const w = W * view.k, h = H * view.k, slackX = innerWidth - w, slackY = innerHeight - h;
  view.x = slackX > 0 ? slackX / 2 : Math.min(0, Math.max(slackX, view.x)); view.y = slackY > 0 ? slackY / 2 : Math.min(roomy() ? 0 : 96, Math.max(slackY - (roomy() ? 0 : 84), view.y));
  if (roomy() && document.body.dataset.on === 'play') view.y = innerHeight - FOOT - h;
  world.classList.toggle('glide', !!glide && !calm()); world.style.width = w + 'px'; world.style.height = h + 'px'; world.style.transform = `translate(${view.x}px,${view.y}px)`;
}
function center(x, y, near = view.near, glide = true) { view.near = near; view.k = scaleOf(near); view.x = innerWidth / 2 - x * view.k; view.y = innerHeight / 2 - y * view.k; show(glide); $('#zoom').textContent = near ? 'Step back' : 'Lean in'; }
const toWorld = (cx, cy) => [(cx - view.x) / view.k, (cy - view.y) / view.k];
let drag = null, cur = [800, 600];
desk.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false }; try { desk.setPointerCapture(e.pointerId); } catch { /* fine */ } });
desk.addEventListener('pointermove', e => {
  if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 9) drag.moved = true; if (drag.moved) { view.x = drag.vx + dx; view.y = drag.vy + dy; show(); } }
  if (e.pointerType === 'mouse') magnify(e.clientX, e.clientY);
});
desk.addEventListener('pointerup', e => { const d = drag; drag = null; if (!d || d.moved || document.body.dataset.on !== 'play') return; const [x, y] = toWorld(e.clientX, e.clientY); if (!view.near && !roomy()) return center(x, y, true); draw(x, y); });
desk.addEventListener('pointercancel', () => { drag = null; });
desk.addEventListener('pointerleave', () => { lens.hidden = true; });
function magnify(cx, cy) {
  if (document.body.dataset.on !== 'play' || !roomy()) { lens.hidden = true; return; }
  const size = Math.round(Math.min(innerWidth, innerHeight) * 0.34), z = view.k * 2.1, [x, y] = toWorld(cx, cy); lens.hidden = false; lens.style.width = lens.style.height = size + 'px'; lens.style.transform = `translate(${cx - size / 2}px,${cy - size / 2}px)`;
  const v = lens.firstChild; v.style.width = W * z + 'px'; v.style.height = H * z + 'px'; v.style.transform = `translate(${size / 2 - x * z}px,${size / 2 - y * z}px)`;
}
desk.addEventListener('keydown', e => {
  const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (document.body.dataset.on !== 'play') return;
  if (m) { e.preventDefault(); cur = [Math.min(W, Math.max(0, cur[0] + m[0] * 34)), Math.min(H, Math.max(0, cur[1] + m[1] * 34))]; if (!roomy()) center(...cur); nib.hidden = false; nib.style.transform = `translate(${cur[0] * view.k + view.x}px,${cur[1] * view.k + view.y}px)`; }
  if (e.key === 'Enter') draw(...cur);
});
$('#zoom').addEventListener('click', () => { sounds.tap(); const [x, y] = toWorld(innerWidth / 2, innerHeight / 2); center(x, y, !view.near); });
addEventListener('resize', () => { view.k = scaleOf(view.near); show(); });

/* ---------- pen marks ---------- */
const ring = (x, y, r, cls) => { const p = []; for (let i = 0; i <= 26; i++) { const a = -2 + i * 0.262, k = r * (1 + Math.sin(i * 1.3) * 0.035 + i * 0.004); p.push(`${(x + Math.cos(a) * k * 1.08).toFixed(1)} ${(y + Math.sin(a) * k * 0.95).toFixed(1)}`); } return `<path class="ring ${cls}" pathLength="100" d="M${p.join('L')}"/>`; };
const bang = (x, y, word) => { let d = ''; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283, r = i % 2 ? 44 : 66 + (i * 37) % 16; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * r * 1.35).toFixed(1)} ${(y + Math.sin(a) * r * 0.82).toFixed(1)}`; } return `<g class="bang"><path d="${d}z"/><text x="${x}" y="${y + 11}" text-anchor="middle">${word}</text></g>`; };
const cap = (t, cls = '', to = null) => { const c = $('#cap'); c.textContent = t; c.className = 'caption ' + cls; target = to; void c.offsetWidth; c.classList.add('in'); };
$('#cap').addEventListener('click', () => { if (target && !roomy()) center(...SPOTS[target].at, true); });

function hud() {
  $('#points').textContent = s.points; $('#found').textContent = Object.values(s.state).filter(x => x === 'found').length;
  $('#ink').innerHTML = `<i style="transform:scaleX(${s.ink / INKS})"></i><b>${s.ink}</b>`; $('#ink').setAttribute('aria-label', `Ink for ${s.ink} circles`);
}
function draw(x, y) {
  if (s.over) return; const extra = Math.max(0, 24 / view.k - 60), r = L.circle(s, x, y, SPOTS, extra), me = runId; if (!r.used) return;
  s = r.s; sounds.pen(); buzz(14); const at = r.good ? SPOTS[r.id].at : [x, y], size = r.good ? SPOTS[r.id].r : 46;
  $('#marks').insertAdjacentHTML('beforeend', `<g>${ring(...at, size, r.good ? 'good' : 'wrong')}${r.good ? `<path class="tick" pathLength="100" d="M${at[0] + size * 0.75} ${at[1] - size * 0.8}l10 14l24 -34"/>` : `<path class="cross" d="M${x - 30} ${y + 26}L${x + 30} ${y - 26}"/>`}</g>`);
  if (r.good) { sounds.good(); cap(PLACES[r.id].fixed, 'yes'); setTimeout(() => { if (me === runId) { setSpot(r.id, false); $(`[data-spot="${r.id}"]`).classList.add('fixed'); } }, 420); }
  else { sounds.bad(); const mark = $('#marks').lastChild, joke = CALM.find(c => Math.hypot(c.at[0] - x, c.at[1] - y) <= c.r + extra); cap(joke ? joke.say : r.id ? 'That one is fine, for once. Someone did it properly.' : NOTHING[wrongs++ % NOTHING.length], 'no'); setTimeout(() => mark.classList.add('old'), 1500); }
  hud(); if (s.over) finish();
}

/* ---------- a round ---------- */
const timer = createTimer({ seconds: 300, onTick(t) {
  $('#time').textContent = mmss(t); const last = t <= 30 && t > 0; $('#time').classList.toggle('last', last); if (last && t !== shown) sounds.tick();
  if (t !== shown && s && !s.over) { const r = L.happen(s, ROUND_SECONDS[s.round] - t); s = r.s; for (const id of r.due) accident(id); if (r.due.length) { hud(); if (s.over) finish(); } }
  shown = t;
}, onEnd() { finish(); } });
function accident(id) {
  const p = PLACES[id], [x, y] = SPOTS[id].at; $('#marks').insertAdjacentHTML('beforeend', bang(x, y, KINDS[p.kind].bang)); sounds[p.kind](); buzz([50, 40, 80]);
  desk.classList.remove('jolt'); void desk.offsetWidth; desk.classList.add('jolt'); cap(p.missed, 'oops', id);
}
async function startRound(round) {
  const me = ++runId; s = L.newRound(days[round], round); shown = -1; $('#marks').innerHTML = '';
  Object.keys(SPOTS).forEach(id => { setSpot(id, s.bad.includes(id)); $(`[data-spot="${id}"]`).classList.remove('fixed'); });
  go('play'); hud(); $('#time').textContent = mmss(ROUND_SECONDS[round]); cap(round ? 'Next morning. New jokes, new trouble. Yesterday’s fixes have mostly wandered off.' : roomy() ? 'Move the glass to look closer. Click to circle.' : 'Drag to look around. Tap to circle.');
  view.near = false; view.k = scaleOf(false); show(); await pause(900); if (me !== runId) return; center(roomy() ? 800 : 400, 560, !roomy(), true);
  timer.set(ROUND_SECONDS[round]); timer.start(); desk.focus({ preventScroll: true });
}
const END = { 3: ['Nobody got hurt', 'The builder asked where you were last year.'], 2: ['Only a few bandages', 'The tea stall is out of ice. Otherwise, fine.'], 1: ['An eventful morning', 'Everyone will be all right. The house needs a lie down. Try again?'] };
const panel = (id, state, i) => { const [x, y] = SPOTS[id].at, w = 244, h = 176; return `<figure class="${state}" style="--i:${i}"><svg viewBox="${Math.max(0, x - w / 2)} ${y - h / 2} ${w} ${h}" aria-hidden="true"><use href="#base"/><g>${drawSpot(id, true)}</g>${state === 'found' ? ring(x, y, Math.min(62, SPOTS[id].r), 'good still') : bang(x, y, KINDS[PLACES[id].kind].bang)}</svg><figcaption>${PLACES[id][state === 'found' ? 'fixed' : 'missed']}</figcaption></figure>`; };
async function finish() {
  if (document.body.dataset.on !== 'play' || !s) return; const me = ++runId; timer.stop(); lens.hidden = nib.hidden = true; s = L.finish(s); done[s.round] = s; await pause(1500); if (me !== runId) return;
  const n = L.stars(s.points), found = s.bad.filter(id => s.state[id] === 'found').length; go('result'); $('#rtitle').textContent = END[n][0]; $('#rline').textContent = `You stopped ${found} of ${COUNT}. ${END[n][1]}`; $('#on').hidden = true; $('#stars').innerHTML = ''; $('#stars').setAttribute('aria-label', `${n} of 3 stars`); $('#comic').innerHTML = '';
  countUp($('#rpts'), s.points); sounds.march(n);
  for (let i = 0; i < 3; i++) { $('#stars').insertAdjacentHTML('beforeend', `<svg viewBox="0 0 60 60" class="${i < n ? 'on' : ''}"><path pathLength="100" d="M12 54L30 5L49 53L5 22L56 21L11 55"/></svg>`); }
  let quick = calm(); const hurry = () => { quick = true; }; addEventListener('pointerdown', hurry, { once: true });
  for (let i = 0; i < s.bad.length; i++) { $('#comic').insertAdjacentHTML('beforeend', panel(s.bad[i], s.state[s.bad[i]], i)); if (!quick) { sounds.panel(i); await new Promise(f => setTimeout(f, 200)); if (me !== runId) return; } }
  removeEventListener('pointerdown', hurry); $('#on').textContent = s.round ? 'Turn to the last page' : 'Next morning'; $('#on').hidden = false; $('#on').focus({ preventScroll: true });
  if (n > 1) burst({ count: n * 26, ms: 4200, gravity: 110, drag: 1.1, make: (i, w) => ({ x: Math.random() * w, y: -30, vx: (Math.random() - 0.5) * 120, vy: 50 + Math.random() * 90, va: (Math.random() - 0.5) * 3, wait: Math.random() * 1.6, s: 9 + Math.random() * 12, t: i % 3 }),
    draw: (g, b, t) => { g.lineWidth = 3; g.strokeStyle = '#d0271d'; g.fillStyle = '#fffaf0'; g.lineCap = 'round'; g.beginPath(); if (b.t === 0) { g.ellipse(0, 0, b.s, b.s * 0.85, 0, 0.3, 6.6); g.stroke(); } else if (b.t === 1) { g.moveTo(-b.s, 0); g.lineTo(-b.s * 0.3, b.s * 0.7); g.lineTo(b.s, -b.s * 0.8); g.stroke(); } else { g.lineWidth = 1.5; g.strokeStyle = '#231f1c'; g.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(t * 3))); g.moveTo(-b.s, -b.s * 0.7); g.lineTo(b.s * 0.8, -b.s); g.lineTo(b.s, b.s * 0.8); g.lineTo(-b.s * 0.8, b.s); g.closePath(); g.fill(); g.stroke(); } } });
}
$('#on').addEventListener('click', () => { sounds.tap(); $$('body > canvas').forEach(c => c.remove()); if (s.round === 0) startRound(1); else reveal(); });

/* ---------- the ending ---------- */
function reveal() {
  runId++; timer.stop(); lens.hidden = nib.hidden = true; $$('body > canvas').forEach(c => c.remove()); days ??= L.makeDays(seed);
  const all = [0, 1].map(r => done[r] ?? L.finish(s?.round === r ? s : L.newRound(days[r], r))), score = all.reduce((n, x) => n + x.points, 0), t = L.tally(all);
  $('#byline').textContent = `Team ${team || 'TEAM'} scored ${score} of a possible ${L.best * 2}.`;
  $('#tally').innerHTML = t.map(k => `<div><b>${k.name}</b><span role="img" aria-label="${k.found} of ${k.total}">${Array.from({ length: k.total }, (_, i) => `<i class="${i < k.found ? 'f' : ''}"></i>`).join('')}</span><em>${k.found} of ${k.total}</em></div>`).join('');
  const worst = t.filter(k => k.total).sort((a, b) => a.found / a.total - b.found / b.total)[0];
  $('#blind').textContent = worst.found === worst.total ? 'You saw every kind. That is rare. Go and look at a real one.' : `Your blind spot: ${worst.name.toLowerCase()}. Red dots are the ones you stopped in time.`;
  $('#full').innerHTML = all.map((x, r) => x.bad.map(id => panel(id, x.state[id], 0)).join('')).join('');
  mountCode($('#code'), { game: GAME_ID, team, seed, score }); go('reveal'); sounds.march(1);
}

/* ---------- start ---------- */
$('#team').value = load('cm-team') || '';
$('#begin').addEventListener('submit', e => { e.preventDefault(); team = $('#team').value.toUpperCase().replace(/[^A-Z0-9]/g, '') || 'TEAM'; save('cm-team', team); seed = Math.min(99, Math.max(1, parseInt($('#seed').value, 10) || 1)); days = L.makeDays(seed); done = [null, null]; document.activeElement?.blur(); sounds.pen(); startRound(0); });
$('#again').addEventListener('click', () => { s = null; $('#marks').innerHTML = ''; go('start'); view.k = scaleOf(roomy()); show(); });
hostSkip($('#host'), () => { if (document.body.dataset.on !== 'reveal') reveal(); });
muteButton($('#mute'), m => `<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16l8 -1l9 -8l1 26l-10 -8l-8 0z"/>${m ? '<path d="M28 15l8 11M36 14l-9 12"/>' : '<path d="M29 15q4 5 0 11M33 11q8 9 0 19"/>'}</svg>`);
view.near = true; view.k = scaleOf(roomy()); view.x = roomy() ? 0 : -90; view.y = 0; show();
