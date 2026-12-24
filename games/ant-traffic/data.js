// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 32, TURNS = 10, TIME = [20, 21], MAX = 7, FULL = 9, CROWD = 5; // turns in a round, seconds, most leaves you can call, most in one chamber, above this ants climb over each other
export const LEAF = 4, WAIT = 1, STONE = 0.25, LONG = 3; // coins for a leaf in the garden, cost of each leaf that did not move, chance of a stone, turns it lies there
export const ROOMS = ['Gate', 'Bend', 'Kitchen'];
export const SAY = { ask: 'How many leaves should come in?', ask2: 'New: stones fall. Behind a stone only 1 leaf passes.', smooth: 'Everybody walks. Nobody says sorry.', ok: 'A little pushing at the {r}.', jam: 'The {r} is full. An ant sits on an ant.', dry: 'The queen looks at an empty table.', warn: 'Sand is falling in the {r}. A stone comes next.', stone: 'A stone in the {r}: 1 leaf at a time, {n} more {t}.', idle: 'You called nobody. The queen eats a chair.' };
export const ENDS = { 3: ['The queen has eaten well', 'She says nothing. That is high praise.'], 2: ['Nobody was trampled much', 'A few leaves are a bit brown.'], 1: ['The leaves have moss now', 'Even moss needs patience. Try again.'] };
