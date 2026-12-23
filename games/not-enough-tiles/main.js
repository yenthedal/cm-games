import { GAME_ID, TILE, TIMES, PRICE, RUSH, SAY, ENDS } from './data.js';
import * as L from './logic.js';
import * as A from './tiles.js';
import { sounds } from './sounds.js';
import { $, $$, buzz } from '../../shared/shell.js';
import { flow } from '../../shared/flow.js';
import { burst } from '../../shared/celebrate.js';

let rooms, k = 0, room, offs, spare = 0, cut, busy = false, total = 0, before = 0, value = 0, top = 0, log = [[], []], U = 14, matches = 0;
const signed = n => (n < 0 ? '−' : '') + Math.abs(n), say = t => { $('#say').textContent = t; }, words = (t, o) => t.replace(/\{(\w)\}/g, (_, q) => o[q]), pat = () => F.round * 3 + k;
const F = flow({
  id: GAME_ID, sounds, next: 'The other wing', end: 'Where did the tiles go?', prepare(seed) { rooms = L.makeGame(seed); total = 0; log = [[], []]; }, play() { before = total; value = top = 0; open(0); }, partial: () => ({ score: total }), star: A.medal,
  speaker: m => `<svg viewBox="0 0 30 30" width="26"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${A.C.ink}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? A.C.plum : A.C.ink}" stroke-width="3"/></svg>`,
  party(n, host) { const c = [A.C.gold, A.C.plum, A.C.cream]; burst({ host, count: 26 * n, ms: 4600, gravity: 0, drag: 0, make: (i, W, H) => { const s = 34, q = Math.ceil(W / s); return { x: (i * 7 % q) * s + s / 2, y: ((i * 5) % Math.ceil(H / s)) * s + s / 2, a: 0, va: 0, wait: i * 0.022, c: c[i % 3], s }; }, draw(g, b, t) { const e = Math.min(1, t * 4); g.rotate((1 - e) * 1.6); g.scale(e, e); g.fillStyle = A.C.teal; g.fillRect(-b.s / 2 + 1, -b.s / 2 + 1, b.s - 2, b.s - 2); g.rotate(0.785); g.fillStyle = b.c; g.fillRect(-b.s * 0.27, -b.s * 0.27, b.s * 0.54, b.s * 0.54); } }); }, reveal,
});
$('#hero').innerHTML = Array.from({ length: 24 }, (_, i) => `<div>${A.tile([0, 2, 5, 1, 4, 3][Math.floor(i / 4) % 6])}</div>`).join(''); $('#sill').innerHTML = A.sill;

function open(i) {
  F.turn(); k = i; room = rooms[F.round][i]; offs = room.segs.map(() => 0); spare = 0; busy = false; matches = 0; $('#stage').innerHTML = `<b>${room.name}</b><span>Room ${F.round * 3 + i + 1} of 6</span>`; $('#total').textContent = signed(total); build();
  say(!i && !F.round ? SAY.first : F.round ? SAY.cheap : SAY.room); $('#order').hidden = false; $('#go').textContent = 'Order'; $('#go').onclick = order; F.clock(TIMES[F.round], order);
}
function build() {
  const box = $('#floorbox'), n = room.rows.length, phone = innerWidth < 820; U = Math.min((box.clientWidth - (phone ? 52 : 200)) / room.wide, (box.clientHeight / n) * (phone ? 0.42 : 0.36)); const h = Math.min(box.clientHeight / n, U * 3.4), fl = $('#floor'); fl.style.width = room.wide * U + 'px'; fl.style.height = h * n + 'px';
  fl.innerHTML = room.segs.map((s, i) => { const strip = Array.from({ length: Math.ceil(s.len / TILE) + 3 }, (_, t) => `<div class="tl" data-t="${t}" style="left:${(t - 2) * TILE * U}px;width:${TILE * U}px">${A.tile(pat())}</div>`).join(''), pos = `top:${s.row * h}px;left:${s.x * U}px;width:${s.len * U}px;height:${h}px`; return `<div class="ghost" style="${pos}"><div class="strip">${strip}</div></div><button type="button" class="seg" data-n="${i}" style="${pos}"><div class="strip">${strip}</div><i class="end l"></i><i class="end r"></i></button>`; }).join('') + (room.pillar ? `<div class="pillar" style="top:${room.pillar.row * h}px;left:${room.pillar.x * U}px;width:${2 * U}px;height:${h}px"></div>` : '');
  $$('.seg').forEach(b => { b.addEventListener('pointerdown', grab); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1, Enter: 1, ' ': 1 }[e.key]; if (d) { e.preventDefault(); shift(+b.dataset.n, d); } }); }); room.segs.forEach((_, i) => put(i, offs[i])); count();
}
const put = (i, x, slow = false) => $$('#floor .strip').filter((_, q) => q >> 1 === i).forEach(s => { s.style.transition = slow ? '' : 'none'; s.style.transform = `translateX(${x * U}px)`; if (!slow) void s.offsetWidth; });
function shift(i, d) { if (busy) return; const was = offs[i]; offs[i] = (was + d + 60) % TILE; if (offs[i] - was !== d) put(i, offs[i] - d); put(i, offs[i], true); done(); }
function done() { const m = matches; count(); cut.pairs.filter(p => p.a !== null && p.b !== null).length > m ? sounds.match() : sounds.slide(); buzz(6); }
function grab(e) {
  if (busy) return; const el = e.currentTarget, i = +el.dataset.n, x0 = e.clientX, o0 = offs[i]; let moved = false; el.setPointerCapture?.(e.pointerId);
  const mv = q => { const d = (q.clientX - x0) / U; if (Math.abs(d) > 0.4) moved = true; if (!moved) return; const v = o0 + d, m = ((v % TILE) + TILE) % TILE; put(i, m); const n = Math.round(m) % TILE; if (n !== offs[i]) { offs[i] = n; done(); } }, up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); moved ? put(i, offs[i]) : shift(i, 1); };
  el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
