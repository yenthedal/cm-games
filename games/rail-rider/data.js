// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 6, STOPS = 6, GAP = 6, WAIT = 5, HALT = 18, RENT = 1, TIMES = [105, 84]; // stations on the line; minutes that must lie between two trains; coins for each red light; extra minutes it costs; coins a minute; seconds for each morning
export const SPEEDS = [0, 1, 2]; // slow, steady, fast
export const TRAINS = [ // what each train does at every station
  { id: 'water', name: 'Water train' }, { id: 'milk', name: 'Milk train' }, { id: 'post', name: 'Mail train' }, { id: 'school', name: 'School train' },
];
export const MORNINGS = ['Monday, clear sky', 'Tuesday, light wind', 'Friday, cows about', 'Saturday, cows and fog'];
export const SAY = { ask: 'Move the trains along the clock, then send them.', speed: '{t}: {m} minutes for each station, {c} coins.', start: '{t} leaves at {m}.', red: 'Red light! The {t} is too close behind the {o}.', clear: 'Green all the way.', cow: 'A cow at {s}. The {t} waits {m} minutes.', end: 'Last train home after {m} minutes.', late: 'The clock strikes. They leave as they are.' };
export const STATIONS = ['Imli', 'Neem', 'Chandan', 'Peepal', 'Amla', 'Bargad'];
export const ENDS = { 3: ['The stationmaster smiles', 'Nobody has seen that since 1974.'], 2: ['Mostly on time', 'Some trains ran fast only to stand still.'], 1: ['Announcement: we regret', 'The tea at platform 2 is good. Try again.'] };
