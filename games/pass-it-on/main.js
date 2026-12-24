import { GAME_ID, WIRES, TIME, SLOTS, WORD, CLERKS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, fresh = -1, n = 0, w, list = [], mark = -1, busy = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const say = x => { $('#say').textContent = x; }, word = x => x === L.STOP ? 'STOP' : w.words[x];
const F = flow({
  id: GAME_ID, sounds, next: 'Next shift', end: 'Close the office', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.ink, A.C.red),
  party(m, host) { const T = ['YES', 'HURRAH', 'STOP', 'MANGO', 'BRAVO', 'TIGER', 'OK']; burst({ host, count: 13 * m, ms: 4800, gravity: 40, drag: 0.8, make: (i, W) => ({ x: W * Math.random(), y: -20, vx: (Math.random() - 0.5) * 80, vy: 70 + Math.random() * 80, va: 0, z: 0.9 + (i % 3) * 0.3, i, t: T[i % 7], wait: (i % 13) * 0.2 }), draw(g, b, s) { g.rotate(Math.sin(s * 2 + b.i) * 0.5 - (b.a ?? 0)); g.scale(b.z, b.z); const k = b.t.length * 10 + 12; g.fillStyle = A.C.tape; g.strokeStyle = A.C.ink; g.fillRect(-k / 2, -11, k, 22); g.strokeRect(-k / 2, -11, k, 22); g.fillStyle = b.i % 4 ? A.C.ink : A.C.red; g.font = '16px Cutive'; g.textAlign = 'center'; g.fillText(b.t, 0, 6); } }); }, reveal,
});
cover(A.hero); finds(sounds);

