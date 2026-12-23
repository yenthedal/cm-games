// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 14, TIMES = [75, 60], PURSE = 60; // seconds for each trip; coins at the start of each trip
export const CARDS = { calm: { name: 'Clear road', cost: 0 }, goat: { name: 'Goats', cost: 5 }, tyre: { name: 'Flat tyre', cost: 10 }, fire: { name: 'Engine on fire', cost: 20 } };
export const KINDS = Object.keys(CARDS);
// kind: 'stay' is a trip where bad luck comes early and going on is still right; 'leave' is one where stopping halfway is right
export const TRIPS = [
  { to: 'Cousin’s wedding', what: 'a fat envelope', kind: 'easy' }, { to: 'The mango fair', what: 'first prize', kind: 'stay' }, { to: 'Uncle’s hotel', what: 'an old debt', kind: 'leave', call: true }, { to: 'The hill temple', what: 'the sweets contract', kind: 'leave', call: true },
  { to: 'The film shoot', what: 'your fee as a tree', kind: 'stay', call: true }, { to: 'The kite festival', what: 'the big trophy', kind: 'leave', call: true }, { to: 'A house auction', what: 'a cheap piano', kind: 'stay', call: true }, { to: 'The lost umbrella', what: 'a reward', kind: 'leave', call: true },
];
export const BAIT = ['“You have spent {s} already! Only a coward stops now.”', '“{s} coins, my friend. You cannot waste that.”', '“Think of the {s} you put in!”', '“After {s} coins, the car deserves it.”'];
export const SAY = { start: 'The mechanic waves. “She will fly up the hill!”', calm: 'A clear road. The car hums an old tune.', goat: 'Goats! They wanted your lunch, and got it.', tyre: 'Bang. A flat tyre, and a very wise mechanic.', fire: 'Smoke. Then flames. Then a bill.', down: 'The phone rings. {g} is now worth only {v}.', up: 'The phone rings. {g} is now worth {v}!', there: 'You made it! {g}: {v} coins.', bus: 'Sold for {v}. The bus smells of oranges.' };
export const ENDS = { 3: ['A cool head', 'You looked up the road and not into your purse.'], 2: ['Warm, but steady', 'Now and then the mechanic’s speeches worked.'], 1: ['The mechanic’s favourite', 'The mechanic is naming a new garage after you. Try again.'] };
