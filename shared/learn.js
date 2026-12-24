// Guidance and learning for every game: a guided start, a help button, and an ending in steps with three decisions.
// Each game brings its own words in games/<name>/learn.js. This file runs before main.js and needs nothing from it.
import { $, $$, hostSkip } from './shell.js';

/* ---------- one clock for the whole page, so help can stop the time ---------- */
const realNow = Date.now.bind(Date), realPerf = performance.now.bind(performance), realFrame = window.requestAnimationFrame.bind(window);
let lost = 0, since = null, day = 0, dayAt = null;
const gap = () => lost + (since === null ? 0 : realPerf() - since);
Date.now = () => (dayAt ?? realNow()) - day; performance.now = () => realPerf() - gap(); window.requestAnimationFrame = f => realFrame(t => f(t - gap()));
const freeze = on => { if (on && since === null) { since = realPerf(); dayAt = realNow(); } if (!on && since !== null) { lost += realPerf() - since; day += realNow() - dayAt; since = dayAt = null; } };

const { default: L } = await import(new URL('learn.js', document.baseURI));
const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; }, button = (cls, text, f) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', f); return b; };
const on = () => document.body.dataset.on, reveal = $('[data-screen=reveal]'), again = $('#again');

/* ---------- colours: borrowed from the game, checked for contrast ---------- */
const rgb = s => (s.match(/[\d.]+/g) ?? []).map(Number), light = c => { const f = c.slice(0, 3).map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; }, contrast = (a, b) => { const x = light(a), y = light(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
function colours() {
  const inner = $('.sheet', reveal) ?? reveal; let bg = null; for (const n of [inner, reveal, document.body, document.documentElement]) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length === 3 || c[3] > 0.9) { bg = c; break; } } bg ??= [255, 255, 255];
  let ink = rgb(getComputedStyle(inner).color); if (contrast(ink, bg) < 5) ink = light(bg) > 0.3 ? [28, 28, 28] : [255, 255, 255];
  const css = document.documentElement.style; css.setProperty('--learn-bg', `rgb(${bg.slice(0, 3)})`); css.setProperty('--learn-ink', `rgb(${ink.slice(0, 3)})`);
}
colours();

/* ---------- help ---------- */
const host = $('#host'), help = button('', '? Help', () => panel(true)); help.id = 'help';
const COPY = ['position', 'top', 'right', 'zIndex', 'backgroundColor', 'backgroundImage', 'color', 'fontFamily', 'fontWeight', 'fontSize', 'fontStyle', 'letterSpacing', 'textTransform', 'borderTop', 'borderRight', 'borderBottom', 'borderLeft', 'borderRadius', 'boxShadow', 'textShadow', 'padding'];
const dress = () => { host.removeAttribute('style'); const c = getComputedStyle(host), v = COPY.map(k => c[k]); COPY.forEach((k, i) => { help.style[k] = v[i]; }); host.style.cssText = 'position:static;transform:none;'; };
host.parentNode.insertBefore(help, host);
const box = el('div', 'learn-panel'); box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Help');
const card = el('div', 'learn-card', `<h2 tabindex="-1">How to play</h2><p class="learn-goal">${L.goal}</p>`), rules = ($('.rules') ?? $('[data-screen=start] ol')).cloneNode(true); rules.className = 'learn-rules'; card.append(rules);
const pause = el('p', 'learn-note', 'The clock is stopped while you read.'), look = button('learn-btn', 'Show me around', () => { panel(false); tour(); }), all = button('learn-btn', 'Host: show all pages', () => {}), close = button('learn-btn learn-main', 'Close', () => panel(false)), row = el('div', 'learn-row'); row.append(look, host, all, close); card.append(pause, row); box.append(card); document.body.append(box);
box.addEventListener('click', e => { if (e.target === box) panel(false); });
function panel(open) { box.hidden = !open; freeze(open); if (open) { pause.hidden = look.hidden = on() !== 'play'; all.hidden = on() !== 'reveal' || !!reveal.dataset.all; $('h2', card).focus({ preventScroll: true }); } else help.focus({ preventScroll: true }); }
dress(); addEventListener('resize', dress);

