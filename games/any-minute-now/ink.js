// A small pen-and-ink kit. Lines wobble, corners overshoot, and shade is hatching or thin grey wash.
import { rng } from '../../shared/random.js';
let r = rng(35);
export const reseed = n => { r = rng(n); };
export const INK = '#231f1c', PAPER = '#f6eeda', WASH = '#d5ccb7', DARK = '#4a443d';
const j = n => (r.next() - 0.5) * n, f = n => n.toFixed(1);
const wob = (a, b, k = 1.6) => { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 46)); let s = ''; for (let i = 1; i <= n; i++) { const t = i / n, m = (i - 0.5) / n; s += `Q${f(a[0] + (b[0] - a[0]) * m + j(k * 1.5))} ${f(a[1] + (b[1] - a[1]) * m + j(k * 1.5))} ${f(a[0] + (b[0] - a[0]) * t + j(k * 0.5))} ${f(a[1] + (b[1] - a[1]) * t + j(k * 0.5))}`; } return s; };
export const line = (p, w = 2, c = INK, k) => `<path d="M${f(p[0][0] + j(1))} ${f(p[0][1] + j(1))}${p.slice(1).map((b, i) => wob(p[i], b, k)).join('')}" fill="none" stroke="${c}" stroke-width="${f(w + j(0.4))}"/>`;
export const poly = (p, fill = PAPER, w = 2, k) => `<path d="M${f(p[0][0])} ${f(p[0][1])}${[...p.slice(1), p[0]].map((b, i) => wob(p[i], b, k)).join('')}" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`;
export const box = (x, y, w, h, fill, sw, k) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, sw, k);
export const oval = (x, y, rx, ry = rx, fill = PAPER, w = 2) => { const n = 10, p = Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, k = 1 + j(0.05); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }); let d = `M${f((p[0][0] + p[n - 1][0]) / 2)} ${f((p[0][1] + p[n - 1][1]) / 2)}`; p.forEach((q, i) => { const z = p[(i + 1) % n]; d += `Q${f(q[0])} ${f(q[1])} ${f((q[0] + z[0]) / 2)} ${f((q[1] + z[1]) / 2)}`; }); return `<path d="${d}z" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`; };
export const curve = (d, w = 2, c = INK, fill = 'none') => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
// Slanted shading inside a box
export const hatch = (x, y, w, h, gap = 8, lean = 0.6, sw = 1, c = INK) => { let d = ''; for (let t = -h * lean; t < w; t += gap + j(gap * 0.3)) { const a = Math.max(0, -t / (h * lean || 1)), b = Math.min(1, (w - t) / (h * lean || 1)); if (b > a) d += `M${f(x + t + h * lean * a)} ${f(y + h * (1 - a))}L${f(x + t + h * lean * b)} ${f(y + h * (1 - b))}`; } return `<path d="${d}" stroke="${c}" stroke-width="${sw}" fill="none"/>`; };
export const text = (x, y, s, size = 18, more = '', c = INK) => `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle" ${more}>${s}</text>`;
const tube = (p, w, fill) => { const d = 'M' + p.map(q => `${f(q[0])} ${f(q[1])}`).join('L'); return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 3.6}"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}"/>`; };
export const cable = (d, w = 3) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}"/>`;
const joint = (a, b, l1, l2, side) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5) || 1, k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)); const ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy); return [a[0] + ux * k - uy * h * side, a[1] + uy * k + ux * h * side]; };

