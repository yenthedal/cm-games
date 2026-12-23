import { GAMES, gameById } from '../shared/games.js';
import { readCode } from '../shared/result-code.js';
import { $, pause, calm, esc, load, save, countUp } from '../shared/shell.js';
import { muteButton, tone, noise, tune, hz } from '../shared/sound.js';
import { burst } from '../shared/celebrate.js';
import { addEntry, rank } from './logic.js';

const KEY = 'cm-scoreboard';
let list = []; try { list = JSON.parse(load(KEY)) || []; } catch { /* start empty */ }
let busy = false;
const pick = $('#game');
pick.innerHTML = GAMES.map(g => `<option value="${g.id}">${esc(g.name)}</option>`).join('');
if (list.length) pick.value = list.at(-1).game;
const say = (t, bad) => { $('#say').textContent = t; $('#say').className = bad ? 'bad' : ''; };
const here = () => { const g = gameById(+pick.value); return { g, list: rank(list.filter(e => e.game === g.id), g.better) }; };
const row = (e, g, hide) => `<li data-team="${esc(e.team)}"><span class="place">${hide ? '?' : e.place}</span><span class="team">${esc(e.team)}</span><span class="score">${hide ? '' : esc(g.show(e.score))}</span><button type="button" class="off" aria-label="Take down ${esc(e.team)}">×</button></li>`;

// Before the drum roll, teams are listed by name, so nobody can read the order early.
function show() {
  const { g, list: l } = here();
  $('#podium').hidden = true; document.body.classList.remove('done');
  $('#empty').hidden = l.length > 0; $('#drum').disabled = !l.length;
  $('#rows').innerHTML = [...l].sort((a, b) => a.team.localeCompare(b.team)).map(e => row(e, g, true)).join('');
}
$('#add').addEventListener('submit', e => {
  e.preventDefault(); if (busy) return;
  const r = readCode($('#code').value);
  if (!r.ok) { say(r.why, true); tone(150, { type: 'triangle', d: 0.2, v: 0.25 }); return; }
  const g = gameById(r.game);
  if (!g) { say('That code is from a game that is not on this board.', true); return; }
  const other = list.find(x => x.game === r.game && x.seed !== r.seed);
  list = addEntry(list, { game: r.game, team: r.team, seed: r.seed, score: r.score }); save(KEY, JSON.stringify(list));
  pick.value = g.id; show(); $('#code').value = ''; $('#code').focus();
  say(other ? `${r.team} is up. Note: this team played game code ${r.seed}, others played ${other.seed}.` : `${r.team} is up.`);
  noise({ ff: 700, d: 0.06, v: 0.4 }); noise({ ff: 1300, d: 0.04, v: 0.3, at: 0.1 });
});
pick.addEventListener('change', () => { if (!busy) show(); });
$('#rows').addEventListener('click', e => { const b = e.target.closest('.off'); if (!b || busy) return; const t = b.closest('li').dataset.team; list = list.filter(x => !(x.game === +pick.value && x.team === t)); save(KEY, JSON.stringify(list)); show(); say(`${t} was taken down.`); });

const PRIZE = [
  '<svg viewBox="0 0 60 70"><path d="M18 14q12-16 24 0" fill="none" stroke="#5b6266" stroke-width="4"/><path d="M12 14h36v15H12zM12 31h36v15H12zM12 48h36v16H12z" fill="#c9cfd0" stroke="#5b6266" stroke-width="2"/><path d="M18 17v9M18 34v9M18 51v10" stroke="#fff" stroke-width="3"/></svg>',
  '<svg viewBox="0 0 60 70"><path d="M14 22h32l-4 42H18z" fill="#2f6f9f" stroke="#1c3f5c" stroke-width="2"/><path d="M14 22q16-24 32 0" fill="none" stroke="#1c3f5c" stroke-width="3"/><path d="M20 28l2 28" stroke="#8fc0dc" stroke-width="3"/></svg>',
  '<svg viewBox="0 0 60 70"><path d="M17 26h26l-3 38H20z" fill="#c9cfd0" stroke="#5b6266" stroke-width="2"/><path d="M22 31l2 26" stroke="#fff" stroke-width="3"/></svg>',
];
$('#drum').addEventListener('click', async () => {
  if (busy) return; const { g, list: l } = here(); if (!l.length) return;
  busy = true; $('#podium').hidden = true; document.body.classList.remove('done'); $('#rows').innerHTML = ''; say('');
  const gap = Math.max(260, Math.min(900, 5200 / l.length));
  for (const e of [...l].reverse()) {
    const n = Math.round(gap / 48);
    for (let i = 0; i < n; i++) noise({ at: i * 0.045, ff: 240 + i * 6, q: 1.5, d: 0.045, v: 0.1 + 0.25 * i / n });
    await pause(gap);
    $('#rows').insertAdjacentHTML('afterbegin', row(e, g, false));
    const s = $('#rows .score'); countUp(s, e.score, { from: 0, ms: 420, show: g.show });
    noise({ ff: 500, d: 0.09, v: 0.5 }); tone(120, { d: 0.12, v: 0.4 });
  }
  await pause(500);
  const top = [l[0], l[1], l[2]].map((e, i) => e && { ...e, i });
  $('#podium').innerHTML = [top[1], top[0], top[2]].filter(Boolean).map(e => `<div class="step s${e.i + 1}"><div class="prize">${PRIZE[e.i]}</div><p class="pt">${esc(e.team)}</p><p class="ps">${esc(g.show(e.score))}</p><div class="block"><b>${e.place}</b></div></div>`).join('');
  $('#podium').hidden = false; document.body.classList.add('done');
  $('#podium').scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
  tune([[67, 0], [67, 1], [67, 2], [72, 3], [76, 5], [74, 6], [76, 7], [79, 9]].map(([n, b]) => [hz(n), b]), 0.13, { type: 'square', filter: 'lowpass', ff: 1500, d: 0.22, v: 0.13 });
  for (let i = 0; i < 9; i++) noise({ at: 0.4 + i * 0.22, ff: 1000 + (i % 4) * 300, q: 0.6, a: 0.15, d: 0.4, v: 0.13 });
  const cols = ['#e58a1f', '#f3b52f', '#d9541e'];
  if (!calm()) burst({ count: 130, ms: 5000, gravity: 150, drag: 0.7, make: (i, w) => ({ x: Math.random() * w, y: -20, vy: 60, vx: (Math.random() - 0.5) * 60, wait: Math.random() * 2, c: cols[i % 3], s: 5 + Math.random() * 6 }),
    draw: (c, b) => { c.fillStyle = b.c; for (let k = 0; k < 6; k++) { c.rotate(1.047); c.beginPath(); c.ellipse(b.s * 0.55, 0, b.s * 0.6, b.s * 0.34, 0, 0, 7); c.fill(); } } });
  busy = false;
});
muteButton($('#mute'), m => m ? 'Sound off' : 'Sound on');
show();
