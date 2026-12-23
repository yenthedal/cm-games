// Five Owners, One Road: all numbers and words. Draft: not tested with players.
export const GAME_ID = 59;
export const LANES = 6, PURSE = 12, SHOW = 1, CHECK = 2, HIT_DIGGER = 4, HIT_OWNER = 4, HIT_ALL = 1, BONUS = 2;
export const OLD_WRONG = 0.5; // how often a very old drawing is wrong
export const TIMES = [{ choose: 25, dig: 20 }, { choose: 18, dig: 18, talk: 30 }];
export const OWNERS = [
  { id: 'water', name: 'Water', letter: 'W', colour: '#1768ac', who: 'Leela, Water', quip: 'It is not leaking. It is sharing.' },
  { id: 'power', name: 'Power', letter: 'P', colour: '#d62839', who: 'Mr Volt, Power', quip: 'Do not touch anything. Ever.' },
  { id: 'gas', name: 'Gas', letter: 'G', colour: '#e09f00', who: 'Uncle Bose, Gas', quip: 'If you smell something, it was lunch.' },
  { id: 'phone', name: 'Phone', letter: 'T', colour: '#1f8a5b', who: 'Hello Pinto, Phone', quip: 'Your map is important to us. Please hold.' },
  { id: 'drain', name: 'Drain', letter: 'D', colour: '#6f4a9e', who: 'Drain Didi', quip: 'Everything reaches me in the end.' },
];
export const BLOCKS = ['Clock Tower', 'Fish Market', 'School Gate', 'Cinema', 'Tea Corner', 'Bus Depot'];
export const HITS = {
  water: 'Every scooter on the road is now a boat.', power: 'Three streets are dark. The cinema is showing nothing, very well.', gas: 'Everyone out. Calmly. Not you, Bose.', phone: 'Nine hundred calls ended with “Hello? Hello?”', drain: 'Nobody will talk about what came up.',
};
export const SAY = {
  clean: 'Clean dig. Nothing broke.', lucky: 'Clean dig. Pure luck. {n} was still a secret.', full: 'Every line was on the map and in the right place. One neat trench, and plus 2 for each owner here.',
  hit: '{o} was hit at {b}. {j}', moved: 'The old drawing was wrong. {o} was not where it said.',
};
export const ENDS = { 3: ['The road stayed open', 'The mayor has asked who to thank. Five hands went up.'], 2: ['Mostly a road', 'It has a few new speed breakers.'], 1: ['Five holes, one road', 'Next time, perhaps a meeting before the digging.'] };
