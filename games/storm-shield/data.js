// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 24, NIGHTS = 6, PLANKS = 6, TIMES = [42, 34], PURSE = 250; // planks each night; seconds for each night; coins for each round
// base: usual damage in coins. planks: how many it takes to cover
export const PLACES = [
  { id: 'temple', name: 'Temple', base: 24, planks: 3 }, { id: 'school', name: 'School', base: 14, planks: 2 }, { id: 'market', name: 'Market', base: 10, planks: 2 },
  { id: 'dam', name: 'Dam', base: 12, planks: 3 }, { id: 'cinema', name: 'Cinema', base: 18, planks: 3 }, { id: 'boats', name: 'Boats', base: 8, planks: 1 },
  { id: 'goats', name: 'Goat shed', base: 3, planks: 1 }, { id: 'bridge', name: 'Bridge', base: 16, planks: 2 }, { id: 'tea', name: 'Tea stall', base: 5, planks: 1 },
];
export const FLOOD = ['bridge', 'market']; // round 2: when the dam breaks, these are hit too
export const SAY = { ask: 'Cover what you can. Then let it come.', full: 'Not enough planks for that one.', hit: 'Hit: {h}. You lose {n} coins.', none: 'The storm missed everything. Suspicious.', kept: 'Covered in time: {k}.', flood: 'The dam broke, and the water took more with it.', twist: 'Look at the new arrows. If the dam breaks, the water hits the bridge and the market, planks or not.' };
export const ENDS = { 3: ['The town sleeps dry', 'You covered the right things, night after night.'], 2: ['A little damp', 'Some planks stood guard where little could happen.'], 1: ['The goats are fine', 'Everything else is wet. The clouds invite you back.'] };
