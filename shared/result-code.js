// Result code: GAME-TEAM-SEED-SCORE-CHECK, for example 04-CHAI-1-226-K. A minus score is written N12.
// The check character is ISO 7064 MOD 37,36. It catches every single wrong character and nearly all swaps.
const AL = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const cleanTeam = s => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10) || 'TEAM';

export function checkChar(text) {
  let p = 36;
  for (const ch of text) {
    const v = AL.indexOf(ch);
    if (v < 0) continue;
    p = (p + v) % 36 || 36;
    p = (p * 2) % 37;
  }
  return AL[(37 - p) % 36];
}

export function makeCode({ game, team, seed, score }) {
  const s = Math.round(score);
  const body = [String(game).padStart(2, '0'), cleanTeam(team), Math.round(seed), s < 0 ? `N${-s}` : s].join('-');
  return `${body}-${checkChar(body)}`;
}

export function readCode(text) {
  const parts = String(text ?? '').toUpperCase().trim().split(/[\s\-–—−]+/).filter(Boolean);
  if (parts.length !== 5) return { ok: false, why: 'A code has 5 parts, like 04-CHAI-1-226-K.' };
  const [game, team, seed, score, check] = parts;
  if (!/^\d{2}$/.test(game) || !/^[A-Z0-9]{1,10}$/.test(team) || !/^\d{1,6}$/.test(seed) || !/^N?\d{1,7}$/.test(score))
    return { ok: false, why: 'One part does not look right. Check it again.' };
  // The last character may be read as O or 0, I or 1. Either is fine.
  const same = c => c.replace('O', '0').replace('I', '1');
  if (same(checkChar(parts.slice(0, 4).join('-'))) !== same(check)) return { ok: false, why: 'One character is wrong. Read it out again.' };
  return { ok: true, game: Number(game), team, seed: Number(seed), score: Number(score.replace('N', '-')) };
}
