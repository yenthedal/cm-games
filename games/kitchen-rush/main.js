import { GAME_ID, SHIFT, VIEW, COLD, OUT, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let meals, k = 0, meal, starts, crew, closed, total = 0, before = 0, got = 0, top = 0, log = [[], []], t0 = 0, loop = 0, sec = -1, live = false, away = false, lineX = 0, unit = 10;
const say = (t, c = '') => { const s = $('#say'); s.textContent = t; s.className = c; }, words = (t, o) => t.replace(/\{(\w)\}/g, (_, q) => o[q]);
const F = flow({
  id: GAME_ID, sounds, next: 'Day two', end: 'What was going on?',
  prepare(seed) { meals = L.makeGame(seed); total = 0; log = [[], []]; }, play() { before = total; got = top = 0; ready(0); }, partial() { live = false; clearInterval(loop); return { score: total }; },
  star: A.plate, speaker: m => `<svg viewBox="0 0 30 30" width="28"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.I.green}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.I.red : A.I.green}" stroke-width="3"/></svg>`,
  party(n, host) { burst({ host, count: 34 * n, ms: 4400, gravity: 520, drag: 0.2, make: (i, W, H) => ({ x: W * (i % 2 ? 0.05 : 0.95), y: H, vx: (i % 2 ? 1 : -1) * (80 + Math.random() * W * 0.5), vy: -420 - Math.random() * H * 0.75, o: i % 3, wait: Math.floor(i / 12) * 0.28, z: 8 + Math.random() * 10 }), draw(g, b) { g.lineWidth = 2.5; g.strokeStyle = A.I.green; g.fillStyle = [A.I.red, A.I.yellow, A.I.card][b.o]; g.beginPath(); if (b.o === 1) { g.ellipse(0, 0, b.z, b.z * 0.65, 0, 0, 7); } else if (b.o) { g.arc(0, 0, b.z * 0.8, 0, 7); } else { g.moveTo(-b.z, b.z * 0.6); g.quadraticCurveTo(0, -b.z * 1.6, b.z, b.z * 0.6); g.closePath(); } g.fill(); g.stroke(); } }); },
  reveal,
});
function hero() { const w = innerWidth, wide = w >= 820, W = wide ? w * 0.48 : w, H = wide ? innerHeight : 148; $('#hero').setAttribute('viewBox', `0 0 ${W} ${H}`); $('#hero').innerHTML = A.label(W, H); } hero(); $('#things').innerHTML = A.things;
addEventListener('resize', () => { hero(); if (document.body.dataset.on === 'play') { layout(); draw(now()); } });

function ready(i) {
  F.turn(); k = i; meal = meals[F.round][i]; starts = meal.dishes.map(() => null); closed = meal.dishes.map(() => false); crew = Array(meal.cooks).fill(null); live = false; sec = -1; away = false; $('#stage').textContent = meal.name; $('#gain').textContent = total;
  $('#crew').innerHTML = crew.map((_, n) => `<div class="cook" data-n="${n}">${A.cook(n)}${A.pot([A.I.yellow, A.I.red, A.I.card][n % 3])}<span></span></div>`).join('');
  $('#rail').innerHTML = `<div id="hatch"><span>Serving hatch</span></div>${meal.out ? `<div class="zone"></div><b class="ztag">${meal.out.n} ${meal.out.n === 1 ? 'cook' : 'cooks'} away</b>` : ''}` + meal.dishes.map((d, n) => `<button type="button" class="dish c${d.cooks}" data-n="${n}" aria-label="${d.name}: ${d.cooks} ${d.cooks === 1 ? 'cook' : 'cooks'}, ${d.len} seconds"><i class="fill"></i><b>${d.name}</b><span class="hands">${'<i></i>'.repeat(d.cooks)}</span></button>`).join('');
  $$('.dish').forEach(b => b.addEventListener('pointerdown', () => cook(+b.dataset.n))); $$('.dish').forEach(b => b.addEventListener('click', e => { if (!e.detail) cook(+b.dataset.n); })); layout(); draw(0);
  say(i || F.round ? meal.out ? `Look out for the red zone. ${meal.out.n === 1 ? 'A cook goes' : `${meal.out.n} cooks go`} missing there.` : 'People get hungry in bunches. The quiet minutes are yours.' : 'Dots are cooks. A bar is cooking time. Start it before it touches the hatch.'); $('#go').hidden = false; $('#go').textContent = 'Light the stove'; $('#go').onclick = open; $('#time').textContent = '1:02'; F.clock(F.round || i ? 12 : 25, open);
}
const now = () => live ? (Date.now() - t0) / 1000 : 0;
function layout() { const r = $('#rail'), w = r.clientWidth, h = r.clientHeight / meal.rows; lineX = w > 700 ? w * 0.05 : 30; unit = (w - lineX) / VIEW; $('#hatch').style.width = lineX + 'px'; $$('.dish').forEach((b, i) => { const d = meal.dishes[i]; b.style.width = Math.max(46, d.len * unit - 3) + 'px'; b.style.height = Math.min(h - 5, w > 700 ? 110 : 62) + 'px'; b.style.top = d.row * h + 'px'; }); }
function open() { F.turn(); live = true; t0 = Date.now(); $('#go').hidden = true; say(SAY.start); sounds.start(); F.clock(SHIFT, () => {}); clearInterval(loop); loop = setInterval(tick, 50); }
function tick() { if (document.body.dataset.on !== 'play' || !live) { clearInterval(loop); return; } const t = now(); draw(t); if (Math.floor(t) !== sec) { sec = Math.floor(t); second(sec); } if (t >= SHIFT + 0.4) shut(); }
function draw(t) {
  $$('.dish').forEach((b, i) => { const d = meal.dishes[i], x = lineX + (d.due - d.len - t) * unit; b.style.transform = `translateX(${x}px)`; b.style.setProperty('--in', Math.max(0, lineX - x - 3) + 'px'); b.style.visibility = closed[i] || x > $('#rail').clientWidth ? 'hidden' : ''; if (starts[i] != null) $('.fill', b).style.transform = `scaleX(${Math.min(1, (t - starts[i]) / d.len)})`; });
  const z = $('.zone'); if (z) { z.style.width = (meal.out.to - meal.out.from) * unit + 'px'; const x = lineX + (meal.out.from - t) * unit; z.style.transform = `translateX(${x}px)`; $('.ztag').style.transform = `translateX(${t > meal.out.to ? -999 : Math.max(lineX + 2, x)}px)`; }
}
function second(t) {
  meal.dishes.forEach((d, i) => { const b = $(`.dish[data-n="${i}"]`); if (closed[i]) return; if (starts[i] == null && t + d.len > d.due) { closed[i] = true; b.classList.add('missed'); sounds.late(); buzz(60); say(words(SAY.late, { d: d.name }), 'bad'); puff(d, '0', 'bad'); }
    if (starts[i] != null && t === starts[i] + d.len) { crew.forEach((c, n) => { if (c === i) crew[n] = null; }); b.classList.add('done'); people(); }
    if (starts[i] != null && t >= d.due) { closed[i] = true; const e = L.earn(d, starts[i]), hot = e === L.worth(d); total += e; got += e; $('#gain').textContent = total; hot ? sounds.hot() : sounds.cold(); puff(d, words(hot ? SAY.hot : SAY.cold, { p: e }), hot ? 'good' : 'meh'); } });
  const gone = meal.out && t >= meal.out.from && t < meal.out.to; if (gone !== away && meal.out) { away = gone; sounds.out(); say(gone ? words(SAY.out, { n: meal.out.n, w: OUT[(F.seed + k) % 3] }).replace('1 cooks', '1 cook') : SAY.back); $('#rail').classList.toggle('short', gone); } people();
}
function people() { let left = away ? meal.out.n : 0; $$('.cook').forEach((c, n) => { const i = crew[n], off = i == null && left > 0 && n >= 0 && (left--, true); c.classList.toggle('work', i != null); c.classList.toggle('off', off); $('span', c).textContent = i != null ? meal.dishes[i].name : off ? 'away' : 'free'; }); }
function puff(d, text, c) { const p = document.createElement('div'); p.className = `puff ${c}`; p.textContent = text; p.style.top = $(`.dish[data-n="${meal.dishes.indexOf(d)}"]`).offsetTop + 'px'; $('#rail').append(p); setTimeout(() => p.remove(), 1500); }
function cook(i) {
  if (!live || closed[i]) return; const t = Math.floor(now()), d = meal.dishes[i], why = L.canStart(meal, starts, i, t), b = $(`.dish[data-n="${i}"]`); if (why === 'started') return;
  if (why) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); sounds.no(); say(why === 'late' ? SAY.gone : words(SAY.few, { n: d.cooks, f: L.free(meal, starts, t) }), 'bad'); return; }
  starts[i] = t; b.classList.add('on'); let need = d.cooks; const skip = away ? meal.out.n : 0; const idle = crew.map((c, n) => c == null ? n : -1).filter(n => n >= 0); idle.slice(skip).concat(idle.slice(0, skip)).forEach(n => { if (need > 0) { crew[n] = i; need--; } }); people(); sounds.cook(d.cooks); buzz(12); say(`${d.name} is on. ${L.free(meal, starts, t)} cooks free.`);
}
function shut() {
  live = false; clearInterval(loop); const p = L.plan(meal), mine = L.score(meal, starts); top += p.value; log[F.round][k] = { starts: [...starts], best: p.starts, mine, top: p.value }; F.turn(); say(`${meal.name}: ${mine} coins from ${L.most(meal)}.`);
  const on = () => k < 2 ? ready(k + 1) : finish(); $('#go').hidden = false; $('#go').textContent = k < 2 ? 'Next meal' : 'Wash up'; $('#go').onclick = on; F.clock(10, on);
}
function finish() { const n = L.stars(got, top); F.result({ stars: n, score: total, from: before, title: ENDS[n][0], line: `${got} coins today. ${ENDS[n][1]}` }); }

