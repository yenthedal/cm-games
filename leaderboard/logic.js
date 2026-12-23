// Scoreboard rules, no screen code.
export function addEntry(list, e) { // the same team in the same game replaces its older score
  return [...list.filter(x => !(x.game === e.game && x.team === e.team)), e];
}
export function rank(list, better) { // best first, ties share a place
  const s = [...list].sort((a, b) => (better === 'low' ? a.score - b.score : b.score - a.score) || a.team.localeCompare(b.team));
  return s.map(e => ({ ...e, place: s.findIndex(x => x.score === e.score) + 1 }));
}
