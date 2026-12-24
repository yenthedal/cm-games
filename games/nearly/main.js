import { GAME_ID, CASES, TIME, ASK, NEAR, MIDDLE, ROOT, BLAME, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';
import { cover, finds, speaker, fill, signed } from '../../shared/kit.js';

let games, n = 0, c, k, fix, sel = [0, 0], asked = 0, busy = false, touched = false, kept = 0, pts = 0, lost = 0, done = true, log = [], next = null, blamed = 0;
const say = t => { $('#say').textContent = t; }, ROWS = ['near', 'mid', 'deep'], WORDS = [NEAR, MIDDLE, ROOT], up = s => s[0].toUpperCase() + s.slice(1);
const F = flow({
  id: GAME_ID, sounds, next: 'Weak glue', end: 'The last page', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = []; }, play() { pts = 0; lost = 0; done = false; open(0); }, partial: () => ({ score: kept + (done ? 0 : pts) }), star: A.star, speaker: speaker(A.C.deep, A.C.red),
  party(m, host) { burst({ host, count: 5 * m, ms: 4800, gravity: 0, drag: 0, make: (i, W, H) => ({ x: W * (0.08 + 0.84 * ((i * 0.618) % 1)), y: H + 10, vx: 0, vy: 0, va: 0, z: 1, s: i % 2 ? 1 : -1, i, c: [A.C.gold, A.C.red, A.C.bone][i % 3], wait: i * 0.12 }), draw(g, b, t) { const len = Math.min(1, Math.max(0, t) * 0.9) * host.clientHeight * 1.2, a = Math.sin(t * 1.1 + b.i) * 0.35; g.rotate(-(b.a ?? 0) + a); g.globalAlpha = 0.32 * Math.max(0, Math.min(1, 4.4 - t)); g.fillStyle = b.c; g.beginPath(); g.moveTo(-5, 0); g.lineTo(-len * 0.13, -len); g.lineTo(len * 0.13, -len); g.lineTo(5, 0); g.fill(); g.globalAlpha = 1; } }); }, reveal,
});
cover(A.hero); finds(sounds);