function count() {
  cut = L.cutting(room.lens, offs); matches = cut.pairs.filter(p => p.a !== null && p.b !== null).length; const seg = $$('.seg'); $$('.end').forEach(e => { e.textContent = ''; }); let n = 0;
  $('#tray').innerHTML = cut.pairs.map(p => { const both = p.a !== null && p.b !== null, L1 = 'ABCDEFGHJKLMNP'[n++], a = p.a === null ? 0 : cut.parts[p.a].a, b = p.b === null ? 0 : cut.parts[p.b].b; if (a) { const e = $('.l', seg[p.a]); e.textContent = L1; e.className = `end l ${both ? 'ok' : ''}`; e.style.left = `${Math.max(0, a * U / 2 - 12)}px`; } if (b) { const e = $('.r', seg[p.b]); e.textContent = L1; e.className = `end r ${both ? 'ok' : ''}`; e.style.right = `${Math.max(0, b * U / 2 - 12)}px`; } return `<span class="cut ${both ? 'ok' : ''}"><b>${L1}</b><i style="flex:${b}"></i>${p.waste ? `<u style="flex:${p.waste}"></u>` : ''}<i style="flex:${a}"></i></span>`; }).join('') || '<em>No tile is cut.</em>';
  seg.forEach((b, i) => b.setAttribute('aria-label', `Row ${i + 1}, ${room.lens[i]} hands long, starts with a piece of ${cut.parts[i].a || TILE}. Arrow keys slide it.`)); bill();
}
function bill() { $('#need').textContent = cut.tiles; $('#spare').textContent = spare; $('#price').textContent = (cut.tiles + spare) * PRICE; }
$('#less').addEventListener('click', () => { if (spare) { spare--; sounds.tap(); bill(); } }); $('#more').addEventListener('click', () => { if (spare < 9) { spare++; sounds.tap(); bill(); } });
addEventListener('resize', () => { if (document.body.dataset.on === 'play' && room && !busy) build(); });

async function order() {
  if (busy) return; busy = true; F.turn(); F.timer.stop(); $('#order').hidden = true; say('The tiles are here. Laying...'); $('#go').hidden = true; const id = F.run, bad = L.cracks(room, cut.tiles), seg = $$('.seg'); $('#floor').classList.add('laying'); seg.forEach((s, i) => { s.style.setProperty('--i', i); setTimeout(() => { if (F.on(id)) sounds.lay(i); }, i * 130); });
  if (!await F.wait(seg.length * 130 + 200)) return; const all = $$('.seg .tl').filter(t => { const s = t.closest('.seg').getBoundingClientRect(), q = t.getBoundingClientRect(); return q.right > s.left + 20 && q.left < s.right - 20; }); for (let i = 0; i < Math.min(bad, all.length); i++) all[(i * 7 + F.seed) % all.length].insertAdjacentHTML('beforeend', A.crack); if (bad) { sounds.crack(); buzz(40); }
  if (!await F.wait(800)) return; const got = L.kept(room, cut.tiles, spare), s = Math.max(0, bad - spare); if (s) sounds.bus(); total += got; value += L.value(room, cut.tiles, spare); top += L.bestValue(room); log[F.round][k] = { offs: [...offs], tiles: cut.tiles, spare, bad, got }; $('#total').textContent = signed(total);
  say(`${bad ? words(s ? SAY.short : spare === bad ? SAY.exact : SAY.left, { c: bad, l: spare - bad, s }) : spare ? words(SAY.none, { l: spare }) : 'Not one cracked.'} You kept ${signed(got)} coins of ${room.money}.`); $('#floor').classList.remove('laying');
  const on = () => k < 2 ? open(k + 1) : finish(); $('#go').hidden = false; $('#go').textContent = k < 2 ? 'Next room' : 'Sweep up'; $('#go').onclick = on; F.clock(12, on);
}
function finish() { const n = L.stars(value, top); F.result({ stars: n, score: total, from: before, show: signed, title: ENDS[n][0], line: `${signed(total - before)} coins kept from these rooms. ${ENDS[n][1]}` }); }

