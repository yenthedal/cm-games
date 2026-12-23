// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 49, FLOORS = 5, ROOF = 1, GROUND = 0.6, TIMES = [115, 92]; // floors; weight of the roof; smoke below the ground for each unit of weight; seconds for each house
// weight, hold: how much weight above it can carry, cost, smoke, wet: may be used for the bathroom, stock: how many floors there are
export const STUFF = [
  { id: 'concrete', name: 'Concrete', weight: 6, hold: 30, cost: 4, smoke: 9, wet: 1, stock: 5 }, { id: 'brick', name: 'New brick', weight: 5, hold: 17, cost: 3, smoke: 8, wet: 1, stock: 5 }, { id: 'steel', name: 'New steel', weight: 2, hold: 26, cost: 8, smoke: 10, wet: 1, stock: 5 },
  { id: 'stone', name: 'Local stone', weight: 9, hold: 34, cost: 5, smoke: 3, wet: 1, stock: 2 }, { id: 'mud', name: 'Mud block', weight: 6, hold: 9, cost: 2, smoke: 1, wet: 0, stock: 2 }, { id: 'bamboo', name: 'Bamboo', weight: 2, hold: 8, cost: 5, smoke: 2, wet: 0, stock: 2 },
  { id: 'garden', name: 'Green wall', weight: 4, hold: 12, cost: 6, smoke: 8, wet: 1, stock: 5 }, { id: 'marble', name: 'Far marble', weight: 8, hold: 24, cost: 9, smoke: 7, wet: 1, stock: 5 },
];
export const USED = [{ id: 'oldbrick', name: 'Old bricks', weight: 5, hold: 14, cost: 4, smoke: 1, wet: 1, stock: 1 }, { id: 'oldsteel', name: 'Old rails', weight: 2, hold: 20, cost: 7, smoke: 1, wet: 1, stock: 1 }]; // round 2: these replace brick and marble
export const HOUSES = ['Uncle’s house', 'The schoolmaster’s house', 'Beside the old mill', 'The corner house'];
export const SAY = { ask: 'Tap a floor, then a material.', floor: 'Floor {n}. What should it be made of?', wet: 'The bathroom is wet. No {m} there, it melts or rots.', crush: '{m}: crushed! It holds {h}, and {l} stands on it.', dear: '{n} coins too much.', stock: 'There is no more of it.', less: '{n} less smoke.', more: '{n} more smoke.', same: 'As smoky as before.', ok: 'It stands.', used: 'The old mill was pulled down. Its bricks and rails are for sale, one floor of each.', fall: 'That one would not stand, so the last good house is built.' };
export const ENDS = { 3: ['The washing stays white', 'Strong houses, and the neighbours can see the hills.'], 2: ['A light fog', 'Some of the smoke came from floors nobody looked at.'], 1: ['Where is the house?', 'Somewhere in there, probably. Try again.'] };
