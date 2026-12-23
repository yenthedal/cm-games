import { GAME_ID, TIMES, CARDS, KINDS, PURSE, BAIT, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './art.js';
import { sounds } from './sounds.js';
import { $, $$, buzz, calm } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let trips, k = 0, trip, leg = 0, busy = false, total = 0, before = 0, lost = 0, log = [[], []], map, spot = 0;
const words = (t, o) => t.replace(/\{(\w)\}/g, (_, q) => o[q]), say = t => { $('#say').textContent = t; }, Cap = s => s[0].toUpperCase() + s.slice(1);
const F = flow({
  id: GAME_ID, sounds, next: 'Four more trips', end: 'Who was right?', prepare(seed) { trips = L.makeGame(seed); total = 0; log = [[], []]; }, play() { before = total; lost = 0; set(0); }, partial: () => ({ score: total }), star: A.mile,
  speaker: m => `<svg viewBox="0 0 30 30" width="26"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.butter}" stroke="${A.C.ink}" stroke-width="2"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.coral : A.C.ink}" stroke-width="3"/></svg>`,
  party(n, host) { const c = [A.C.coral, A.C.butter, A.C.mint, A.C.cream]; burst({ host, count: 26 * n, ms: 4700, gravity: -40, drag: 0.5, make: (i, W, H) => ({ x: Math.random() * W, y: H + 40 + Math.random() * 120, vx: (Math.random() - 0.5) * 50, vy: -90 - Math.random() * 130, a: 0, va: 0, c: c[i % 4], z: 13 + Math.random() * 12, p: Math.random() * 6 }), draw(g, b, t) { g.rotate(Math.sin(t * 2 + b.p) * 0.15); g.strokeStyle = A.C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(0, b.z * 1.2); g.quadraticCurveTo(8, b.z * 2, 0, b.z * 3); g.stroke(); g.fillStyle = b.c; g.beginPath(); g.ellipse(0, 0, b.z, b.z * 1.2, 0, 0, 7); g.fill(); g.stroke(); } }); }, reveal,
});
// The start: big letters with the hills printed inside them
function hero() { const wide = innerWidth >= 820, w = wide ? innerWidth * 0.52 : innerWidth, h = wide ? innerHeight : 168, m = A.hills(w, h, 4), fs = wide ? w * 0.17 : 58; $('#hero').setAttribute('viewBox', `0 0 ${w} ${h}`); $('#hero').innerHTML = m.svg + `<g transform="translate(${m.at(wide ? 1.6 : 0.5)}) scale(${m.k})">${A.car()}</g>` + (wide ? `<text x="${w * 0.07}" y="${h * 0.14}" font-family="Oleo" font-size="${fs * 0.42}" fill="${A.C.ink}">Greetings from halfway</text>` : ''); } hero();
addEventListener('resize', () => { hero(); if (document.body.dataset.on === 'play' && trip && !busy) scene(); });

function scene() { const b = $('#scene').getBoundingClientRect(); map = A.hills(b.width, b.height, trip.legs); $('#scene').setAttribute('viewBox', `0 0 ${b.width} ${b.height}`); $('#scene').innerHTML = map.svg; ride(spot); }
function ride(x, smoke) { spot = x; const p = map.at(Math.min(x, trip.legs - 0.001)); $('#scene #rider').setAttribute('transform', `translate(${p[0]} ${p[1] - 2}) scale(${map.k})`); if (smoke !== undefined || !$('#scene #rider').innerHTML) $('#scene #rider').innerHTML = A.car(smoke); }
const roll = (from, to, ms) => new Promise(ok => { if (calm()) { ride(to); return ok(); } const t0 = performance.now(), id = F.run, step = t => { if (!F.on(id)) return ok(); const q = Math.min(1, (t - t0) / ms); ride(from + (to - from) * (q < 0.5 ? 2 * q * q : 1 - 2 * (1 - q) ** 2)); q < 1 ? requestAnimationFrame(step) : ok(); }; requestAnimationFrame(step); });
function set(i) { F.turn(); k = i; trip = trips[F.round][i]; leg = 0; spot = 0; busy = false; $('#stage').innerHTML = `<b>${trip.to}</b><span>Trip ${F.round * 4 + i + 1} of 8</span>`; stop(); say(i || F.round ? `At the top: ${trip.what}. The mechanic is smiling already.` : SAY.start); scene(); ride(0, false); F.clock(TIMES[F.round], bus); }
function stop() {
  const deck = L.deckAt(trip, leg), gift = L.giftAt(trip, leg), s = L.spent(trip, leg); $('#spent').textContent = s; $('#gift').textContent = gift; $('#deck').innerHTML = `<span class="n">${deck.reduce((a, b) => a + b, 0)} cards left</span>` + KINDS.map((q, i) => `<div class="card ${deck[i] ? '' : 'none'}">${A.face(q)}<b>${CARDS[q].cost ? '−' + CARDS[q].cost : '0'}</b><i>× ${deck[i]}</i></div>`).join('');
  $('#on1').innerHTML = `<b>Drive on</b><span>Pay ${trip.petrol}, then turn a card</span><em>${trip.legs - leg} ${trip.legs - leg === 1 ? 'stage' : 'stages'} to go</em>`; $('#off').innerHTML = `<b>Take the bus</b><span>Sell the car for ${trip.sell[leg]}</span>`; $('#signs').hidden = false; $('#go').hidden = true;
}
$('#on1').onclick = drive; $('#off').onclick = bus;
async function drive() {
  if (busy) return; busy = true; const id = F.turn(), w = L.weigh(trip, leg); if (!w.go) lost += w.cost; sounds.drive(); buzz(15); $('#signs').classList.add('wait'); const kind = KINDS[trip.order[leg]]; await roll(leg, leg + 0.62, 650); if (!F.on(id)) return; const c = $('#flip'); c.innerHTML = `${A.face(kind)}<b>${CARDS[kind].name}</b><i>${CARDS[kind].cost ? '−' + CARDS[kind].cost : 'free'}</i>`; c.hidden = false; c.className = kind; sounds.flip(); sounds[kind](); if (kind !== 'calm') buzz([40, 30, 40]); ride(spot, kind === 'fire'); say(SAY[kind]);
  if (!await F.wait(900)) return; c.hidden = true; const i2 = F.run; await roll(leg + 0.62, leg + 1, 380); if (!F.on(i2)) return; ride(leg + 1, false); leg++; busy = false; $('#signs').classList.remove('wait'); $('#spent').textContent = L.spent(trip, leg);
  if (leg === trip.legs) return arrive(true); if (trip.call?.leg === leg) { sounds.phone(); buzz([60, 40, 60]); say(words(trip.call.gift < trip.gift ? SAY.down : SAY.up, { g: Cap(trip.what), v: trip.call.gift })); $('#prize').classList.remove('ring'); void $('#prize').offsetWidth; $('#prize').classList.add('ring'); } else if (L.spent(trip, leg) > 14) say(`${SAY[kind].split('.')[0]}. ${words(BAIT[(leg + k + F.seed) % 4], { s: L.spent(trip, leg) })}`); stop();
}
function bus() { if (busy) return; busy = true; F.turn(); const w = L.weigh(trip, leg); if (w.go) lost += w.cost; sounds.bus(); arrive(false); }
function arrive(top) {
  busy = true; F.timer.stop(); const got = L.endWith(trip, leg); total += got; log[F.round][k] = leg; $('#signs').hidden = true; $('#signs').classList.remove('wait'); if (top) sounds.there(); say(`${top ? words(SAY.there, { g: Cap(trip.what), v: L.giftAt(trip, leg) }) : words(SAY.bus, { v: trip.sell[leg] })} From ${PURSE} coins, you end with ${got}.`); if (!top) $('#scene #rider').innerHTML = `<g class="sold">${A.car()}</g>`;
  const on = () => k < 3 ? set(k + 1) : finish(); $('#go').hidden = false; $('#go').textContent = k < 3 ? 'Next trip' : 'Home'; $('#go').onclick = () => { sounds.tap(); on(); }; F.clock(12, on);
}
function finish() { const n = L.stars(lost); F.result({ stars: n, score: total, from: before, title: ENDS[n][0], line: `${total - before} coins from these four trips. ${ENDS[n][1]}` }); }

/* ---------- the reveal: at each stop, the road ahead against the bus ---------- */
function reveal() {
  const all = trips.flat(), mine = log.flat(), cool = all.reduce((a, t) => a + L.endWith(t, L.coolStop(t)), 0); $('#byline').textContent = `Team ${F.team} brought home ${total} coins. A cool head, with the same cards, brings home ${cool}.`;
  const seen = all.map((t, i) => ({ t, i, at: [...log[0], ...log[1]][i] ?? null })).filter(x => (x.i < 4 ? log[0][x.i] : log[1][x.i - 4]) != null).map(x => ({ ...x, at: x.i < 4 ? log[0][x.i] : log[1][x.i - 4] })), show = (seen.length ? seen : [{ t: all[1], at: null }, { t: all[2], at: null }]).map(x => ({ ...x, slip: x.at == null ? 0 : L.slip(x.t, x.at) })).sort((a, b) => b.slip - a.slip).slice(0, 3);
  $('#trips').innerHTML = show.map(({ t, at }) => { const c = L.coolStop(t); let rows = ''; for (let l = 0; l < t.legs; l++) { const w = L.weigh(t, l), said = at == null || l > at ? '' : l === at ? 'Bus' : 'Drove'; rows += `<tr class="${said && (said === 'Drove') !== w.go ? 'off' : ''}"><td>${l ? `Stop ${l}` : 'Start'}</td><td class="sp">${L.spent(t, l)}</td><td>${Math.round(w.on)}</td><td>${Math.round(w.off)}</td><td>${w.go ? 'Drive' : 'Bus'}</td><td>${said}</td></tr>`; } return `<figure><figcaption>${t.to}</figcaption><table><tr><th></th><th>Spent</th><th>Worth of going on</th><th>Bus</th><th>Better</th><th>You</th></tr>${rows}</table></figure>`; }).join('');
  return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
