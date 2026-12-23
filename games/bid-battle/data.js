// Bid Battle: all numbers and words. Money is in lakh rupees. Draft: not tested with players.
export const GAME_ID = 11;
export const DAY_SECONDS = [300, 240], POSTER_SECONDS = 27, PURSE = 50, LOOKS = 3, LOOK_COST = 1, SHARPER = 3;
// how far out the helper's guess can be
export const CARE = {
  close: { out: 0.15, says: 'Chotu measured it twice.' },
  quick: { out: 0.3, says: 'Chotu walked past it once.' },
  wild: { out: 0.45, says: 'Chotu saw it from a moving bus.' },
};
// rivals at each poster, and how good the guess is
export const DAYS = [
  [[2, 'close'], [2, 'quick'], [2, 'close'], [3, 'quick'], [5, 'quick'], [6, 'wild'], [5, 'wild'], [6, 'quick']],
  [[3, 'quick'], [6, 'wild'], [2, 'quick'], [5, 'wild'], [6, 'quick'], [4, 'wild']],
];
export const RIVALS = [
  { id: 'raja', name: 'Cheap Raja', adds: 0.12, line: 'I do not check. I feel.' },
  { id: 'auntie', name: 'Auntie & Co', adds: 0.28, line: 'I have built three schools and one son-in-law.' },
  { id: 'bros', name: 'Two Brothers', adds: 0.18, line: 'We were three. We do not discuss it.' },
  { id: 'proper', name: 'Proper Works', adds: 0.36, line: 'Kindly submit all remarks in triplicate.' },
  { id: 'kal', name: 'Kal Builders', adds: 0.22, line: 'Tomorrow, definitely.' },
  { id: 'babu', name: 'Babu Level', adds: 0.25, line: 'Nothing is level. That is how I know I am honest.' },
];
export const JOBS = [
  { id: 'bandstand', name: 'A bandstand', note: 'The band is already standing.', cost: [38, 60] }, { id: 'tower', name: 'A clock tower', note: 'Clock not included. Nobody noticed.', cost: [70, 105] },
  { id: 'tank', name: 'A water tank', note: 'The old one is now a pond.', cost: [45, 75] }, { id: 'cinema', name: 'A cinema front', note: 'Must look good next to a buffalo.', cost: [60, 95] },
  { id: 'bridge', name: 'A footbridge', note: 'Both sides must agree to meet.', cost: [55, 90] }, { id: 'bus', name: 'A bus shelter', note: 'The goats have asked for more room.', cost: [22, 38] },
  { id: 'school', name: 'Two classrooms', note: 'Windows facing away from the cricket.', cost: [60, 100] }, { id: 'steps', name: 'River steps', note: 'Some of them under water, on purpose.', cost: [50, 85] },
  { id: 'light', name: 'A lighthouse', note: 'The sea is 40 km away. Do not ask.', cost: [75, 110] }, { id: 'shed', name: 'A platform roof', note: 'The 6:10 is late. You have time.', cost: [48, 80] },
  { id: 'pool', name: 'A swimming pool', note: 'The mayor has bought trunks.', cost: [65, 100] }, { id: 'stand', name: 'A cricket stand', note: 'Shade for the umpire’s critics.', cost: [58, 92] },
  { id: 'well', name: 'A stepwell repair', note: 'Go down. Further. There.', cost: [40, 66] }, { id: 'statue', name: 'A base for a statue', note: 'They have not decided whose.', cost: [24, 42] },
];
export const NEWS = { 4: 'The fair is on. Builders from three towns have arrived.', 5: 'Dust storm. Chotu is guessing through a towel.' };
export const SAY = {
  won: ['Yours. Now go and build it.', 'Sold to the people sweating.', 'Congratulations, probably.'], lost: ['Not this one.', 'Somebody wanted it more.', 'Keep your pencil sharp.'], passed: ['Wise, or shy. We will see.', 'You let it go by.'],
  good: 'The money stayed in your pocket.', bad: 'It cost more than you were paid. The poster looks nice, though.',
  rivalBad: ['{r} has stopped laughing.', '{r} would like to sell a truck.', '{r} is looking for the back door.'], rivalGood: ['{r} is buying sweets.', '{r} did well. Annoying.'],
};
export const ENDS = { 3: ['Toast of the market', 'The auctioneer has learned your name.'], 2: ['Still in business', 'Nobody is rich, nobody is hiding.'], 1: ['Very popular', 'Everyone loves a builder who pays to work. One more go?'] };
