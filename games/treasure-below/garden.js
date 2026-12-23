// Lays out the garden. On a wide screen it is turned on its side, so squares stay big.
import { COLS, ROWS, LINES } from './data.js';
import { xy } from './logic.js';
export const wide = () => innerWidth > innerHeight && innerWidth >= 700;
const TURN = { h: 'v', v: 'h', sw: 'ne', ne: 'sw', se: 'se', nw: 'nw' };
export const place = (i, w) => { const [c, r] = xy(i); return w ? [r, c] : [c, r]; }; // column, row on screen
export function piece(line, i, w) { // which pipe picture belongs on this square
  const k = line.cells.indexOf(i), [c, r] = xy(i), d = j => { const [a, b] = xy(j); return a > c ? 'e' : a < c ? 'w' : b > r ? 's' : 'n'; };
  const ends = [k > 0 ? d(line.cells[k - 1]) : null, k < line.cells.length - 1 ? d(line.cells[k + 1]) : null].filter(Boolean), s = ends.join('');
  const shape = /[ew]/.test(s) && /[ns]/.test(s) ? (s.match(/[ns]/)[0] + s.match(/[ew]/)[0]) : /[ew]/.test(s) ? 'h' : 'v';
  return `art/${line.kind}-${w ? TURN[shape] : shape}.webp`;
}
const pick = i => `art/grass${[0, 1, 0, 1, 2, 0, 1, 3, 1, 0, 1][(i * 7 + Math.floor(i / COLS) * 3) % 11]}.webp`;
export const ground = (i, wet) => wet ? `art/mud${i % 2}.webp` : pick(i);
export function build(host, g, { live = true } = {}) {
  const w = wide(), nx = w ? ROWS : COLS, ny = w ? COLS : ROWS;
  host.style.setProperty('--nx', nx); host.style.setProperty('--ny', ny); host.classList.toggle('turned', w);
  let s = '';
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const i = w ? x * COLS + y : y * COLS + x;
    s += `<${live ? 'button type="button"' : 'span'} class="sq" data-i="${i}" style="grid-area:${y + 2}/${x + 2}"${live ? ` aria-label="Square ${x + 1}, ${y + 1}"` : ''}><i class="floor"></i><i class="deep"></i><i class="thing"></i></${live ? 'button' : 'span'}>`;
  }
  for (const l of g.lines) { const top = (l.enter[0] === 'top') !== w, n = l.enter[1] + 2; s += `<img class="signpost" src="art/${LINES[l.kind].sign}.webp" alt="${LINES[l.kind].sign === 'tap' ? 'A tap' : LINES[l.kind].sign === 'meter' ? 'A meter box' : 'A blue cap'}" style="grid-area:${top ? `1/${n}` : `${n}/1`}">`; }
  const label = { iron: 'water', wire: 'electric', blue: 'water, new' };
  s += `<svg class="chalk" viewBox="0 0 ${nx * 10} ${ny * 10}" style="grid-area:2/2/${ny + 2}/${nx + 2}" aria-hidden="true">${g.sketch.map((l, n) => { const p = l.cells.map(i => place(i, w)).map(([x, y], k) => `${x * 10 + 5 + Math.sin(k * 2 + n) * 0.7} ${y * 10 + 5 + Math.cos(k * 1.7) * 0.7}`); const a = place(l.cells[0], w), b = place(l.cells[1], w), hor = a[1] === b[1], [ex, ey] = place(l.cells.at(-2), w); return `<path d="M${p.join('L')}"/><text x="${ex * 10 + (hor ? 6 : 7)}" y="${ey * 10 + (hor ? 3.5 : 6)}"${hor ? ' text-anchor="middle"' : ''}>${label[l.kind]}</text>`; }).join('')}</svg>`;
  host.innerHTML = s;
  host.querySelectorAll('.sq').forEach(e => { const i = +e.dataset.i; e.firstChild.style.backgroundImage = `url(${ground(i, g.round === 1 && g.wet.includes(i))})`; });
}
// Shows what is known about a square
export function mark(host, g, i, seen, wet) {
  const e = host.querySelector(`[data-i="${i}"]`), [floor, deep, thing] = e.children, w = host.classList.contains('turned');
  const img = (n, u) => { n.style.backgroundImage = u ? (Array.isArray(u) ? u : [u]).map(x => `url(${x})`).join(',') : ''; };
  e.className = 'sq'; img(deep); img(thing); img(floor, ground(i, wet));
  if (!seen) return;
  e.classList.add(seen.how, 'is-' + seen.out);
  if (seen.how === 'heard') img(thing, seen.out === 'hard' ? 'art/flag.webp' : 'art/pebble.webp');
  else {
    img(floor, seen.how === 'peek' ? 'art/peek.webp' : 'art/hole3.webp');
    const lines = g.lines.filter(l => l.cells.includes(i));
    if (lines.length) img(deep, lines.map(l => piece(l, i, w))); if (seen.out === 'box') img(thing, 'art/box.webp');
  }
  if (host.id === 'garden') e.setAttribute('aria-label', `${e.getAttribute('aria-label').split(':')[0]}: ${{ hard: 'something hard', soft: 'soft', box: seen.how === 'dug' ? 'box dug up' : 'a box', empty: 'empty', iron: 'water pipe', wire: 'electric wire', blue: 'plastic pipe' }[seen.out]}`);
}
