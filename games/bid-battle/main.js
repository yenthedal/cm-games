import { GAME_ID, DAY_SECONDS, POSTER_SECONDS, PURSE, LOOKS, LOOK_COST, CARE, RIVALS, JOBS, NEWS, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import { print, head, goat, bell, wear, wall } from './prints.js';
import { sounds } from './sounds.js';
import { rng } from '../../shared/random.js';
import { $, $$, go, pause, buzz, calm, countUp, hostSkip, load, save } from '../../shared/shell.js';
import { createTimer, mmss } from '../../shared/timer.js';
import { muteButton } from '../../shared/sound.js';
import { burst } from '../../shared/celebrate.js';
import { mountCode } from '../../shared/reveal.js';

const job = id => JOBS.find(j => j.id === id), who = id => RIVALS.find(v => v.id === id), rupees = n => (n < 0 ? '−' : '') + '₹' + Math.abs(n), pick = a => a[Math.floor(Math.random() * a.length)];
$('#wall').innerHTML = wall(rng(8)); $('#wear').style.backgroundImage = `url(${wear()})`; $('#goat').innerHTML = goat(); $('#bell').innerHTML = bell(); $('#crowd').innerHTML = ['bros', 'raja', 'auntie', 'kal'].map(head).join('');
let market, results = [[], []], day = 0, n = 0, ask = 0, touched = false, looked = false, looks = LOOKS, open = false, team = '', seed = 1, runId = 0, shown = -1, dayEnd = 0, eaten = 0;
const poster = () => market[day][n], flat = () => results.flat(), note = (t, shout) => { $('#note').textContent = t; $('#note').classList.toggle('shout', !!shout); };
const best = () => looked ? poster().sharp : poster().guess;

/* ---------- one poster ---------- */
const timer = createTimer({ seconds: POSTER_SECONDS, onTick(t) { $('#time').textContent = mmss(t); $('#clock').classList.toggle('last', t <= 8); if (t <= 5 && t > 0 && t !== shown && open) sounds.tick(); shown = t; }, onEnd() { if (open) lock(touched ? ask : null); else nextPoster(); } });
function paint() {
  const p = poster(), j = job(p.id), out = Math.round(p.out * 100 / (looked ? 3 : 1));
  $('#poster').innerHTML = `<h3>${j.name}</h3><p class="joke">${j.note}</p>${print(p.id)}<div class="guess">${head('chotu')}<div><b>Guess: ₹${best()} lakh</b><p>${looked ? 'Chotu climbed on the roof this time.' : CARE[p.care].says} Could be ${out}% out.</p></div>${day ? `<button type="button" id="look" ${looked || !looks ? 'disabled' : ''}>${looked ? 'Checked' : `Look again: ₹${LOOK_COST}, ${looks} left`}</button>` : ''}</div>`;
  $('#look')?.addEventListener('click', () => { if (!open || looked || !looks) return; looked = true; looks--; sounds.look(); buzz(12); ask += p.sharp - p.guess; paint(); showAsk(); money(); });
}
function showAsk(d = 0) { const a = $('#ask'), more = ask - best(); a.textContent = '₹' + ask; if (d) { a.classList.remove('bump'); void a.offsetWidth; a.classList.add('bump'); } if (open) note(more > 0 ? `${rupees(more)} more than the guess` : more < 0 ? `${rupees(-more)} less than the guess` : 'The same as the guess'); }
const money = () => { $('#purse').textContent = rupees(L.total(flat()) - (open && looked ? LOOK_COST : 0)); };
function startPoster() {
  const me = ++runId, p = poster(); open = true; touched = false; looked = false; shown = -1; eaten = 0; ask = p.guess; $('.play').classList.remove('done');
  $('#which').textContent = `Poster ${n + 1} of ${market[day].length}`; paint(); const el = $('#poster'); el.classList.remove('slam'); void el.offsetWidth; el.classList.add('slam'); sounds.slap(); sounds.crowd(p.rivals.length);
  $('#rivals').innerHTML = p.rivals.map((v, i) => `<button type="button" role="listitem" style="--i:${i}" data-v="${v.id}" aria-label="${who(v.id).name}">${head(v.id)}</button>`).join('');
  $('#bid').hidden = $('#pass').hidden = false; $('#next').hidden = true; showAsk(); money();
  const news = !day && NEWS[n]; note(news || (day && !n ? 'New today: Chotu can look again, three times.' : `${p.rivals.length} rivals want this one.`), !!news); if (news) { sounds.news(); buzz([40, 40, 40]); }
  timer.set(POSTER_SECONDS); if (me === runId) timer.start();
}
$$('.type').forEach(b => b.addEventListener('click', () => { if (!open) return; const d = +b.dataset.d; ask = Math.max(5, Math.min(250, ask + d)); touched = true; sounds.type(d > 0); buzz(6); showAsk(d); }));
$('#bid').addEventListener('click', () => { if (open) lock(ask); }); $('#pass').addEventListener('click', () => { if (open) lock(null); });
$('#rivals').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !open) return; const v = who(b.dataset.v); sounds.crowd(1); note(`${v.name}: “${v.line}”`); });
$('#next').addEventListener('click', () => nextPoster());
$('#bell').addEventListener('click', () => { sounds.bell(); $('#bell').classList.add('ring'); setTimeout(() => $('#bell').classList.remove('ring'), 800); });
$('#goat').addEventListener('click', () => { sounds.goat(); $('#goat').classList.add('eat'); setTimeout(() => $('#goat').classList.remove('eat'), 1300); eaten += 5; $('#poster').style.clipPath = `polygon(0 0, 100% 0, 100% ${88 - eaten}%, ${97 - eaten / 2}% ${90 - eaten}%, ${98 - eaten}% ${93 - eaten / 2}%, ${94 - eaten}% ${97 - eaten / 3}%, ${92 - eaten}% 100%, 0 100%)`; if (eaten > 24) eaten = 0; });

