import { GAME_ID, ROUNDS, DICE, SHOPS, CARDS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import { sounds } from './sounds.js';
import { $, $$, go, pause, buzz, calm, countUp, hostSkip, load, save } from '../../shared/shell.js';
import { createTimer, mmss } from '../../shared/timer.js';
import { muteButton } from '../../shared/sound.js';
import { burst } from '../../shared/celebrate.js';
import { mountCode } from '../../shared/reveal.js';

const HOUSE = '<img src="art/house.webp" alt="">', INK = ['#8a4a2a', '#2c605c', '#a8432a', '#5d5a2c', '#7a4a63', '#36506e'], RANGE = { plain: '1 to 6', calm: '3 or 4', wild: '0 to 7' };
let rounds, m, s, finals = [null, null], picks = [[], []], team = '', seed = 1, runId = 0, chosen = null, played = null, phase = 'busy', late = false, shown = -1, spin = [];
const name = i => SHOPS[m.shops[i]].name, fill = (t, o) => t.replace(/\{(\w)\}/g, (_, k) => o[k]), say = (t, loud) => { $('#say').textContent = t; $('#say').classList.toggle('loud', !!loud); };
$('.march').innerHTML = Array.from({ length: 6 }, (_, i) => `<img src="art/${i % 3 ? 'house' : 'done'}.webp" alt="" style="--i:${i}">`).join('');

/* ---------- dice with real sides ---------- */
const SPOT = { 0: [], 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8], 7: [0, 2, 3, 4, 5, 6, 8] };
const SIDE = ['rotateY(0deg)', 'rotateY(180deg)', 'rotateY(90deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)'], TURN = [[0, 0], [0, 180], [0, -90], [0, 90], [-90, 0], [90, 0]];
const side = (v, dark) => `<svg viewBox="0 0 30 30">${SPOT[v].map(p => `<circle cx="${7 + (p % 3) * 8}" cy="${7 + Math.floor(p / 3) * 8}" r="2.900" fill="${dark ? '#fdf5df' : '#3a2116'}"/>`).join('')}</svg>`;
const cube = kind => DICE[kind].map((v, i) => `<i style="transform:${SIDE[i]} translateZ(calc(var(--d, 38px) / 2))">${side(v, kind === 'wild')}</i>`).join('');
function dress(i) { const d = $(`#die${i}`), k = s.dice[i]; if (d.dataset.kind === k) return; d.dataset.kind = k; d.className = 'die ' + k; d.firstChild.innerHTML = cube(k); $(`#shop${i} .kind`).textContent = RANGE[k]; }
function turn(i, face) { const c = $(`#die${i} .cube`), p = spin[i] ?? [0, 0], next = [0, 1].map(a => { const full = calm() ? 0 : 360 * (a ? 1 : 2), base = Math.round(p[a] / 360) * 360 + full; return base + TURN[face][a]; }); spin[i] = next; c.style.setProperty('--rx', next[0] + 'deg'); c.style.setProperty('--ry', next[1] + 'deg'); }

