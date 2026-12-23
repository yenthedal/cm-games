import { GAME_ID, TIMES, LATE, FIRST_HOUR, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './cloth.js';
import { sounds } from './sounds.js';
import { $, $$, buzz, calm } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let days, dayNo = 0, day, starts, total = 0, before = 0, value = 0, top = 0, log = [], held = null, busy = false, bestOf = [];
const signed = n => (n < 0 ? '−' : '') + Math.abs(n), hour = h => { const x = FIRST_HOUR + h; return x > 12 ? x - 12 : x; }, who = () => day.who, Cap = s => s[0].toUpperCase() + s.slice(1);
const say = t => { $('#say').innerHTML = t; }, words = (t, o) => t.replace(/\{(\w)\}/g, (_, k) => o[k]).replace(/^./, c => c.toUpperCase());
const F = flow({
  id: GAME_ID, sounds, next: 'Another three days', end: 'What was that about?',
  prepare(seed) { days = L.makeGame(seed); total = 0; bestOf = days.map(r => r.map(d => L.best(d))); log = [[], []]; },
  play(r) { before = total; value = top = 0; openDay(0); },
  partial: () => ({ score: total }),
  star: on => `<svg viewBox="0 0 50 50">${on ? A.satin('M25 4l6 14l15 1l-12 10l4 15l-13 -8l-13 8l4 -15l-12 -10l15 -1z', A.C.gold) : A.st('M25 4l6 14l15 1l-12 10l4 15l-13 -8l-13 8l4 -15l-12 -10l15 -1z', A.C.cream, 2.4, '5 4')}</svg>`,
  speaker: m => `<svg viewBox="0 0 30 30" width="30">${A.st('M4 11h6l8 -6v20l-8 -6H4z', A.C.cream, 2.6, '5 2')}${m ? A.st('M21 11l7 8M28 11l-7 8', A.C.red, 3, '9 0') : A.st('M22 10q4 5 0 10M26 7q6 8 0 16', A.C.gold, 2.6, '5 2')}</svg>`,
  party(n, host) { const cs = [A.C.red, A.C.gold, A.C.cream, A.C.leaf]; burst({ host, count: 30 * n, ms: 4600, gravity: 60, drag: 0.8, make: (i, W, H) => ({ x: Math.random() * W, y: H + 20, vx: (Math.random() - 0.5) * 160, vy: -260 - Math.random() * H * 0.75, c: cs[i % 4], wait: Math.random() * 1.4, z: 6 + Math.random() * 8 }), draw(g, b) { g.strokeStyle = b.c; g.lineWidth = 3; g.lineCap = 'round'; for (let a = 0; a < 6; a++) { g.rotate(1.047); g.beginPath(); g.moveTo(0, b.z * 0.3); g.quadraticCurveTo(b.z * 0.6, b.z * 0.8, 0, b.z * 1.5); g.stroke(); } } }); },
  reveal,
});
function hero() { const w = innerWidth, h = w >= 820 ? innerHeight : 122; $('#hero').setAttribute('viewBox', `0 0 ${w} ${h}`); $('#hero').innerHTML = A.hero(w, h); } hero(); addEventListener('resize', () => { hero(); if (document.body.dataset.on === 'play' && day) place(); });

function openDay(i) {
  F.turn(); dayNo = i; day = days[F.round][i]; starts = [...day.early]; busy = false; held = null; $('#stage').innerHTML = `<b>${day.name}</b><span>Day ${F.round * 3 + i + 1} of 6</span>`;
  const rows = $('#rows'); rows.style.setProperty('--n', day.end + 1); $('#hours').style.setProperty('--cols', day.end + 1);
  rows.innerHTML = `<svg id="threads" aria-hidden="true"></svg><div id="sunline"></div><div class="over"><span>${Cap(who())} here</span></div>` + day.jobs.map((j, n) => `<button type="button" class="job j${n % 3} ${day.knots.includes(n) ? 'knotty' : ''}" data-n="${n}" style="--len:${j.len}">${A.pic(j.pic)}<span>${j.name}</span>${day.knots.includes(n) ? A.knot() : ''}</button>`).join('');
  $('#hours').innerHTML = `<svg id="sun" viewBox="-6 -6 60 60" aria-hidden="true">${A.sun()}</svg>` + Array.from({ length: day.end + 1 }, (_, h) => `<i style="--h:${h}">${hour(h)}</i>`).join('');
  $$('.job').forEach(b => { b.addEventListener('pointerdown', grab); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(+b.dataset.n); move(+b.dataset.n, starts[+b.dataset.n] + d); } }); b.addEventListener('focus', () => pick(+b.dataset.n)); });
  pick(null); say(i === 0 && !F.round ? SAY.begin : day.knots.length ? `${SAY.knot} ${Cap(who())} come at ${hour(day.end)}.` : `${Cap(who())} come at ${hour(day.end)}.`); $('#go').hidden = false; $('#go').textContent = 'Start the day'; $('#go').onclick = run; $('#nudge').hidden = false; place(); F.clock(TIMES[F.round], run);
}
const col = () => $('#rows').clientWidth / (day.end + 1), rowH = () => $('#rows').clientHeight / day.jobs.length;
function place(at = starts, len = day.jobs.map(j => j.len)) {
  const w = col(), h = rowH(); $$('.job').forEach((b, i) => { b.style.transform = `translate(${at[i] * w}px, ${i * h}px)`; b.style.width = `${len[i] * w - 3}px`; b.style.height = `${h - 6}px`; b.classList.toggle('tight', len[i] * w < 100); b.classList.toggle('edge', at[i] + len[i] > day.end - 2); b.setAttribute('aria-label', `${day.jobs[i].name}, from ${hour(at[i])} to ${hour(at[i] + len[i])}${day.knots.includes(i) ? ', has a knot' : ''}. Use the arrow keys.`); });
  let t = ''; day.jobs.forEach((j, i) => { for (const k of j.need) { const x0 = (at[k] + len[k]) * w - 5, y0 = (k + 0.5) * h, x1 = at[i] * w + 3, y1 = (i + 0.5) * h, gap = at[i] - at[k] - len[k], sag = gap > 0 ? Math.min(26, 8 + gap * 6) : 0; t += A.st(sag ? `M${x0} ${y0}C${x0 + sag} ${y0 + sag} ${x1 - sag} ${y1 + sag * 0.4} ${x1} ${y1}` : `M${x0} ${y0}L${x1 + 4} ${y1}`, gap ? A.C.cream : A.C.red, gap ? 2.4 : 4, gap ? '7 5' : '99 0', `data-e="${k}-${i}"`) + `<circle cx="${x0}" cy="${y0}" r="4" fill="${A.C.cream}"/><circle cx="${x1 + 4}" cy="${y1}" r="4" fill="${A.C.cream}"/>`; } });
  $('#threads').innerHTML = t; $('#naps').textContent = L.naps(day, starts); $('#total').textContent = signed(total); const z = L.naps(day, starts); $('.nap').style.setProperty('--z', z);
}
function pick(n) { held = n; $$('.job').forEach((b, i) => b.classList.toggle('held', i === n)); $$('#nudge button').forEach(b => { b.disabled = n === null; }); }
function move(n, to) { if (busy) return; const was = starts[n], r = L.slide(day, starts, n, Math.round(to)), others = r.starts.filter((s, i) => i !== n && s !== starts[i]).length; const changed = r.starts.some((s, i) => s !== starts[i]); starts = r.starts; if (changed) { place(); sounds.slide(starts[n]); buzz(6); if (others) say(`${day.jobs[n].name} pushed ${others} other ${others === 1 ? 'job' : 'jobs'} along.`); } if (r.stuck && !changed && was === starts[n]) { const b = $(`.job[data-n="${n}"]`); if (!b.classList.contains('tug')) { b.classList.add('tug'); setTimeout(() => b.classList.remove('tug'), 260); sounds.stuck(); say(words(r.stuck === 'late' ? SAY.stuck : day.jobs[n].need.length ? SAY.first : SAY.dawn, { n: day.jobs[n].name, e: who() })); } } }
function grab(e) {
  if (busy) return; const n = +e.currentTarget.dataset.n, x0 = e.clientX, s0 = starts[n], w = col(), el = e.currentTarget; pick(n); try { el.setPointerCapture(e.pointerId); } catch { /* fine */ }
  let was = s0; const mv = q => { const to = s0 + Math.round((q.clientX - x0) / w); if (to !== was) { was = to; move(n, to); } }, up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); }; el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
