// Draws a town on the table: toys, rods, the bell. Works tall (phone) and wide (laptop).
import { toy, guard, crow, tower, defs, spanner } from './toys.js';
import { TOY_NAMES } from './data.js';

export const wide = () => innerWidth > innerHeight && innerWidth >= 700;
function layout(town, land) {
  const steps = Math.max(...Object.values(town.toys).map(t => t.step)) + 1, gapY = steps > 3 ? 108 : 122;
  const at = (s, l) => land ? [96 + s * 178, 104 + l * 150] : [62 + l * 118, 92 + s * gapY];
  return { at, bell: at(steps, 1), size: land ? [96 + steps * 178 + 74, 440] : [360, 92 + steps * gapY + 26], land };
}
// A rod runs from the edge of one plate to the edge of the next.
function rod([x1, y1], [x2, y2], id, land) {
  const a = land ? [x1 + 46, y1 - 10] : [x1, y1 + 13], b = land ? [x2 - 48, y2 - 10] : [x2 + Math.sign(x1 - x2) * 14, y2 - 69];
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), deg = Math.atan2(dy, dx) * 180 / Math.PI;
  return `<g transform="translate(${a[0]} ${a[1]}) rotate(${deg})"><path d="M0 4H${len}" stroke="#2a1608" stroke-width="7" opacity=".3"/><g class="rod" data-rod="${id}"><path d="M0 0H${len - 11}" stroke="#262b2b" stroke-width="8"/><path class="metal" d="M0 0H${len - 11}" stroke="#b4b8b5" stroke-width="5"/><path d="M0 -1.200H${len - 11}" stroke="#fff" stroke-width="1.2" opacity=".6"/><path d="M${len - 14} -8.500L${len + 1} 0L${len - 14} 8.500z" fill="#c9371f" stroke="#262b2b" stroke-width="1.4"/><circle cx="2" r="4.5" fill="#dda321" stroke="#262b2b"/></g></g>`;
}
export function drawTown(town, host) {
  const land = wide(), L = layout(town, land), ids = Object.keys(town.toys), pos = Object.fromEntries(ids.map(id => [id, L.at(town.toys[id].step, town.toys[id].lane)]));
  const last = ids.filter(id => !ids.some(k => town.toys[k].after.includes(id)));
  let s = `<defs>${defs}</defs>`;
  for (const id of ids) for (const a of town.toys[id].after) s += rod(pos[a], pos[id], a + id, land);
  for (const id of last) s += rod(pos[id], L.bell, id + 'bell', land);
  s += `<g transform="translate(${L.bell}) scale(${land ? 1.15 : 0.78})" class="tower" data-bell>${tower}</g>`;
  for (const id of ids) {
    const t = town.toys[id], n = TOY_NAMES[t.look];
    s += `<g transform="translate(${pos[id]}) scale(${land ? 1 : 0.86})"><g class="toy" data-toy="${id}" role="button" tabindex="0" aria-pressed="false" aria-label="${n}, ${t.ticks} ticks">
      <rect x="-54" y="-84" width="108" height="104" fill="transparent"/><g class="shake">${toy(t.look)}</g>
      <g class="badge" transform="translate(-37 -58)"><circle r="16" cy="2" fill="#2a1608" opacity=".35"/><circle r="15.5" fill="#f3e6c4" stroke="#262b2b" stroke-width="2"/><circle r="12" fill="none" stroke="#1f7a78" stroke-width="1.5"/><circle class="dial" r="13.8" fill="none" stroke="#c9371f" stroke-width="4" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90)"/><text class="num" y="7.5" text-anchor="middle">${t.ticks}</text></g>
      <text class="when" x="0" y="${land ? 24 : 8}" text-anchor="middle"></text><g class="spanner">${spanner}</g><g class="post" transform="translate(39 6)">${guard}</g></g></g>`;
  }
  s += `<g class="crowpos"><g class="crow">${crow}</g></g>`;
  host.innerHTML = `<svg viewBox="0 0 ${L.size[0]} ${L.size[1]}" class="town" role="group" aria-label="${town.name}">${s}</svg>`;
  return { pos, bell: L.bell, last };
}
// A small diagram for the ending: numbers only, with the longest chain and the guards marked.
export function sketch(town, chain, guards) {
  const L = { at: (s, l) => [24 + s * 46, 20 + l * 34] }, ids = Object.keys(town.toys), p = id => L.at(town.toys[id].step, town.toys[id].lane), steps = Math.max(...ids.map(id => town.toys[id].step)) + 1, bell = L.at(steps, 1);
  const last = ids.filter(id => !ids.some(k => town.toys[k].after.includes(id)));
  const ln = (a, b, on) => `<path d="M${a}L${b}" stroke="${on ? '#c9371f' : '#8d9391'}" stroke-width="${on ? 6 : 1.5}"/>`;
  const tight = (a, b) => chain.on.includes(a) && (b === 'bell' ? chain.at[a].stop === chain.bell : chain.on.includes(b) && chain.at[b].start === chain.at[a].stop);
  let s = '';
  for (const id of ids) for (const a of town.toys[id].after) s += ln(p(a), p(id), tight(a, id));
  for (const id of last) s += ln(p(id), bell, tight(id, 'bell'));
  s += `<path d="M${bell[0] - 8} ${bell[1] + 8}q2 -19 8 -19t8 19z" fill="#dda321" stroke="#262b2b"/>`;
  for (const id of ids) { const [x, y] = p(id), on = chain.on.includes(id); s += `<circle cx="${x}" cy="${y}" r="12" fill="${on ? '#c9371f' : '#f3e6c4'}" stroke="#262b2b" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="${on ? '#fff' : '#262b2b'}">${town.toys[id].ticks}</text>`; if (guards.includes(id)) s += `<path d="M${x + 7} ${y - 4}v-15h11l-3 4l3 4h-9" fill="#1f7a78" stroke="#262b2b"/>`; }
  return `<svg viewBox="0 0 ${24 + steps * 46 + 20} 108" role="img" aria-label="Chain of ${chain.on.length} toys">${s}</svg>`;
}