async function lock(price) {
  open = false; const me = ++runId, p = poster(), r = L.settle(p, price, looked); results[day][n] = r; timer.stop(); $('.play').classList.add('done'); $('#look')?.setAttribute('disabled', ''); $('#bid').hidden = $('#pass').hidden = true; $('#next').hidden = false; $('#next').textContent = n + 1 < market[day].length ? 'Next poster' : 'End of the day';
  if (price !== null) { sounds.stamp(); buzz(25); note(`You stamped ${rupees(price)} lakh.`); } else note(pick(SAY.passed));
  timer.set(12); timer.start();
  const low = Math.min(...p.rivals.map(v => v.ask)), order = [...p.rivals].sort((a, b) => b.ask - a.ask);
  for (const [i, v] of order.entries()) { await pause(150, { skip: false }); if (me !== runId) return; const b = $(`[data-v=${v.id}]`); b.insertAdjacentHTML('beforeend', `<span class="tag ${!r.won && v.ask === low && v.id === r.winner ? 'low' : ''}" style="--t:${i % 2 ? 4 : -4}deg">${v.ask}</span>`); sounds.small(i); }
  await pause(350, { skip: false }); if (me !== runId) return;
  const g = r.price - r.cost; $('#poster').insertAdjacentHTML('beforeend', r.won ? `<div class="verdict">Yours<small>Paid ₹${r.price}. Real cost ₹${r.cost}. ${g >= 0 ? `You keep ₹${g}.` : `You lose ₹${-g}.`}</small></div>` : `<div class="verdict lost">${who(r.winner).name}<small>Paid ₹${r.price}. It cost them ₹${r.cost}.</small></div>`); sounds.sold(); buzz([30, 30, 60]);
  await pause(500, { skip: false }); if (me !== runId) return;
  if (r.won) { note(g >= 0 ? SAY.good : SAY.bad, g < 0); (g >= 0 ? sounds.gain : sounds.loss)(); } else note(pick(g < 1 ? SAY.rivalBad : SAY.rivalGood).replace('{r}', who(r.winner).name), g < 0);
  money(); pastWall();
}
const mini = (r, p, i) => `<div class="mini ${r.gain < 0 ? 'bad' : ''}" style="--t:${[-3, 2, -1, 3][i % 4]}deg">${print(p.id)}${r.gain >= 0 ? '+' : '−'}₹${Math.abs(r.gain)}</div>`;
const wins = d => results[d].map((r, i) => r?.won ? [r, market[d][i]] : null).filter(Boolean);
function pastWall() { $('#past').innerHTML = [0, 1].flatMap(wins).slice(-7).map(([r, p], i) => mini(r, p, i)).join(''); }
function nextPoster() { if (open) return; $('#poster').style.clipPath = ''; if (n + 1 < market[day].length && Date.now() < dayEnd) { n++; sounds.brush(); startPoster(); } else endDay(); }

