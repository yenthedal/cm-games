// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 5, SHIFT = 62, COLD = 10, VIEW = 34; // seconds: one meal, how long food stays hot, how far ahead you can see
export const MEALS = [
  { name: 'Breakfast', cooks: 5, load: 0.6, big: 1 }, { name: 'Lunch', cooks: 5, load: 0.72, big: 2 }, { name: 'Dinner', cooks: 5, load: 0.78, big: 2 },
  { name: 'Day two: breakfast', cooks: 5, load: 0.62, big: 2, out: 1 }, { name: 'Day two: lunch', cooks: 5, load: 0.66, big: 2, out: 2 }, { name: 'The wedding dinner', cooks: 6, load: 0.7, big: 3, out: 2 },
];
export const BIG = ['Biryani', 'Paneer', 'Rajma', 'Halwa'], SMALL = ['Puri', 'Dosa', 'Papad', 'Raita', 'Jalebi', 'Chai', 'Pakora', 'Salad', 'Dal'];
export const OUT = ['gone to fetch gas', 'gone to find the salt', 'gone to dance'];
export const SAY = { start: 'Tap an order to cook it.', few: 'Needs {n} cooks. Only {f} free.', out: '{n} cooks {w}!', back: 'Cooks are back.', hot: 'Hot! +{p}', cold: 'Cold. +{p}', late: '{d} missed!', gone: 'Too late to start that one.' };
export const ENDS = { 3: ['The bride asked for seconds', 'Busy all evening, and never a crowd at the stove.'], 2: ['Fed, mostly', 'Some tables ate very late, and one ate only pickle.'], 1: ['The band is hungry', 'Bands play angry songs when hungry. Try again.'] };