$('#early').addEventListener('click', () => held !== null && move(held, starts[held] - 1)); $('#later').addEventListener('click', () => held !== null && move(held, starts[held] + 1));

async function run() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); pick(null); $('#go').hidden = true; $('#nudge').hidden = true; const r = L.live(day, starts, day.extra), n = L.naps(day, starts), pts = L.points(day, starts, day.extra); say('Off we go...'); $('#rows').classList.add('running'); const line = $('#sunline'); line.style.transition = 'none'; line.style.transform = 'none'; void line.offsetWidth;
  const ms = calm() ? 0 : 1500; line.style.transition = `transform ${ms}ms linear`; line.style.transform = `translateX(${Math.min(r.done, day.end + 1) * col()}px)`; $('#sun').style.transition = `transform ${ms}ms linear`; $('#sun').style.transform = `translateX(${Math.min(r.done, day.end + 1) * col()}px)`;
  const id = F.run; for (let h = 0; h < r.done; h++) setTimeout(() => { if (F.on(id)) sounds.hour(h); }, ms * h / r.done);
  if (!await F.wait(500)) return; place(r.at, r.len); for (const k of day.extra) $(`.job[data-n="${k}"]`).classList.add('burst'); if (day.extra.length) { sounds.knot(); buzz(30); }
  if (!await F.wait(1150)) return; $('#rows').classList.remove('running'); $('#sun').style.transition = 'none'; if (r.late) $$('.job').forEach((b, i) => b.classList.toggle('late', r.at[i] + r.len[i] > day.end)); r.late ? sounds.stuck() : sounds.bell();
  const b = bestOf[F.round][dayNo]; value += L.expected(day, starts); top += b.value; total += pts; log[F.round][dayNo] = { starts: [...starts], pts, n, late: r.late, real: r };
  $('#total').textContent = signed(total); const knots = day.extra.map(k => day.jobs[k].name); say(`<b>${n} naps${r.late ? `, minus ${r.late * LATE}` : ''}.</b> ${knots.length ? words(SAY.knots, { n: knots.join(' and ') }) + ' ' : ''}${r.late ? words(SAY.late, { e: who(), h: r.late === 1 ? 'an hour' : `${r.late} hours`, p: r.late * LATE }) : n < b.value * 0.75 ? SAY.slack : words(SAY.good, { e: who() })}`); if (!r.late) sounds.snore();
  const on = () => dayNo < 2 ? openDay(dayNo + 1) : finish(); $('#go').hidden = false; $('#go').textContent = dayNo < 2 ? 'Next day' : 'Wake Golu'; $('#go').onclick = on; F.clock(10, on);
}
function finish() { const n = L.stars(value, top); F.result({ stars: n, score: total, from: before, show: signed, title: ENDS[n][0], line: `${signed(total - before)} from these three days. ${ENDS[n][1]}` }); }

