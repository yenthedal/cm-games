// Sound player only. Each game writes its own sounds with these small parts.
import { load, save } from './shell.js';
let ctx, out, muted = load('cm-muted') === '1', noiseBuf;
const watchers = new Set();

export function unlock() {
  if (!ctx) {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return;
    try {
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      out = ctx.createGain();
      out.gain.value = muted ? 0 : 0.8;
      out.connect(comp).connect(ctx.destination);
    } catch { ctx = null; return; }
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
}
if (globalThis.addEventListener) for (const e of ['pointerdown', 'keydown']) addEventListener(e, unlock, { capture: true });

export const isMuted = () => muted;
export function setMuted(m) {
  muted = m; save('cm-muted', m ? '1' : '0');
  if (ctx) out.gain.setTargetAtTime(m ? 0 : 0.8, ctx.currentTime, 0.02);
  watchers.forEach(f => f(m));
}
// Turns any element into the mute button. `draw(muted)` lets each game draw its own picture.
export function muteButton(el, draw) {
  const show = m => { el.setAttribute('aria-pressed', m); el.setAttribute('aria-label', m ? 'Sound is off. Turn on' : 'Sound is on. Turn off'); el.innerHTML = draw(m); };
  show(muted); watchers.add(show);
  el.addEventListener('click', () => setMuted(!muted));
}

const ready = () => ctx && !muted && ctx.state !== 'closed';
function env(g, t, { a = 0.005, d = 0.2, v = 0.3, hold = 0 }) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(v, 0.0002), t + a);
  if (hold) g.gain.setValueAtTime(v, t + a + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + d);
  return t + a + hold + d + 0.03;
}
function chain(src, t, o) {
  const g = ctx.createGain(), end = env(g, t, o);
  let node = src;
  if (o.filter) {
    const f = ctx.createBiquadFilter();
    f.type = o.filter; f.frequency.setValueAtTime(o.ff ?? 1000, t); f.Q.value = o.q ?? 1;
    if (o.ffTo) f.frequency.exponentialRampToValueAtTime(o.ffTo, end);
    node = node.connect(f);
  }
  node.connect(g).connect(out);
  src.start(t); src.stop(end);
}
// One note. f = pitch, to = slide to this pitch, type = wave, a/d/hold = shape in seconds, v = loudness, at = delay
export function tone(f, o = {}) {
  if (!ready()) return;
  const t = ctx.currentTime + (o.at ?? 0), s = ctx.createOscillator();
  s.type = o.type ?? 'sine'; s.frequency.setValueAtTime(f, t);
  if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + (o.a ?? 0.005) + (o.hold ?? 0) + (o.d ?? 0.2));
  if (o.vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = o.vib; lg.gain.value = f * (o.vibBy ?? 0.02); l.connect(lg).connect(s.frequency); l.start(t); l.stop(t + 5); }
  chain(s, t, o);
}
// Filtered noise: taps, brushes, crowds, wind
export function noise(o = {}) {
  if (!ready()) return;
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  chain(s, ctx.currentTime + (o.at ?? 0), { filter: 'bandpass', ...o });
}
// Notes in a row: [[pitch, startBeat], ...]
export const tune = (notes, beat, o = {}) => notes.forEach(([f, b]) => tone(f, { ...o, at: (o.at ?? 0) + b * beat }));
export const hz = n => 440 * 2 ** ((n - 69) / 12); // piano key number to pitch