/* ---------- the reveal: how many cooks were busy, second by second ---------- */
function skyline(m, s, cap) { const W = SHIFT * 6, u = 20, H = (m.cooks + 0.6) * u; let bars = ''; for (let t = 0; t < SHIFT; t++) { const b = L.busy(m, s, t); if (b) bars += `<rect x="${t * 6}" y="${H - b * u}" width="6.300" height="${b * u}" fill="${b >= L.cooksAt(m, t) ? A.I.red : A.I.yellow}"/>`; } let line = `M0 ${H - m.cooks * u}`; for (let t = 1; t <= SHIFT; t++) line += `H${t * 6}V${H - L.cooksAt(m, Math.min(t, SHIFT - 1)) * u}`; return `<figure><figcaption>${cap}</figcaption><svg viewBox="0 -3 ${W} ${H + 5}" role="img" aria-label="${cap}">${bars}<path d="${line}" fill="none" stroke="${A.I.green}" stroke-width="3" stroke-dasharray="8 5"/><path d="M0 ${H}H${W}" stroke="${A.I.green}" stroke-width="4"/></svg></figure>`; }
function reveal() {
  let r = 1, i = 2; while (r >= 0 && !log[r][i]) if (--i < 0) { i = 2; r--; } const all = meals.flat().reduce((a, m) => a + L.plan(m).value, 0), m = r < 0 ? meals[1][2] : meals[r][i], g = r < 0 ? null : log[r][i];
  $('#byline').textContent = `Team ${F.team} earned ${total} coins. A calm kitchen with the same cooks earns about ${all}.`;
  $('#sky').innerHTML = (g ? skyline(m, g.starts, `${m.name}: your cooks (${g.mine} coins)`) : '') + skyline(m, L.plan(m).starts, `${m.name}: a calm kitchen (${L.plan(m).value} coins)`) + skyline({ ...m, cooks: Math.max(m.cooks, ...Array.from({ length: SHIFT }, (_, t) => L.busy(m, m.dishes.map(d => d.due - d.len), t))), out: null }, m.dishes.map(d => d.due - d.len), 'If every dish started at the last moment');
  return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
