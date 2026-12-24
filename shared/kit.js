// Small parts that most games need and that have no look of their own.
import { $ } from './shell.js';
// Draws the opening picture again when the window changes. draw(w, h) gives svg content.
export function cover(draw, low = 178) { const f = () => { const b = innerWidth >= 820 ? [innerWidth / 2, innerHeight] : [innerWidth, low]; $('#hero').setAttribute('viewBox', `0 0 ${b[0]} ${b[1]}`); $('#hero').innerHTML = draw(...b); }; f(); addEventListener('resize', f); }
// Little things on the opening picture that answer a tap: <g data-find="name">
export function finds(sounds) { document.addEventListener('click', e => { const f = e.target.closest?.('[data-find]'); if (!f) return; sounds[f.dataset.find]?.(); f.classList.remove('hey'); void f.getBoundingClientRect(); f.classList.add('hey'); }); }
export const speaker = (c, off = c) => m => `<svg viewBox="0 0 30 30" width="27"><path d="M3 11h6l8 -7v22l-8 -7H3z" fill="${c}"/><path d="${m ? 'M20 10l8 10m0 -10l-8 10' : 'M21 10q4 5 0 10M25 6q7 9 0 18'}" fill="none" stroke="${m ? off : c}" stroke-width="2.500"/></svg>`;
export const fill = (t, o) => t.replace(/\{(\w+)\}/g, (_, c) => o[c]);
export const signed = n => (n < 0 ? '−' : '') + Math.abs(n);
// Repeats f and joins the results
export const lines = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
