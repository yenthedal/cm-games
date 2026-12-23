import { GAME_ID, START, COST, BOXES, VALUE, HIT, ROUND_SECONDS, LINES, SAY } from './data.js';
import * as L from './logic.js';
import { build, mark, wide } from './garden.js';
import { sounds } from './sounds.js';
import { $, $$, go, pause, buzz, calm, countUp, hostSkip, load, save } from '../../shared/shell.js';
import { createTimer, mmss } from '../../shared/timer.js';
import { muteButton } from '../../shared/sound.js';
import { burst } from '../../shared/celebrate.js';
import { mountCode } from '../../shared/reveal.js';

let s, seed = 1, team = '', ended = [null, null], tool = 'listen', busy = false, runId = 0, shown = -1, sketchOn = true, halfDue = false, timeUp = false;
const G = $('#garden'), say = t => { const e = $('#say'); e.textContent = t; const p = e.parentElement; p.classList.remove('talk'); void p.offsetWidth; p.classList.add('talk'); };
const any = l => l[s.acts % l.length];
const TOOLS = [['listen', 'Listen', 'stick'], ['peek', 'Peek', 'trowel'], ['dig', 'Dig', 'spade']];
$('#tools').innerHTML = TOOLS.map(([k, n, a]) => `<button type="button" role="radio" class="toolbtn" data-tool="${k}"><img src="art/${a}.webp" alt=""><b>${n}</b><span>${COST[k]}</span></button>`).join('');

const timer = createTimer({ seconds: 300,
  onTick(t) { $('#time').textContent = mmss(t); const last = t <= 30 && t > 0; $('#egg').classList.toggle('last', last); if (last && t !== shown && t % 2 === 0) sounds.tick(); shown = t;
    if (s && !s.rained && t <= ROUND_SECONDS[s.g.round] / 2) { halfDue = true; if (!busy) weather(); } },
  onEnd() { timeUp = true; if (!busy) finish(); } });

