import { GAME_ID, TIMES, WAYS, WEEKS, PURSE, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

// asleep: nobody chose anything last week, so the next week is short
let asleep = false, games, g, week, left, sent, slip, busy = false, kept = 0, done = true, log = [[], []], box = [360, 150];
const words = (t, o) => t.replace(/\{(\w)\}/g, (_, q) => o[q]), say = t => { $('#say').textContent = t; }, signed = n => (n < 0 ? '−' : '') + Math.abs(n), lower = n => n.replace(/^The /, 'the ').replace(/^(?!the )[A-Z]/, c => c.toLowerCase());
const F = flow({
  id: GAME_ID, sounds, next: 'The next house', end: 'What should go first?', prepare(seed) { games = L.makeGame(seed); kept = 0; done = true; log = [[], []]; }, play(r) { g = games[r]; week = 1; left = 255; sent = Array(8).fill(0); slip = 0; done = false; busy = false; asleep = false; setup(); turn(SAY.ask); },
  partial: () => ({ score: kept }), star: A.starStamp, speaker: m => `<svg viewBox="0 0 30 30" width="26"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.ink}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.red : A.C.ink}" stroke-width="3"/></svg>`,
  party(n, host) { const c = [A.C.red, A.C.teal, A.C.green, A.C.plum, '#f0c65a']; burst({ host, count: 28 * n, ms: 4800, gravity: 50, drag: 1, make: (i, W) => ({ x: Math.random() * W, y: -20 - Math.random() * 260, vx: (Math.random() - 0.5) * 120, vy: 60, a: Math.random() * 6, va: (Math.random() - 0.5) * 5, c: c[i % 5], z: 13 + Math.random() * 9 }), draw(q, b) { q.rotate(b.a); q.fillStyle = A.C.paper; q.fillRect(-b.z, -b.z * 1.2, b.z * 2, b.z * 2.4); q.fillStyle = b.c; q.fillRect(-b.z + 3, -b.z * 1.2 + 3, b.z * 2 - 6, b.z * 2.4 - 6); q.strokeStyle = A.C.ink; q.lineWidth = 1; q.strokeRect(-b.z, -b.z * 1.2, b.z * 2, b.z * 2.4); } }); }, reveal,
});
const show4 = ['dome', 'clock', 'tree', 'lift', 'bricks', 'piano'], stamp = (x, extra = '', tag = 'div') => `<${tag} class="stamp" ${extra} style="--ink:${A.INK[x.id]}"><span class="face">${A.pic(x.id)}<b>${x.name}</b><i>${x.from}</i></span></${tag}>`;
$('#album').innerHTML = show4.map((id, i) => `<div class="stamp" style="--ink:${A.INK[id]};--r:${[-5, 4, -3, 6, -6, 3][i]}deg"><span class="face">${A.pic(id)}<i>${['Venice', 'Geneva', 'Ratnagiri', 'Osaka', 'Next village', 'Vienna'][i]}</i></span></div>`).join('') + `<span class="pm">${A.mark(1932)}</span>`;

const have = () => new Set(g.goods.filter((x, i) => sent[i] && L.arrival(g, i, sent[i]) <= week && now()[i].need <= week).map(x => x.id)), now = () => L.known(g, week), lack = () => new Set(g.goods.filter((x, i) => now()[i].need <= week && !(sent[i] && L.arrival(g, i, sent[i]) <= week)).map(x => x.id));
// Coins spent up to and including last week
function spent() { let c = 0; for (let w = 1; w < week; w++) c += weekly(w); return c; }
function weekly(w) { const k = L.known(g, w); return g.goods.reduce((a, x, i) => { const at = sent[i] ? L.arrival(g, i, sent[i]) : 99; return a + (at <= w && k[i].need > w ? 1 : 0) + (k[i].need <= w && at > w ? 4 : 0); }, 0); }
const zoom = () => Math.min(box[1] / 118, box[0] / 285);
function setup() { const b = $('#scene').getBoundingClientRect(); box = [b.width, b.height]; $('#scene').setAttribute('viewBox', `0 0 ${box[0]} ${box[1]}`); const s = zoom(), x = box[0] - 172 * s; $('#scene').innerHTML = A.sea(...box) + `<path d="M${x - 60 * s} ${box[1]}q${14 * s} ${-20 * s} ${50 * s} ${-18 * s}h${200 * s}v${30 * s}z" fill="${A.C.green}" stroke="${A.C.ink}" stroke-width="2"/><g id="fleet"></g><g id="house" transform="translate(${x} ${box[1] - 116 * s}) scale(${s})"></g>`; $('#stamps').innerHTML = g.goods.map((x, i) => `<button type="button" class="stamp" data-i="${i}" style="--ink:${A.INK[x.id]}"><span class="face">${A.pic(x.id)}<b>${x.name}</b><span class="info"></span></span><span class="pm"></span></button>`).join(''); $$('#stamps .stamp').forEach(b => { b.onclick = () => { asleep = false; post(+b.dataset.i); }; }); }
addEventListener('resize', () => { if (document.body.dataset.on === 'play' && g) { setup(); draw(); } });
function draw() {
  const k = now(), h = have(), l = lack(); $('#week').textContent = Math.min(week, WEEKS); $('#coins').textContent = L.coins(spent()); $('#house').innerHTML = A.house(h, l) + (l.size ? '<g class="huh"><path d="M52 -8h22v20H64l-6 7v-7h-6z" fill="#f7f0dc" stroke="#1e2a4a" stroke-width="2"/><text x="63" y="8" text-anchor="middle" font-size="16" font-weight="700" fill="#c8372d">?</text></g>' : '');
  $$('#stamps .stamp').forEach((b, i) => { const x = k[i], at = sent[i] ? L.arrival(g, i, sent[i]) : 99, s = L.span(x), late = x.need <= week && at > week; b.disabled = !!sent[i]; b.classList.toggle('sent', !!sent[i]); b.classList.toggle('late', late); $('.info', b).innerHTML = !sent[i] ? `<span class="tr">${A.way(x.way, A.INK[x.id])}${s.length > 1 ? `${s[0]}–${s.at(-1)}` : s[0]} wk</span><span class="need ${x.need !== g.goods[i].need ? 'new' : ''}">by week ${x.need}</span>` : `<span class="tr">${at > week ? 'on the way' : x.need > week ? 'in the yard' : 'in place'}</span><span class="need">by week ${x.need}</span>`; $('.pm', b).innerHTML = sent[i] ? A.mark(sent[i]) : ''; });
  $('#cal').innerHTML = Array.from({ length: WEEKS }, (_, i) => { const it = k.filter(x => x.need === i + 1); return `<span class="${i + 1 === week ? 'now' : i + 1 < week ? 'past' : ''}">${it.map(x => A.pic(x.id)).join('')}<i>${i + 1}</i></span>`; }).join('');
  const boats = g.goods.map((x, i) => ({ x, i, at: sent[i] ? L.arrival(g, i, sent[i]) : 0 })).filter(q => q.at > week), z = zoom(); $('#fleet').innerHTML = boats.map((q, n) => { const p = (week - sent[q.i]) / (q.at - sent[q.i]); return `<g class="boat" transform="translate(${(p * 0.8 + 0.02) * (box[0] - 235 * z)} ${box[1] * (q.x.way === 'ship' ? 0.62 + (n % 3) * 0.12 : 0.36 + (n % 3) * 0.05)}) scale(${z * 0.85})"><g fill="${A.INK[q.x.id]}">${A.way(q.x.way, A.INK[q.x.id]).replace('<svg', '<svg width="36" height="24"')}</g><g transform="translate(8 -17)">${A.pic(q.x.id).replace('<svg', '<svg width="22" height="17"')}</g></g>`; }).join('');
}
function turn(text) { F.turn(); busy = false; draw(); say(text); const all = !left; $('#none').textContent = all ? 'Next week' : 'No letter this week'; if (all || week > WEEKS) { busy = true; $('#none').onclick = () => { F.turn(); ahead(''); }; F.clock(3, () => ahead('')); } else { $('#none').onclick = () => { asleep = false; post(-1); }; F.clock(asleep ? 9 : TIMES[F.round], () => { asleep = true; post(-1); }); } }
async function post(i) {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); const a = L.advise(g, week, left), c = i < 0 ? 8 : i; slip += a.v[c] - a.min; let t = SAY.none;
  if (i >= 0) { sent[i] = week; left &= ~(1 << i); const x = g.goods[i]; sounds.post(); if (x.way === 'ship') sounds.horn(); buzz(18); t = words(SAY.post, { n: x.name, f: x.from }); draw(); const b = $$('#stamps .stamp')[i]; b.classList.add('thud'); } else sounds.tap(); say(t); if (!await F.wait(750)) return; ahead(t);
}
async function ahead() {
  F.turn(); const before = lack(); week++; sounds.week(); draw(); const n = g.news, k = now(); let t = [];
  const got = g.goods.filter((x, i) => sent[i] && L.arrival(g, i, sent[i]) === week), used = k.filter((x, i) => sent[i] && Math.max(x.need, L.arrival(g, i, sent[i])) === week), miss = [...lack()].filter(id => !before.has(id)).map(id => k.find(x => x.id === id));
  if (miss.length) { t.push(words(SAY.miss, { n: miss.map(x => lower(x.name)).join(' and ') })); sounds.miss(); buzz([40, 40, 40]); } else if (used.length) { t.push(words(SAY.used, { n: used.map(x => x.name).join(' and ') })); sounds.part(); } else if (got.length) { t.push(words(SAY.here, { n: got.map(x => x.name).join(' and ') })); sounds.land(); }
  used.forEach(x => $(`[data-p="${x.id}"]`)?.classList.add('snap')); const wire = n && (week === n.storm ? SAY.storm : week === n.early ? words(SAY.early, { n: lower(g.goods.find(x => x.id === n.what).name) }) : '');
  if (wire) { sounds.wire(); buzz([20, 30, 20, 30, 60]); $('#wire p').textContent = wire; $('#wire').hidden = false; busy = true; F.clock(9, shut); $('#wire button').onclick = shut; return; }
  if (week > WEEKS && !lack().size || week > WEEKS + 10) return finish(); turn(t.join(' ') || (left ? SAY.ask : SAY.end));
}
function shut() { sounds.tap(); $('#wire').hidden = true; turn(SAY.ask); }
function finish() { done = true; const cost = L.total(g, sent), n = L.stars(slip), from = kept, v = L.coins(cost); log[F.round] = sent; kept += v; F.result({ stars: n, score: kept, from, show: signed, title: ENDS[n][0], line: `${signed(v)} of ${PURSE} coins left from this house. ${ENDS[n][1]}` }); }