function open(i) { F.turn(); n = i; w = games[F.round][i]; list = []; mark = -1; busy = false; next = null; $('#stage').textContent = `${i + 1}/${WIRES}`; $('#name').textContent = w.name; $('#cash').textContent = signed(kept + pts); $('#go').textContent = 'Send'; desks(); paint(); say(F.round && !i ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => post()); }
function desks(on = -1, duty) { $('#desks').innerHTML = w.desks.map((d, i) => `<div class="desk ${i === on ? 'on' : ''} ${d.length > 1 ? 'two' : ''}">${d.map(c => `<div class="${duty && c !== duty[i] ? 'off' : ''}">${A.face(c)}<p><b>${CLERKS[c][0]}</b> ${CLERKS[c][1]}</p></div>`).join('<u>or</u>')}</div>`).join(''); }
function paint(show = list, cls = () => '') {
  $('#form').innerHTML = Array.from({ length: SLOTS }, (_, i) => i < show.length ? `<button type="button" class="tape ${show[i] === L.STOP ? 'stop' : ''} ${mark === i && !busy ? 'mark' : ''} ${fresh === i ? 'new' : ''} ${cls(i)}" ${busy ? 'disabled' : ''} aria-label="Word ${i + 1}: ${word(show[i])}">${word(show[i])}</button>` : `<span class="slot">${i + 1}</span>`).join('');
  fresh = -1; $$('#form button').forEach((b, i) => { b.onclick = () => { if (busy) return; if (mark === i) { list.splice(i, 1); mark = -1; sounds.del(); say(''); } else { mark = i; sounds.tap(); say(fill(SAY.mark, { w: word(list[i]) })); } paint(); }; });
  $('#bank').innerHTML = [...w.words.map((t, i) => [i, t, w.worth[i]]), [L.STOP, 'STOP', 0]].map(([i, t, v]) => `<button type="button" data-w="${i}" class="${list.includes(i) ? 'used' : ''}" ${busy ? 'disabled' : ''}><span>${t}</span><b>${v}</b></button>`).join('');
  $$('#bank button').forEach(b => { b.onclick = () => { if (busy) return; if (list.length >= SLOTS) { sounds.del(); return say(SAY.full); } const x = +b.dataset.w; fresh = mark >= 0 ? mark : list.length; if (mark >= 0) { list.splice(mark, 0, x); mark++; } else list.push(x); sounds.word(4); buzz(10); say(''); paint(); $(`#bank [data-w="${x}"]`).focus({ preventScroll: true }); }; }); $('#cost').textContent = list.length * WORD; $('#go').disabled = busy && !next;
}
$('#go').onclick = () => next ? next() : post();
async function post() {
  if (busy) return; busy = true; mark = -1; F.turn(); F.timer.stop(); const duty = L.today(w), v = L.real(w, list), l = L.loss(w, list); lost += l; pts += v; log.push({ w, list: [...list], v, duty }); paint(); let cur = list; if (w.desks.some(d => d.length > 1)) say(fill(SAY.duty, { c: CLERKS[duty[w.desks.findIndex(d => d.length > 1)]][0] })); else say('');
  for (let i = 0; i < 3; i++) { desks(i, duty); const tagged = cur.map((x, j) => ({ x, j })), out = duty[i] === 'twins' ? tagged.filter((q, j) => !j || q.x !== tagged[j - 1].x) : L.DO[duty[i]](tagged), stay = new Set(out.map(q => q.j)), cut = stay.size < cur.length; sounds.clerk(cut, i); paint(cur, j => stay.has(j) ? '' : 'cut'); if (!await F.wait(cur.length ? 620 : 120)) return; cur = out.map(q => q.x); paint(cur, () => 'move'); if (!await F.wait(cur.length ? 180 : 60)) return; }
  desks(-1, duty); const a = L.got(w, cur), seen = new Set(); paint(cur, j => { const x = cur[j], ok = x !== L.STOP && !seen.has(x); seen.add(x); return ok ? 'gold' : ''; }); l < 6 ? sounds.good() : (sounds.bad(), buzz(40)); $('#cash').textContent = signed(kept + pts); say(!list.length ? SAY.none : fill(SAY.done, { l: `${seen.size - seen.has(L.STOP)} of 5 words`, a, c: list.length * WORD, v: signed(v) })); if (!await F.wait(500)) return; $('#go').textContent = n < WIRES - 1 ? 'Next' : 'Finish'; next = () => { next = null; sounds.tap(); n < WIRES - 1 ? open(n + 1) : finish(); }; $('#go').disabled = false; F.clock(14, () => next?.());
}
function finish() { done = true; const m = L.stars(lost), from = kept; kept += pts; F.result({ stars: m, score: kept, from, show: signed, title: ENDS[m][0], line: `${signed(pts)} coins from five telegrams. ${ENDS[m][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => signed(all.reduce((a, q) => a + L.real(q, f(q)), 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. The best forms earn ${sum(q => L.best(q).l)}. Every word once, dearest first: ${sum(L.HABITS.plain)}. Four words, twice: ${sum(L.HABITS.twice)}.`;
  const q = [...log].filter(x => x.list.length).sort((a, b) => L.loss(b.w, b.list) - L.loss(a.w, a.list))[0] ?? { w: all[0], list: L.HABITS.plain(all[0]) }, row = (t, l) => { w = q.w; const a = L.pass(l.map((x, j) => ({ x, j })), []).map(o => o.j); let tag = l.map((x, j) => ({ x, j })); for (const c of L.today(q.w)) tag = c === 'twins' ? tag.filter((o, j) => !j || o.x !== tag[j - 1].x) : L.DO[c](tag); const ok = new Set(tag.map(o => o.j)); return `<p>${t}: ${signed(L.real(q.w, l))}</p><div class="line">${a.map(j => `<span class="tape ${ok.has(j) ? '' : 'cut'} ${l[j] === L.STOP ? 'stop' : ''}">${word(l[j])}</span>`).join('')}</div>`; };
  $('#both').innerHTML = `<h3>${q.w.name}</h3><p>${L.today(q.w).map(c => `${CLERKS[c][0]} ${CLERKS[c][1]}`).join('. ')}.</p>${row('You', q.list)}${row(q.w.desks.some(d => d.length > 1) ? 'Best, not knowing who is on duty' : 'Best', L.best(q.w).l)}`; return total;
}
