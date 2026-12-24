import { GAME_ID, DEALS, TIME, MEET, TALKS, TOPICS, AGENTS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, n = 0, d, pick, m, talks, notes, sel = -1, busy = false, touched = false, shown = null, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null;
const say = x => { $('#say').textContent = x; }, name = id => AGENTS.find(a => a[0] === id)[1], topics = () => TOPICS[d.round], card = (t, o, r = d.round) => TOPICS[r][t][1][o], full = () => pick.every(o => o >= 0), COLS = [A.C.orange, A.C.teal, A.C.bone];
const F = flow({
  id: GAME_ID, sounds, next: 'The sequel', end: 'Roll the credits', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.bone, A.C.orange),
  party(k, host) { const col = [A.C.orange, A.C.teal, A.C.bone, A.C.black]; burst({ host, count: 7 * k, ms: 4800, gravity: 0, drag: 0, make: (i, W, H) => ({ x: W * (0.1 + 0.8 * ((i * 0.618) % 1)), y: H * (0.1 + 0.8 * ((i * 0.382) % 1)), vx: 0, vy: 0, va: 0, z: 1, i, R: Math.min(W, H) * (0.12 + (i % 4) * 0.05), wait: i * 0.19 }), draw(g, b, t) { if (t <= 0 || t > 2.4) return; const s = Math.min(1, t * 2.2), out = Math.max(0, t - 1.3); for (let j = 0; j < 4; j++) { const r = b.R * (1 - j * 0.24) * s, hole = b.R * out * 1.1; if (r <= hole) continue; g.fillStyle = col[(b.i + j) % 4]; g.beginPath(); g.arc(0, 0, Math.max(0, r), 0, 7); g.arc(0, 0, Math.max(0, hole), 0, 7, true); g.fill(); } } }); }, reveal,
});
cover(A.hero); finds(sounds);

