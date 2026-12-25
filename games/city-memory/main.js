import { GAME_ID, TIME, EFFORT, STOPS, TIER_NAMES, TOOLS, LABELS, SAY, GO, ENDS, DIFF, CHECK } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let s, view, picks = [], plan = [], luck = 0, busy = true, done = true, final = 0;
const say = x => { $('#say').textContent = x; }, T = () => STOPS[s.n];
const F = flow({
  id: GAME_ID, rounds: 1, sounds, next: 'What did the city remember?', end: 'What did the city remember?', prepare(seed) { luck = L.luckOf(seed); s = L.start(); plan = []; final = 0; done = false; }, play() { open(); }, partial() { while (plan.length < STOPS.length) plan.push([]); return { score: 0 }; }, star: A.star, speaker: speaker(A.C.mount, A.C.red),
  party(n, host) { burst({ host, count: 12 * n, ms: 4600, gravity: 60, drag: 0.8, make: (i, W) => ({ x: W * Math.random(), y: -40, vx: (Math.random() - 0.5) * 50, vy: 50 + Math.random() * 60, va: (Math.random() - 0.5) * 3, z: 0.7 + (i % 3) * 0.3, i, wait: (i % 12) * 0.2 }), draw(g, b) { g.scale(b.z, b.z); g.fillStyle = A.C.mount; g.fillRect(-20, -18, 40, 36); g.fillStyle = [A.C.sky, A.C.sun, A.C.red, A.C.teal][b.i % 4]; g.fillRect(-14, -11, 28, 14); g.fillStyle = A.C.soil; g.fillRect(-14, 3, 28, 8); } }); }, reveal,
});
cover(A.hero); finds(sounds);

