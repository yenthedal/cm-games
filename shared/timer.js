// Countdown that uses the clock, so it stays right when the tab sleeps. No screen code.
export function createTimer({ seconds, onTick = () => {}, onEnd = () => {}, now = () => Date.now() }) {
  let left = seconds * 1000, endAt = 0, id = null;
  const remaining = () => Math.max(0, id === null ? left : endAt - now());
  const step = () => {
    const ms = remaining();
    onTick(Math.ceil(ms / 1000));
    if (ms <= 0) { stop(); onEnd(); }
  };
  const start = () => { if (id === null && left > 0) { endAt = now() + left; id = setInterval(step, 250); onTick(Math.ceil(left / 1000)); } };
  const stop = () => { if (id !== null) { left = remaining(); clearInterval(id); id = null; } };
  return { start, stop, step, remaining: () => Math.ceil(remaining() / 1000), set: s => { stop(); left = s * 1000; }, running: () => id !== null };
}
export const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
