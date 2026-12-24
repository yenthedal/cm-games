// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 8, VILLAGES = 2, WEEKS = 14, HOUSES = 3;
export const TIME = [140, 115], COVER = 20, EARLY = 6, REST = 0; // seconds for a village, price of the big cloth, coins for each week a family moves in early
export const PAY = [70, 80, 90, 100, 110]; // coins for a finished house
export const STEP = { wall: 'walls', roof: 'roof', inside: 'inside work' };
export const FAMILY = [['Potters', 'pot'], ['Drummers', 'drum'], ['Goat keepers', 'goat'], ['Fishers', 'fish'], ['Bee keepers', 'bee'], ['Weavers', 'loom']];
export const SAY = {
  ask: 'Tap a house. The crew works there for one week.', ask2: 'New village. The rain has other plans here.', wall: 'The walls grow.', roof: 'The roof is on. Let it rain.', inside: 'Dry work inside.', done: 'The {f} move in! +{c}', wet: 'Too wet to build outside. The crew drinks tea.', melt: 'Rain on open walls. Mud goes back to being mud.', cloth: 'The big cloth is ready for this week.', rest: 'A week of tea.', late: 'The {f} have moved in already.', end: '{n} of 3 families have a home. {c} coins.',
};
export const ENDS = { 3: ['The village is dancing', 'Everyone is dry, and so is the drum.'], 2: ['Most of the village dances', 'Somebody is dancing in a puddle.'], 1: ['The frogs moved in', 'They pay no rent, but they sing. Try again.'] };
