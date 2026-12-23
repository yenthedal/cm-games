// Every finished game. The hub and the leaderboard both read this list.
export const GAMES = [
  { id: 4, slug: 'opening-night', name: 'Opening Night', line: 'Get a café open before the money runs out.', mode: 'Solo or team', team: true, solo: true, topic: 'Time and money', minutes: 13, better: 'low', show: s => `₹${s}k spent` },
  { id: 2, slug: 'domino-city', name: 'Domino City', line: 'Guard a clockwork town from a crow with a spanner.', mode: 'Solo or team', team: true, solo: true, topic: 'Time and money', minutes: 13, better: 'high', show: s => `${s} coins kept` },
];
export const gameById = id => GAMES.find(g => g.id === id);