/* ---------- the end of a day ---------- */
const STAR = on => `<svg viewBox="0 0 50 50"><path class="red" fill="${on ? '#cf2a1c' : 'none'}" d="M25 3l6 16l17 1l-13 11l4 16l-14 -9l-14 9l4 -16L2 20l17 -1z"/><path fill="none" stroke="#1b1512" stroke-width="3" d="M25 3l6 16l17 1l-13 11l4 16l-14 -9l-14 9l4 -16L2 20l17 -1z"/></svg>`;
async function endDay() {
  const me = ++runId; timer.stop(); open = false; const rs = results[day], gain = L.total(rs, 0), s = L.stars(gain, L.total(L.careful(market[day], day ? LOOKS : 0), 0)), end = ENDS[s], w = wins(day);
  go('result'); $('#rtop').textContent = `Market day ${day + 1} is over`; $('#rtitle').textContent = end[0]; $('#rline').textContent = `You won ${w.length} of ${market[day].length} jobs. ${end[1]}`; $('#haul').innerHTML = w.map(([r, p], i) => mini(r, p, i)).join(''); countUp($('#rpurse'), L.total(flat()), { from: L.total(flat()) - gain, show: rupees });
  $('#on').textContent = day ? 'Who won, and why' : 'Next market day'; $('#on').onclick = () => day ? reveal() : startDay(1); $('#stars').setAttribute('aria-label', `${s} of 3 stars`); $('#stars').innerHTML = [0, 1, 2].map(() => `<i>${STAR(false)}</i>`).join('');
  if (s > 1) { sounds.win(s); burst({ host: $('#party'), count: s * 34, ms: 4500, gravity: 200, drag: 1.3, make: (i, W, H) => ({ x: Math.random() * W, y: -30 - Math.random() * H * 0.6, vx: (Math.random() - 0.5) * 120, vy: 80, c: ['#cf2a1c', '#1b1512', '#f6ebcf'][i % 3], w: 14 + Math.random() * 20 }), draw: (g, b, t) => { g.scale(1, Math.cos(t * 5 + b.w)); g.fillStyle = b.c; g.fillRect(-b.w / 2, -b.w / 3, b.w, b.w * 0.66); } }); }
  for (let i = 0; i < s; i++) { await pause(380, { skip: false }); if (me !== runId) return; const q = $$('#stars i')[i]; q.innerHTML = STAR(true); q.className = 'in'; sounds.star(i); buzz(20); }
}
function startDay(d) { day = d; n = 0; looks = LOOKS; dayEnd = Date.now() + (DAY_SECONDS[d] - 8) * 1000; go('play'); pastWall(); startPoster(); }

