// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 43, NIGHTS = 8, TIME = [30, 34], BOYS = 2, RIDE = 1, TICKETS = 9; // evenings in a round, seconds, messengers each evening, price of a ride, tickets each evening
export const CHANGE = 0.35, STAMP = 0.6, PLAYS = 0.62; // a page changes overnight; a pencil page gets its stamp; a musician plays on an evening
export const BAND = [['flute', 'Flute'], ['violin', 'Violin'], ['tabla', 'Tabla'], ['trombone', 'Trombone'], ['harmonium', 'Harmonium']];
export const WORDS = ['right', 'old page', 'pencil?', 'has pencil'];
export const SAY = { ask: 'Who gets the new page before tonight? Up to 2 rides.', ask2: 'New: a pencil page counts only after its stamp. 6 of 10 get one, overnight.', two: 'Only two messengers.', has: 'That one has the right page.', clean: 'Tonight everybody played the same music.', wrong: '{l}: wrong page. −{c}.', idle: 'Nobody came. The concert was very quiet.', changed: 'Overnight the maestro changed: {l}.', calm: 'Overnight the maestro slept. A first.' };
export const ENDS = { 3: ['The critic is in tears', 'The good kind.'], 2: ['Modern, the critic writes', 'He does not mean it well.'], 1: ['Five songs at once', 'The dog sang along. Try again.'] };
