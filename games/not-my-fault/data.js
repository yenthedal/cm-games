// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 18, CASES = 5, DAYS = 8, TIME = [50, 48]; // cases in a round, days in the calendar, seconds
export const RIGHT = 5, WRONG = 8; // coins for a day the judge gives, lost for a day he does not
// Who was it? client and sky are not your fault. us is.
export const NEWS = {
  client: ['Client wants the house to face the other way', 'Client on holiday, and so are the keys', 'Client sends drawings of a different house', 'Client’s mother chooses the tiles again', 'Client would like a pool. On the stairs', 'Client’s astrologer closes the gate', 'Client pays late, in coins'],
  sky: ['Flood of the century: fish seen in the lift', 'Storm carries the roof to the neighbours', 'Hail like coconuts, builders hide', 'Earthquake tidies up the scaffold'],
  us: ['Our stairs go down, not up', 'Our crane driver has eloped', 'We forgot to order doors', 'Our cement turns out to be flour', 'We built on the wrong side of the road', 'Our foreman is asleep in the mixer'],
};
export const HEADS = ['Tower not there', 'Hotel opens, without hotel', 'School late for school', 'Bridge half full', 'Cinema shows nothing', 'Station waits for train, train for station', 'Palace is mostly gate', 'Library very quiet', 'Hospital feels unwell', 'Airport has no hurry', 'Bank has an open door'];
export const SAY = { ask: 'Tap the days that were not your fault.', ask2: 'New: two troubles can meet. Read the notice.', win: 'The judge gives you {n} of {m} days. +{c}', lose: 'The judge takes off his glasses. −{c}', none: 'You claim nothing. +0', idle: 'You did not come to court.' };
export const ENDS = { 3: ['The judge asks for your autograph', 'He never does that.'], 2: ['Case won, mostly', 'The judge sighed twice.'], 1: ['The goat ate your papers', 'It is on page two. Try again.'] };