/* ---------- the reveal ---------- */
function reveal() {
  ++runId; open = false; timer.stop(); const care = market.map((d, i) => L.careful(d, i ? LOOKS : 0)), total = L.total(flat()), top = L.total(care.flat()), all = market.flatMap((d, i) => d.map((p, k) => ({ p, r: results[i][k] ?? L.settle(p, null), c: care[i][k], played: !!results[i][k] })));
  $('#byline').textContent = `Team ${team} finished with ${rupees(total)} lakh. The careful builder next door finished with ${rupees(top)} lakh.`;
  const X = v => 150 + (v - 1) * 280; // one real cost is in the middle
  $('#strips').innerHTML = all.map(({ p, r }) => { const mine = r.looked ? p.sharp : p.guess, low = p.rivals.reduce((a, b) => b.ask < a.ask ? b : a), wx = X((r.won ? mine : low.guess) / p.cost); return `<div class="strip"><span>${job(p.id).name}</span><svg viewBox="0 0 300 40" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Real cost ${p.cost}. Your guess ${mine}. ${r.won ? 'You' : who(low.id).name} won with a guess of ${r.won ? mine : low.guess}."><path d="M150 0v40" stroke="#1b1512" stroke-width="3" stroke-dasharray="3 4"/><path d="M6 24h288" stroke="#1b1512" stroke-width="1"/>${p.rivals.map(v => `<path d="M${X(v.guess / p.cost).toFixed(1)} 14v20" stroke="#1b1512" stroke-width="5"/>`).join('')}<path d="M${(X(mine / p.cost) - 9).toFixed(1)} 6h18l-9 18z" fill="#cf2a1c"/><circle cx="${wx.toFixed(1)}" cy="22" r="15" fill="none" stroke="#1b1512" stroke-width="3"/></svg></div>`; }).join('');
  const crowd = all.filter(a => a.p.rivals.length >= 4), low = crowd.filter(({ p, r }) => (r.won ? (r.looked ? p.sharp : p.guess) : p.rivals.reduce((a, b) => b.ask < a.ask ? b : a).guess) < p.cost).length;
  $('#counted').textContent = `Left of the dotted line means the guess was too low. On ${low} of the ${crowd.length} crowded posters, the winner had guessed too low.`;
  const cell = r => r.won ? `<b class="${r.gain < 0 ? 'neg' : ''}">${r.gain >= 0 ? '+' : '−'}${Math.abs(r.gain)}</b>` : `<b>${r.looked ? '−1' : '0'}</b>`, dash = r => r.ask === null ? 'pass' : r.ask;
  const head2 = '<div class="row head2"><span>Guess</span><span>Your price</span><span>Careful price</span><span>You kept</span></div>'; $('#compare').innerHTML = market.map((_, i) => `<div>${head2}${all.slice(i ? market[0].length : 0, i ? undefined : market[0].length).map(({ p, r, c }) => `<div class="row"><span>${job(p.id).name}: ${r.looked ? `${p.guess}, then ${p.sharp}` : p.guess}, ${p.rivals.length} rivals</span><span>${dash(r)}</span><span>${dash(c)}</span>${cell(r)}</div>`).join('')}</div>`).join('');
  mountCode($('#code'), { game: GAME_ID, team, seed, score: total }); go('reveal'); sounds.bell();
}
$('#begin').addEventListener('submit', e => { e.preventDefault(); team = ($('#team').value.trim() || 'TEAM').toUpperCase(); seed = Math.min(99, Math.max(1, parseInt($('#seed').value, 10) || 1)); save('cm-team', team); market = L.makeMarket(seed); results = [[], []]; startDay(0); });
$('#again').addEventListener('click', () => { ++runId; go('start'); });
hostSkip($('#host'), () => { if (market) reveal(); });
muteButton($('#mute'), m => `<svg viewBox="0 0 30 30" width="28"><path fill="#1b1512" d="M3 11h6l8 -7v22l-8 -7H3z"/><path fill="none" stroke="${m ? '#cf2a1c' : '#1b1512'}" stroke-width="3" d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}"/></svg>`);
$('#team').value = load('cm-team') ?? '';
