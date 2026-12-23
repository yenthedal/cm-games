// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 10, TILE = 6, PRICE = 10, RUSH = 30, ROOM_MONEY = 60; // tile length in hand-widths, coins
export const TIMES = [90, 75], CRACK = [0.06, 0.14]; // seconds for each room; chance that a tile cracks
export const ROOMS = [
  { name: 'The verandah', rows: [5, 5], pillar: 0, step: 0 }, { name: 'The kitchen', rows: [6, 6], pillar: 0, step: 1 }, { name: 'Grandfather’s study', rows: [6, 6], pillar: 0, step: 2 },
  { name: 'The puja room', rows: [5, 5], pillar: 1, step: 0 }, { name: 'The dining hall', rows: [6, 6], pillar: 1, step: 1 }, { name: 'The great hall', rows: [6, 6], pillar: 1, step: 2 },
];
export const SAY = {
  first: 'Slide a row, or tap it. Pieces with the same letter come from one tile.', room: 'Slide the rows until you need fewer tiles.', cheap: 'A cheap lot, from a cousin. About 1 tile in 7 cracks.',
  none: 'Not one cracked. {l} tiles left over.', exact: '{c} cracked. You had just enough.', left: '{c} cracked, and {l} left over.', short: '{c} cracked. {s} more came by night bus at triple price.',
};
export const ENDS = { 3: ['Hardly a crumb wasted', 'The mason has kept one of your offcuts as a souvenir.'], 2: ['A decent floor', 'And a decent pile of broken tile behind the house.'], 1: ['A very fine rubbish heap', 'The rubbish heap has better tiles than the house. Try again.'] };
