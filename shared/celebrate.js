// Falling and flying bits on a canvas. The game supplies the drawing, so each one celebrates with its own pieces.
import { calm } from './shell.js';
export function burst({ host = document.body, count = 80, ms = 4000, make, draw, gravity = 420, drag = 0.6 }) {
  if (calm()) return () => {};
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
  const r = host.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1);
  c.width = r.width * k; c.height = r.height * k; g.scale(k, k); host.append(c);
  const bits = Array.from({ length: count }, (_, i) => ({ x: r.width / 2, y: 0, vx: 0, vy: 0, a: Math.random() * 6, va: (Math.random() - 0.5) * 8, wait: 0, ...make(i, r.width, r.height) }));
  let last = performance.now(), dead = false; const t0 = last;
  const stop = () => { dead = true; c.remove(); };
  const step = t => {
    if (dead) return;
    const dt = Math.min(0.04, (t - last) / 1000), age = (t - t0) / 1000; last = t;
    g.clearRect(0, 0, r.width, r.height);
    c.style.opacity = Math.min(1, (ms / 1000 - age) * 2);
    for (const b of bits) {
      if (age < b.wait) continue;
      b.vy += gravity * dt; b.vx *= 1 - drag * dt; b.vy *= 1 - drag * dt;
      b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
      g.save(); g.translate(b.x, b.y); g.rotate(b.a); draw(g, b, age - b.wait); g.restore();
    }
    if (t - t0 < ms) requestAnimationFrame(step); else stop();
  };
  requestAnimationFrame(step);
  return stop;
}