function open(i) { F.turn(); n = i; d = games[F.round][i]; pick = [-1, -1, -1, -1]; m = L.start(); talks = TALKS; notes = []; sel = -1; busy = false; touched = false; shown = null; next = null; $('#stage').textContent = `${i + 1}/${DEALS}`; $('#name').textContent = d.name; $('#cash').textContent = signed(kept + pts); $('#sign').innerHTML = 'Sign'; paint(); say(F.round && !i ? SAY.ask2 : SAY.ask); const now = d; setTimeout(() => { if (d === now) L.value(now, L.start(), TALKS); }, 350); F.clock(TIME[F.round], () => sign(false)); }
function paint() {
  const last = shown ?? notes.at(-1)?.ok;
  $('#agents').innerHTML = d.agents.map((a, i) => `<button type="button" class="agent ${sel === i ? 'on' : ''} ${shown ? shown[i] ? 'yes' : 'no' : ''}" data-i="${i}" aria-pressed="${sel === i}" aria-label="${name(a.id)}, worth ${a.power}, openly wants ${card(a.topic, a.want)}. Show what the secret can be">${A.agent(a.id, last?.[i], COLS[i])}<b class="pow">${a.power}</b><span><u>${name(a.id)}</u>wants ${card(a.topic, a.want)}</span></button>`).join('');
  $('#rows').innerHTML = topics().map(([t, l], j) => `<div class="line"><span>${t}</span>${l.map((o, q) => { const by = d.agents.map((a, i) => a.topic === j && a.want === q ? i : -1).filter(i => i >= 0); let s = ''; if (sel >= 0) { const a = d.agents[sel], x = L.others(a).indexOf(j); s = x < 0 ? '' : m[sel] >> (x * 3 + q) & 1 ? 'may' : 'ruled'; } return `<button type="button" class="${pick[j] === q ? 'on' : ''} ${s}" data-t="${j}" data-o="${q}" aria-pressed="${pick[j] === q}" ${busy ? 'disabled' : ''}>${o}${by.map(i => `<i class="c${i}"></i>`).join('')}${s === 'may' ? '<em>?</em>' : ''}</button>`; }).join('')}</div>`).join('');
  $('#notes').innerHTML = notes.length ? notes.map((q, i) => `<p><b>${i + 1}</b> ${q.p.map((o, t) => card(t, o)).join(', ')} <span>${q.ok.map((x, j) => `<i class="c${j}">${x ? '☺' : '☹'}</i>`).join('')}</span></p>`).join('') : `<p>${d.round ? 'Each hides one card they will <b>never</b> accept.' : 'Each hides one more card they <b>want</b>.'} Tap an agent to see what is possible.</p>`;
  $$('#agents button').forEach((b, i) => { b.onclick = () => { sel = sel === i ? -1 : i; sounds.tap(); paint(); $$('#agents button')[i].focus({ preventScroll: true }); }; });
  $$('#rows button').forEach(b => { b.onclick = () => { if (busy) return; touched = true; pick[+b.dataset.t] = +b.dataset.o; sounds.card(+b.dataset.t); buzz(10); paint(); $(`#rows [data-t="${b.dataset.t}"][data-o="${b.dataset.o}"]`).focus({ preventScroll: true }); }; });
  $('#meet').innerHTML = `Meet<small>−${MEET}, ${talks} left</small>`; $('#meet').disabled = busy || !talks; $('#sign').disabled = busy && !next;
}
$('#meet').onclick = async () => {
  if (busy || !talks) return; if (!full()) return say(SAY.pick); busy = true; const p = [...pick], q = L.code(p), ok = d.agents.map(a => L.pleased(d.round, a, p)); lost += L.value(d, m, talks).v - L.meet(d, m, q, talks); m = L.after(d, m, p); talks--; pts -= MEET; notes.push({ p, ok }); $('#cash').textContent = signed(kept + pts); sounds.meet(); ok.forEach((x, i) => x ? sounds.smile(i) : sounds.frown(i)); buzz(20); paint(); const w = d.agents.filter((_, i) => ok[i]).map(a => name(a.id)); say(fill(SAY.meet, { n: notes.length, l: w.length ? `${w.join(', ')} ${d.round ? 'can live with it' : 'smiled'}` : d.round ? 'all three left the room' : 'nobody smiled' })); await F.wait(300); busy = false; paint();
};
$('#sign').onclick = () => next ? next() : full() ? sign(true) : say(SAY.pick);
async function sign() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); sel = -1; const p = full() ? [...pick] : null, w = p ? L.signs(d, p) : [], a = w.reduce((s, x) => s + x.power, 0), c = notes.length * MEET; lost += L.value(d, m, talks).v - (p ? L.mean(d, m, L.code(p)) : 0); pts += a; log.push({ d, p, w, v: a - c }); shown = d.agents.map(x => w.includes(x)); w.length ? sounds.signed(w.length) : sounds.none(); buzz(w.length ? 20 : 45); paint(); $('#notes').innerHTML = d.agents.map((x, i) => { const [t, o] = L.secret(x); return `<p class="sec"><i class="c${i}"></i> ${name(x.id)}: ${d.round ? 'never' : 'secretly'} <b>${card(t, o)}</b></p>`; }).join(''); $('#cash').textContent = signed(kept + pts);
  say(!touched ? SAY.idle : w.length ? fill(SAY.yes, { l: w.map(x => name(x.id)).join(', '), a, c, v: signed(a - c) }).replace('..', '.') : SAY.no); if (!await F.wait(700)) return; $('#sign').textContent = n < DEALS - 1 ? 'Next' : 'The end'; next = () => { next = null; sounds.tap(); n < DEALS - 1 ? open(n + 1) : finish(); }; $('#sign').disabled = false; F.clock(16, () => next?.());
}
function finish() { done = true; const k = L.stars(lost), from = kept; kept += pts; F.result({ stars: k, score: kept, from, show: signed, title: ENDS[k][0], line: `${signed(pts)} coins from three deals. ${ENDS[k][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => signed(all.reduce((a, q) => a + L.run(q, f).coins, 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. A master spy earns ${sum(L.HABITS.best)} on the same deals. Only listening to the open wishes: ${sum(L.HABITS.open)}. Only pleasing the strongest: ${sum(L.HABITS.please)}.`;
  const tab = r => { const l = log.filter(q => q.d.round === r); return l.length ? `<h3>${r ? 'What they would never accept' : 'What they secretly wanted'}</h3><table>${l.map(q => `<tr><td>${q.d.name}</td><td>${q.d.agents.map(a => { const [t, o] = L.secret(a); return `${q.w.includes(a) ? '✓' : '✗'} ${name(a.id)}: ${card(t, o, r)}`; }).join('<br>')}</td><td>${signed(q.v)}</td></tr>`).join('')}</table>` : ''; }; $('#both').innerHTML = tab(0) + tab(1); return total;
}