/* ---------- the board: shops in a loop ---------- */
function plan(n) {
  const wide = innerWidth >= 900, cols = wide ? 3 : 2, rows = wide ? 2 : 3, strip = n === 6 ? (wide ? 17 : 13) : 0, gx = wide ? 3 : 3.5, gy = wide ? 4 : 3, w = (100 - gx * (cols + 1)) / cols, h = (100 - strip - gy * (rows + 1)) / rows, at = [];
  for (let i = 0; i < 6; i++) { const r = Math.floor(i / cols), c = r % 2 ? cols - 1 - i % cols : i % cols; at.push([gx + c * (w + gx), gy + r * (h + gy), w, h]); }
  return { shops: at.slice(0, n), street: n === 6 ? [gx, 100 - strip, 100 - 2 * gx, strip - gy] : at[5] };
}
let where;
function board() {
  where = plan(m.shops.length); const box = ([x, y, w, h]) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%`, mid = ([x, y, w, h]) => [x + w / 2, y + h / 2], pts = [...where.shops, where.street].map(mid); if (m.shops.length === 6) pts[6][0] = pts[5][0];
  $('#board').innerHTML = `<svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${pts.map(p => p.join(' ')).join('L')}" fill="none" stroke="#a8432a" stroke-width="9" vector-effect="non-scaling-stroke"/><path d="M${pts.map(p => p.join(' ')).join('L')}" fill="none" stroke="#ecddba" stroke-width="2.500" stroke-dasharray="9 8" vector-effect="non-scaling-stroke"/></svg>`
    + m.shops.map((id, i) => `<button type="button" class="shop" id="shop${i}" style="--c:${INK[i]};${box(where.shops[i])}"><span class="name">${i + 1} ${SHOPS[id].name}<small></small></span><span class="pile"></span><span class="die" id="die${i}"><span class="cube"></span></span><span class="kind"></span></button>`).join('')
    + `<div class="street" style="${box(where.street)}" data-strip="${m.shops.length === 6 ? 1 : 0}"><span class="lab">Finished: <b id="done">0</b></span><span id="homes"></span></div>`;
  spin = []; m.shops.forEach((_, i) => { dress(i); $(`#shop${i}`).addEventListener('click', () => pickShop(i)); });
}
function piles() {
  s.trays.forEach((t, i) => { const el = $(`#shop${i} .pile`), have = el.children.length, W = el.clientWidth, size = innerWidth >= 900 ? innerWidth * 0.034 : 30, H = el.clientHeight, row = Math.max(2, Math.floor((W - size) / (size * 0.46)) + 1), n = Math.min(t === Infinity ? 14 : t, row * Math.max(2, Math.floor((H - size) / (size * 0.55)) + 1)); $(`#shop${i} small`).textContent = t === Infinity ? 'never runs out' : `${t} waiting`;
    if (have > n) [...el.children].slice(n).forEach(c => c.remove()); for (let q = have; q < n; q++) el.insertAdjacentHTML('beforeend', HOUSE); [...el.children].forEach((c, q) => { c.style.left = (q % row) * size * 0.46 + 'px'; c.style.bottom = Math.floor(q / row) * size * 0.55 + 'px'; c.style.zIndex = 20 - Math.floor(q / row); });
    $(`#shop${i}`).setAttribute('aria-label', `${name(i)}, ${t === Infinity ? 'never runs out' : t + ' waiting'}, dice ${RANGE[s.dice[i]]}`); });
  const box = $('#homes'), W = $('.street').clientWidth, size = innerWidth >= 900 ? innerWidth * 0.026 : 28, from = $('.street').dataset.strip === '1' ? size * 4.2 : 5, step = Math.min(size * 0.8, (W - size - from) / Math.max(1, s.done - 1)); while (box.children.length < s.done) box.insertAdjacentHTML('beforeend', '<img src="art/done.webp" alt="">'); [...box.children].forEach((c, i) => { c.style.left = from + i * step + 'px'; }); $('#done').textContent = s.done;
}
addEventListener('resize', () => { if (m && document.body.dataset.on === 'play') { board(); piles(); } });

