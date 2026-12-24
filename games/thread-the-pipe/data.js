// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 58, STREETS = 4, TIME = [65, 75], W = 21, H = 13; // streets in a round, seconds, squares across and down (row 0 is the road)
export const PAY = 130, BEND = 4, CLOSE = 10; // coins for a street, for each bend, for each square too close to a thing
export const BAND = [2, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5]; // coins for one square in each row
// things under the road: squares wide and high, and the rows where they can be
export const THINGS = { cable: { w: 1, h: 1, at: [2, 9], name: 'a cable' }, tube: { w: 2, h: 2, at: [2, 9], name: 'a big tube' }, bone: { w: 3, h: 1, at: [4, 10], name: 'a very old bone' }, well: { w: 2, h: 5, at: [0, 0], name: 'a well' }, cellar: { w: 3, h: 4, at: [0, 0], name: 'a cellar' }, roots: { w: 3, h: 2, at: [1, 1], name: 'some roots' }, rock: { w: 3, h: 3, at: [6, 9], name: 'a rock' } };
export const SAY = { ask: 'Pull the snake to the tap.', ask2: 'New: water is lazy. This snake can never go up.', hit: 'Bonk. That is {t}.', close: 'Too close to {t}. −10', up: 'Water does not climb.', wall: 'There is no more street.', self: 'It will not cross itself.', done: 'Water! {c} coins. Best: {b}.', late: 'Not finished. The tap stays dry.' };
export const ENDS = { 3: ['New high score', 'The tap sings.'], 2: ['The water arrives', 'It took the scenic route.'], 1: ['Game over? Never', 'Somebody hit a well. Try again.'] };
