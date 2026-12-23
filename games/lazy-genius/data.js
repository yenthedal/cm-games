// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 3, LATE = 6, FIRST_HOUR = 6;
export const TIMES = [95, 75]; // seconds for each day, by round
export const KNOTS = [[0, 1, 2], [2, 3, 3]]; // jobs that may take an hour longer, for each day of each round
// Each job: [name, picture, the jobs that must be done first]
export const DAYS = [
  { name: 'New house party', end: 'guests', jobs: [['Sweep the hall', 'broom', []], ['Wash curtains', 'cloth', []], ['Hang curtains', 'window', [0, 1]], ['Buy sweets', 'bag', []], ['Hang lights', 'lamp', [0]], ['Plate sweets', 'plate', [3, 2]], ['Test lights', 'star', [4]]] },
  { name: 'Lane cricket final', end: 'teams', jobs: [['Clear the lane', 'broom', []], ['Find the ball', 'ball', []], ['Chalk the lines', 'star', [0]], ['Borrow stumps', 'bag', []], ['Set the pitch', 'window', [2, 3]], ['Cut oranges', 'plate', []], ['Warn the windows', 'cloth', [1]]] },
  { name: 'School play', end: 'parents', jobs: [['Find the tiger tail', 'bag', []], ['Iron costumes', 'cloth', []], ['Dress the tiger', 'star', [0, 1]], ['Move chairs', 'window', []], ['Hang the curtain', 'cloth', [3]], ['Fix the lamp', 'lamp', [4]], ['Practise roaring', 'ball', [2]]] },
  { name: 'Mango pickle day', end: 'aunties', jobs: [['Buy mangoes', 'bag', []], ['Wash jars', 'plate', []], ['Cut mangoes', 'star', [0]], ['Dry jars', 'cloth', [1]], ['Roast spices', 'lamp', []], ['Mix it all', 'plate', [2, 4]], ['Fill the jars', 'window', [5, 3]]] },
  { name: 'Cousin’s wedding', end: 'the band', jobs: [['Find the shoes', 'bag', []], ['Iron the kurta', 'cloth', []], ['Buy flowers', 'star', []], ['String flowers', 'lamp', [2]], ['Dress the car', 'window', [3]], ['Tie the turban', 'cloth', [1]], ['Hide the shoes', 'bag', [0, 5]]] },
  { name: 'Terrace dinner', end: 'neighbours', jobs: [['Chase the pigeons', 'ball', []], ['Mop the terrace', 'broom', [0]], ['Soak the rice', 'plate', []], ['Carry the mats up', 'cloth', [1]], ['Cook the rice', 'lamp', [2]], ['Fry papad', 'star', []], ['Serve', 'plate', [4, 3, 5]]] },
];
export const SAY = {
  begin: 'Golu has a hammock. Slide each job as late as you dare.', knot: 'Jobs with a knot may take one hour longer.',
  stuck: 'No later! {n} would keep {e} waiting.', first: '{n} has to wait for the job before it.',
  dawn: 'Nobody is awake before that.',
  good: 'All done at the last minute. {e} suspect nothing.', slack: 'Done early. Golu could have slept more.', late: '{e} waited {h} at the door. Minus {p}.', knots: 'A knot! {n} took longer.',
};
export const ENDS = { 3: ['Lazy, and a genius', 'Golu slept beautifully and nobody was kept waiting.'], 2: ['A respectable nap', 'There was more sleep to be had, or a little less risk.'], 1: ['Golu was seen running', 'Even running builds the appetite for a nap. Try again.'] };
