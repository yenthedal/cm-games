// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 7, JOBS = 5, TIME = [48, 40], LAST = 31; // jobs in each round; seconds for each bet
export const PRIZE = 100, STEP = 4, LATE = 30; // coins for a promise on day 0; coins less for each day later; coins paid back if the promise is broken
// three marbles for every step: a lucky day count, a usual one, and a bad one. weight: how many marbles of each kind lie in the bag of six
export const BAG = [1, 4, 1];
export const STORIES = [
  { who: 'Mrs Rao', what: 'a new kitchen', steps: ['Break', 'Pipes', 'Tiles'] }, { who: 'The barber', what: 'a taller mirror', steps: ['Glass', 'Frame', 'Hang'] }, { who: 'The school', what: 'one more classroom', steps: ['Walls', 'Roof', 'Paint'] }, { who: 'A film star', what: 'a secret staircase', steps: ['Dig', 'Steps', 'Door'] },
  { who: 'The temple', what: 'a bigger bell', steps: ['Mould', 'Pour', 'Lift'] }, { who: 'Bunty', what: 'a goat palace', steps: ['Fence', 'Hut', 'Tower'] }, { who: 'The library', what: 'a quiet door', steps: ['Order', 'Carve', 'Fit'] }, { who: 'The tailor', what: 'a shop front', steps: ['Sign', 'Shutter', 'Light'] },
  { who: 'The colonel', what: 'a garden wall', steps: ['Trench', 'Brick', 'Cap'] }, { who: 'The sweet shop', what: 'a new counter', steps: ['Clear', 'Marble', 'Glass'] }, { who: 'Grandfather', what: 'a rain-proof porch', steps: ['Posts', 'Beams', 'Sheet'] }, { who: 'The doctor', what: 'a waiting room', steps: ['Floor', 'Bench', 'Fan'] },
];
export const SAY = { ask: 'Which day do you promise?', both: 'Two teams work side by side. Both must finish.', won: 'Done on day {d}. You promised {p}. +{c}', late: 'Done on day {d}, but you promised {p}. {c}', spare: 'You had {n} days to spare.', none: 'Nobody promised anything. The customer left.' };
export const ENDS = { 3: ['The parrot wants a job', 'Your promises were neither brave nor shy.'], 2: ['Good beak for numbers', 'Some promises were a wish with a date on it.'], 1: ['The parrot is laughing', 'It does that. Try again.'] };