/* ---------- the guided start ---------- */
const shade = el('div', 'learn-shade'), ring = el('div', 'learn-ring'), tip = el('div', 'learn-tip'); shade.hidden = true; shade.append(ring, tip); tip.setAttribute('role', 'dialog'); tip.setAttribute('aria-label', 'How to play'); document.body.append(shade);
let at = -1, stops = []; const STOPS = [...L.tour, ['#time, #clock, #clockbox', 'This is your time. It is stopped now. When it runs out, your choices count as they are.']];
// The frame around everything a selector names; if a box has no size of its own, the frame around its parts.
const seen = q => {
  if ($('[data-screen=play]').hidden) return null; const big = r => r.width > 3 && r.height > 3 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight; let l = $$(q).map(e => e.getBoundingClientRect()).filter(big);
  if (!l.length) l = $$(q).flatMap(e => $$('*', e)).map(e => e.getBoundingClientRect()).filter(big); if (!l.length) return null;
  return { left: Math.min(...l.map(r => r.left)), top: Math.min(...l.map(r => r.top)), right: Math.max(...l.map(r => r.right)), bottom: Math.max(...l.map(r => r.bottom)) };
};
function tour() { freeze(true); stops = [[null, `<b>Your goal</b><br>${L.goal}`], ...STOPS.filter(([q]) => seen(q))]; // parts that are empty now, or hidden on this screen, are left out
  shade.hidden = false; step(0); }
function endTour() { at = -1; shade.hidden = true; freeze(false); }
function step(i) {
  at = i; const [q, text] = stops[i], last = i === stops.length - 1; tip.innerHTML = `<p>${text}</p>`; const r = el('div', 'learn-row'), next = button('learn-btn learn-main', last ? 'Start' : 'Next', () => last ? endTour() : step(i + 1)); r.append(el('span', 'learn-count', `${i + 1} of ${stops.length}`)); if (!last) r.append(button('learn-btn', 'Skip', endTour)); r.append(next); tip.append(r); place(q); next.focus({ preventScroll: true });
}
function place(q) {
  const t = q && seen(q), W = innerWidth, H = innerHeight; if (!t) { ring.style.cssText = `left:${W / 2}px;top:${H / 2}px;width:0;height:0;border:0`; tip.style.top = `${(H - tip.offsetHeight) / 2}px`; tip.style.left = `${(W - tip.offsetWidth) / 2}px`; return; }
  const b = t, x0 = Math.max(3, b.left - 5), y0 = Math.max(3, b.top - 5), x1 = Math.min(W - 3, b.right + 5), y1 = Math.min(H - 3, b.bottom + 5); ring.style.cssText = `left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px`;
  const w = tip.offsetWidth, h = tip.offsetHeight, m = 10; let x = Math.min(W - w - m, Math.max(m, (x0 + x1 - w) / 2)), y; if (H - y1 > h + 2 * m) y = y1 + m; else if (y0 > h + 2 * m) y = y0 - h - m; else if (W - x1 > w + 2 * m) { x = x1 + m; y = Math.max(m, Math.min(H - h - m, (y0 + y1 - h) / 2)); } else if (x0 > w + 2 * m) { x = x0 - w - m; y = Math.max(m, Math.min(H - h - m, (y0 + y1 - h) / 2)); } else y = y0 + y1 > H ? m + 48 : H - h - m; tip.style.left = `${x}px`; tip.style.top = `${y}px`;
}
addEventListener('resize', () => { if (at >= 0) place(stops[at][0]); }); addEventListener('keydown', e => { if (e.key === 'Escape') { if (at >= 0) endTour(); else if (!box.hidden) panel(false); } });

