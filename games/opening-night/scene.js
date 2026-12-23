// The café and its street, cut from paper. Everything is drawn here in SVG.
import { rng } from '../../shared/random.js';
import { $, $$, pause, calm } from '../../shared/shell.js';
import { schedule } from './logic.js';
import { JOBS } from './data.js';

let r = rng(11);
const j = n => (r.next() - 0.5) * n;
const f = n => n.toFixed(1);
const C = { brick: '#b5432e', deep: '#8a2f22', cream: '#f4e4c1', leaf: '#4f7a3a', dleaf: '#35562a', brass: '#cf9a35', ink: '#3b2119', kraft: '#c49a6c', pale: '#fbf3df', sky: '#e9d3a4', road: '#7d6a5c', rose: '#d9775c', slate: '#5d6b66' };
const SKIN = ['#8d5a3a', '#a86f48', '#c48a5e', '#75472c'];

// A piece of paper: a shadow, the piece, and a thin light edge where the scissors went.
function cut(pts, fill, { sh = 1.6, edge = true, cls = '' } = {}) {
  const d = 'M' + pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z';
  return `<g class="${cls}">${sh ? `<path d="${d}" transform="translate(${sh * 0.7} ${sh})" fill="#3b2119" opacity=".28"/>` : ''}<path d="${d}" fill="${fill}"${edge ? ' stroke="#fff6e0" stroke-opacity=".45" stroke-width=".5"' : ''}/></g>`;
}
function side(a, b, n, w) {
  return Array.from({ length: n }, (_, i) => [a[0] + (b[0] - a[0]) * i / n + j(w), a[1] + (b[1] - a[1]) * i / n + j(w)]);
}
function box(x, y, w, h, fill, o = {}) {
  const k = o.j ?? 1, s = 34, p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  return cut(p.flatMap((a, i) => side(a, p[(i + 1) % 4], Math.max(1, Math.round((i % 2 ? h : w) / s)), k)), fill, o);
}
function disc(x, y, rx, ry, fill, o = {}) {
  const n = o.n ?? 13;
  return cut(Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, k = 1 + j(0.07); return [x + Math.cos(t) * rx * k, y + Math.sin(t) * ry * k]; }), fill, o);
}
const poly = (p, fill, o) => cut(p.map(([x, y]) => [x + j(0.8), y + j(0.8)]), fill, o);
const line = (d, c = C.ink, w = 1.2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const text = (x, y, s, size, c, more = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle" class="sign" ${more}>${s}</text>`;

// People stand with their feet at 0,0 and are about 46 tall.
function person({ skin = 0, top = C.brick, low = C.ink, hair = 'short', apron = false, tache = false, arm = 'down', prop = '' }) {
  const sk = SKIN[skin % 4], sari = low === 'sari';
  let s = '';
  s += sari ? poly([[-7, -22], [7, -22], [9.5, 0], [-9.5, 0]], top) : box(-6, -17, 5, 17, low, { sh: 1 }) + box(1, -17, 5, 17, low, { sh: 1 });
  if (!sari) s += box(-7, -2.4, 6, 3, C.ink, { sh: 0 }) + box(1, -2.4, 6, 3, C.ink, { sh: 0 });
  if (hair === 'bun') s += disc(6.5, -41, 4, 4, '#2a1712', { sh: 0 });
  s += poly([[-7.5, -33], [7.5, -33], [8, -16], [-8, -16]], top);
  if (sari) s += poly([[-7, -33], [-2, -33], [8, -19], [8, -13]], C.brass, { sh: 0.6 });
  if (apron) s += poly([[-4.5, -30], [4.5, -30], [6, -12], [-6, -12]], C.pale, { sh: 0.7 }) + line('M-2 -21h4', C.brick, 1);
  s += arm === 'up' ? poly([[6, -32], [9, -31], [14, -43], [11, -45]], sk, { sh: 0.8 }) + poly([[-8, -32], [-5, -31], [-7, -18], [-10, -18]], sk, { sh: 0.8 })
    : poly([[7, -32], [9.5, -31], [10, -18], [7, -18]], sk, { sh: 0.8 }) + poly([[-9.5, -31], [-7, -32], [-7, -18], [-10, -18]], sk, { sh: 0.8 });
  s += disc(0, -39, 6.2, 6.8, sk);
  if (hair === 'short') s += poly([[-6.6, -39], [-6, -46], [0, -48.5], [6, -46], [6.6, -40], [3, -43.5], [-3, -43]], '#2a1712', { sh: 0 });
  if (hair === 'bun') s += poly([[-6.6, -37], [-6.6, -45], [0, -48], [6.6, -45], [6.8, -37], [3.5, -43], [0, -44.5], [-3.5, -43]], '#2a1712', { sh: 0 });
  if (hair === 'grey') s += poly([[-6.8, -38], [-6, -46], [0, -47.5], [6, -46], [6.8, -38], [4, -43], [-4, -43]], '#cfc4b4', { sh: 0 });
  if (hair === 'wrap') s += poly([[-7.5, -41], [-6, -48], [1, -51], [7, -47], [7.5, -41], [0, -43]], C.brass, { sh: 0.6 });
  if (hair === 'cap') s += poly([[-6.8, -42], [-5, -48], [5, -48], [6.8, -42], [11, -41], [11, -40], [-6.8, -40.5]], C.leaf, { sh: 0.6 });
  s += `<g class="eyes"><circle cx="-2.4" cy="-39.6" r=".95" fill="#1d0f0b"/><circle cx="2.6" cy="-39.6" r=".95" fill="#1d0f0b"/></g>`;
  s += line('M0 -39.3l.9 2.2h-1.2', '#5b3320', 0.6) + line('M-2 -34.8q2 1.7 4.2 0', '#5b1d14', 0.9);
  if (tache) s += line('M-3.2 -36q1.7 -1.3 3.2 -.3q1.6 -1 3.4 .3', '#2a1712', 1.3);
  return s + prop;
}
const at = (x, y, s, inner, cls = '', more = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}" ${more}>${inner}</g></g>`;

const CROWD = [
  { top: C.leaf, hair: 'bun', low: 'sari', skin: 1 }, { top: C.pale, tache: true, skin: 0 }, { top: C.brass, skin: 2, low: C.dleaf }, { top: C.slate, hair: 'grey', skin: 1, tache: true },
  { top: C.rose, hair: 'bun', low: 'sari', skin: 3 }, { top: C.brick, hair: 'cap', skin: 2 }, { top: C.pale, hair: 'wrap', skin: 0, tache: true }, { top: C.dleaf, hair: 'bun', skin: 2, low: C.kraft },
  { top: C.brass, hair: 'bun', low: 'sari', skin: 0 }, { top: C.rose, skin: 1, low: C.slate }, { top: C.leaf, hair: 'grey', skin: 3 }, { top: C.cream, hair: 'short', skin: 2, low: C.brick },
];

const chair = (x, y, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">${box(-7, -26, 3.4, 26, C.deep, { sh: 1 })}${box(-7, -13, 14, 3.4, C.brick, { sh: 1 })}${box(4, -11, 3, 11, C.deep, { sh: 1 })}</g>`;
const table = (x, y) => box(x - 2, y - 17, 4, 17, C.deep, { sh: 1 }) + box(x - 15, y - 20, 30, 4, C.brass) + box(x - 8, y - 2, 16, 2.5, C.deep, { sh: 0 });

function draw() {
  r = rng(11);
  let s = '';
  // sky and far roofs
  s += `<rect width="400" height="400" y="-60" fill="${C.sky}"/><rect class="dusk" width="400" height="460" y="-60" fill="#2c3040"/>`;
  s += `<g class="orbit"><g class="sun">${disc(70, 22, 17, 17, C.brass, { n: 17 })}${disc(70, 22, 11, 11, '#e6b551', { sh: 0 })}</g><g class="moon">${disc(70, 22, 13, 13, C.pale, { n: 17 })}${disc(66, 18, 3, 3, '#e4d6b4', { sh: 0 })}${disc(74, 26, 2, 2, '#e4d6b4', { sh: 0 })}</g></g>`;
  s += poly([[-6, 130], [-6, 48], [22, 48], [22, 36], [46, 36], [46, 130]], '#d2a878') + poly([[352, 130], [352, 30], [372, 30], [372, 16], [410, 16], [410, 130]], '#c99b72');
  for (const [x, y] of [[6, 62], [26, 62], [6, 90], [26, 90], [366, 52], [386, 52], [366, 82], [386, 82]]) s += box(x, y, 9, 13, '#8b6a4f', { sh: 0, j: 0.6 });
  s += box(-8, 118, 54, 172, '#ddb98a') + box(354, 112, 56, 178, '#cfa476');
  s += box(0, 150, 38, 22, C.dleaf) + text(19, 165, 'TAILOR', 9.5, C.cream) + box(2, 180, 34, 108, '#6d4b37') + box(362, 146, 36, 20, C.brass) + text(380, 160, 'KEYS', 9.5, C.ink) + box(364, 172, 32, 116, '#7a5540');
  // upper floor
  s += box(40, -20, 320, 150, C.brick, { sh: 3 }) + box(34, -26, 332, 12, C.cream);
  for (let i = 0; i < 26; i++) s += box(50 + r.next() * 290, -6 + r.next() * 118, 11, 4.5, r.next() > 0.5 ? '#a53b28' : '#c25541', { sh: 0, edge: false, j: 0.6 });
  s += box(70, 20, 44, 66, C.cream) + box(75, 25, 34, 56, '#4b352b', { sh: 0 });
  s += `<g class="egg auntie" role="button" tabindex="0" aria-label="Window upstairs"><rect x="66" y="16" width="52" height="74" fill="transparent"/><g clip-path="url(#sill)"><g class="peek">${at(92, 98, 0.95, person({ top: C.leaf, low: 'sari', hair: 'grey', skin: 1 }))}</g></g><g class="shut">${box(75, 25, 17, 56, C.leaf, { sh: 1 })}${box(92, 25, 17, 56, C.leaf, { sh: 1 })}${[33, 41, 49, 57, 65, 73].map(y => line(`M78 ${y}h11M95 ${y}h11`, C.dleaf, 1.3)).join('')}</g></g>`;
  s += '<clipPath id="sill"><rect x="75" y="25" width="34" height="58"/></clipPath>' + box(66, 84, 52, 7, C.cream) + [74, 86, 98, 110].map(x => disc(x, 81, 5, 4.4, C.leaf, { n: 8 })).join('') + [74, 98].map(x => disc(x, 78, 2, 2, C.brass, { sh: 0, n: 6 })).join('');
  s += box(150, 14, 176, 84, '#4b352b') + box(156, 14, 50, 84, C.leaf) + box(270, 14, 50, 84, C.leaf) + box(212, 20, 52, 78, '#e6c98d', { sh: 0 });
  s += line('M152 42q86 12 172 0', C.ink, 0.8);
  [[168, C.cream, 20, 26], [194, C.rose, 16, 32], [218, C.brass, 24, 18], [250, C.pale, 18, 28], [276, C.slate, 14, 34], [300, C.brick, 18, 20]].forEach(([x, c, w, h], i) => { s += `<g class="cloth" style="--i:${i}">${box(x, 45 + (3 - Math.abs(i - 2.5)), w, h, c, { sh: 1 })}</g>`; });
  s += box(142, 92, 192, 6, C.cream) + Array.from({ length: 17 }, (_, i) => box(146 + i * 11, 72, 2.6, 22, C.cream, { sh: 0.8, j: 0.3 })).join('') + box(142, 69, 192, 5, C.cream);
  // the room
  s += box(46, 156, 308, 136, C.deep, { sh: 3 });
  s += `<rect x="52" y="160" width="296" height="130" fill="#cbb48c"/>`;
  s += poly([[70, 172], [104, 166], [116, 190], [92, 204], [72, 194]], '#b89d73', { sh: 0 }) + poly([[214, 180], [262, 170], [286, 194], [250, 212], [220, 204]], '#bda47b', { sh: 0 }) + poly([[300, 226], [336, 220], [342, 246], [312, 250]], '#b3966b', { sh: 0 }) + line('M160 162l5 14l-4 9l7 16M318 162l-6 12l5 8', '#8d7450', 0.9);
  s += `<g class="job wide" data-job="E">${box(52, 160, 296, 84, '#f6e8c6', { sh: 0, j: 0 })}${box(52, 226, 296, 62, C.leaf, { sh: 0, j: 0 })}${box(52, 222, 296, 5, C.brass, { sh: 1 })}${[210, 312].map(x => box(x, 176, 24, 30, C.brick) + box(x + 3, 179, 18, 24, C.pale, { sh: 0 })).join('')}${disc(222, 191, 6, 7, C.brass, { sh: 0 })}${poly([[316, 202], [324, 186], [332, 202]], C.leaf, { sh: 0 })}</g>`;
  s += `<g class="job" data-job="B">${line('M56 164h286', C.ink, 1.3)}${[84, 160, 236, 312].map(x => line(`M${x} 164v14`, C.ink, 1) + poly([[x - 9, 186], [x - 4, 177], [x + 4, 177], [x + 9, 186]], C.brass) + disc(x, 187, 3.6, 3.6, C.pale, { sh: 0, cls: 'bulb' })).join('')}${box(180, 236, 10, 13, C.pale) + line('M185 236V165', C.ink, 1)}</g>`;
  s += box(52, 286, 296, 6, '#9b7650', { sh: 0 });
  s += `<g class="junk" data-junk>${box(120, 252, 38, 34, C.kraft)}${box(128, 230, 28, 24, '#b1875b')}${poly([[176, 287], [186, 258], [194, 260], [208, 287]], '#8f7a63')}${poly([[250, 287], [262, 266], [284, 262], [300, 287]], '#a48d70')}${poly([[196, 287], [272, 240], [275, 245], [204, 288]], '#8b5f3c')}${line('M52 170q18 2 22 -10M348 176q-16 0 -20 -16M52 180q26 0 34 -20', '#fff6e0', 0.7)}${box(296, 254, 30, 32, C.slate)}${disc(311, 270, 9, 9, '#3f4a46', { sh: 0 })}</g>`;
  s += `<g class="job" data-job="C">${poly([[62, 160], [112, 160], [122, 192], [52, 192]], C.slate)}${box(120, 196, 34, 4, C.deep)}${[124, 134, 144].map((x, i) => box(x, 184, 7, 12, [C.brick, C.brass, C.dleaf][i], { sh: 0.8 }) + box(x, 182, 7, 3, C.cream, { sh: 0 })).join('')}${box(52, 246, 104, 42, C.cream)}${box(50, 242, 110, 6, C.brass)}${[60, 84, 108, 132].map(x => box(x, 254, 18, 28, '#e4cd9b', { sh: 0.6 }) + disc(x + 14, 268, 1.4, 1.4, C.brass, { sh: 0, n: 6 })).join('')}${box(62, 236, 42, 7, C.ink)}</g>`;
  s += `<g class="job" data-job="H"><g class="pan">${disc(74, 234, 11, 3.6, '#4a4f4c')}${disc(74, 232, 9, 2.4, C.brass, { sh: 0 })}</g>${box(90, 224, 13, 13, '#9aa39e')}${line('M89 227h-3M104 227h3', C.ink, 1.4)}<g class="steam">${line('M72 224q-4 -6 0 -11t0 -11M94 220q-4 -6 0 -11t0 -9', C.pale, 2)}</g>${[122, 144].map(x => disc(x, 241, 10, 2.8, C.pale) + poly([[x - 8, 240], [x + 6, 232], [x + 9, 236], [x - 4, 241]], '#d99a45', { sh: 0.6 })).join('')}</g>`;
  s += `<g class="job crates" data-job="D">${[[196, 254, 30, 32], [202, 232, 24, 22], [300, 250, 34, 36]].map(([x, y, w, h]) => box(x, y, w, h, C.kraft) + box(x + w / 2 - 2.5, y, 5, h, '#ddc08f', { sh: 0 })).join('')}</g>`;
  s += `<g class="job" data-job="G">${[[212, 288], [262, 288], [314, 288]].map(([x, y]) => chair(x - 20, y) + chair(x + 20, y, true) + table(x, y)).join('')}</g>`;
  s += `<g class="job" data-job="F">${at(108, 290, 1.12, person({ apron: true, top: C.brick, skin: 2, hair: 'bun' }), 'bob s1')}${at(172, 289, 1.12, person({ apron: true, top: C.leaf, tache: true, skin: 0 }), 'bob s2')}</g>`;
  s += `<g class="job" data-job="I">${Array.from({ length: 24 }, (_, i) => disc(56 + i * 12.6, 163 + Math.sin(i * 0.9) ** 2 * 6, 4.2, 4.2, i % 3 ? C.brass : '#d9622b', { sh: 0.8, n: 8 })).join('')}${[212, 262, 314].map(x => box(x - 1.5, 260, 3, 7, C.leaf, { sh: 0 }) + disc(x, 259, 3.4, 3, C.brick, { sh: 0.5, n: 8 })).join('')}${box(262, 196, 28, 34, C.ink)}${text(276, 208, 'TODAY', 6.5, C.cream)}${line('M267 214h18M267 219h14M267 224h16', C.cream, 1)}</g>`;
  // people at work
  s += `<g class="worker" data-work="A">${at(160, 290, 1.12, person({ top: C.slate, hair: 'wrap', tache: true, skin: 0, prop: line('M10 -20L20 -4', C.deep, 2) + poly([[16, -6], [24, -6], [28, 1], [12, 1]], C.brass) }), 'sway')}</g>`;
  s += `<g class="worker" data-work="B">${box(226, 262, 22, 4, C.deep) + box(228, 265, 3, 23, C.deep) + box(243, 265, 3, 23, C.deep)}${at(237, 263, 1.12, person({ top: C.brass, hair: 'cap', skin: 1, arm: 'up' }), 'sway')}</g>`;
  s += `<g class="worker" data-work="C">${at(78, 290, 1.12, person({ top: C.rose, skin: 3, tache: true, prop: box(9, -24, 14, 5, C.brick) }), 'sway')}</g>`;
  s += `<g class="worker" data-work="E">${line('M276 288L290 206L304 288M280 268h20M283 250h14M286 232h8', C.deep, 3)}${at(290, 246, 1.12, person({ top: C.pale, hair: 'cap', skin: 2, arm: 'up', prop: box(9, -52, 9, 6, C.leaf) }), 'sway painter')}</g>`;
  s += `<rect class="roomnight" x="52" y="160" width="296" height="130" fill="#2c1d2a"/>`;
  s += `<g class="glow">${[84, 160, 236, 312].map(x => `<path d="M${x - 5} 186L${x - 46} 290H${x + 46}L${x + 5} 186Z" fill="#ffe39a" opacity=".34"/><circle cx="${x}" cy="187" r="6" fill="#fff3c4"/>`).join('')}</g>`;
  s += `<g class="seated">${[[192, 0], [232, 3], [242, 4], [282, 6], [294, 7], [334, 9]].map(([x, i], n) => `<g class="guest" data-g="${n}">${at(x, 292, 1.05, person(CROWD[i]), 'bob s' + (n % 3))}</g>`).join('')}${[212, 262, 314].map(x => disc(x - 6, 267, 3.4, 1.6, C.pale, { sh: 0 }) + box(x + 3, 262, 4, 5, C.brick, { sh: 0 })).join('')}</g>`;
  // shutter
  s += `<clipPath id="room"><rect x="52" y="160" width="296" height="130"/></clipPath><g clip-path="url(#room)"><g class="shutter"><rect x="52" y="158" width="296" height="133" fill="#8c948b"/>${Array.from({ length: 17 }, (_, i) => `<path d="M52 ${162 + i * 7.8}H348" stroke="#6b736b" stroke-width="2"/><path d="M52 ${164.4 + i * 7.8}H348" stroke="#aeb5aa" stroke-width="1.2"/>`).join('')}${box(134, 200, 132, 52, C.cream, { cls: 'soon' })}<g class="soon">${text(200, 223, 'COMING SOON', 16.5, C.brick)}${text(200, 241, 'chai, dosa, big dreams', 10, C.ink)}</g></g></g>`;
  // signboard and awning
  s += box(48, 104, 304, 37, C.cream, { sh: 3 }) + box(53, 108, 294, 29, C.dleaf, { sh: 0 }) + text(201.5, 131.5, 'OPENING NIGHT CAFÉ', 21, '#1d3216') + text(200, 130, 'OPENING NIGHT CAFÉ', 21, '#f2c14e');
  s += Array.from({ length: 16 }, (_, i) => poly([[46 + i * 19.3, 139], [65.3 + i * 19.3, 139], [65.3 + i * 19.3, 154], [60 + i * 19.3, 160], [51 + i * 19.3, 160], [46 + i * 19.3, 154]], i % 2 ? C.cream : C.brick, { sh: 1.6 })).join('');
  // street
  s += box(-10, 289, 420, 17, '#d8c09a') + Array.from({ length: 13 }, (_, i) => line(`M${i * 34 - 4} 291l-6 13`, '#b89b72', 1)).join('') + box(-10, 304, 420, 170, C.road) + box(-10, 303, 420, 4, C.cream, { sh: 1 });
  s += [20, 100, 180, 260, 340].map(x => box(x, 352, 42, 5, C.cream, { sh: 0 })).join('');
  s += `<g class="ribbon">${box(48, 262, 152, 5, C.brick, { cls: 'rl' })}${box(200, 262, 152, 5, C.brick, { cls: 'rr' })}${disc(200, 264, 7, 7, C.brass, { cls: 'bow' })}</g>`;
  s += `<g transform="translate(44 0)"><g class="egg cat" role="button" tabindex="0" aria-label="A sleeping cat"><rect x="4" y="262" width="52" height="46" fill="transparent"/><g class="catbody">${line('M42 298q12 0 8 -10', '#d98a3d', 4)}${disc(30, 296, 14, 6.6, '#d98a3d')}<g class="cathead">${poly([[10, 294], [11, 283], [15, 287], [20, 287], [24, 283], [25, 294], [18, 299]], '#d98a3d')}<g class="zz">${line('M13 292h3M19 292h3', C.ink, 1)}</g><g class="aw"><circle cx="14.5" cy="291.5" r="1.4" fill="${C.ink}"/><circle cx="20.5" cy="291.5" r="1.4" fill="${C.ink}"/></g>${line('M17 295h1.4', C.ink, 1)}</g></g><g class="catz">${text(34, 280, 'z z', 9, C.ink)}</g></g></g>`;
  s += `<g class="egg auto" role="button" tabindex="0" aria-label="A parked auto rickshaw"><rect x="300" y="282" width="84" height="66" fill="transparent"/><g class="autobody">${poly([[312, 318], [316, 288], [360, 286], [370, 304], [380, 310], [380, 326], [312, 328]], C.dleaf)}${poly([[312, 306], [315, 285], [361, 283], [370, 304]], C.brass)}${poly([[338, 305], [338, 291], [357, 290], [364, 305]], '#e9dcc0', { sh: 0 })}${box(318, 291, 14, 14, '#4b352b', { sh: 0 })}${text(340, 321, 'HORN PLEASE', 6.6, C.cream)}${disc(324, 329, 7, 7, C.ink)}${disc(324, 329, 3, 3, C.cream, { sh: 0 })}${disc(368, 329, 7, 7, C.ink)}${disc(368, 329, 3, 3, C.cream, { sh: 0 })}</g></g>`;
  // surprise actors
  s += `<g class="act truck">${box(130, 262, 96, 52, C.brass)}${box(136, 268, 84, 40, C.brick, { sh: 0 })}${text(178, 286, 'SLOW &amp; STEADY', 10, C.cream)}${text(178, 300, 'FURNITURE', 11, '#f2c14e')}${poly([[88, 314], [88, 288], [98, 272], [128, 272], [128, 314]], C.leaf)}${poly([[94, 289], [101, 277], [118, 277], [118, 289]], '#e9dcc0', { sh: 0 })}${[104, 160, 206].map(x => disc(x, 316, 10, 10, C.ink) + disc(x, 316, 4, 4, C.cream, { sh: 0 })).join('')}<g class="smoke">${disc(92, 268, 8, 7, '#e5dccb')}${disc(84, 254, 11, 9, '#cfc4b2')}${disc(96, 240, 14, 11, '#e5dccb')}</g></g>`;
  s += `<g class="act parts">${box(166, 262, 70, 50, C.kraft)}${box(198, 262, 6, 50, '#ddc08f', { sh: 0 })}<g class="lid">${poly([[162, 262], [240, 262], [246, 250], [156, 250]], '#b1875b')}</g><g class="bits">${box(150, 300, 5, 26, C.deep)}${box(246, 296, 5, 28, C.deep)}${disc(262, 318, 7, 7, C.brass)}${poly([[128, 320], [146, 312], [148, 324]], C.leaf)}${box(270, 296, 20, 5, C.slate)}</g></g>`;
  s += `<g class="act staff"><g class="aprons">${poly([[160, 303], [166, 292], [186, 291], [194, 304]], C.pale)}${poly([[204, 304], [212, 293], [230, 294], [236, 305]], C.pale)}</g><g class="leave">${at(176, 312, 1.3, person({ top: C.brass, skin: 3 }), 'bob s0')}${at(216, 312, 1.3, person({ top: C.slate, hair: 'bun', skin: 1 }), 'bob s1')}</g></g>`;
  s += `<g class="act painter">${line('M182 312L200 222L218 312M187 288h26M191 266h18M195 246h10', C.deep, 4)}<g class="ah">${at(200, 268, 1.5, person({ top: C.pale, hair: 'cap', skin: 2, arm: 'up', prop: box(9, -52, 9, 6, C.leaf) }))}</g><g class="choo">${poly([[150, 214], [178, 196], [172, 208], [192, 212], [174, 218], [180, 232], [160, 222], [140, 228]], C.cream)}${text(163, 219, 'ACHOO!', 10, C.brick)}</g></g>`;
  s += `<g class="act lucky">${disc(200, 226, 46, 46, C.leaf, { n: 19, sh: 3 })}${poly([[176, 226], [184, 217], [195, 230], [219, 203], [227, 211], [196, 246]], C.pale)}</g>`;
  // evening
  s += '<path class="night" fill="#231a38" fill-rule="evenodd" d="M0 -60H400V400H0ZM52 160V290H348V160ZM48 104V141H352V104Z"/>';
  s += `<g class="crowd">${CROWD.map((p, i) => `<g class="walker" data-w="${i}" style="--from:${i % 2 ? 260 : -260}px;--d:${i * 0.12}s">${at([150, 252, 118, 284, 88, 318, 64, 134, 268, 186, 300, 102][i], [314, 316, 318, 313, 315, 320, 322, 336, 338, 340, 343, 345][i], 1.42, person(p), 'bob s' + i % 3)}</g>`).join('')}</g>`;
  return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="false" role="group" aria-label="The café, seen from the street">${s}</svg>`;
}

export function makeScene(host, sounds) {
  host.innerHTML = draw();
  const svg = $('svg', host);
  const egg = (q, cls, ms, snd) => {
    const el = $(q, svg);
    const hit = () => { if (el.classList.contains(cls)) return; el.classList.add(cls); snd(); setTimeout(() => el.classList.remove(cls), ms); };
    el.addEventListener('click', hit); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(); } });
  };
  egg('.cat', 'awake', 2600, sounds.meow); egg('.auto', 'honk', 700, sounds.honk); egg('.auntie', 'openw', 3000, sounds.shutters);

  // A wide, short stage shows only the room and pavement.
  const frame = () => { const r = host.getBoundingClientRect(); svg.setAttribute('viewBox', r.width > r.height * 2.1 ? '0 154 400 152' : '0 0 400 400'); };
  new ResizeObserver(frame).observe(host); frame();

  const api = {
    svg,
    // Shows each job as waiting, in progress or done on this day.
    setDay(day, saved, extra) {
      const plan = schedule(saved, extra);
      for (const job of JOBS) {
        const { start, finish } = plan[job.id], done = finish <= day;
        $$(`[data-job="${job.id}"]`, svg).forEach(g => g.classList.toggle('in', done));
        $(`[data-work="${job.id}"]`, svg)?.classList.toggle('on', start <= day && !done);
      }
      $('[data-junk]', svg).classList.toggle('gone', plan.A.finish <= day);
      $('.crates', svg).classList.toggle('used', plan.G.finish <= day);
    },
    hurry() { svg.classList.add('hurry'); clearTimeout(api.h); api.h = setTimeout(() => svg.classList.remove('hurry'), 900); },
    reset() { svg.setAttribute('class', ''); $$('.on,.in,.gone,.used', svg).forEach(e => e.classList.remove('on', 'in', 'gone', 'used')); },
    shutter(up) { svg.classList.toggle('up', up); },
    async passDay(ms) { svg.style.setProperty('--day', ms + 'ms'); svg.classList.remove('turn'); void svg.getBoundingClientRect(); svg.classList.add('turn'); await pause(ms); svg.classList.remove('turn'); },
    async act(name) { svg.classList.add('act-' + name); await pause(calm() ? 900 : 1900); svg.classList.remove('act-' + name); },
    async opening(stars) {
      svg.classList.add('dark', 'soonoff'); svg.classList.remove('up'); await pause(650);
      svg.classList.add('up', 'lit', 'tier' + stars);
      $$('.guest', svg).forEach((g, i) => g.classList.toggle('here', i < [0, 1, 4, 6][stars]));
      $$('.walker', svg).forEach((g, i) => g.classList.toggle('here', i < [0, 2, 6, 12][stars]));
    },
  };
  return api;
}