/* ---------- the reveal ---------- */
function floor(m, o, pt, cap) { const w = m.wide * 10, h = 30, c = L.cutting(m.lens, o); let n = 0; const tag = {}; c.pairs.forEach(p => { const L1 = 'ABCDEFGHJKLMNP'[n++], ok = p.a !== null && p.b !== null; if (p.a !== null) tag[`a${p.a}`] = [L1, ok]; if (p.b !== null) tag[`b${p.b}`] = [L1, ok]; }); const badge = (x, y, t) => `<rect x="${x - 7}" y="${y - 8}" width="14" height="16" fill="${t[1] ? A.C.cream : A.C.plum}" stroke="${A.C.ink}"/><text x="${x}" y="${y + 4.500}" font-size="12" text-anchor="middle" font-weight="700" fill="${t[1] ? A.C.ink : A.C.cream}">${t[0]}</text>`;
  return `<figure><figcaption>${cap}: ${c.tiles} tiles</figcaption><svg viewBox="-2 -2 ${w + 4} ${m.rows.length * h + 4}" role="img" aria-label="${cap}">${m.segs.map((s, i) => { let t = ''; for (let x = o[i] ? o[i] - TILE : 0; x < s.len; x += TILE) { const l = Math.max(0, x), r = Math.min(s.len, x + TILE); t += `<rect x="${(s.x + l) * 10}" y="${s.row * h}" width="${(r - l) * 10}" height="${h}" fill="${r - l < TILE ? A.C.gold : A.C.teal}" stroke="${A.C.cream}" stroke-width="2"/>`; } if (tag[`a${i}`]) t += badge((s.x + o[i] / 2) * 10, s.row * h + 15, tag[`a${i}`]); if (tag[`b${i}`]) t += badge((s.x + s.len - c.parts[i].b / 2) * 10, s.row * h + 15, tag[`b${i}`]); return t; }).join('')}</svg></figure>`; }
function reveal() {
  let r = 1, i = 2; while (r >= 0 && !log[r][i]) if (--i < 0) { i = 2; r--; } const g = r < 0 ? null : log[r][i]; if (!g) { r = 1; i = 2; } const m = rooms[r][i], T = rooms.flat(), sum = f => T.reduce((a, q) => a + f(q), 0), best = sum(q => L.kept(q, q.best.tiles, L.bestSpare(q.best.tiles, q.p)));
  $('#byline').textContent = `Team ${F.team} kept ${signed(total)} coins. A careful mason, with the same cracks, keeps ${signed(best)}.`; $('#floors').innerHTML = (g ? floor(m, g.offs, 0, `${m.name}, your way`) : floor(m, m.lens.map(() => 0), 0, `${m.name}, every row from the left wall`)) + floor(m, m.best.offs, 0, 'The careful mason'); const net = L.net(m.lens), bs = L.bestSpare(m.best.tiles, m.p), row = (n, a, b) => `<tr><td>${n}</td><td>${g ? a : '–'}</td><td>${b}</td></tr>`;
  $('#table').innerHTML = `<table><tr><th>${m.name}</th><th>You</th><th>Careful mason</th></tr>${row('Tiles to cover the bare area', net, net)}${row('Extra for cutting', g && g.tiles - net, m.best.tiles - net)}${row('Extra for breakage', g && g.spare, bs)}${row('Ordered', g && g.tiles + g.spare, m.best.tiles + bs)}${row(`Cracked, of those laid`, g && g.bad, L.cracks(m, m.best.tiles))}</table>`; return total;
}
document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find](); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); });
