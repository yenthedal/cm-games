// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 38, POTS = 10, STAGES = 4, TIME = [23, 20]; // pots in each round, stages for every pot, seconds for each pot
export const LOOK = 5, FIX = [2, 11, 24, 38], BACK = 48, SALE = 40; // coins for one careful look; to repair a flaw found 0, 1, 2 or 3 stages after it was made; to pay for a flaw that leaves the shop; for a pot
export const RECORDS = [0, 1, 1, 2, 3, 5, 8]; // flaws in the last 20 pots of a worker
export const NAMES = ['Clay', 'Paint', 'Glaze', 'Fire'];
export const CREW = [['Meera', 'Old Hari', 'Bablu'], ['Zoya', 'Cousin Pinku', 'Rukmini'], ['Sultan', 'Leela', 'Mr Gupta'], ['Kamla', 'Big Raju', 'The new boy']];
export const FLAW = ['a crack', 'a missing petal', 'a bubble', 'a burnt spot'];
export const SAY = { ask: 'Look now, or carry on?', thick: 'New glaze, very thick. After Glaze, nobody sees clay and paint any more.', clean: 'You look closely. Nothing wrong.', found: 'You find {f}. Repair: {c}.', next: 'On it goes.', good: 'A good pot. It brings {c}.', bad: '{f} left the shop. The customer is loud. This pot brings {c}.', late: 'Nobody decided. The pot stays on the shelf.' };
export const ENDS = { 3: ['Cracks fear you', 'You looked where flaws are made, and soon enough.'], 2: ['Mostly whole', 'Some looks came too late, or were not needed.'], 1: ['A pile of blue', 'Broken pots make fine paths. Try again.'] };
