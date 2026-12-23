// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 17, GOLD = 80, FLEE = 6, GRUDGE = 2, MARGIN = 1, COUNT = [8, 8]; // gold each round; cost when somebody runs away; fee rise after a burn (round 2)
export const TIMES = [34, 26]; // seconds for each potato
export const WHO = [
  { id: 'king', name: 'You', role: 'the one who pays' }, { id: 'builder', name: 'Builder', role: 'raises walls', purse: 15 }, { id: 'digger', name: 'Digger', role: 'knows the ground', purse: 9 }, { id: 'merchant', name: 'Merchant', role: 'buys and sells', purse: 18 },
];
// who: who has cool hands for this trouble (null means nobody)
export const TROUBLES = [
  { who: 2, t: 'Rock under the east wing' }, { who: 2, t: 'Water in the well shaft' }, { who: 2, t: 'An old tunnel nobody drew' }, { who: 1, t: 'A wall that leans' }, { who: 1, t: 'A roof that may drip' }, { who: 1, t: 'Masons who sleep late' },
  { who: 3, t: 'The price of teak' }, { who: 3, t: 'Marble stuck at the port' }, { who: 3, t: 'A cart of missing nails' }, { who: 0, t: 'The queen wants a bigger door' }, { who: 0, t: 'The site gate is still locked' }, { who: 0, t: 'A drawing not yet decided' }, { who: null, t: 'A very big storm' }, { who: null, t: 'Elephants on the road' },
];
export const SAY = { ask: 'Who should hold it? Tap a puppet.', cool: ['It cools down. Everybody breathes.', 'Only warm. Somebody eats it.', 'A small sizzle, and nothing.'], pop: 'POP! {w} pays {n}.', flee: '{w} is out of gold and runs away! You pay the other {n}, and {f} to calm everybody down.', me: 'POP! It was in your hands. You pay {n}.', talk: 'They remember now. Burn somebody, and they ask for more next time.', late: 'Nobody took it, so it stays with you.' };
export const ENDS = { 3: ['Cool hands all round', 'The potatoes found the right hands. The rest was luck.'], 2: ['A few burnt fingers', 'The palace stands. Some friendships are smoking.'], 1: ['Everybody has run away', 'The palace has a splendid view of people leaving. Try again.'] };