/* ---------- a day ---------- */
const ICON = { steady: `<svg viewBox="0 0 40 36"><rect x="7" y="5" width="26" height="26" rx="8" fill="#b9d3cd" stroke="#3a2116" stroke-width="2"/>${[[14, 12], [20, 18], [26, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#3a2116"/>`).join('')}</svg>`, uncle: `<svg viewBox="0 0 40 36"><rect x="7" y="5" width="26" height="26" fill="#c4432b" stroke="#3a2116" stroke-width="2" transform="rotate(14 20 18)"/>${[[13, 11], [13, 18], [13, 25], [27, 11], [27, 18], [27, 25], [20, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.300" fill="#fdf5df"/>`).join('')}</svg>`, tea: '<img src="art/chai.webp" alt="">', tray: '<img src="art/house.webp" alt="">' };
function newDay() {
  if (L.over(m, s)) return finish(); chosen = null; played = null; phase = 'card'; const d = s.day, out = m.outs[d];
  $('#day').textContent = `Day ${d + 1} of ${m.days}`; $('#cards').className = 'cards'; $('#cards').innerHTML = m.offers[d].map((c, i) => `<button type="button" class="card" data-c="${c}" aria-pressed="false" style="--i:${i}">${ICON[c]}<b>${CARDS[c].name}</b><span>${CARDS[c].does}</span></button>`).join(''); $$('.card').forEach(b => b.addEventListener('click', () => pickCard(b.dataset.c)));
  $$('.shop').forEach((b, i) => { b.classList.toggle('dark', i === out); b.classList.remove('can', 'no'); }); $$('.steam').forEach(x => x.remove()); $('#cup').disabled = false; $('#cup').classList.remove('go'); score();
  if (out >= 0) { say(fill(SAY.out, { n: name(out) }), true); sounds.out(); } else if (m.outs[d + 1] >= 0) say(SAY.soon, true); else if (!d) say(SAY.start); 
  if (late) { rollDay(); }
}
const score = () => { $('#points').textContent = s.done * 3; };
const canTake = (c, i) => L.allowed(s, c, i) && !(c === 'tea' && m.outs[s.day] === i);
function pickCard(c) { if (phase !== 'card' || played) return; chosen = chosen === c ? null : c; sounds.card(); buzz(6); $$('.card').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === chosen)); $$('.shop').forEach((b, i) => { b.classList.toggle('can', !!chosen && canTake(chosen, i)); b.classList.toggle('no', !!chosen && !canTake(chosen, i)); }); say(chosen ? `${CARDS[chosen].name}: which shop?` : 'Play one card, then roll.'); }
function pickShop(i) {
  if (phase !== 'card') return; if (!chosen) { sounds.tap(i); say(`${SHOPS[m.shops[i]].by} runs this shop. Dice: ${RANGE[s.dice[i]]}.`); return; } if (!canTake(chosen, i)) { sounds.tap(0); return; }
  played = [chosen, i]; s = L.playCard(s, chosen, i); sounds.place(); setTimeout(() => sounds[played ? played[0] : 'place'](), 90); buzz(15); $('#cards').classList.add('spent'); $$('.shop').forEach(b => b.classList.remove('can', 'no')); say(fill(CARDS[chosen].said, { n: SHOPS[m.shops[i]].by })); dress(i); if (chosen === 'tea') $(`#shop${i}`).insertAdjacentHTML('beforeend', '<span class="steam"><img src="art/chai.webp" alt=""></span>'); chosen = null; piles(); $('#cup').classList.add('go');
}
$('#cup').addEventListener('click', () => { if (phase === 'card') rollDay(); });
async function rollDay() {
  phase = 'busy'; const me = runId, d = s.day, quick = late, before = s; picks[m.round].push(played); s = L.roll(m, s); const day = s.log.at(-1); chosen = null; $$('.shop').forEach(b => b.classList.remove('can', 'no')); if (!played && !quick) say(SAY.none); const cup = $('#cup'); cup.disabled = true; cup.classList.remove('go'); 
  if (!quick) { cup.classList.add('shake'); sounds.shake(); buzz([15, 25, 15, 25, 15]); await pause(420, { skip: false }); cup.classList.remove('shake'); if (me !== runId) return; }
  m.shops.forEach((_, i) => { if (m.outs[d] === i) return; turn(i, m.faces[d][i]); const el = $(`#die${i}`); el.classList.remove('toss'); void el.offsetWidth; if (!quick) { el.classList.add('toss'); setTimeout(() => { if (me === runId) sounds.land(i); }, calm() ? 0 : 480 + i * 45); } });
  if (!quick) await pause(860, { skip: false }); if (me !== runId) return;
  const gaps = day.rolls.map((r, i) => [i, r - day.moved[i], r]).filter(g => g[1] > 0); gaps.forEach(([i, g]) => $(`#shop${i}`).insertAdjacentHTML('beforeend', `<span class="miss">${g} wasted</span>`)); if (gaps.length && !quick) sounds.short();
  // houses leave their trays and march to the next shop
  const mid = $('#board').getBoundingClientRect(), centre = b => [(b[0] + b[2] * 0.3) / 100 * mid.width, (b[1] + b[3] * 0.55) / 100 * mid.height], spots = [...where.shops, where.street].map(centre);
  s = { ...s, }; const after = s; s = { ...after, trays: before.trays.map((t, i) => t - day.moved[i]), done: before.done }; piles(); s = after;
  if (!quick && !calm()) { day.moved.forEach((n, i) => { for (let q = 0; q < Math.min(n, 9); q++) { const w = document.createElement('img'); w.src = `art/${i === m.shops.length - 1 ? 'done' : 'house'}.webp`; w.className = 'walker'; $('#board').append(w); const [x0, y0] = spots[i], [x1, y1] = spots[i + 1], o = (q % 3) * 13 - 13, k = []; for (let z = 0; z <= 8; z++) { const t = z / 8, hop = z % 2 ? -9 : 0; k.push({ transform: `translate(${x0 + (x1 - x0) * t + o}px,${y0 + (y1 - y0) * t + hop}px) rotate(${z % 2 ? 6 : -6}deg)` }); } w.animate(k, { duration: 520, delay: q * 55, fill: 'both' }).onfinish = () => w.remove(); } }); for (let q = 0; q < 6; q++) setTimeout(() => { if (me === runId) sounds.tap(q); }, q * 90); await pause(780, { skip: false }); $$('.walker').forEach(w => w.remove()); }
  if (me !== runId) return; piles(); score(); if (day.moved.at(-1) && !quick) sounds.done();
  const worst = gaps.sort((a, b) => b[1] - a[1])[0]; if (!quick) say(worst ? fill(SAY.empty, { n: name(worst[0]), r: worst[2], h: day.before[worst[0]] || 'none' }) : SAY.smooth);
  await pause(quick ? 90 : worst ? 900 : 500); $$('.miss').forEach(x => x.remove()); if (me === runId) newDay();
}
const timer = createTimer({ seconds: 300, onTick(t) { $('#time').textContent = mmss(t); $('#time').classList.toggle('last', t <= 30); if (t <= 10 && t > 0 && t !== shown) sounds.tick(); shown = t; }, onEnd() { late = true; say(SAY.late, true); if (phase === 'card') rollDay(); } });
function startRound(r) { ++runId; m = rounds[r]; s = L.newState(m); picks[r] = []; late = false; go('play'); board(); piles(); if (r) say('A new street, with one more shop. Same dice. More people to wait for.'); timer.set(ROUNDS[r].seconds); timer.start(); newDay(); if (r) say('A new street, with one more shop. Same dice. More people to wait for.'); }

/* ---------- small things on the table ---------- */
let bites = 0; $('#biscuit').addEventListener('click', () => { bites = (bites + 1) % 3; sounds.bite(); $('#biscuit img').src = `art/biscuit${bites}.webp`; }); $('#chai').addEventListener('click', () => { sounds.tea(); $('#chai img').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(40deg)' }, { transform: 'rotate(0)' }], { duration: calm() ? 1 : 600 }); });

/* ---------- end of a round ---------- */
const good = [null, null], patient = i => good[i] ??= L.patient(rounds[i]);
async function finish() {
  phase = 'busy'; timer.stop(); const me = ++runId, r = m.round; finals[r] = s; const p = L.points(s), n = L.stars(p, L.points(patient(r))), left = L.waiting(s), end = ENDS[n]; await pause(500); if (me !== runId) return;
  go('result'); $('#rtitle').textContent = end[0]; $('#rline').textContent = end[1]; $('#rfacts').textContent = `${s.done} houses finished: ${s.done * 3}. ${left} left half-done: minus ${left}.`; $('#on').textContent = r ? 'Where the days went' : 'The next street'; $('#on').onclick = () => r ? reveal() : startRound(1);
  $('#stars').setAttribute('aria-label', `${n} of 3 stars`); $('#stars').innerHTML = [0, 1, 2].map(() => '<i><img class="off" src="art/done.webp" alt=""></i>').join(''); countUp($('#rpoints'), p, { ms: 1200 });
  if (n > 1) { sounds.win(n); const pics = ['house', 'done'].map(q => Object.assign(new Image(), { src: `art/${q}.webp` })); burst({ host: $('#party'), count: n * 22, ms: 4600, gravity: 520, make: (i, W, H) => ({ x: Math.random() * W, y: -40 - Math.random() * H * 0.7, vx: (Math.random() - 0.5) * 90, vy: 60, i: i % 2, z: 34 + Math.random() * 26 }), draw: (g, b) => g.drawImage(pics[b.i], -b.z / 2, -b.z / 2, b.z, b.z) }); }
  for (let i = 0; i < n; i++) { await pause(380, { skip: false }); if (me !== runId) return; $$('#stars i')[i].innerHTML = '<img class="in" src="art/done.webp" alt="">'; sounds.star(i); buzz(20); }
}

/* ---------- the reveal ---------- */
function reveal() {
  ++runId; phase = 'busy'; timer.stop(); const mine = rounds.map((q, i) => finals[i] ?? L.newState(q)), best = rounds.map((_, i) => patient(i)), none = rounds.map(q => L.run(q, () => null)), flat = rounds.map(L.calmDays), sum = (a, f) => a.reduce((x, y) => x + f(y), 0), total = sum(mine, L.points);
  $('#byline').textContent = `Team ${team} scored ${total}. A patient builder with the same dice scored ${sum(best, L.points)}.`;
  const by = {}; mine.forEach((q, i) => q.log.forEach(d => d.rolls.forEach((r, k) => { const id = rounds[i].shops[k]; by[id] ??= [0, 0]; by[id][0] += r; by[id][1] += d.moved[k]; }))); const max = Math.max(1, ...Object.values(by).map(v => v[0]));
  $('#lost').innerHTML = Object.keys(SHOPS).filter(id => by[id]).map(id => { const [r, u] = by[id], k = 72 / max; return `<div class="lrow"><span>${SHOPS[id].name}</span><div class="bar"><span style="width:${u * k}%">${u} used</span><em style="width:${(r - u) * k}%"></em><u>${r - u} wasted</u></div></div>`; }).join('') || '<p>No days were played.</p>';
  const way = (t, a, extra = '') => { const d = sum(a, q => q.done); return `<div class="way"><span>${t}${extra}</span><div class="trail"><div class="run" style="width:${d * 0.78}%"></div><b>${d}</b></div></div>`; };
  $('#ways').innerHTML = way('You', mine) + way('The patient builder, same dice', best) + way('No cards at all, same dice', none) + way('No cards, but every dice a calm 3 or 4', flat);
  const word = p => p ? `${CARDS[p[0]].name}, ${p[2]}` : '–', named = (p, q) => p ? word([p[0], p[1], SHOPS[q.shops[p[1]]].name]) : 'no card';
  $('#picks').innerHTML = rounds.map((q, i) => `<div class="ptable"><span class="h">Day</span><span class="h">You, street ${i + 1}</span><span class="h">Patient</span>${best[i].picks.map((p, d) => `<span>${d + 1}</span><span>${d < picks[i].length ? named(picks[i][d], q) : 'not played'}</span><span>${named(p, q)}</span>`).join('')}</div>`).join('');
  mountCode($('#code'), { game: GAME_ID, team, seed, score: total }); go('reveal'); sounds.steady();
}
$('#begin').addEventListener('submit', e => { e.preventDefault(); team = ($('#team').value.trim() || 'TEAM').toUpperCase(); seed = Math.min(99, Math.max(1, parseInt($('#seed').value, 10) || 1)); save('cm-team', team); rounds = ROUNDS.map((_, i) => L.makeRound(seed, i)); finals = [null, null]; picks = [[], []]; good[0] = good[1] = null; startRound(0); });
$('#again').addEventListener('click', () => { ++runId; go('start'); });
hostSkip($('#host'), () => { if (!rounds) return; if (document.body.dataset.on === 'play') finals[m.round] = s; reveal(); });
muteButton($('#mute'), x => `<svg viewBox="0 0 30 30" width="28"><path fill="#3a2116" d="M3 11h6l8 -7v22l-8 -7H3z"/><path fill="none" stroke="#3a2116" stroke-width="2.500" stroke-linecap="round" d="${x ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}"/></svg>`);
$('#team').value = load('cm-team') ?? '';
