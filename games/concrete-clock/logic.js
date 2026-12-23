// Concrete Clock: rules only, no screen code. Time moves in fixed small steps, so the same calls give the same morning.
import { rng } from '../../shared/random.js';
import { ROUNDS, DRIVE, WOBBLE, BACK, FILL, LIFE, EDGE, TRUCKS, GAP, FLAGS, POINTS, CRACK, WASTE, WARN, STEP, EVENTS } from './data.js';

export function makeMorning(seed, round) {
  const r = rng(seed * 100 + round * 17 + 3), R = ROUNDS[round], ev = (kind, at) => ({ kind, at, to: at + EVENTS[kind].lasts });
  const events = round === 0 ? [ev('wedding', r.int(80, 105)), ev('tea', r.int(178, 198))]
    : r.next() < 0.5 ? [ev('tea', r.int(30, 38)), ev('sun', r.int(52, 60)), ev('wedding', r.int(140, 150))]
      : [ev('wedding', r.int(38, 48)), ev('tea', r.int(100, 110)), ev('sun', r.int(118, 126))];
  return { round, ...R, events, wobble: Array.from({ length: 80 }, () => r.next() * 2 * WOBBLE - WOBBLE) };
}
export const active = (m, kind, t) => m.events.some(e => e.kind === kind && t >= e.at && t < e.to);
export const news = (m, a, b) => m.events.flatMap(e => [['soon', e.at - WARN], ['now', e.at], ['end', e.to]].filter(([, t]) => t > a && t <= b).map(([when]) => ({ kind: e.kind, when })));

export const newRound = m => ({ m, t: 0, calls: 0, lastCall: -99, trucks: [], bays: Array(m.cols * m.rows).fill(null), flags: [], job: null, cracks: [], wasted: 0, idle: 0, log: [], over: false });
export const free = s => TRUCKS - s.trucks.length;
export const canCall = s => !s.over && free(s) > 0 && s.t - s.lastCall >= GAP;
export function call(s) {
  if (!canCall(s)) return s;
  const id = s.calls;
  return { ...s, calls: id + 1, lastCall: s.t, trucks: [...s.trucks, { id, at: 0, age: 0, state: 'road' }], log: [...s.log, { id, called: s.t }] };
}
export function flag(s, bay) {
  if (s.over || s.bays[bay] || s.job?.bay === bay) return s;
  if (s.flags.includes(bay)) return { ...s, flags: s.flags.filter(b => b !== bay) };
  return s.flags.length >= FLAGS ? s : { ...s, flags: [...s.flags, bay] };
}
export const near = (m, i) => { const c = i % m.cols, r = Math.floor(i / m.cols), o = []; if (c) o.push(i - 1); if (c < m.cols - 1) o.push(i + 1); if (r) o.push(i - m.cols); if (r < m.rows - 1) o.push(i + m.cols); return o; };
export const speed = (m, id, t) => (active(m, 'wedding', t) ? 0.5 : 1) / (DRIVE + m.wobble[id % 80]);

