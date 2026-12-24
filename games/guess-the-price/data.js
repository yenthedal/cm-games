// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 9, THINGS = 5, TIME = [48, 40], RISE = 0.05; // things in a round, seconds for each, how much prices rise in a year
export const NETS = [{ id: 'small', name: 'Tight', w: 0.06, pay: 100 }, { id: 'mid', name: 'Medium', w: 0.14, pay: 70 }, { id: 'big', name: 'Wide', w: 0.3, pay: 50 }];
export const MOODS = [{ name: 'calm', s: 0.025 }, { name: 'lively', s: 0.075 }, { name: 'dramatic', s: 0.16 }]; // how much prices of the same thing wobble
// size: from, to. base: price of size 1. power: twice the size is less than twice the price
export const KINDS = [
  { id: 'wheel', name: 'Giant wheel', unit: 'm', a: 10, b: 60, base: 52, power: 0.65 }, { id: 'train', name: 'Toy train', unit: 'seats', a: 10, b: 60, base: 44, power: 0.62 }, { id: 'tent', name: 'Magic tent', unit: 'chairs', a: 40, b: 240, base: 13, power: 0.68 }, { id: 'horse', name: 'Carousel', unit: 'horses', a: 6, b: 36, base: 58, power: 0.66 }, { id: 'stage', name: 'Puppet stage', unit: 'm', a: 3, b: 18, base: 92, power: 0.6 }, { id: 'maze', name: 'Mirror maze', unit: 'mirrors', a: 20, b: 120, base: 24, power: 0.64 },
  { id: 'elephant', name: 'Wooden elephant', unit: 'm', a: 2, b: 12, base: 118, power: 0.7 }, { id: 'pot', name: 'Tea pot', unit: 'cups', a: 50, b: 300, base: 9, power: 0.66 }, { id: 'kite', name: 'Festival kite', unit: 'm', a: 3, b: 18, base: 74, power: 0.68 }, { id: 'gate', name: 'Light gate', unit: 'bulbs', a: 100, b: 600, base: 7, power: 0.64 },
];
export const SAY = { ask: 'Drag the net to today’s price. Then choose how wide it is.', ask2: 'Careful: old prices, and bigger things.', hit: 'It costs {p}. In the net! +{c}', near: 'It costs {p}. {d} coins outside the net.', idle: 'It costs {p}. Nobody threw a net.' };
export const ENDS = { 3: ['The fair wants to hire you', 'You smell a price from two streets away.'], 2: ['A good nose', 'Some prices ran away under the net.'], 1: ['The price was a surprise', 'To the whole fair. Try again.'] };