const price = (r, i) => r ? c[ROWS[r]][i].fix : c.near[i].patch, open_ = (r, i) => !r || L.seen(k)[ROWS[r]][i], stopped = i => k.up[i] >= 0 && (fix.mid[k.up[i]] || (k.down[k.up[i]] >= 0 && fix.deep[k.down[k.up[i]]]));
function open(i) { F.turn(); n = i; c = games[F.round][i]; k = L.start(); fix = { near: [false, false, false, false], mid: [false, false, false], deep: [false, false] }; sel = [0, 0]; asked = 0; busy = false; touched = false; next = null; $('#stage').textContent = `${i + 1}/${CASES}`; $('#name').textContent = c.name; $('#pay').textContent = c.pay; $('#go').textContent = 'Go to bed'; $('#go').disabled = false; $('.do').hidden = false; paint(); say(F.round && !i ? SAY.ask2 : SAY.ask); F.clock(TIME[F.round], () => night(false)); }
function paint(hit) {
  $('#cash').textContent = signed(kept + pts); $('#cost').textContent = asked * ASK + L.spent(c, fix); $('#strings').innerHTML = A.strings(k, fix);
  $('#cards').innerHTML = ROWS.map((row, r) => c[row].map((q, i) => { const see = open_(r, i), [x, y] = A.POS[r][i], on = sel[0] === r && sel[1] === i && see && !busy; return `<button type="button" data-r="${r}" data-i="${i}" style="left:${x}%;top:${y}%" class="r${r} ${see ? '' : 'back'} ${on ? 'on' : ''} ${fix[row][i] ? 'fixed' : !r && stopped(i) ? 'safe' : ''} ${hit?.[i] && !r ? 'crash' : ''}" ${!see || busy ? 'disabled' : ''} aria-label="${see ? `${WORDS[r][q.id][0]}${r ? '' : `, costs ${q.harm} if it happens`}${fix[row][i] ? ', repaired' : ''}` : 'unknown cause'}">${see ? `${A.icon(q.id)}<span>${WORDS[r][q.id][0]}</span>${r ? '' : `<b>−${q.harm}</b>`}${fix[row][i] ? '<i>✓</i>' : !r && stopped(i) ? '<i>safe</i>' : ''}` : '<em>?</em>'}</button>`; }).join('')).join('');
  $$('#cards button').forEach(b => { b.onclick = () => { sel = [+b.dataset.r, +b.dataset.i]; sounds.look(); paint(); $('.on')?.focus({ preventScroll: true }); }; });
  const [r, i] = sel, row = ROWS[r]; $('#text').textContent = WORDS[r][c[row][i].id][1]; const can = r < 2 && L.canAsk(k, r, i); $('#why').disabled = busy || !can; $('#why').innerHTML = `Ask why<small>${r === 2 ? 'the end' : can ? `−${ASK}` : 'you know'}</small>`; $('#fix').disabled = busy; $('#fix').innerHTML = `${fix[row][i] ? 'Undo' : r ? 'Repair' : 'Patch'}<small>${fix[row][i] ? '+' : '−'}${price(r, i)}</small>`; $('#blame').disabled = busy;
}
$('#why').onclick = () => { const [r, i] = sel; if (busy || !L.canAsk(k, r, i)) return; touched = true; lost += L.askLoss(c, k, r, i); k = L.ask(c, k, r, i); asked++; const t = r ? k.down[i] : k.up[i]; sel = [r + 1, t]; sounds.why(r); buzz(15); say(`Because: ${WORDS[r + 1][c[ROWS[r + 1]][t].id][0].toLowerCase()}.`); paint(); };
$('#fix').onclick = () => { if (busy) return; touched = true; const [r, i] = sel, row = ROWS[r]; fix[row][i] = !fix[row][i]; fix[row][i] ? sounds.fix() : sounds.undo(); buzz(15); paint(); const m = c.near.filter((_, j) => stopped(j)).length; say(!fix[row][i] ? '' : r ? `${m} of 4 cannot happen now, as far as you know.` : F.round ? 'A patch. It may hold.' : 'A patch. The cause is still there.'); };
$('#blame').onclick = () => { if (busy) return; touched = true; sounds.blame(); say(fill(SAY.blame, { b: BLAME[blamed++ % BLAME.length] })); };
$('#go').onclick = () => next ? next() : night(true);
async function night(hand) {
  if (busy) return; if (hand) touched = true; busy = true; F.turn(); F.timer.stop(); $('#go').disabled = true; paint(); const hit = L.again(c, fix), l = L.stopLoss(c, k, fix), v = touched ? c.pay - L.bill(c, fix, asked) : 0, truth = { up: [...c.up], down: [...c.down] }; lost += l; pts += v; log.push({ c, k, fix, asked, v, touched }); $('.board').classList.add('dark'); if (!await F.wait(500)) return; k = truth; $('.board').classList.remove('dark'); paint(hit); const cost = c.near.reduce((a, q, i) => a + (hit[i] ? q.harm : 0), 0); hit.some(Boolean) ? (sounds.crash(), buzz(60)) : sounds.calm();
  say(!touched ? SAY.idle : `${hit.some(Boolean) ? fill(SAY.again, { l: c.near.filter((_, i) => hit[i]).map(q => NEAR[q.id][0].toLowerCase()).join(', '), c: cost }) : SAY.calm} You keep ${signed(v)}.`); if (!await F.wait(900)) return; $('#go').disabled = false; $('#go').textContent = n < CASES - 1 ? 'Next case' : 'Close the file'; next = () => { next = null; sounds.tap(); n < CASES - 1 ? open(n + 1) : finish(); }; F.clock(18, () => next?.());
}
function finish() { done = true; const m = L.stars(lost), from = kept; kept += pts; F.result({ stars: m, score: kept, from, show: signed, title: ENDS[m][0], line: `${signed(pts)} coins from three cases. ${ENDS[m][1]}` }); }

/* ---------- the reveal ---------- */
function reveal() {
  const total = kept + (done ? 0 : pts), all = games.flat(), sum = f => signed(all.reduce((a, q) => a + q.pay - L.run(q, f).cost, 0)); $('#byline').textContent = `Team ${F.team} earned ${signed(total)} coins. A good detective earns ${sum(L.best)}. Patching all four every time earns ${sum(L.HABITS.patch)}. Doing nothing earns ${sum(L.HABITS.nothing)}.`;
  const name = (q, f) => ROWS.flatMap((row, r) => q[row].filter((_, i) => f[row][i]).map(x => WORDS[r][x.id][0])).join(', ') || 'nothing'; $('#list').innerHTML = `<tr><th>Case</th><th>You repaired</th><th>Better, knowing all</th><th>Coins</th></tr>${log.map(q => `<tr><td>${q.c.name}</td><td>${q.touched ? name(q.c, q.fix) : 'nothing'}</td><td>${name(q.c, L.bestFix(q.c, { up: q.c.up, down: q.c.down }))}</td><td>${signed(q.v)}</td></tr>`).join('')}`; return total;
}