// One small step. `happened` lists what the screen should show.
export function step(s) {
  if (s.over) return { s, happened: [] };
  const { m } = s, t = s.t + STEP, heat = active(m, 'sun', t) ? 1.35 : 1, tea = active(m, 'tea', t), happened = [], log = s.log.map(l => l), n = { ...s, t, log, trucks: [], bays: s.bays.map(b => b && { ...b, age: b.age + STEP * heat }) };
  const note = (id, o) => { log[id] = { ...log[id], ...o }; };
  for (const k of s.trucks) {
    const u = { ...k };
    if (u.state === 'road') { u.age += STEP * heat; u.at += STEP * speed(m, u.id, t); if (u.at >= 1) { u.at = 1; u.state = 'gate'; u.since = t; note(u.id, { arrived: t }); happened.push({ type: 'arrive', id: u.id }); } }
    else if (u.state === 'gate') u.age += STEP * heat;
    else if (u.state === 'back') { u.at -= STEP / BACK; if (u.at <= 0) continue; }
    if ((u.state === 'road' || u.state === 'gate') && u.age >= LIFE) { u.state = 'back'; u.hard = true; n.wasted++; note(u.id, { wasted: t }); happened.push({ type: 'waste', id: u.id }); }
    n.trucks.push(u);
  }
  if (n.job && !tea) {
    n.job = { ...n.job, left: n.job.left - STEP };
    if (n.job.left <= 0) {
      n.bays[n.job.bay] = { age: 0, n: n.bays.filter(Boolean).length + 1 }; note(n.job.id, { done: t }); happened.push({ type: 'filled', bay: n.job.bay });
      n.trucks = n.trucks.map(u => u.id === n.job.id ? { ...u, state: 'back' } : u); n.job = null;
    }
  }
  if (!n.job && !tea) {
    const k = n.trucks.filter(u => u.state === 'gate').sort((a, b) => a.since - b.since || a.id - b.id)[0];
    if (k && n.flags.length) {
      const bay = n.flags[0], bad = near(m, bay).filter(b => n.bays[b] && n.bays[b].age > EDGE); n.flags = n.flags.slice(1);
      n.job = { bay, id: k.id, left: FILL }; n.trucks = n.trucks.map(u => u.id === k.id ? { ...u, state: 'fill' } : u); note(k.id, { fill: t, bay }); happened.push({ type: 'fill', bay });
      if (bad.length) { n.cracks = [...n.cracks, ...bad.map(b => [b, bay])]; happened.push({ type: 'crack', bay, with: bad }); }
    } else if (n.calls) n.idle += STEP;
  }
  if (n.bays.every(Boolean) || t >= m.seconds) { n.over = true; happened.push({ type: 'over' }); }
  return { s: n, happened };
}
export function score(s) { const filled = s.bays.filter(Boolean).length; return { filled, cracks: s.cracks.length, wasted: s.wasted, idle: Math.round(s.idle), points: Math.max(0, filled * POINTS - s.cracks.length * CRACK - s.wasted * WASTE) }; }
export const most = m => m.cols * m.rows * POINTS;
export const stars = (points, m) => points >= most(m) * 0.85 ? 3 : points >= most(m) * 0.6 ? 2 : 1;

// Along the short side: each new strip touches the last one while it is still wet.
export const strips = m => Array.from({ length: m.cols * m.rows }, (_, i) => (i % m.rows) * m.cols + Math.floor(i / m.rows));
// Plays a whole round. `want(s)` says whether to call a truck now.
export function play(m, want, order = strips(m)) {
  let s = newRound(m);
  while (!s.over) {
    while (s.flags.length < FLAGS) { const next = order.find(b => !s.bays[b] && s.job?.bay !== b && !s.flags.includes(b)); if (next === undefined) break; s = flag(s, next); }
    if (canCall(s) && s.calls - s.wasted < m.cols * m.rows && want(s)) s = call(s);
    s = step(s).s;
  }
  return s;
}
const arrival = (m, id, from, at = 0) => { let t = from; while (at < 1 && t < 999) { t += STEP; at += STEP * speed(m, id, t); } return t; };
const doneAt = (m, from, left = FILL) => { let t = from; while (left > 0) { t += STEP; if (!active(m, 'tea', t)) left -= STEP; } return t; };
const snake = m => strips(m).map((b, i) => Math.floor(i / m.rows) % 2 ? (m.rows - 1 - i % m.rows) * m.cols + Math.floor(i / m.rows) : b);
const slant = m => strips(m).sort((a, b) => (a % m.cols + Math.floor(a / m.cols)) - (b % m.cols + Math.floor(b / m.cols)) || a - b);
export const onTime = early => s => {
  const { m } = s; let clear = s.job ? doneAt(m, s.t, s.job.left) : s.t;
  for (const k of s.trucks) if (k.state === 'gate' || k.state === 'road') clear = doneAt(m, Math.max(clear, arrival(m, k.id, s.t, k.at)));
  return arrival(m, s.calls, s.t) >= clear - early;
};
// The best path: call each truck so that it arrives just as the crew is free. Tries a few sensible orders and margins.
export function best(m) {
  let top = null;
  for (const order of [strips(m), slant(m), snake(m)]) for (const early of [1, 3, 6]) { const s = play(m, onTime(early), order); if (!top || score(s).points > score(top).points) top = s; if (score(top).points === most(m)) return top; }
  return top;
}