/* ---------- the ending, one page at a time ---------- */
const STEPS = 3 + L.quiz.length, root = $('.sheet', reveal) ?? reveal, isSite = e => /on a real|from a real/i.test($('h3, h4', e)?.textContent ?? ''), mark = (e, n) => { e.dataset.step = n; };
{ // which page each part belongs to: 1 how you did, 2 what it is called, last: the real site, questions, code
  const named = $(':scope > .slab, :scope > .slabbox, :scope > .name, :scope > .big, :scope > .note, :scope > .lead', root), more = L.named ? $$(L.named, root) : [];
  for (const e of [...root.children]) {
    const next = e.nextElementSibling;
    if (e.classList.contains('pair')) { const parts = [...e.children]; parts.forEach(d => mark(d, isSite(d) || $('.talk', d) ? STEPS : 2)); e.dataset.pair = [...new Set(parts.map(d => d.dataset.step))].join(' '); }
    else if (e === named || more.includes(e) || (next && /^H3$/.test(e.tagName) && (next === named || more.includes(next)))) mark(e, 2);
    else if (e.matches('.codebox, .bye, .talk, .site, .cutting, .credit') || isSite(e) || (e.tagName === 'H3' && next?.matches('.talk'))) mark(e, STEPS); else mark(e, 1);
  }
}
const rounds = el('p', 'learn-rounds'); mark(rounds, 1); const byline = $('#byline'); (byline.parentNode === root ? byline : byline.parentNode).after(rounds);
const cards = L.quiz.map((q, i) => { const s = el('div', 'learn-quiz'); mark(s, 3 + i); return s; }), take = el('div', 'learn-take', `<h3>Take this to site</h3><p>${L.take}</p><p class="learn-score"></p>`); mark(take, STEPS);
const bar = el('div', 'learn-bar'), count = el('span', 'learn-count'), back = button('learn-btn', 'Back', () => page(now - 1)), next = button(again.className, 'Next', () => page(now + 1)); bar.append(back, count, next); root.append(...cards); $$('[data-step]', root).find(e => e.parentNode === root && +e.dataset.step === STEPS).before(take); root.append(bar);
let now = 1, stars = [], firsts = [], solved = [];
const order = i => [0, 1, 2].map(k => (k + i * 2 + L.goal.length) % 3); // where the answers stand; the same on every device
const NEXT = ['', 'What is this called?', 'Now decide', 'Next question', 'Next question', 'Last page'];
function ask(i) {
  const q = L.quiz[i], s = cards[i]; let tries = 0; s.innerHTML = `<p class="learn-kicker">Your decision, ${i + 1} of ${L.quiz.length}</p><h3>${q[0]}</h3>`; const say = el('p', 'learn-say'); say.setAttribute('role', 'status');
  for (const k of order(i)) s.append(button('learn-opt', `<i></i><span>${q[1 + k]}</span>`, e => { const b = e.currentTarget; if (solved[i] || b.disabled) return; tries++; $('i', b).textContent = k ? '✗' : '✓'; b.classList.add(k ? 'no' : 'yes'); b.disabled = true; if (k) { say.innerHTML = 'Not this one. Look again.'; return; } solved[i] = true; firsts[i] = tries === 1; $$('.learn-opt', s).forEach(x => { x.disabled = true; }); say.innerHTML = `<b>${tries === 1 ? 'Right.' : 'Yes, this one.'}</b> ${q[4]}`; bars(); say.scrollIntoView({ block: 'nearest' }); }));
  s.append(say);
}
function bars() { const wait = now > 2 && now < STEPS && !solved[now - 3]; next.disabled = wait; next.textContent = wait ? 'Choose an answer' : NEXT[now]; count.textContent = `${now} of ${STEPS}`; back.disabled = now === 1; next.hidden = now === STEPS; bar.hidden = !!reveal.dataset.all; bar.classList.toggle('learn-end', now === STEPS); }
function page(n, focus = true) {
  now = n; const every = !!reveal.dataset.all; $$('[data-step]', root).forEach(e => { e.classList.toggle('learn-off', !every && +e.dataset.step !== n); }); $$('[data-pair]', root).forEach(e => { e.classList.toggle('learn-off', !every && !e.dataset.pair.includes(n)); e.classList.toggle('learn-one', !every && e.children.length > 1 && e.dataset.pair.includes(' ')); });
  if (n === STEPS) { const k = firsts.filter(Boolean).length; $('.learn-score', take).textContent = every ? '' : `Your decisions: ${k} of ${L.quiz.length} right at the first try.`; }
  bars(); reveal.scrollTop = 0; root.scrollTop = 0; scrollTo(0, 0); if (focus) { const h = n > 2 && n < STEPS ? $('h3', cards[n - 3]) : $$('h2, h3, h4', root).find(e => e.offsetParent); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
}
hostSkip(all, () => { reveal.dataset.all = '1'; panel(false); page(1, false); }, { ask: 'Tap again to show all' });
function lesson() {
  delete reveal.dataset.all; firsts = []; solved = []; L.quiz.forEach((q, i) => ask(i)); const s = stars.filter(x => x), low = s.length > 1 ? (s[0] === s[1] ? 0 : s[0] < s[1] ? 1 : 2) : 0;
  rounds.innerHTML = s.length ? stars.map((n, i) => n ? `<span>Round ${i + 1}: <b aria-label="${n} of 3 stars">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</b></span>` : '').join('') + `<span>${s.every(x => x === 3) ? 'Very close to the best path.' : low ? `Round ${low} cost you the most. Compare it with the best path here.` : 'Compare your choices with the best path here.'}</span>` : ''; page(1, false);
}
const count3 = () => { const m = /(\d) of 3/.exec($('#stars')?.getAttribute('aria-label') ?? ''); return m ? +m[1] : 0; };
let was = on(), played = 0;
new MutationObserver(() => {
  const to = on(); if (to === was) return; if (was === 'result') stars[played - 1] = count3(); const from = was; was = to; if (!box.hidden) panel(false); if (at >= 0) endTour();
  if (to === 'start') { played = 0; stars = []; } if (to === 'play') { if (from === 'start') { played = 0; stars = []; } if (from !== 'play') played++; if (from === 'start' && !window.cmNoTour) setTimeout(() => { if (on() === 'play' && at < 0) tour(); }, 450); } if (to === 'reveal') lesson();
}).observe(document.body, { attributes: true, attributeFilter: ['data-on'] });
