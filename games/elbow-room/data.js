// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 41, WALLS = 4, TIME = [75, 75], SIZE = 6; // walls in a round, seconds, rows and columns
export const DEEP = [4, 5], UP = [3, 4], ALONG = [3, 4], HITS = [2, 3], HOT = [0, 1]; // for each round: layers of depth, tubes up and down, tubes from left to right, touches at the start, tubes that need room
export const PAY = 120, TOUCH = 40, PRICE = [[4, 7], [9, 14], [18, 26]]; // coins for a wall, lost for a touch, coins for one step (thin, normal, fat tubes)
export const SIGNS = ['Cinema', 'Sweet shop', 'Hotel', 'Tailor', 'Cycle repair', 'Dance hall', 'Fish curry', 'Late chemist', 'Band for hire', 'Tea, always'];
export const SAY = { ask: 'Compare the two drawings. Then switch it on.', ask2: 'New: the dashed tube is hot. Leave an empty layer between it and anything that crosses.', pick: 'Tap a tube first.', edge: 'There is only wall there.', clean: 'It glows! {c} coins.', one: 'One touch. Bzzt! {c} coins.', many: '{n} touches. Bzzt! {c} coins.', idle: 'Nobody came. The street stays dark.' };
export const ENDS = { 3: ['The whole street glows', 'Moths have come from three towns.'], 2: ['It glows, and hums a bit', 'One letter is thinking about it.'], 1: ['Very romantic darkness', 'Couples love it. The owners do not. Try again.'] };
