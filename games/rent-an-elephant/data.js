// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 13, SEASONS = 3, WEEKS = 10, HALF = 5, TIME = [85, 75], TIME2 = 25; // seasons in a round, weeks, first half, seconds, seconds for the second look
export const PROFIT = 100; // the pay is the best possible cost, plus this
// price: coins to buy, minus what the market gives back. food: each week, busy or not. rent: each week, only when needed
export const KINDS = [{ id: 'elephant', name: 'Elephant', price: [48, 66], food: [4, 6], rent: [15, 20] }, { id: 'camel', name: 'Camel', price: [22, 34], food: [2, 3], rent: [7, 11] }, { id: 'horse', name: 'Horse', price: [16, 30], food: [3, 4], rent: [8, 12] }, { id: 'band', name: 'Brass band', price: [30, 44], food: [5, 7], rent: [13, 18] }];
export const CHANCE = [3, 4, 6]; // round 2: the second half comes so many times in 10
export const CLIENTS = ['A wedding season', 'The Raja’s birthday', 'A film about a Raja', 'The mango festival', 'Elections', 'A very long wedding'];
export const SAY = { ask: 'How many will you own? You rent the rest.', ask2: 'New: the last 5 weeks may be cancelled.', yes: 'The last 5 weeks come! Buy more, or go on renting?', no: 'Cancelled. The elephants are still hungry.', end: 'It cost {n}. The best plan: {b}.', luck: 'It cost {n}. Without luck, the best plan costs {b}.', idle: 'Nobody booked anything. The groom walked.' };
export const ENDS = { 3: ['Elephants salute you', 'All with one leg up.'], 2: ['A fine procession', 'One camel had a long holiday.'], 1: ['You own many elephants', 'They like you. The bank does not. Try again.'] };