/* ---------- the reveal: one day, your plan above the wiser one ---------- */
function bars(d, s, cap) { const N = d.end; return `<figure class="plan"><figcaption>${cap}</figcaption><div class="bars" style="--n:${N}">${d.jobs.map((j, i) => `<div class="ln"><i class="room" style="left:${d.early[i] / N * 100}%;width:${(d.late[i] + j.len - d.early[i]) / N * 100}%"></i><b class="j${i % 3} ${d.knots.includes(i) ? 'knotty' : ''}" style="left:${s[i] / N * 100}%;width:${j.len / N * 100}%"></b></div>`).join('')}</div></figure>`; }
function reveal() {
  let r = 1, i = 2; while (r >= 0 && !log[r][i]) { if (--i < 0) { i = 2; r--; } } if (r < 0) { r = 1; i = 2; } const d = days[r][i], mine = log[r][i], all = L.sumBest(days, bestOf);
  $('#byline').textContent = `Team ${F.team} collected ${signed(total)} naps. A lazy genius with the same six days collects about ${all}.`; const b = bestOf[r][i];
  $('#plans').innerHTML = (mine ? bars(d, mine.starts, `${d.name}: your plan`) : '') + bars(d, b.starts, `${d.name}: the wiser plan`); const tight = d.jobs.filter((j, k) => d.late[k] === d.early[k] + (d.knots.length ? 1 : 0)).map(j => j.name);
  $('#key').textContent = `The dashed box is the whole time a job could use. ${tight.length ? `${tight.slice(0, 2).join(' and ')} had almost none.` : ''} The wiser plan leaves a gap after a knotted job, because that hour may be needed.`;
  return total;
}
let finds = 0; document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; const k = f.dataset.find; f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); if (k === 'cat') sounds.meow(); else sounds.slide(3 + finds++ % 6); });
$('.nap').addEventListener('click', () => { sounds.snore(); $('.nap').classList.toggle('turn'); }); $('#golu').innerHTML = A.golu();
