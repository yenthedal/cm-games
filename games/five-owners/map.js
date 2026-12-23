// The street map: one road, six blocks, six lanes. Drawn like a city train map. On a phone the road runs downwards.
import { OWNERS, BLOCKS, LANES } from './data.js';
import { seenLane, HIDE, CHECKED } from './logic.js';
const INK = '#1c1c22';
const ICON = [
  '<circle r="13" fill="#fff" stroke="#1c1c22" stroke-width="3"/><g class="hand"><path d="M0 0V-9M0 0l6 3" stroke="#1c1c22" stroke-width="3" stroke-linecap="round" fill="none"/></g>',
  '<path d="M-14 0q12 -13 23 0q-11 13 -23 0zM7 0l8 -8v16z" fill="#1c1c22"/><circle cx="-7" cy="-2" r="2" fill="#fff"/>',
  '<path d="M-3 -13h6v4q8 2 8 11l3 6h-28l3 -6q0 -9 8 -11z" fill="#1c1c22"/><circle cy="11" r="3.500" fill="#1c1c22"/>',
  '<path d="M-14 -9h28v18h-28z" fill="#1c1c22"/><path d="M-10 -6h3M-3 -6h3M4 -6h3M-10 6h3M-3 6h3M4 6h3" stroke="#fff" stroke-width="3"/><path d="M-4 -3l8 3l-8 3z" fill="#fff"/>',
  '<path d="M-10 -6h17l-2 17h-13zM7 -3h4q4 7 -5 8" fill="#1c1c22" stroke="#1c1c22" stroke-width="2"/><path class="steam" d="M-6 -9q3 -3 0 -6M1 -9q3 -3 0 -6" stroke="#1c1c22" stroke-width="2.500" fill="none"/>',
  '<path d="M-14 -9h28v17h-28z" fill="#1c1c22"/><path d="M-11 -6h6v6h-6zM-3 -6h6v6h-6zM5 -6h6v6H5z" fill="#fff"/><circle cx="-7" cy="9" r="4" fill="#1c1c22" stroke="#fff" stroke-width="1.500"/><circle cx="7" cy="9" r="4" fill="#1c1c22" stroke="#fff" stroke-width="1.500"/>',
];
export function geometry(w, h) {
  const down = w < 820, side = down ? 66 : 0, foot = down ? 0 : Math.max(62, h * 0.17), len = down ? h : w, across = down ? w - side - 6 : h - foot, gap = across / LANES, step = len / BLOCKS.length, run = step * (down ? 0.62 : 0.7);
  const along = b => step * b + (step - run) / 2, lane = l => (down ? side : 0) + gap * (l + 0.5), P = (a, x) => down ? [x, a] : [a, x];
  return { w, h, down, gap, step, run, along, lane, P, side, foot, across, mid: b => along(b) + run / 2, thick: Math.min(17, gap * (down ? 0.22 : 0.27)) };
}
const pt = p => p.map(v => v.toFixed(1)).join(' ');
export const roundel = (x, y, r, o, extra = '') => `<g class="rnd" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${r}" fill="${OWNERS[o].colour}" stroke="#fff" stroke-width="${r * 0.16}"/><text y="${r * 0.42}" text-anchor="middle" font-size="${r * 1.25}" font-weight="700" fill="#fff">${OWNERS[o].letter}</text>${extra}</g>`;

