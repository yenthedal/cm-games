// Small helpers every game needs: storage, screens, skippable waits, vibration, host menu.
export const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
export const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* the game works without storage */ } };
export const $ = (q, el = document) => el.querySelector(q);
export const $$ = (q, el = document) => [...el.querySelectorAll(q)];
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const buzz = p => { try { if (!calm()) navigator.vibrate?.(p); } catch { /* not supported */ } };

// Shows one [data-screen] and hides the rest.
export function go(name) {
  $$('[data-screen]').forEach(s => { s.hidden = s.dataset.screen !== name; });
  document.body.dataset.on = name;
  scrollTo(0, 0);
  const h = $(`[data-screen="${name}"] [data-focus]`);
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

// Waits, but a tap or key ends it early. With "reduce motion" the wait is short.
export function pause(ms, { skip = true } = {}) {
  return new Promise(done => {
    const from = performance.now();
    const end = () => { clearTimeout(id); removeEventListener('pointerdown', tap, true); removeEventListener('keydown', tap, true); done(); };
    const tap = () => { if (skip && performance.now() - from > 60) end(); };
    const id = setTimeout(end, calm() ? Math.min(ms, 350) : ms);
    addEventListener('pointerdown', tap, true); addEventListener('keydown', tap, true);
  });
}

// Counts a number up in an element.
export function countUp(el, to, { from = 0, ms = 900, show = String } = {}) {
  if (calm()) { el.textContent = show(to); return; }
  const t0 = performance.now();
  const step = t => {
    const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3;
    el.textContent = show(Math.round(from + (to - from) * e));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// The host can jump to the ending at any time. The first tap asks, the second does it.
export function hostSkip(el, onSkip, { ask = 'Tap again to skip to the end', idle = el.innerHTML } = {}) {
  let id = null;
  el.addEventListener('click', () => {
    if (id) { clearTimeout(id); id = null; el.innerHTML = idle; el.classList.remove('asking'); onSkip(); return; }
    el.textContent = ask; el.classList.add('asking');
    id = setTimeout(() => { id = null; el.innerHTML = idle; el.classList.remove('asking'); }, 3500);
  });
}