/* ---------- the reveal: letters against needs, for you and for the wise ---------- */
function reveal() {
  const total = kept, wise = games.map(x => L.play(x, L.wise)), order = games.map(x => L.play(x, L.inOrder)), sum = a => a.reduce((q, x) => q + L.coins(x.cost), 0), r = log[1].length ? 1 : 0, x = games[r], fin = L.known(x, 99), mine = log[r].length ? log[r] : null;
  $('#byline').textContent = `Team ${F.team} saved ${signed(total)} coins. The best plan, with the same storms, saves ${signed(sum(wise))}. Ordering things as they are needed saves ${signed(sum(order))}.`;
  const M = 18, bar = (s, i, cls) => { if (!s?.[i]) return `<i class="none">never ordered</i>`; const a = L.arrival(x, i, s[i]), n = fin[i].need; return `<i class="bar ${cls}" style="left:${(s[i] - 1) / M * 100}%;width:${(Math.min(a, M + 1) - s[i]) / M * 100}%"><b>${s[i]}</b></i>${a > n ? `<i class="over" style="left:${(n - 1) / M * 100}%;width:${(Math.min(a, M + 1) - n) / M * 100}%"></i>` : ''}<i class="flag" style="left:${(n - 1) / M * 100}%"></i>`; };
  $('#lines').innerHTML = x.goods.map((q, i) => ({ q, i })).sort((a, b) => wise[r].sent[a.i] - wise[r].sent[b.i]).map(({ q, i }) => `<div class="ln"><span>${q.name}</span><div>${mine ? `<p>${bar(mine, i, 'me')}</p>` : ''}<p>${bar(wise[r].sent, i, 'wise')}</p></div></div>`).join(''); return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