export function base(G, { active = -1, names = true } = {}) {
  const { P, along, run, gap, across, side, down } = G, box = (a0, a1, x0, x1) => { const [x, y] = P(a0, x0), [u, v] = P(a1, x1); return `x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(u - x).toFixed(1)}" height="${(v - y).toFixed(1)}"`; }, s = down ? side : 0; let o = `<rect ${box(0, down ? G.h : G.w, s, s + across)} fill="#e6e2d6"/>`;
  BLOCKS.forEach((n, b) => { const a = along(b), on = b === active; o += `<rect ${box(a, a + run, s, s + across)} fill="${on ? '#fff' : '#f3f0e6'}" ${on ? `stroke="${INK}" stroke-width="5"` : ''}/>`; for (let l = 1; l < LANES; l++) o += `<path d="M${pt(P(a + 5, s + gap * l))}L${pt(P(a + run - 5, s + gap * l))}" stroke="#cfcaba" stroke-width="1.500" stroke-dasharray="3 6"/>`;
    if (names) { const [x, y] = down ? [side / 2 - 3, G.mid(b)] : [G.mid(b), across + G.foot * 0.36], k = down ? 0.85 : Math.max(1, G.foot / 74), fs = down ? 13.5 : Math.max(16, G.foot * 0.24), w = n.split(' '); o += `<g class="icon" data-icon="${b}" transform="translate(${x} ${down ? y - 14 : y})"><rect x="-24" y="-22" width="48" height="44" fill="transparent"/><g transform="scale(${k})"><g class="pic">${ICON[b]}</g></g></g>` + (down ? w.map((t, i) => `<text x="${x}" y="${y + 14 + i * 13}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="${INK}">${t}</text>`).join('') : `<text x="${x}" y="${across + G.foot * 0.86}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="${INK}">${n}</text>`); } });
  return o;
}
// One owner's line. Neighbouring blocks are joined on a slant, as on a train map.
export function line(G, road, o, laneOf, { cls = '', delay = 0, lit = false, ghost = () => false } = {}) {
  const mine = road.lines.filter(l => l.o === o && laneOf(l) !== null).sort((a, b) => a.b - b.b), runs = []; for (const l of mine) { const r = runs.at(-1); if (r && r.at(-1).b === l.b - 1 && ghost(r.at(-1)) === ghost(l)) r.push(l); else runs.push([l]); }
  const c = OWNERS[o].colour, { P, along, run, lane, thick } = G;
  const space = G.step - run, out = space * 0.2;
  return `<g class="line ${cls}" data-o="${o}" style="--d:${delay}ms">` + runs.map(r => {
    const first = r[0], last = r.at(-1), a0 = along(first.b) - out, a1 = along(last.b) + run + out, x0 = lane(laneOf(first)), x1 = lane(laneOf(last)), g = ghost(first), p = [P(a0, x0)];
    // between blocks: turn, run across in this owner's own channel, turn back
    for (let i = 1; i < r.length; i++) { const u = lane(laneOf(r[i - 1])), v = lane(laneOf(r[i])), s = Math.sign(v - u), m = along(r[i].b) - space * (0.82 - o * 0.16), c = Math.min(space * 0.16, Math.abs(v - u) / 2); if (s) p.push(P(m - c, u), P(m, u + s * c), P(m, v - s * c), P(m + c, v)); }
    p.push(P(a1, x1)); const d = 'M' + p.map(pt).join('L');
    return (g ? '' : `<path class="case" d="${d}" fill="none" stroke="#faf7ee" stroke-width="${thick + 5}" stroke-linejoin="round"/>`) + `<path class="${g ? 'ghost' : 'track'}" pathLength="1000" d="${d}" fill="none" stroke="${c}" stroke-width="${g ? 3 : thick}" stroke-linejoin="round" ${g ? 'stroke-dasharray="14 14"' : ''}/>` + (lit ? `<path class="glow" pathLength="1000" d="${d}" fill="none" stroke="#fff" stroke-width="${thick * 0.28}" stroke-linejoin="round"/>` : '') + `<path d="M${pt(P(a1, x1 - thick))}L${pt(P(a1, x1 + thick))}" stroke="${c}" stroke-width="${thick * 0.5}"/>` + roundel(...P(a0 + thick * 0.4, x0), thick * (G.down ? 1.1 : 0.95), o); }).join('') + '</g>';
}
export const station = (G, b, x, r = 0) => { const [u, v] = G.P(G.mid(b), G.lane(x)); return `<circle cx="${u}" cy="${v}" r="${r || G.thick * 0.72}" fill="#fff" stroke="${INK}" stroke-width="${G.thick * 0.28}"/>`; };
export const publicLane = choices => l => seenLane(l, choices[l.id] ?? HIDE);
// Letters go above all the lines.
export const lift = t => { const top = []; return t.replace(/<g class="rnd".*?<\/g>/g, m => (top.push(m), '')) + top.join(''); };
export const publicMap = (G, road, choices, o = {}) => lift(OWNERS.map((_, i) => line(G, road, i, publicLane(choices), { ...o, delay: (o.delay ?? 0) * i })).join('')) + road.lines.filter(l => choices[l.id]).map(l => station(G, l.b, publicLane(choices)(l)) + (l.old && choices[l.id] !== CHECKED ? tag(G, l, publicLane(choices)(l), `${l.year}?`) : '')).join('');
export function tag(G, l, laneNo, text) { const [x, y] = G.P(G.mid(l.b), G.lane(laneNo)), fs = G.down ? 12 : Math.max(13, G.gap * 0.27), w = text.length * fs * 0.56 + 8, dy = G.down ? G.gap * 0.42 : -G.gap * 0.34; return `<g transform="translate(${x} ${y + dy})"><rect x="${-w / 2}" y="${-fs * 0.72}" width="${w}" height="${fs * 1.2}" fill="${INK}"/><text y="${fs * 0.28}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="#fff">${text}</text></g>`; }
export function crash(G, b, laneNo, o) { const [x, y] = G.P(G.mid(b), G.lane(laneNo)), r = G.gap * 0.72; let d = ''; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, k = i % 2 ? r * 0.62 : r * (1 + (i % 4) * 0.08); d += `${i ? 'L' : 'M'}${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; } return `<g transform="translate(${x} ${y})"><g class="crash"><path d="${d}z" fill="#fff" stroke="${INK}" stroke-width="4"/>${roundel(0, 0, r * 0.45, o)}</g></g>`; }
export const trench = (G, b, laneNo, cls = '') => { const x = G.lane(laneNo), a = G.along(b); return `<path class="trench ${cls}" pathLength="100" d="M${pt(G.P(a + 3, x))}L${pt(G.P(a + G.run - 3, x))}" stroke="${INK}" stroke-width="${G.thick * 0.9}" fill="none"/><path class="trench ${cls}" pathLength="100" d="M${pt(G.P(a + 3, x))}L${pt(G.P(a + G.run - 3, x))}" stroke="#f3c53c" stroke-width="${G.thick * 0.2}" fill="none"/>`; };
