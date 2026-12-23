// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 28, W = 6, H = 8, TIMES = [135, 110], MOVE = 40, SMOKE = 80; // plot size in squares; seconds for each yard; steps for moving a box; steps lost when fuel is too near the kitchen
export const APART = 3; // squares between fuel and kitchen
export const BOXES = [
  { id: 'steel', name: 'Steel' }, { id: 'sand', name: 'Sand' }, { id: 'cement', name: 'Cement' }, { id: 'mixer', name: 'Mixer' }, { id: 'kitchen', name: 'Kitchen' }, { id: 'office', name: 'Office' }, { id: 'fuel', name: 'Fuel' },
];
export const FIXED = { gate: 'Gate', lift: 'Lift' };
// Trips each day [from, to, least, most]. The second list is for later, when the walls are up and the work changes.
export const TRIPS = [
  [['steel', 'lift', 7, 12], ['steel', 'gate', 2, 5], ['sand', 'mixer', 6, 11], ['cement', 'mixer', 4, 8], ['mixer', 'lift', 6, 12], ['kitchen', 'lift', 3, 7], ['office', 'gate', 3, 8], ['sand', 'gate', 1, 4], ['fuel', 'mixer', 2, 4]],
  [['cement', 'lift', 6, 11], ['cement', 'gate', 3, 6], ['kitchen', 'lift', 6, 11], ['office', 'lift', 5, 10], ['office', 'gate', 2, 5], ['steel', 'gate', 1, 3], ['sand', 'mixer', 1, 3], ['fuel', 'office', 1, 3]],
];
export const YARDS = ['A corner plot', 'A thin plot', 'Behind the cinema', 'The same yard, a month later'];
export const SAY = { ask: 'Tap two spots to swap, or drag a box.', pick: '{b}. Where to?', near: 'Smoke! Fuel is too close to the kitchen: 80 extra steps.', better: '{n} steps fewer.', worse: '{n} steps more.', same: 'The same walk, with a new view.', later: 'The walls are up, so the work has changed. Moving a box now costs 40 steps.', blocked: 'A wedding tent has taken one spot.' };
export const ENDS = { 3: ['Nobody has sore feet', 'Short walks, where the walks are many.'], 2: ['Tired, but home by six', 'A few boxes are still on the wrong side of town.'], 1: ['The tea has gone cold on the way', 'Everybody is very fit now. Try again.'] };
