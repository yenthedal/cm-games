// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 46, TURNS = 8, TIME = [30, 32], HELPERS = 3, MISS = 4; // turns in a round, seconds, helpers, coins lost for each open petal
export const PLACES = ['Gate', 'Well', 'Steps', 'Tulsi pot'];
export const BOASTS = ['Almost ready!', 'Two minutes!', '99 percent!', 'Only the edge!', 'As good as done!', 'Practically finished!', 'We are nearly there!', 'Looks ready from far!'];
export const SAY = { ask: 'Everybody says: almost ready. Look at the floor, not at them.', ask2: 'New: petals in the outer ring need two layers.', none: 'All 3 helpers are busy. Take one away first.', full: 'The guests come to the {p}: ready. +{v}.', late: 'The guests come to the {p}: {n} open. +{v}.', go: 'Guests in {n}.' };
export const ENDS = { 3: ['Nobody steps on it', 'For four minutes. Then a goat.'], 2: ['Almost ready', 'The aunt saw the edge.'], 1: ['Modern art', 'You say it is meant like that. Try again.'] };
