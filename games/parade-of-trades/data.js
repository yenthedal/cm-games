// Parade of Trades: all numbers and words. Based on the well-known lean construction exercise (credited in NOTES.md). Draft: not tested with players.
export const GAME_ID = 27;
export const ROUNDS = [
  { days: 14, seconds: 300, shops: ['dig', 'wall', 'pipe', 'plaster', 'paint'], outs: [8, 10, 12] },
  { days: 12, seconds: 240, shops: ['dig', 'wall', 'roof', 'pipe', 'plaster', 'paint'], outs: [3, 6, 9] },
];
export const START = 3, TRAY = 3, TEA = 2, FINISHED = 3, LEFT = 1;
export const DICE = { plain: [1, 2, 3, 4, 5, 6], calm: [3, 3, 3, 4, 4, 4], wild: [0, 1, 1, 6, 6, 7] };
export const CALMER = { plain: 'calm', calm: 'calm', wild: 'calm' };
export const SHOPS = {
  dig: { name: 'Dig', by: 'Moti' }, wall: { name: 'Walls', by: 'Shanta' }, roof: { name: 'Roof', by: 'Big Joseph' }, pipe: { name: 'Pipes', by: 'Drip Singh' }, plaster: { name: 'Plaster', by: 'Smooth Ravi' }, paint: { name: 'Paint', by: 'Dolly' },
};
export const CARDS = {
  steady: { name: 'Steady hand', does: 'Calm dice: only 3s and 4s. It stays.', said: '{n} has stopped racing and started measuring.' },
  tea: { name: 'Strong tea', does: '2 more houses, today only.', said: '{n} can hear colours.' },
  uncle: { name: 'Loud uncle', does: 'Wild dice: 0 to 7. It stays.', said: 'Uncle has arrived. {n} has lost the radio.' },
  tray: { name: 'Full tray', does: '3 more waiting. Once per shop.', said: '{n} has something to do tomorrow, whatever happens.' },
};
export const SAY = {
  start: 'Play one card on a shop, then roll. Every shop passes on what it rolled, if it has enough waiting.',
  out: '{n}’s power is out today. That shop does nothing.', soon: 'Dark clouds. Someone’s power will go tomorrow.',
  empty: '{n} rolled {r} and had only {h}. The rest is lost.', smooth: 'Everyone had enough to do. It almost looked planned.', none: 'No card today.', late: 'Time is up. The dice finish the days alone.',
};
export const ENDS = { 3: ['The parade marched', 'Nobody waited. Nobody knows how to feel about it.'], 2: ['A decent procession', 'With a few gaps, for the photographers.'], 1: ['A parade of one', 'It had spirit. It will have more next time.'] };
