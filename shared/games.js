// Every finished game. The hub and the leaderboard both read this list.
export const GAMES = [
  { id: 4, slug: 'opening-night', name: 'Opening Night', line: 'Get a café open before the money runs out.', mode: 'Solo or team', team: true, solo: true, topic: 'Time and money', minutes: 13, better: 'low', show: s => `₹${s}k spent` },
];
export const gameById = id => GAMES.find(g => g.id === id);
