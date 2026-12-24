// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 16, BOATS = 3, WEEKS = 8, TIME = [30, 24]; // boats, repairs in each round (the boats sail one week before the first repair), seconds for each week
export const PLAN = 10; // stretches of river that every boat should cover each week, with one sack of coal for each stretch
export const SLOW = [2, 3, 4], LEAK = [3, 5, 7]; // three sizes of trouble: stretches lost each week, and coal burnt too much each week
export const LATE = 5, COAL = 3; // coins for each stretch missing at the end, and for each sack of coal too much
export const NAMES = [['Sundari', 'Old Uncle', 'Maina'], ['Lotus', 'Captain Junior', 'Bijli']];
export const SAY = { ask: 'One repair a week. Which boat, and what?', engine: '{b}: engine repaired. It keeps the plan again.', boiler: '{b}: boiler repaired. It burns normal coal again.', none: '{b}: nothing was wrong there. The mechanic had tea.', rest: 'The mechanic slept all week.', late: 'Too slow. The mechanic went fishing.', fresh: 'Something new is rattling on one of the boats.' };
export const LOUD = ['We burnt less than the plan! Splendid!', 'Everything is under control. Look at my hat.', 'My boat needs the mechanic. It always does.', 'Coal is high. Somebody must be working hard!', 'We are saving so much coal. Medals, please.', 'My brother-in-law says the engine is fine.', 'The other boats look very sad today.', 'We are only late because the river is long.'];
export const ENDS = { 3: ['The mechanic is a legend', 'You repaired what the gauges said, not the loudest boat.'], 2: ['Still floating', 'One trouble stayed on board too long.'], 1: ['A long swim home', 'The captains blame the river. Try again.'] };