// A person about 100 tall. Hands and feet are given as places in the drawing.
export function man({ x, y, look = 1, lean = 0, hl, hr, fl, fr, top = PAPER, low = DARK, hair = 'short', hat, specs, tache, mouth = 'flat', sit = 0, scarf, sari, z = 1 }) {
  const hip = [x, y - 42 + sit], nk = [x + lean * 36, y - 78 + sit], sk = PAPER, sh = [nk[0], nk[1] + 5];
  fl ??= [x - 9, y]; fr ??= [x + 9, y]; hl ??= [nk[0] - 12, nk[1] + 40]; hr ??= [nk[0] + 12, nk[1] + 40];
  const leg = q => tube([[hip[0], hip[1]], joint(hip, [q[0], q[1] - 3], 23, 23, -look), [q[0], q[1] - 3]], 8, low) + `<path d="M${q[0] - 4} ${q[1] - 2}h${look > 0 ? 11 : -3}" stroke="${INK}" stroke-width="6"/>`;
  const arm = (q, side) => tube([sh, joint(sh, q, 21, 21, side), q], 6.5, top) + `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="4.2" fill="${sk}" stroke="${INK}" stroke-width="1.6"/>`;
  let s = arm(hl, 1);
  if (sari) s += poly([[hip[0] - 9, hip[1] - 4], [hip[0] + 9, hip[1] - 4], [hip[0] + 15, y], [hip[0] - 15, y]], top, 2) + hatch(hip[0] - 12, hip[1] + 26, 24, 12, 5, 0.2, 1);
  else s += leg(fl) + leg(fr);
  s += poly([[nk[0] - 9, nk[1] + 1], [nk[0] + 9, nk[1] + 1], [hip[0] + 9, hip[1] + 3], [hip[0] - 9, hip[1] + 3]], top, 2, 0.8);
  if (sari) s += line([[nk[0] - 8, nk[1] + 3], [hip[0] + 9, hip[1] - 2]], 2) + line([[nk[0] - 3, nk[1] + 2], [hip[0] + 12, hip[1] - 8]], 1.4);
  const h = [nk[0] + lean * 8 + look * 1.5, nk[1] - 11];
  if (hair === 'bun') s += oval(h[0] - look * 11, h[1] - 3, 5, 5, INK, 1);
  s += oval(h[0], h[1], 10.5, 11.5, sk, 2);
  s += `<path d="M${f(h[0] + look * 9.5)} ${f(h[1] - 1)}q${look * 6} 3 ${-look * 0.5} 5" fill="${sk}" stroke="${INK}" stroke-width="1.7"/>`;
  s += `<circle cx="${f(h[0] + look * 5.5)}" cy="${f(h[1] - 2.5)}" r="1.5" fill="${INK}"/><circle cx="${f(h[0] + look * 0.5)}" cy="${f(h[1] - 2.5)}" r="1.5" fill="${INK}"/>`;
  s += mouth === 'open' ? `<ellipse cx="${f(h[0] + look * 4)}" cy="${f(h[1] + 6)}" rx="2.4" ry="3" fill="${INK}"/>` : mouth === 'smile' ? curve(`M${f(h[0] + look)} ${f(h[1] + 5)}q${look * 3} 3 ${look * 6} -.5`, 1.5) : curve(`M${f(h[0] + look * 2)} ${f(h[1] + 6)}h${look * 5}`, 1.5);
  if (tache) s += curve(`M${f(h[0] + look * 1)} ${f(h[1] + 4)}q${look * 3} -3 ${look * 8} 0`, 2.6);
  if (specs) s += `<circle cx="${f(h[0] + look * 5.5)}" cy="${f(h[1] - 2.5)}" r="3.4" fill="none" stroke="${INK}" stroke-width="1.3"/><circle cx="${f(h[0] - look * 1.5)}" cy="${f(h[1] - 2.5)}" r="3.4" fill="none" stroke="${INK}" stroke-width="1.3"/>`;
  const [a, b] = h;
  if (hat === 'hard') s += curve(`M${f(a - 12)} ${f(b - 4)}q1 -14 12 -14t12 14z`, 2, INK, PAPER) + curve(`M${f(a - 13)} ${f(b - 4)}h${26 + 3}`, 2.4) + curve(`M${f(a)} ${f(b - 18)}v6`, 1.6);
  else if (hat === 'wrap') s += curve(`M${f(a - 12)} ${f(b - 3)}q-1 -16 12 -16t12 16q-12 -6 -24 0`, 2, INK, WASH) + curve(`M${f(a - 10)} ${f(b - 8)}q10 -7 20 -2`, 1.4);
  else if (hair === 'grey') s += curve(`M${f(a - 11)} ${f(b - 1)}q-1 -12 11 -12t11 9`, 2) + curve(`M${f(a - 8)} ${f(b - 8)}q8 -5 16 0`, 1);
  else s += curve(`M${f(a - look * 10)} ${f(b + 3)}q${-look * 4} -17 ${look * 10} -16q${look * 11} 0 ${look * 10} 9q${-look * 5} -4 ${-look * 9} -3q${-look * 5} 4 ${-look * 6} 6z`, 1.4, INK, INK);
  if (scarf) s += scarf(nk);
  s += arm(hr, -1);
  return z === 1 ? s : `<g transform="translate(${x} ${y}) scale(${z}) translate(${-x} ${-y})">${s}</g>`;
}
export const ladder = (a, b, w = 22) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l * w / 2, ny = dx / l * w / 2, n = Math.round(l / 19); let s = ''; for (let i = 1; i < n; i++) { const t = i / n, x = a[0] + dx * t, y = a[1] + dy * t; s += line([[x - nx, y - ny], [x + nx, y + ny]], 2.4); } return s + [1, -1].map(k => tube([[a[0] + nx * k, a[1] + ny * k], [b[0] + nx * k, b[1] + ny * k]], 3, PAPER)).join(''); };
export const crate = (x, y, w, h) => box(x, y, w, h) + line([[x, y + h * 0.33], [x + w, y + h * 0.33]], 1.3) + line([[x, y + h * 0.66], [x + w, y + h * 0.66]], 1.3) + line([[x + 5, y], [x + 5, y + h]], 1.2) + line([[x + w - 5, y], [x + w - 5, y + h]], 1.2);
export const bag = (x, y, w = 46, h = 18) => curve(`M${x + 3} ${y}q${w / 2} -4 ${w - 6} 0q6 ${h / 2} 0 ${h}q${-w / 2} 3 ${6 - w} 0q-6 ${-h / 2} 0 ${-h}z`, 2, INK, PAPER) + hatch(x + 6, y + h * 0.5, w - 12, h * 0.4, 6, 0.5, 0.9);
export const bucket = (x, y, s = 1) => curve(`M${x - 11 * s} ${y - 20 * s}l3 ${20 * s}h${16 * s}l3 ${-20 * s}z`, 2, INK, PAPER) + `<ellipse cx="${x}" cy="${y - 20 * s}" rx="${11 * s}" ry="${3 * s}" fill="${WASH}" stroke="${INK}" stroke-width="1.6"/>` + curve(`M${x - 11 * s} ${y - 20 * s}q${11 * s} ${-18 * s} ${22 * s} 0`, 1.3);
export const brick = (x, y, w = 24, h = 10) => box(x, y, w, h, PAPER, 1.7, 0.7) + hatch(x + 2, y + 5, w - 4, 4, 5, 0.5, 0.8);
export const plank = (a, b, t = 7) => poly([a, b, [b[0], b[1] + t], [a[0], a[1] + t]]) + line([[a[0] + 8, a[1] + t / 2], [b[0] - 20, b[1] + t / 2]], 0.9);
export const plant = (x, y, s = 1) => curve(`M${x} ${y - 14 * s}q${-16 * s} ${-14 * s} ${-14 * s} ${-28 * s}q${12 * s} ${6 * s} ${14 * s} ${28 * s}q0 ${-24 * s} ${8 * s} ${-34 * s}q${6 * s} ${16 * s} ${-8 * s} ${34 * s}q${10 * s} ${-14 * s} ${20 * s} ${-14 * s}q${-4 * s} ${12 * s} ${-20 * s} ${14 * s}`, 1.6, INK, WASH) + curve(`M${x - 11 * s} ${y - 15 * s}h${22 * s}l${-4 * s} ${15 * s}h${-14 * s}z`, 2, INK, PAPER);
export const puff = (x, y, s = 1) => curve(`M${x} ${y}q${-8 * s} ${-10 * s} ${2 * s} ${-16 * s}q${10 * s} ${-6 * s} ${4 * s} ${-16 * s}`, 1.6);
