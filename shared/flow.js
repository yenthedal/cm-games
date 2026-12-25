// The order of every game: start, two rounds (or game.rounds), a result after each, then the reveal. No look of its own.
import { $, $$, go, pause, buzz, countUp, hostSkip, load, save } from './shell.js';
import { createTimer, mmss } from './timer.js';
import { muteButton } from './sound.js';
import { mountCode } from './reveal.js';

// game: { id, prepare(seed), play(round), partial(), reveal(tries) -> score, star(on), speaker(muted), party(stars), sounds, next, end }
export function flow(game) {
  const F = { team: '', seed: 1, round: 0, tries: [], run: 0 };
  const lastRound = () => F.round >= (game.rounds ?? 2) - 1; let ended = () => {}, last = -1, started = false;
  const clock = $('#time'), S = game.sounds;
  const timer = createTimer({ seconds: 1, onTick(t) { clock.textContent = mmss(t); clock.classList.toggle('last', t <= 10); if (t <= 5 && t > 0 && t !== last) S.tick(); last = t; }, onEnd() { ended(); } });
  F.timer = timer;
  F.clock = (seconds, onEnd) => { ended = onEnd; timer.set(seconds); timer.start(); };
  // A new number each time the scene changes, so that old animations know they are out of date.
  F.turn = () => ++F.run; F.on = id => id === F.run;
  F.wait = async (ms, opt) => { const id = F.run; await pause(ms, opt); return id === F.run; };
  const start = r => { F.turn(); F.round = r; go('play'); game.play(r); };
  F.result = async ({ stars, score, from = 0, title, line, show = String, ...rest }) => {
    const id = F.turn(); timer.stop(); F.tries[F.round] = { stars, score, ...rest }; go('result');
    $('#rtitle').textContent = title; $('#rline').textContent = line; countUp($('#rsum'), score, { from, show });
    const on = $('#on'); on.textContent = lastRound() ? game.end : game.next; on.onclick = () => { S.tap(); lastRound() ? reveal() : start(1); };
    const row = $('#stars'); row.setAttribute('role', 'img'); row.setAttribute('aria-label', `${stars} of 3 stars`); row.innerHTML = [0, 1, 2].map(() => `<i>${game.star(false)}</i>`).join('');
    if (stars > 1) game.party(stars, $('#party')); S.win(stars);
    for (let i = 0; i < stars; i++) { await pause(360, { skip: false }); if (!F.on(id)) return; const el = $$('i', row)[i]; el.innerHTML = game.star(true, i); el.className = 'in'; S.star(i); buzz(20); }
  };
  const reveal = () => { F.turn(); timer.stop(); go('reveal'); const score = game.reveal(F.tries); mountCode($('#code'), { game: game.id, team: F.team, seed: F.seed, score }); };
  $('#begin').addEventListener('submit', e => {
    e.preventDefault(); F.team = ($('#team').value.trim() || 'TEAM').toUpperCase(); F.seed = Math.min(99, Math.max(1, parseInt($('#seed').value, 10) || 1));
    save('cm-team', F.team); F.tries = []; started = true; S.start(); game.prepare(F.seed); start(0);
  });
  $('#team').value = load('cm-team') ?? '';
  $('#again').addEventListener('click', () => { F.turn(); go('start'); });
  hostSkip($('#host'), () => { if (!started) return; if (document.body.dataset.on === 'play') { const t = game.partial?.(); if (t) F.tries[F.round] = t; } reveal(); });
  muteButton($('#mute'), game.speaker);
  return F;
}
