// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 50, HOUSES = 4, TIME = [70, 70], PAY = 40; // families in a round, seconds, coins for a finished house
export const YEARS = [[4, 9], [24, 40]], PURSE = [[92, 120], [118, 150]]; // years a family stays, coins they have on the first day
// three choices for each part: price today, coins a year, and every how many years it is bought again
export const PARTS = [
  { id: 'roof', name: 'Roof', of: [['Painted tin', 12, 1.4, 12], ['Clay tiles', 24, 0.6, 30], ['Slate', 40, 0.2, 90]] },
  { id: 'lamps', name: 'Lamps', of: [['Hot and pretty', 3, 2.6, 4], ['Plain tubes', 9, 1.2, 9], ['Cool little lamps', 18, 0.5, 20]] },
  { id: 'walls', name: 'Walls', of: [['Whitewash', 4, 0.3, 3], ['Good paint', 11, 0.3, 8], ['Bare brick', 29, 0.1, 80]] },
  { id: 'pump', name: 'Water pump', of: [['Loud second-hand', 5, 2.1, 6], ['The usual one', 14, 1.1, 12], ['Silent Swedish', 27, 0.4, 25]] },
  { id: 'floor', name: 'Floor', of: [['Printed sheet', 6, 0.5, 6], ['Cement tiles', 17, 0.4, 25], ['Terrazzo', 31, 0.1, 80]] },
];
export const SHAKE = 0.25; // prices differ by up to this much from family to family
export const FOLK = ['The Raos', 'The Mehtas', 'Two aunts', 'A retired pilot', 'Newlyweds', 'The quiet twins', 'Dr Banerjee', 'A tuba player', 'The Fernandes', 'A cat, and staff'];
export const SAY = { ask: 'Choose one of each. The purse pays only for today.', ask2: 'This family will never move out. And the coins of the first day are few.', over: 'Too dear for today by {n}.', done: '{y} years cost {n} coins. The best house: {b}.', idle: 'No house. They live with an uncle.' };
export const ENDS = { 3: ['A house for grandchildren', 'They named a dog after you.'], 2: ['A good house, with sighs', 'The pump sighs the loudest.'], 1: ['The roof is on the lawn', 'Very modern. The family disagrees. Try again.'] };
