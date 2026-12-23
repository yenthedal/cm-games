// Concrete Clock: the pixel world. Everything is drawn as squares on a small canvas, then blown up without smoothing.
import { active } from './logic.js';
import { LIFE, EDGE, FILL, WARN } from './data.js';
const C = { ink: '#1d1a26', plum: '#3b2a3f', g1: '#55565e', g2: '#7e7f86', g3: '#a9a8a6', g4: '#d3d0c7', y: '#ffc400', o: '#e8702a', br: '#8a5a3c', earth: '#a06f4b', earth2: '#8d5f40', cream: '#fff1cf', red: '#c8321f', skin: '#8a5236', green: '#4d6b3c' };
const SKIES = [['#2b1f3f', '#5b2a45', '#a8412f', '#e8702a', '#f9a03f'], ['#5a3550', '#a8412f', '#d95f28', '#f08a35', '#ffb84d'], ['#c9562b', '#e8702a', '#f08a35', '#f9a03f', '#ffc861'], ['#ee8534', '#f9a03f', '#fbb253', '#ffc861', '#ffe0a0']], HOT = ['#ffb52e', '#ffc54a', '#ffd46f', '#ffe39c', '#fff1cf'];
const KEY = { y: C.y, s: C.skin, k: C.ink, b: C.plum, w: C.cream, r: C.red, g: C.g2, n: C.br, t: '#2f7a78' };
const P = { // people, 7 wide
  stand: ['..yyy..', '.yyyyy.', '..sss..', '..sss..', '.ooooo.', '.sooos.', '.sooos.', '..bbb..', '..b.b..', '..b.b..', '..k.k..'],
  rake1: ['..yyy..', '.yyyyy.', '..sss..', '..sss..', '.oooo..', '.ooosss', '..ooo..', '..bbb..', '..b.b..', '.b..b..', '.k..k..'],
  rake2: ['.......', '..yyy..', '.yyyyy.', '..sss..', '..sss..', '.oooo..', '.oooss.', '..bbbs.', '..b.b..', '.b..b..', '.k..k..'],
  dance1: ['..yyy.s', '.yyyyys', '..sss.o', '..sss.o', 'ooooooo', 's.ooo..', 's.ooo..', '..bbb..', '..b..b.', '..b...k', '..k....'],
  dance2: ['s.yyy..', 'syyyyy.', 'o.sss..', 'o.sss..', 'ooooooo', '..ooo.s', '..ooo.s', '..bbb..', '.b..b..', 'k...b..', '....k..'],
  sit: ['.......', '.......', '..yyy..', '.yyyyy.', '..sss..', '..sssw.', '.oooow.', '.sooss.', '.bbbbb.', '.b...b.', '.k...k.'],
};
const HORSE = ['...........ww.', '..........wwww', 'w..wwwwwwwww.w', 'w.wwwwwwwwww..', '.wwwwwwwwwww..', '..wwwwwwwwww..', '..w.w...w.w...', '..w..w..w..w..', '..k..k..k..k..'];
const GROOM = ['.rrr.', 'rrrrr', '.sss.', '.ooo.', 'ooooo', '.ooo.'], BAND = ['.rrr..', '.sss..', '.rrryy', '.rrryy', '.www..', '.w.w..', '.k.k..'], DOG = ['......n.', 'n.....nn', '.nnnnnnn', '.nnnnnn.', '.n.n.n.n'.slice(0, 8), '.k.k.k.k'.slice(0, 8)];
const DIGIT = { 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'] };
const SHIRTS = [C.o, '#2f7a78', C.red, C.cream];
const hash = n => { n = Math.imul(n ^ 0x5bd1e995, 0x27d4eb2d); return ((n ^ (n >>> 15)) >>> 0) / 4294967296; };

export function makeWorld(canvas) {
  const g = canvas.getContext('2d'); let k = 2, w = 180, h = 320, L = null; const fx = { dog: null, bird: null, shades: 0, paws: [], shake: 0, puffs: [] };
  const R = (x, y, a, b, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b)); };
  const spr = (rows, x, y, o = {}) => { x = Math.round(x); y = Math.round(y); rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = o.flip ? row[row.length - 1 - i] : row[i]; if (ch !== '.') R(x + i, y + j, 1, 1, ch === 'o' ? o.shirt ?? C.o : ch === '#' ? o.c : KEY[ch]); } }); };
  const line = (x0, y0, x1, y1, c, t = 2) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) R(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, t, t, c); };

  function layout(m, W, H) {
    const wide = W > H; k = wide ? Math.max(2, Math.floor(Math.min(W / 420, H / 235))) : Math.max(2, Math.floor(Math.min(W / 180, H / 290))); w = Math.ceil(W / k); h = Math.ceil(H / k);
    canvas.width = w; canvas.height = h; canvas.style.width = w * k + 'px'; canvas.style.height = h * k + 'px';
    const cols = wide ? m.cols : m.rows, rows = wide ? m.rows : m.cols, road = wide ? Math.round(h * 0.33) : Math.round(h * 0.245), top = road + 38;
    const bottom = h - (wide ? 16 : Math.round(116 / k)), left = wide ? Math.round(Math.max(w * 0.34, 480 / k)) : 8;
    const bw = Math.min(52, Math.floor((w - left - (wide ? 24 : 8)) / cols)), bh = Math.min(38, Math.floor((bottom - top - 6) / rows)), fx0 = wide ? left + Math.floor((w - left - 12 - bw * cols) / 2) : Math.floor((w - bw * cols) / 2);
    L = { wide, cols, rows, road, x: fx0, y: top, bw, bh, plant: 0, gate: wide ? Math.min(w - 60, fx0 + bw * cols - 40) : w - 44, k, w, h, left, m };
    return L;
  }
  // On a phone the floor stands upright, so squares are turned.
  const place = i => { const c = i % L.m.cols, r = Math.floor(i / L.m.cols); return L.wide ? [L.x + c * L.bw, L.y + r * L.bh] : [L.x + r * L.bw, L.y + c * L.bh]; };
  const css = i => { const [x, y] = place(i); return { left: x * k, top: y * k, width: L.bw * k, height: L.bh * k }; };

  function sky(s, f, frac) {
    const hot = s && active(s.m, 'sun', s.t), pal = hot ? HOT : SKIES[Math.min(3, Math.floor(frac * 4))], H = L.road, b = Math.ceil(H / 5);
    pal.forEach((c, i) => { R(0, i * b, w, b, c); if (i) for (let x = i % 2; x < w; x += 2) R(x, i * b - 1, 1, 1, c); });
    const sx = Math.round(w * (0.16 + frac * 0.6)), sy = Math.round(H * (0.86 - frac * 0.46)), r = hot ? 15 : 10; L.sun = [sx, sy, r + 5];
    for (let y = -r; y <= r; y++) { const a = Math.floor(Math.sqrt(r * r - y * y) + 0.5); R(sx - a, sy + y, a * 2, 1, hot ? '#fffbe8' : frac < 0.25 ? '#ffd23f' : '#ffe88a'); }
    if (hot) for (let i = 0; i < 8; i++) { const a = i * 0.785 + (f % 8 < 4 ? 0.2 : 0), d = r + 4 + (f + i) % 3; R(sx + Math.cos(a) * d - 1, sy + Math.sin(a) * d - 1, 3, 3, C.cream); }
    if (fx.shades > 0) { R(sx - 7, sy - 3, 6, 4, C.ink); R(sx + 1, sy - 3, 6, 4, C.ink); R(sx - 7, sy - 3, 14, 1, C.ink); R(sx - 3, sy + 4, 6, 1, C.ink); fx.shades--; }
    const far = hot || frac > 0.5 ? '#b05a35' : '#6b3340', nearC = hot || frac > 0.5 ? '#7a3f38' : '#3b2a3f';
    for (let i = 0, x = -6; x < w; i++) { const a = 14 + Math.floor(hash(i + 7) * 16), t = 8 + Math.floor(hash(i + 90) * H * 0.28); R(x, H - t, a, t, far); if (i % 3 === 0) { R(x + 3, H - t - 5, 6, 4, far); R(x + 4, H - t - 1, 1, 1, far); R(x + 7, H - t - 1, 1, 1, far); } for (let q = 0; q < 4; q++) if (hash(i * 9 + q) > 0.6) R(x + 3 + q * 3, H - t + 4 + (q % 2) * 5, 1, 2, frac < 0.4 ? '#ffc861' : nearC); x += a + 1; }
    // a half-built block, a crane that turns, and a palm
    const bx = Math.round(w * 0.6), bhh = Math.round(H * 0.42); for (let i = 0; i < 4; i++) { R(bx, H - bhh + i * bhh / 4, 44, 2, nearC); for (let c = 0; c < 5; c++) R(bx + 1 + c * 10, H - bhh + i * bhh / 4, 2, bhh / 4, nearC); } for (let c = 0; c < 5; c++) R(bx + 1 + c * 10, H - bhh - 4 - c % 2, 1, 5, nearC);
    const cx = Math.round(w * 0.84), ch = Math.round(H * 0.66), reach = [30, 24, 14, 4, -8, 4, 14, 24][Math.floor(f / 14) % 8]; for (let y = 0; y < ch; y += 3) { R(cx, H - y - 3, 1, 3, nearC); R(cx + 4, H - y - 3, 1, 3, nearC); R(cx + (y / 3) % 2 * 3, H - y - 2, 2, 1, nearC); } R(cx - reach, H - ch - 2, Math.abs(reach) + 12, 2, nearC); R(cx + 8, H - ch - 1, 5, 4, nearC); R(cx + 1, H - ch - 7, 3, 6, nearC); R(cx - reach + 3, H - ch, 1, 9, nearC); R(cx - reach + 2, H - ch + 9, 3, 2, C.y); L.tank = [bx + 30, H - bhh - 8];
    const px = Math.round(w * 0.44); for (let y = 0; y < 26; y++) R(px + Math.round(Math.sin(y / 9) * 2), H - y, 2, 1, nearC); [[-8, 0], [-6, -4], [0, -6], [5, -4], [7, 0]].forEach(([a, b2]) => line(px + 2, H - 26, px + 2 + a, H - 26 + b2 + (f % 24 < 12 ? 0 : 1), nearC, 2));
    if (fx.bird) { const q = fx.bird; q.x += 3; q.y -= 1.4; for (let i = 0; i < 4; i++) { const x = q.x - i * 7, y = q.y + (i % 2) * 4; R(x, y, 2, 1, C.ink); R(x - 2, y + (f % 2 ? -1 : 1), 2, 1, C.ink); R(x + 2, y + (f % 2 ? -1 : 1), 2, 1, C.ink); } if (q.y < -10) fx.bird = null; }
    if (hot) for (let i = 0; i < 6; i++) R((i * 53 + f * 2) % w, H - 6 - (i * 7) % 20, 14, 1, C.cream);
  }

  function truck(x, y, o) {
    const f = o.f, fl = o.back, X = (a, n) => fl ? x + 28 - a - n : x + a, body = o.hard ? C.g2 : C.cream;
    R(X(1, 26), y + 11, 26, 3, C.ink); R(X(19, 8), y + 3, 8, 9, C.y); R(X(23, 3), y + 5, 3, 3, C.ink); R(X(19, 8), y + 10, 8, 2, C.o);
    const dy = [2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 3, 4, 5]; for (let i = 0; i < 16; i++) { const t = dy[15 - i], stripe = ((i + (o.turn ? Math.floor(f / 2) : 0)) % 8) < 2; R(X(2 + i, 1), y + 1 + t, 1, 11 - t - (i > 12 ? 1 : 0), stripe && !o.hard ? C.o : body); } R(X(0, 3), y - 1, 3, 4, C.g1);
    if (o.hard) { R(X(6, 1), y + 4, 1, 4, C.ink); R(X(7, 3), y + 6, 3, 1, C.ink); R(X(10, 1), y + 3, 1, 4, C.ink); }
    for (const a of [3, 9, 21]) { R(X(a, 4), y + 12, 4, 4, C.ink); R(X(a + 1, 2), y + 13 + (f % 4 < 2 && o.turn ? 1 : 0), 2, 1, C.g3); }
    if (o.left !== undefined) { const n = Math.ceil(o.left * 6), low = n <= 2; R(x + 1, y - 7, 20, 5, C.ink); if (!low || f % 6 < 4) for (let i = 0; i < n; i++) R(x + 2 + i * 3, y - 6, 2, 3, low ? C.red : C.cream); if (low) { R(x + 23, y - 9, 2, 4, C.red); R(x + 23, y - 4, 2, 2, C.red); } }
  }

  function road(s, f) {
    const y = L.road; R(0, y, w, 32, C.g1); R(0, y, w, 1, C.ink); R(0, y + 31, w, 2, C.ink); for (let x = 4; x < w; x += 16) R(x, y + 17, 8, 1, C.g3);
    const span = L.gate - 30, at = p => 30 + p * (span - 0); if (!s) { truck(at((f * 0.012) % 1.3), y + 1, { f, turn: true, left: 0.8 }); return plant(f); }
    s.trucks.filter(u => u.state === 'back').forEach(u => truck(at(Math.max(-0.3, u.at)) + 4, y + 16, { f, back: true, hard: u.hard, turn: true }));
    if (active(s.m, 'wedding', s.t)) {
      const e = s.m.events.find(q => q.kind === 'wedding'), p = (s.t - e.at) / (e.to - e.at), x = w + 20 - p * (w + 110); const bob = f % 6 < 3 ? 0 : -1;
      spr(HORSE, x, y + 9 + bob, { flip: true }); spr(GROOM, x + 4, y + 2 + bob, { shirt: C.y }); R(x + 6, y - 6 + bob, 1, 8, C.br); R(x, y - 8 + bob, 13, 2, C.red); R(x + 2, y - 10 + bob, 9, 2, C.y);
      for (let i = 0; i < 5; i++) { spr(BAND, x - 14 - i * 9, y + 9 + ((f + i * 2) % 6 < 3 ? 0 : -1), { flip: true }); if (i % 2 === 0) { R(x - 11 - i * 9, y - 1, 1, 9, C.g1); R(x - 13 - i * 9, y - 4, 5, 4, (f + i) % 8 < 4 ? C.y : C.cream); } } for (let i = 0; i < 3; i++) spr(BAND, x + 18 + i * 9, y + 9 + ((f + i * 3) % 6 < 3 ? -1 : 0), { flip: true });
    }
    const line2 = s.trucks.filter(u => u.state === 'gate' || u.state === 'fill').sort((a, b) => (a.state === 'fill' ? -1 : b.state === 'fill' ? 1 : a.since - b.since)), gap = Math.min(30, Math.max(12, (span - 26) / 8)), slot = new Map(line2.map((u, i) => [u.id, L.gate - i * gap]));
    let back = L.gate - line2.length * gap; [...s.trucks.filter(u => u.state === 'road').sort((a, b) => b.at - a.at)].reverse().forEach(u => truck(Math.min(back, at(u.at)), y + 1 - (f % 4 < 2 ? 1 : 0), { f, turn: true, left: 1 - u.age / LIFE }));
    [...line2].reverse().forEach(u => truck(slot.get(u.id), y + 1, { f, turn: true, left: u.state === 'fill' ? undefined : 1 - u.age / LIFE }));
    plant(f, s.t - s.lastCall < 1.5);
  }
  function plant(f, busy) { const y = L.road; R(0, y - 16, 26, 46, C.g2); R(0, y - 18, 28, 3, C.ink); R(3, y - 34, 8, 17, C.g3); R(14, y - 30, 8, 13, C.g3); R(3, y - 34, 8, 2, C.y); R(14, y - 30, 8, 2, C.y); for (let i = 0; i < 4; i++) R(4, y - 28 + i * 3, 6, 1, C.g2); R(6, y + 2, 20, 26, C.ink); R(0, y - 12, 26, 3, C.y); for (let x = 0; x < 26; x += 6) R(x, y - 12, 3, 3, C.ink); if (busy) for (let i = 0; i < 4; i++) R(8 + i * 5 + f % 3, y - 38 - ((f + i * 3) % 8), 3, 3, C.cream); }

  function floor(s, f) {
    const { cols, rows, bw, bh, x, y } = L, W = bw * cols, H = bh * rows; R(0, L.road + 33, w, h, C.earth); for (let i = 0; i < 130; i++) R(hash(i) * w, L.road + 35 + hash(i + 400) * (h - L.road), 2, 1, C.earth2);
    R(x - 3, y - 3, W + 6, H + 9, C.br); R(x - 3, y - 3, W + 6, 1, C.y); R(x - 3, y + H + 2, W + 6, 4, '#6b4129'); for (let i = 0; i < W; i += 12) R(x + i, y + H + 2, 1, 4, C.ink); if (!s) return;
    const n = s.bays.length; for (let i = 0; i < n; i++) {
      const [a, b] = place(i), bay = s.bays[i], job = s.job?.bay === i ? s.job : null; R(a, b, bw, bh, C.plum); for (let q = 4; q < bw; q += 6) R(a + q, b, 1, bh, C.br); for (let q = 3; q < bh; q += 5) R(a, b + q, bw, 1, C.br);
      if (job) { const p = 1 - job.left / FILL; for (let q = 0; q < bw; q++) R(a + q, b, 1, Math.min(bh, p * bh + (hash(q + f % 3) * 4 - 2)), hash(q * 3) > 0.7 ? C.g2 : C.g1); }
      if (bay) {
        const left = EDGE - bay.age, c = left > 26 ? C.g1 : left > 13 ? C.g2 : left > 0 ? '#939397' : C.g4; R(a, b, bw, bh, c); if (left > 0) { for (let q = 0; q < 7; q++) if ((f + q * 5) % 14 < 9) R(a + 3 + hash(i * 40 + q) * (bw - 8), b + 2 + hash(i * 40 + q + 9) * (bh - 5), 3, 1, left > 13 ? C.g3 : C.g4); }
        else for (let q = 0; q < bw - 4; q += 5) R(a + 3 + q, b + 3 + (q * 7) % (bh - 5), 2, 1, C.g3);
        if (left > 0) for (let q = 0; q < Math.ceil(left / 13.4); q++) { const dx = a + 3 + q * 5, dy = b + 3; R(dx + 1, dy, 1, 1, C.cream); R(dx, dy + 1, 3, 2, C.cream); R(dx + 1, dy + 3, 1, 1, C.cream); }
      }
      R(a, b, bw, 1, C.ink); R(a, b, 1, bh, C.ink);
    }
    fx.paws.forEach(([i, q]) => { const [a, b] = place(i); R(a + 5 + q * 6, b + bh / 2 + (q % 2) * 4, 2, 2, C.ink); R(a + 4 + q * 6, b + bh / 2 - 1 + (q % 2) * 4, 1, 1, C.ink); });
    // edges about to dry
    if (!s.over) for (let i = 0; i < n; i++) { const q = s.bays[i]; if (!q) continue; const left = EDGE - q.age; if (left <= 0 || left > 13 || f % 6 > 3) continue; const [a, b] = place(i); s.bays.forEach((o, j) => { if (o || s.job?.bay === j) return; const [c, d] = place(j), dx = Math.sign(c - a), dy = Math.sign(d - b); if (Math.abs(c - a) + Math.abs(d - b) !== (dx && !dy ? bw : dy && !dx ? bh : -1)) return; if (dx) for (let z = 2; z < bh - 2; z += 5) R(dx > 0 ? a + bw - 2 : a, b + z, 3, 3, C.y); else for (let z = 2; z < bw - 2; z += 5) R(a + z, dy > 0 ? b + bh - 2 : b, 3, 3, C.y); }); }
    s.cracks.forEach(([p, q]) => { const [a, b] = place(p), [c, d] = place(q); if (a !== c) { const X = Math.max(a, c); for (let z = 0; z < bh; z += 2) { const o = Math.round(hash(z + p * 9) * 6 - 3); R(X + o, b + z, 2, 3, C.ink); if (z % 6 === 0) R(X + o + 2, b + z, 3, 1, C.ink); } } else { const Y = Math.max(b, d); for (let z = 0; z < bw; z += 2) { const o = Math.round(hash(z + p * 9) * 6 - 3); R(a + z, Y + o, 3, 2, C.ink); if (z % 8 === 0) R(a + z, Y + o + 2, 1, 3, C.ink); } } });
    s.flags.forEach((i, q) => { const [a, b] = place(i), X = a + Math.floor(bw / 2) - 5, Y = b + Math.floor(bh / 2) - 9 + (q === 0 && f % 8 < 4 ? 1 : 0); R(X, Y, 1, 17, C.cream); R(X + 1, Y, 11, 9, C.y); R(X + 1, Y + 9, 11, 1, C.ink); spr(DIGIT[q + 1], X + 5, Y + 2, { c: C.ink }); });
  }

  function crew(s, f, mood) {
    const tea = s && active(s.m, 'tea', s.t), { x, y, bw, bh, cols, rows } = L; let spot = [x + bw * cols / 2 - 20, y - 14]; const job = s?.job;
    if (job && !tea) { // yellow arm from the truck to the square
      const [a, b] = place(job.bay), gx = L.gate + 4, gy = L.road + 8, tx = a + bw / 2, ty = b + 4, mx = (gx + tx) / 2 + (L.wide ? 20 : -14), my = Math.min(gy, ty) - 22; line(gx, gy, mx, my, C.y, 3); line(mx, my, tx, ty - 6, C.y, 2); R(mx - 1, my - 1, 5, 5, C.ink); R(gx - 2, gy - 1, 7, 5, C.ink); R(tx, ty - 6, 2, 5, C.ink); for (let q = 0; q < 3; q++) R(tx - 1 + q, ty + (f * 2 + q * 3) % 8, 2, 2, C.g3); spot = [a, b + bh * (1 - job.left / FILL) - 9];
    }
    for (let i = 0; i < 4; i++) {
      const o = { shirt: SHIRTS[i], flip: i > 1 }; let X, Y, p;
      if (tea) { X = x + 8 + i * 14; Y = y - 14; p = P.sit; if (f % 8 < 4) R(X + 5, Y + 2 - f % 4, 1, 1, C.cream); }
      else if (mood === 'dance') { const n = mood && i; X = x + bw * cols / 2 - 34 + n * 19; Y = y - 14 + ((f + i) % 6 < 3 ? 0 : -2); p = (f + i * 3) % 12 < 6 ? P.dance1 : P.dance2; }
      else if (job) { X = spot[0] + 2 + i * (bw - 10) / 3; Y = spot[1] + (i % 2) * 3; p = (f + i * 3) % 10 < 5 ? P.rake1 : P.rake2; if (X < 0) X = 0; const d = o.flip ? -1 : 1; line(X + (d > 0 ? 6 : 0), Y + 6, X + (d > 0 ? 11 : -5), Y + 11, C.br, 1); }
      else { X = spot[0] - 14 + i * 19; Y = spot[1]; p = P.stand; }
      spr(p, X, Y, o);
    }
    if (tea) { const e = s.m.events.find(q => q.kind === 'tea'), X = Math.min(x + 74, x - 20 + (s.t - e.at) * 34); spr(P.stand.map(r => r.replace(/y/g, 'w')), X, y - 14, { shirt: C.cream }); R(X + 8, y - 7, 5, 4, C.g3); R(X + 9, y - 9, 3, 1, C.ink); R(X + 13, y - 6, 2, 1, C.g3); }
    const d = fx.dog; if (d) { d.x += 4; if (d.bay !== undefined && d.n < 5) { const [a] = place(d.bay); if (d.x > a + d.n * 6) { fx.paws.push([d.bay, d.n]); d.n++; } } spr(DOG, d.x, d.y + (f % 4 < 2 ? 0 : -1)); if (d.x > w + 10) fx.dog = null; } else { const X = L.wide ? L.x + bw * cols + 8 : 2, Y = L.wide ? y + bh * rows - 4 : y - 11; L.dog = [X, Y]; spr(DOG, X, Y); if (f % 10 < 5) R(X - 1, Y, 1, 1, C.br); }
    if (s?.wasted) { for (let i = 0; i < Math.min(s.wasted, 7); i++) { const X = w - 14 - i * 11, Y = L.road + 25; R(X, Y - 4, 9, 6, C.g3); R(X + 1, Y - 5, 7, 1, C.g3); R(X, Y + 1, 9, 1, C.g1); R(X + 2, Y - 3, 2, 1, C.g4); } }
  }
  return {
    layout, css, fx, C,
    draw(s, f, { mood = '', frac = 0 } = {}) { if (!L) return; g.setTransform(1, 0, 0, 1, 0, 0); if (fx.shake > 0) { g.translate(fx.shake % 2 ? 2 : -2, 0); fx.shake--; } sky(s, f, frac); floor(s, f); road(s, f); crew(s, f, mood); },
    // little things to find
    poke(cx, cy, s) { const x = cx / k, y = cy / k, hit = (p, r) => p && Math.hypot(x - p[0], y - p[1]) < r; if (hit(L.sun, 20)) { fx.shades = 30; return 'sun'; } if (hit(L.tank, 24) && !fx.bird) { fx.bird = { x: L.tank[0], y: L.tank[1] }; return 'bird'; } if (!fx.dog && L.dog && hit([L.dog[0] + 4, L.dog[1] + 3], 24)) { const wet = s?.bays.findIndex(b => b && b.age < EDGE) ?? -1; fx.dog = { x: L.wide ? L.x - 20 : -8, y: L.dog[1], n: 0 }; if (wet >= 0) { fx.dog.bay = wet; const q = css(wet); fx.dog.y = q.top / k + L.bh / 2 - 6; } return 'dog'; } return ''; },
  };
}