/* ---------- a round ---------- */
function startRound(round) {
  runId++; s = L.newGame(L.makeGarden(seed, round)); busy = false; halfDue = timeUp = false; tool = 'listen'; sketchOn = true; shown = -1;
  go('play'); draw(); paint(); say(SAY.start[round]); if (round) setTimeout(() => sounds.hen(), 300);
  timer.set(ROUND_SECONDS[round]); $('#time').textContent = mmss(ROUND_SECONDS[round]); timer.start();
}
function draw() { build(G, s.g); if (s.rained) s.g.wet.forEach(i => mark(G, s.g, i, null, true)); for (const [i, v] of Object.entries(s.seen)) mark(G, s.g, +i, v, L.isWet(s, +i)); }
function paint() {
  $('#coins').textContent = s.coins;
  $('#tins').innerHTML = Array.from({ length: BOXES }, (_, i) => `<img src="art/box.webp" alt="" class="${i < s.found ? 'got' : ''}">`).join(''); $('#tins').setAttribute('aria-label', `${s.found} of ${BOXES} boxes found`);
  $$('.toolbtn').forEach(b => { b.setAttribute('aria-checked', b.dataset.tool === tool); b.disabled = s.coins < COST[b.dataset.tool]; });
  G.classList.toggle('nosketch', !sketchOn); $('#sketch').setAttribute('aria-pressed', sketchOn); G.dataset.tool = tool;
}
$('#tools').addEventListener('click', e => { const b = e.target.closest('.toolbtn'); if (!b) return; tool = b.dataset.tool; sounds.pick(); buzz(8); paint(); });
$('#sketch').addEventListener('click', () => { sketchOn = !sketchOn; sounds.pick(); paint(); });
G.addEventListener('click', async e => {
  const sq = e.target.closest('.sq'); if (!sq || busy || s.over) return;
  const i = +sq.dataset.i, { s: next, out } = L.act(s, tool, i);
  if (!out) { sq.classList.remove('no'); void sq.offsetWidth; sq.classList.add('no'); sounds.empty(); return; }
  const me = runId, before = s.coins, used = tool; s = next; busy = true; buzz(12);
  const cls = c => { const n = $(`[data-i="${i}"]`, G); n.classList.add(c); };
  if (used === 'dig') { // the ground crumbles in steps
    sounds.dig(); chips(sq, 9); sq.children[1].style.backgroundImage = sq.children[2].style.backgroundImage = '';
    for (const n of [1, 2]) { sq.children[0].style.backgroundImage = `url(art/hole${n}.webp)`; await pause(120, { skip: false }); if (me !== runId) return; }
  }
  mark(G, s.g, i, s.seen[i], L.isWet(s, i)); cls('new');
  if (used === 'listen') { sounds[out](); say(any(SAY[out])); }
  else if (used === 'peek') { sounds.peek(); say(out === 'box' ? 'A lunch box! Now dig it out.' : out === 'empty' ? 'Just soil. Good to know.' : `That is ${LINES[out].name === 'electric wire' ? 'an' : 'a'} ${LINES[out].name}. Leave it be.`); }
  else if (out === 'box') { sounds.box(); buzz([20, 40, 20]); say(any(SAY.box)); }
  else if (out === 'empty') { sounds.empty(); say(any(SAY.empty)); }
  else { say(`${LINES[out].hit} ${HIT} coins gone.`); buzz([60, 40, 90]); paint(); await mishap(sq, out); if (me !== runId) return; }
  if (s.coins !== before) countUp($('#coins'), s.coins, { from: before, ms: 350 }); paint();
  busy = false;
  if (timeUp || s.over) return finish();
  if (L.rainDue(s) || (halfDue && !s.rained)) weather();
});
function chips(sq, n) {
  if (calm()) return; const r = sq.getBoundingClientRect();
  for (let k = 0; k < n; k++) { const c = document.createElement('i'), a = -2.8 + k * 0.32, v = r.width * (0.6 + (k % 3) * 0.3); c.className = 'chip c' + k % 3; c.style.left = r.left + r.width / 2 + 'px'; c.style.top = r.top + r.height / 2 + 'px'; $('#over').append(c);
    c.animate([{ transform: 'none' }, { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v}px)` }, { transform: `translate(${Math.cos(a) * v * 1.4}px,${v * 0.5}px) scale(.6)` }], { duration: 480, delay: k * 14, easing: 'steps(6)', fill: 'both' }).onfinish = () => c.remove(); }
}
async function mishap(sq, kind) {
  const r = sq.getBoundingClientRect(), o = $('#over');
  if (kind === 'wire') { sounds.spark(); o.className = 'dark'; await pause(1100); o.className = ''; return; }
  sounds.water(); const f = document.createElement('div'); f.className = 'fountain'; f.style.left = r.left + r.width / 2 + 'px'; f.style.top = r.top + r.height * 0.6 + 'px'; f.style.setProperty('--u', r.width + 'px');
  f.innerHTML = Array.from({ length: 14 }, (_, k) => `<i style="--x:${Math.sin(k * 2.4).toFixed(2)};--d:${(k % 7) * 0.09}s"></i>`).join(''); o.append(f); await pause(1300); f.remove();
}
async function weather() {
  if (s.rained || s.over) return; busy = true; const me = runId; timer.stop(); say(SAY.rain); sounds.rain(); const o = $('#over');
  o.className = 'rain'; o.innerHTML = Array.from({ length: 34 }, (_, k) => `<i class="drop" style="left:${(k * 37) % 100}%;--d:${(k % 9) * 0.11}s"></i>`).join('');
  await pause(850); s = L.rain(s); s.g.wet.forEach(i => { mark(G, s.g, i, s.seen[i], true); $(`[data-i="${i}"]`, G).classList.add('new'); });
  await pause(850); o.className = ''; o.innerHTML = ''; if (me !== runId) return; busy = false; if (!timeUp) timer.start(); else finish();
}
$('#stop').addEventListener('click', () => { if (busy) return; const b = $('#stop'); if (b.classList.contains('sure')) { b.classList.remove('sure'); b.textContent = 'Stop here'; finish(); } else { b.classList.add('sure'); b.textContent = 'Sure?'; setTimeout(() => { b.classList.remove('sure'); b.textContent = 'Stop here'; }, 3000); } });

/* ---------- round result ---------- */
const END = { 3: ['Granny is dancing', 'She says you may have one spoon of pickle. One.'], 2: ['Not bad at all', 'Granny counted twice. She is mostly pleased.'], 1: ['Well, it is airy now', 'Granny says the garden always needed holes. Another go?'] };
async function finish() {
  if (document.body.dataset.on !== 'play') return;
  timer.stop(); const me = ++runId, r = s.g.round; s = { ...s, over: true }; ended[r] = s; busy = false;
  const n = L.stars(s.coins, L.neighbour(s.g).coins);
  if (s.found === BOXES) { await pause(700); if (me !== runId) return; }
  go('result'); $('#party').innerHTML = `<img src="art/granny.webp" alt="" class="hop">${'<img src="art/box.webp" alt="" class="hop small">'.repeat(s.found)}<img src="art/hen.webp" alt="" class="hop late">`;
  $('#rtitle').textContent = END[n][0]; $('#rline').textContent = `${s.found} of ${BOXES} boxes found. ${END[n][1]}`; $('#stars').innerHTML = ''; $('#stars').setAttribute('aria-label', `${n} of 3 stars`); $('#on').hidden = true;
  sounds.win(n); countUp($('#rcoins'), s.coins);
  if (n > 1) burst({ count: n * 34, ms: 4400, gravity: 620, drag: 0.25, make: (i, w, h) => ({ x: w * (0.2 + (i % 4) * 0.2), y: h + 10, vx: (Math.random() - 0.5) * 260, vy: -h * (0.75 + Math.random() * 0.5), wait: Math.random() * 1.8, r: 7 + Math.random() * 9 }),
    draw: (g, b) => { const k = Math.abs(Math.cos(b.a)); g.scale(Math.max(0.25, Math.round(k * 4) / 4), 1); const f = g.createRadialGradient(-b.r * 0.35, -b.r * 0.4, 1, 0, 0, b.r); f.addColorStop(0, '#f3cd86'); f.addColorStop(0.55, '#c48c3e'); f.addColorStop(1, '#7b4f1e'); g.fillStyle = f; g.beginPath(); g.arc(0, 0, b.r, 0, 7); g.fill(); g.strokeStyle = '#8a5a24'; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, b.r * 0.62, 0, 7); g.stroke(); } });
  for (let i = 0; i < 3; i++) { $('#stars').insertAdjacentHTML('beforeend', `<i class="${i < n ? 'on' : ''}"></i>`); if (i < n) { sounds.star(i); buzz(18); await pause(330); if (me !== runId) return; } }
  $('#on').textContent = r ? 'Open up the ground' : 'Another garden, more surprises'; $('#on').hidden = false;
}
$('#on').addEventListener('click', () => { sounds.pick(); if (s.g.round === 0) startRound(1); else reveal(); });

/* ---------- the ending ---------- */
function reveal() {
  runId++; timer.stop(); busy = false; $('#over').className = ''; $('#over').innerHTML = ''; $$('body > canvas').forEach(c => c.remove());
  const all = [0, 1].map(r => ended[r] ?? (s?.g.round === r ? s : L.newGame(L.makeGarden(seed, r)))), score = all.reduce((n, x) => n + x.coins, 0), best = all.map(x => L.neighbour(x.g));
  $('#byline').textContent = `Team ${team || 'TEAM'} finished with ${score} coins. A careful neighbour, with the same clues, finished with ${best[0].coins + best[1].coins}.`;
  $('#dug').innerHTML = all.map((x, r) => { const b = best[r], row = (n, k, c) => `<tr><th>${n}</th><td>${x.bill[k]}</td><td>${b.bill[k]}</td></tr>`;
    return `<section class="slab"><h3>Garden ${r + 1}</h3><div class="garden mini" id="m${r}"></div><table><thead><tr><th></th><th>You</th><th>Neighbour</th></tr></thead><tbody>${row('Listened', 'listen')}${row('Peeked', 'peek')}${row('Dug', 'dig')}${row('Broke something', 'hits')}<tr><th>Boxes</th><td>${x.found}</td><td>${b.found}</td></tr><tr class="sum"><th>Coins</th><td>${x.coins}</td><td>${b.coins}</td></tr></tbody></table><p class="tiny">Digging with no clues at all would have left about ${L.blind(x.g).coins} coins.</p></section>`; }).join('');
  all.forEach((x, r) => { const h = $('#m' + r); build(h, x.g, { live: false }); x.g.wet.forEach(i => mark(h, x.g, i, null, true));
    for (const i of new Set([...x.g.boxes, ...x.g.lines.flatMap(l => l.cells)])) mark(h, x.g, i, { how: 'open', out: x.g.boxes.includes(i) ? 'box' : 'line' }, false);
    for (const [i, v] of Object.entries(x.seen)) if (v.how !== 'heard') $(`[data-i="${i}"]`, h).classList.add(v.how === 'dug' ? 'youdug' : 'youpeek'); });
  mountCode($('#code'), { game: GAME_ID, team, seed, score }); go('reveal'); sounds.win(1);
}
/* ---------- start ---------- */
$('#team').value = load('cm-team') || '';
$('#begin').addEventListener('submit', e => { e.preventDefault(); team = $('#team').value.toUpperCase().replace(/[^A-Z0-9]/g, '') || 'TEAM'; save('cm-team', team); seed = Math.min(99, Math.max(1, parseInt($('#seed').value, 10) || 1)); ended = [null, null]; document.activeElement?.blur(); sounds.pick(); startRound(0); });
$('.henbtn').addEventListener('click', e => { sounds.hen(); const b = e.currentTarget; b.classList.remove('jump'); void b.offsetWidth; b.classList.add('jump'); });
$('#again').addEventListener('click', () => { s = null; go('start'); });
hostSkip($('#host'), () => { if (document.body.dataset.on !== 'reveal') reveal(); });
muteButton($('#mute'), m => `<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><path d="M5 16q0-2 2-2h6l9-7q2-1 2 2v22q0 3-2 2l-9-7H7q-2 0-2-2z" fill="currentColor"/>${m ? '<path d="M28 15l8 10m0-10l-8 10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' : '<path d="M29 14q5 6 0 12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'}</svg>`);
let was = wide(); addEventListener('resize', () => { if (wide() !== was) { was = wide(); if (document.body.dataset.on === 'play' && !busy) { draw(); paint(); } } });
