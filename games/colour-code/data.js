// Numbers and words. Change these to rebalance the game. The street is 100 steps wide and 108 long
export const GAME_ID = 56, STREETS = 3, DIGS = 9, HOLE = 22, STEP = 8; // streets in each round, holes in each street, size of a hole, distance between chalk dots
export const FIRST = 9, EVERY = [5.2, 5.2], LEAD = [10, 15], FADE = [99, 7]; // seconds: first hole, time between holes, warning before a hole, life of the paint (round 2: rain)
export const GOOD = 10; // coins for each line that the digger could see
export const KINDS = [
  { id: 'gas', name: 'gas', can: 'Yellow', hit: 40 }, { id: 'power', name: 'power', can: 'Red', hit: 30 }, { id: 'water', name: 'water', can: 'Blue', hit: 20 }, { id: 'phone', name: 'phone', can: 'Orange', hit: 15 }, { id: 'sewer', name: 'sewer', can: 'Green', hit: 10 },
];
export const HIT = { gas: 'You can smell it. Everybody runs.', power: 'The street lights are off. So is the digger.', water: 'A fountain! Children are delighted.', phone: 'No signal. People talk to each other.', sewer: 'Nobody wants to look into that hole.' };
export const NAMES = ['Mango Lane', 'Station Road', 'Clock Tower Street', 'Old Mill Road', 'Post Office Lane', 'Lake View Street'];
export const SAY = { ask: 'Pick a can and swipe along the chalk dots, first where the digger comes.', rain: 'Rain! Paint lasts only {n} seconds now.', good: 'The digger saw every line. +{c}', bad: '{h} {c}', end: '{g} of {n} lines were marked in time. {c} coins.', idle: 'No paint, no coins.' };
export const ENDS = { 3: ['The street is a painting', 'The digger could read it like a book.'], 2: ['Some modern art', 'A few lines were found with the bucket.'], 1: ['An unplanned fountain', 'The neighbours came to watch. Try again.'] };