const draw = more => { $('#scene').innerHTML = A.scene(STOPS[Math.min(s.n, 7)].id, { i: Math.min(s.n, 7), seed: F.seed, know: L.now(s), bent: s.n > 0, open: true, path: s.path, ...view, ...more }); };
function gauges() { const k = L.now(s); $('#know').innerHTML = LABELS.map((n, i) => `<div aria-label="${n}: ${k[i]} of 3">${n}<span>${[0, 1, 2].map(j => `<i class="${j < k[i] ? 'on' : ''}"></i>`).join('')}</span></div>`).join(''); }
function paint() {
  const t = T(), e = L.price(s, picks), left = s.effort - e; $('#stage').textContent = `${s.n + 1}/8`; $('#left').innerHTML = `<span class="sr-only">${left} left</span>${Array.from({ length: EFFORT }, (_, i) => `<i class="${i < left ? 'on' : ''}"></i>`).join('')}`; $('#year').textContent = `${t.year}. ${t.plain}`;
  const keys = [...(t.id === 'E6' && L.weak(s) ? ['check'] : []), ...Object.keys(t.tools)]; $('#tools').dataset.n = keys.length;
  $('#tools').innerHTML = keys.map(k => { const w = k === 'check' ? k : TOOLS[t.id + k] ? t.id + k : k, c = k === 'check' ? CHECK : t.tools[k], has = picks.includes(k); return `<button type="button" data-k="${k}" class="${has ? 'has' : ''}" ${busy || has || c > left ? 'disabled' : ''}>${A.icon(w)}<b>${TOOLS[w]}</b><em aria-label="costs ${c}">${has ? '✓' : `<i></i>${c}`}</em></button>`; }).join(''); $$('#tools button').forEach(b => { b.onclick = () => take(b.dataset.k); });
  $('#go').textContent = t.id === 'E6' ? GO.drill : picks.length ? GO.some : GO.none; $('#go').disabled = busy; gauges();
}
async function open() {
  F.turn(); busy = true; picks = []; view = {}; const old = L.now(s); s = L.arrive(s); draw(); paint(); const t = T(); $('#frame').classList.remove('in'); void $('#frame').offsetWidth; $('#frame').classList.add('in'); sounds.slide(); if (t.id === 'E7') { sounds.water(); buzz([30, 40, 30]); }
  say(t.id === 'E7' ? s.bill ? fill(SAY.bill, { v: s.bill }) : SAY.free : t.id === 'E6' ? L.weak(s) ? SAY.weak : SAY.sure : t.say); if (old[3] > L.now(s)[3]) $('#know').lastChild.classList.add('down'); if (!await F.wait(650)) return; busy = false; paint(); F.clock(TIME, () => leave());
}
// What the city would know with the picks so far, shown at once
const peek = () => { const q = L.leave(s, picks, 0); return L.now({ ...q, n: s.n }); };
function take(k) { if (busy || picks.includes(k) || !L.allowed(s, [...picks, k])) return sounds.no(); picks.push(k); buzz(14); sounds.focus(picks.length * 3); view.know = peek(); if (k === 'T4' && T().id === 'E6') view.path = true; draw(); $('#mem-flash').classList.remove('on'); void $('#mem-flash').offsetWidth; $('#mem-flash').classList.add('on'); paint(); $('#know').innerHTML = $('#know').innerHTML; const q = view.know; $$('#know div').forEach((d, i) => $$('i', d).forEach((x, j) => x.classList.toggle('on', j < q[i]))); say(SAY.got); }
async function leave() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); const t = T(), q = [...picks], before = s, hit = t.id === 'E6' && L.weak(s) && !q.includes('check'); s = L.leave(s, q, luck); plan.push(q); const shown = { ...before, know: s.know, seen: s.seen, effort: s.effort };
  view = { know: L.now(shown), open: false, path: s.path }; if (t.id === 'E6') view.bore = hit && luck ? 'hit' : 'miss'; $('#scene').innerHTML = A.scene(t.id, { i: before.n, seed: F.seed, bent: before.n > 0, ...view }); picks = []; $$('#tools button, #go').forEach(b => { b.disabled = true; });
  if (t.id === 'E6') { sounds.drill(hit && luck); if (hit && luck) buzz([60, 40, 90]); say(!hit ? SAY.past : luck ? fill(SAY.hit, { v: s.hit }) : SAY.miss); } else { q.length ? sounds.close() : sounds.blur(); say(q.length ? SAY.got : 'E5E7'.includes(t.id) ? SAY.skip : SAY.skip2); }
  if (!await F.wait(t.id === 'E6' ? 1500 : 650)) return; if (s.n < STOPS.length) return open(); finish();
}
$('#go').onclick = () => leave();
async function finish() {
  F.turn(); $('#year').textContent = 'Lift the road'; $('#tools').innerHTML = ''; $('#go').disabled = true; const k = L.now({ ...s, n: 7 }); say(SAY.lift); $('#scene').innerHTML = A.scene('E8', { i: 7, seed: F.seed, know: k, bent: true, lift: true }); sounds.lift(); if (!await F.wait(2000)) return;
  done = true; final = L.total(s); const n = L.stars(L.total(L.run(plan))), z = L.score(s); F.result({ stars: n, score: final, show: signed, title: ENDS[n][0], line: `Memory ${z.memory}, effort left ${z.left}, drilled path ${z.path}, retired pipe ${z.mark}, emergency ${signed(z.bill)}, drill ${signed(z.hit)}. ${ENDS[n][1]}` });
}

/* ---------- the last pages: exact names ---------- */
function reveal() {
  while (plan.length < STOPS.length) plan.push([]); const b = L.best(), me = L.run(plan, luck), v = L.total(me), word = q => q.length ? q.map(x => x === 'check' ? 'check first' : x).join(' + ') : 'nothing', ids = [...new Set([...plan, ...b.plan].flat())].filter(x => x !== 'check').sort();
  $('#byline').textContent = `Team ${F.team} earned ${signed(v)} coins. The best of all ${L.plans().length} possible plans earns ${b.v}. Skipping everything: ${signed(L.total(L.run(L.HABITS.skip)))} on average. Recording everything until the effort is gone: ${L.total(L.run(L.HABITS.all))}.`; $('#diff').textContent = DIFF[L.difference(plan)];
  $('#list').innerHTML = `<tr><th>Event</th><th>You</th><th>Best plan</th></tr>${STOPS.map((t, i) => `<tr><td><b>${t.id}</b> ${t.name}</td><td>${word(plan[i])}</td><td>${word(b.plan[i])}</td></tr>`).join('')}`; $('#tiers').innerHTML = ids.map(k => `<li><b>${k} ${TIER_NAMES[k][0]}:</b> ${TIER_NAMES[k][1]}</li>`).join(''); return v;
}
