// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 38, POTS = 10, STAGES = 4, TIME = [22, 18]; // pots in each round, stages for every pot, seconds for each pot
export const LOOK = 3; // coins for one careful look
export const FIX = [3, 6, 11, 18]; // coins to repair one flaw that is found at this stage
export const SALE = 40, BACK = 42; // coins for a good pot; coins to pay a customer for each flaw that leaves the workshop
export const NAMES = ['Clay', 'Paint', 'Glaze', 'Fire'];
export const TEAM = [['Meera', 'Old Hari', 'Zoya', 'Bablu'], ['Meera', 'A cousin', 'Zoya', 'Bablu']];
export const RISK = [[5, 20, 10, 35], [10, 45, 5, 20]]; // flaws in 100 pots, made at each stage. Round 2: Hari is on holiday
export const SAY = { ask: 'Where will you look at this pot?', none: 'No looks. The pot goes out as it is.', found: 'found here, repaired for {c}', clean: 'nothing wrong', out: '{n} left the shop with the pot. The customer wants {c} back.', good: 'A good pot. It earned {c}.', bad: 'This pot earned {c}.', late: 'Nobody decided, so the pot stayed on the shelf.', cousin: 'Hari is on holiday. His cousin paints. The cousin is very confident.' };
export const ENDS = { 3: ['Cracks fear you', 'You looked where flaws are made, and soon enough.'], 2: ['Mostly whole', 'Some looks were too late, or not needed.'], 1: ['A pile of blue', 'Broken pots make fine paths. Try again.'] };
