import { GAME_ID, OWNERS, BLOCKS, LANES, TIMES, PURSE, HITS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as M from './map.js';
import { sounds } from './sounds.js';
import { $, $$, go, pause, buzz, calm, countUp, hostSkip, load, save } from '../../shared/shell.js';
import { createTimer, mmss } from '../../shared/timer.js';
import { muteButton } from '../../shared/sound.js';
import { burst } from '../../shared/celebrate.js';
import { mountCode } from '../../shared/reveal.js';

let people = 1, team = '', seed = 1, roads, round = 0, road, choices = {}, purses = [], digs = [], runId = 0, G, phase = '', who = 0, block = 0, shown = -1, onTime = () => {}, tries = [null, null], opening = 0;
const fill = (t, o) => t.replace(/\{(\w)\}/g, (_, k) => o[k]), say = (t, c) => { $('#say').innerHTML = `<span>${t}</span>`; $('#say').style.setProperty('--c', c ?? 'var(--ink)'); }, stage = t => { $('#stage').textContent = t; };
const timer = createTimer({ seconds: 25, onTick(t) { $('#time').textContent = mmss(t); $('#time').classList.toggle('last', t <= 5); if (t <= 5 && t > 0 && t !== shown) sounds.tick(); shown = t; }, onEnd() { onTime(); } });
const signed = n => (n < 0 ? '−' : '') + Math.abs(n);
const act = (t, f) => { const b = $('#act'); b.hidden = !t; b.textContent = t ?? ''; b.onclick = f ? () => { sounds.tap(); f(); } : null; };

/* ---------- start ---------- */
$('#people').setAttribute('role', 'radiogroup'); $('#people').innerHTML = OWNERS.map((o, i) => `<button type="button" role="radio" style="--c:${o.colour}">${i + 1}</button>`).join('');
const setPeople = n => { people = n; $$('#people button').forEach((b, i) => { b.setAttribute('aria-checked', i === n - 1); b.setAttribute('aria-label', `${i + 1} ${i ? 'people' : 'person'}`); }); }; $$('#people button').forEach((b, i) => b.addEventListener('click', () => { setPeople(i + 1); sounds.draw(i); })); setPeople(1);
function logo() { const wide = innerWidth >= 820, w = innerWidth, h = wide ? innerHeight : 118, g = wide ? h * 0.085 : 15, th = wide ? h * 0.036 : 8, L2 = $('#logo'); L2.setAttribute('viewBox', `0 0 ${w} ${h}`); const X = wide ? w * 0.5 : w; L2.innerHTML = OWNERS.map((o, i) => { const y0 = (wide ? h * 0.12 : 60) + i * g * (wide ? 1.9 : 0.75), y1 = wide ? h * 0.33 + i * g : 24 + i * g, x1 = X * 0.3 + i * g * 0.4, y2 = wide ? h * 0.24 + ((i * 2) % 5) * g * 1.75 : 18 + ((i * 2) % 5) * 21, dx = Math.abs(y1 - y0), d2 = Math.abs(y2 - y1), end = X - (wide ? w * 0.045 : 18) - (i % 2) * g, x2 = Math.max(x1 + dx + g, end - d2 - g * (1 + i * 0.5)); return `<path pathLength="1000" style="--i:${i}" d="M${wide ? 0 : 54} ${y0}H${x1}L${x1 + dx} ${y1}H${x2}L${x2 + d2} ${y2}H${end}" fill="none" stroke="${o.colour}" stroke-width="${th}" stroke-linejoin="round"/>` + M.roundel(end, y2, th * 1.15, i); }).join('') + (wide ? `<circle cx="${X * 0.55}" cy="${h * 0.33 + g * 2}" r="${th * 0.6}" fill="#fff" stroke="#1c1c22" stroke-width="${th * 0.25}"/>` : ''); }
logo();

/* ---------- the map on screen ---------- */
function measure() { const b = $('#mapbox').getBoundingClientRect(); G = M.geometry(b.width, b.height); $('#map').setAttribute('viewBox', `0 0 ${b.width} ${b.height}`); }
function purse(delta) { $('#purses').innerHTML = OWNERS.map((o, i) => `<div class="purse ${phase === 'dig' && road.diggers[block] === i ? 'dig' : ''}" style="--c:${o.colour}"><i>${o.letter}</i>${signed(purses[i])}<span>${o.name}</span>${delta && delta[i] ? `<em>${delta[i] > 0 ? '+' : '−'}${Math.abs(delta[i])}</em>` : ''}</div>`).join(''); }
const past = () => digs.map((d, b) => d ? M.trench(G, b, d.lane) + (d.hit ? M.crash(G, b, d.lane, d.hit.o) : '') : '').join('');
function redraw(o = {}) {
  measure(); const svg = $('#map');
  if (phase === 'choose') { const own = road.lines.filter(l => l.o === who); svg.innerHTML = M.base(G) + M.line(G, road, who, l => L.seenLane(l, choices[l.id] === L.CHECKED ? L.CHECKED : L.SHOWN), { ghost: l => !choices[l.id] }); $('#taps').innerHTML = own.map(l => { const c = choices[l.id], [x, y] = G.P(G.mid(l.b), G.lane(L.seenLane(l, c === L.CHECKED ? L.CHECKED : L.SHOWN))), w = G.down ? 104 : Math.max(118, G.run * 0.62), h = Math.max(45, G.gap * 0.9), t = ['Hidden', 'Shown: 1', 'Checked: 2'][c], left = Math.min(G.w - w, Math.max(G.down ? 64 : 0, x - w / 2)), top = Math.min(G.h - h, Math.max(0, y - h / 2)); return `<button type="button" class="own ${c ? 'on' : ''}" data-l="${l.id}" style="--c:${OWNERS[who].colour};left:${left}px;top:${top}px;width:${w}px;height:${h}px" aria-label="${BLOCKS[l.b]}: ${t}${round ? `, drawn in ${l.year}` : ''}">${t}${round ? `<small>drawn ${l.year}</small>` : ''}</button>`; }).join(''); $$('.own').forEach(b => b.addEventListener('click', () => flip(+b.dataset.l))); }
  else { svg.innerHTML = M.base(G, { active: phase === 'dig' ? block : -1 }) + M.publicMap(G, road, choices, o) + past(); $('#taps').innerHTML = ''; }
}
addEventListener('resize', () => { const on = document.body.dataset.on; if (on === 'start') logo(); if (on === 'play' && road) { redraw(); if (phase === 'dig' && !digs[block]) lanes(); } });
$('#map').addEventListener('click', e => { const i = e.target.closest('.icon'); if (!i) return; sounds.icon(+i.dataset.icon); const p = $('.pic', i); p.classList.remove('fun'); void p.getBoundingClientRect(); p.classList.add('fun'); });

/* ---------- choosing in secret ---------- */
function flip(id) { const l = road.lines[id], n = round ? 3 : 2; choices[id] = (choices[id] + 1) % n; [sounds.hide, sounds.show, sounds.check][choices[id]](); buzz(8); redraw(); $(`.own[data-l="${id}"]`)?.focus({ preventScroll: true }); cost(); }
function cost() { const mine = road.lines.filter(l => l.o === who), c = mine.reduce((a, l) => a + L.price(choices[l.id]), 0); say(`${people > 1 ? `${OWNERS[who].name}: tap` : 'You are Water. Tap'} your lines to show or hide them. ${round ? 'Old drawings may be wrong. Checking on site costs 2. ' : ''}<b>${c ? `Cost: ${c}` : 'Showing nothing'}</b>`, OWNERS[who].colour); }
function meet(o) {
  who = o; phase = 'pass'; const w = OWNERS[o]; purse(); $('#taps').innerHTML = ''; measure(); $('#map').innerHTML = M.base(G);
  if (people === 1) return choose(); timer.stop(); timer.set(TIMES[round].choose); $('#time').textContent = mmss(TIMES[round].choose);
  const p = $('#pass'); p.hidden = false; p.style.setProperty('--c', w.colour); p.innerHTML = `<div class="big">${w.letter}</div><h3>Pass this to ${w.name}</h3><p>Everybody else, please admire the ceiling.</p><button type="button" class="go">I am ${w.name}</button>`; sounds.ding(); const b = $('button', p); b.focus({ preventScroll: true }); b.onclick = () => { p.hidden = true; choose(); };
  const me = runId; setTimeout(() => { if (me === runId && who === o && !p.hidden) { p.hidden = true; choose(); } }, 8000);
}
function choose() { phase = 'choose'; stage(people > 1 ? `${OWNERS[who].name} decides` : 'Your secret'); redraw(); cost(); act('Done', next); onTime = next; timer.set(TIMES[round].choose); timer.start(); shown = -1; }
function next() { timer.stop(); if (who + 1 < people) meet(who + 1); else table(); }
async function table() {
  const me = ++runId; phase = 'table'; Object.assign(choices, L.others(road, people, seed, opening)); const before = purses; purses = L.pay(road, choices, purses); const n = road.lines.filter(l => choices[l.id]).length; stage('Maps on the table'); act(null); redraw({ cls: 'drawing', delay: 260 }); purse(purses.map((p, i) => p - before[i])); say(`${n} of 20 lines are on the map. ${n < 20 ? `${20 - n} are somebody’s secret.` : 'All of them!'}`); for (let i = 0; i < 5; i++) setTimeout(() => { if (me === runId) sounds.draw(i); }, i * 260);
  await pause(2000); if (me !== runId) return; act('Start digging', () => digAt(0)); onTime = () => digAt(0); timer.set(12); timer.start(); $('#act').focus({ preventScroll: true });
}

/* ---------- digging together ---------- */
function digAt(b) {
  ++runId; phase = 'dig'; block = b; const o = OWNERS[road.diggers[b]], here = road.lines.filter(l => l.b === b), secret = here.filter(l => !choices[l.id]).length, old = here.some(l => choices[l.id] === L.SHOWN && l.old); stage(`Dig ${b + 1} of 6`); redraw(); purse(); lanes(); act(null);
  say(`${o.name} must dig at ${BLOCKS[b]}. ${secret ? `<b>${secret} ${secret === 1 ? 'line' : 'lines'} here ${secret === 1 ? 'is' : 'are'} not on the map.</b>` : '<b>Every owner here has shown a line.</b>'} ${old ? 'One drawing is very old.' : ''} Tap a lane.`, o.colour); onTime = () => { const f = L.clear(road, choices, b); bore(f[(seed + b) % f.length]); }; timer.set(TIMES[round].dig); timer.start(); shown = -1;
}
function lanes() { const free = L.clear(road, choices, block); $('#taps').innerHTML = Array.from({ length: LANES }, (_, l) => { const [x, y] = G.P(G.along(block), G.lane(l) - G.gap / 2), [u, v] = G.P(G.run, G.gap); return `<button type="button" class="lane ${free.includes(l) ? '' : 'used'}" data-lane="${l}" style="left:${x}px;top:${y}px;width:${u}px;height:${v}px" aria-label="Lane ${l + 1}${free.includes(l) ? ', looks free' : ', a line is drawn here'}"></button>`; }).join(''); $$('.lane').forEach(b => b.addEventListener('click', () => { if (b.classList.contains('used')) { sounds.hide(); say('There is a line drawn in that lane. Pick another.', OWNERS[road.diggers[block]].colour); return; } bore(+b.dataset.lane); })); }
async function bore(lane) {
  if (phase !== 'dig' || digs[block]) return; const me = ++runId, b = block, before = purses; timer.stop(); $('#taps').innerHTML = ''; digs[b] = { ...L.dig(road, choices, purses, b, lane), lane }; const r = digs[b]; $('#map').insertAdjacentHTML('beforeend', M.trench(G, b, lane, 'go')); sounds.drill(); buzz([30, 20, 30, 20, 30]); await pause(620, { skip: false }); if (me !== runId) return;
  purses = r.purses; purse(purses.map((p, i) => p - before[i])); const secret = road.lines.find(l => l.b === b && !choices[l.id]);
  if (r.hit) { const o = OWNERS[r.hit.o]; $('#map').insertAdjacentHTML('beforeend', M.crash(G, b, lane, r.hit.o)); sounds[o.id](); buzz([90, 40, 120]); say(`<b>${fill(SAY.hit, { o: o.name, b: BLOCKS[b], j: '' })}</b> ${choices[r.hit.id] ? fill(SAY.moved, { o: o.name }) : ''} ${HITS[o.id]}`, o.colour); }
  else if (r.full) { redraw({ lit: true }); sounds.full(); say(SAY.full, '#1f8a5b'); } else { sounds.clean(); say(secret ? fill(SAY.lucky, { n: 'Something' }) : SAY.clean); }
  const on = () => b < 5 ? digAt(b + 1) : done(); act(b < 5 ? 'Next block' : 'Count the coins', on); onTime = on; timer.set(7); timer.start(); $("#act").focus({ preventScroll: true });
}

/* ---------- a round ---------- */
function startRound(r) {
  ++runId; round = r; road = roads[r]; choices = Object.fromEntries(road.lines.map(l => [l.id, 0])); digs = []; opening = r ? L.nextTrust(L.openness(roads[0], tries[0].choices, people)) : 0.6; go('play'); purse(); sounds.call();
  if (!r) return meet(0); phase = 'talk'; measure(); $('#map').innerHTML = M.base(G); $('#taps').innerHTML = ''; stage(people > 1 ? 'Talk first' : 'A new road'); say(people > 1 ? 'A new road. Some drawings are very old and may be wrong. <b>You may agree on anything now. Nobody has to keep it.</b>' : `A new road. Some drawings are very old and may be wrong. <b>The others remember how open you were: ${opening > 0.7 ? 'they trust you.' : opening > 0.4 ? 'they are watching.' : 'they are hiding too.'}</b>`); act('We are ready', () => { timer.stop(); meet(0); }); onTime = () => meet(0); timer.set(TIMES[1].talk); timer.start();
}
const STAR = on => `<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="19" fill="${on ? '#f3c53c' : 'none'}" stroke="#1c1c22" stroke-width="6"/>${on ? '<path d="M25 13l3.500 8l8.500 .8l-6.500 5.500l2 8.500l-7.500 -4.600l-7.500 4.600l2 -8.500l-6.500 -5.500l8.500 -.8z" fill="#1c1c22"/>' : ''}</svg>`;
async function done() {
  const me = ++runId; timer.stop(); phase = 'end'; const start = round ? L.sum(tries[0].purses) : PURSE * 5, total = L.sum(purses); tries[round] = { choices: { ...choices }, digs: [...digs], purses: [...purses] }; const gain = total - start, n = L.stars(gain, road), e = ENDS[n], order = OWNERS.map((o, i) => [o, purses[i]]).sort((a, b) => b[1] - a[1]), max = Math.max(1, order[0][1]);
  go('result'); $('#rtitle').textContent = e[0]; $('#rline').textContent = `${gain >= 0 ? `Up ${gain}` : `Down ${-gain}`} this round. ${e[1]}`; $('#rank').innerHTML = order.map(([o, p]) => `<div class="rk" style="--c:${o.colour}">${o.name}<span style="width:${Math.max(0, p) / max * 92}%"></span><b>${signed(p)}</b></div>`).join(''); countUp($('#rsum'), total, { from: start, show: signed }); $('#on').textContent = round ? 'See the whole map' : 'Next road'; $('#on').onclick = () => round ? reveal() : startRound(1); $('#stars').setAttribute('aria-label', `${n} of 3 stars`); $('#stars').innerHTML = [0, 1, 2].map(() => `<i>${STAR(false)}</i>`).join('');
  if (n > 1) { sounds.win(n); burst({ host: $('#party'), count: n * 26, ms: 4600, gravity: 90, drag: 0.9, make: (i, W, H) => ({ x: Math.random() * W, y: -20 - Math.random() * H * 0.8, vx: 0, vy: 130, va: 0, a: 0, o: i % 5, z: 9 + Math.random() * 9 }), draw: (g, b, t) => { g.strokeStyle = g.fillStyle = OWNERS[b.o].colour; g.lineWidth = b.z * 0.7; g.beginPath(); g.moveTo(0, -b.z * 5); g.lineTo(0, 0); g.stroke(); g.beginPath(); g.arc(0, 0, b.z, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, b.z * 0.45, 0, 7); g.fill(); } }); }
  for (let i = 0; i < n; i++) { await pause(380, { skip: false }); if (me !== runId) return; const q = $$('#stars i')[i]; q.innerHTML = STAR(true); q.className = 'in'; sounds.star(i); buzz(20); }
}

/* ---------- the reveal ---------- */
function reveal() {
  const me = ++runId; timer.stop(); phase = 'end'; const total = purses.length ? L.sum(purses) : PURSE * 5, best = PURSE * 5 + L.bestGain(roads[0]) + L.bestGain(roads[1]), last = tries[1] ? 1 : 0, t = tries[last] ?? { choices: {}, digs: [] }, R = roads[last]; $('#byline').textContent = `Team ${team} finished with ${signed(total)} coins. With every map on the table, five owners finish with ${best}.`; go('reveal');
  const b = $('#whole').getBoundingClientRect(), g = M.geometry(b.width, b.height); $('#whole').setAttribute('viewBox', `0 0 ${b.width} ${b.height}`); $('#whole').innerHTML = M.base(g) + M.lift(OWNERS.map((_, i) => M.line(g, R, i, l => l.lane, { cls: 'drawing', delay: i * 420, lit: true })).join('')) + R.lines.map(l => { const c = t.choices[l.id] ?? 0; return M.station(g, l.b, l.lane) + (c && L.seenLane(l, c) === l.lane ? '' : M.tag(g, l, l.lane, c ? 'drawn wrong' : 'hidden')); }).join(''); OWNERS.forEach((_, i) => setTimeout(() => { if (me === runId) sounds.draw(i); }, calm() ? 0 : i * 420));
  $('#key').textContent = `Road ${last + 1}, with every line where it really runs. Black labels mark what the group did not know.`;
  const row = (n, f, o) => `<tr><td>${n}</td>${tries.map(x => `<td>${x ? f(x) : '–'}</td>`).join('')}<td>${o}</td></tr>`; $('#table').innerHTML = `<table><tr><th></th><th>Your road 1</th><th>Your road 2</th><th>Open road</th></tr>${row('Lines shown, of 20', x => Object.values(x.choices).filter(Boolean).length, 20)}${row('Lines hit', x => x.digs.filter(d => d?.hit).length, 0)}${row('Blocks with a full, correct map, of 6', x => x.digs.filter(d => d?.full).length, 6)}${row('Coins at the end', x => signed(L.sum(x.purses)), best)}</table>`;
  mountCode($('#code'), { game: GAME_ID, team, seed, score: total });
}
$('#begin').addEventListener('submit', e => { e.preventDefault(); team = ($('#team').value.trim() || 'TEAM').toUpperCase(); seed = Math.min(99, Math.max(1, parseInt($('#seed').value, 10) || 1)); save('cm-team', team); roads = [0, 1].map(r => L.makeRoad(seed, r)); purses = L.newPurses(); tries = [null, null]; startRound(0); });
$('#again').addEventListener('click', () => { ++runId; go('start'); logo(); });
hostSkip($('#host'), () => { if (!roads) return; $('#pass').hidden = true; if (document.body.dataset.on === 'play' && digs.length) tries[round] = { choices: { ...choices }, digs: [...digs], purses: [...purses] }; reveal(); });
muteButton($('#mute'), m => `<svg viewBox="0 0 30 30" width="28"><path fill="#1c1c22" d="M3 11h6l8 -7v22l-8 -7H3z"/><path fill="none" stroke="${m ? '#d62839' : '#1c1c22'}" stroke-width="3" d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}"/></svg>`);
$('#team').value = load('cm-team') ?? '';
