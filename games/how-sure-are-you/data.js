// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 54, HANDS = 6, TIME = [42, 42], BIG = 3; // cards in a round, seconds, how much a big card counts
// who talks: how often right in 10, and the price for asking
export const WHO = {
  barber: { name: 'The Barber', how: 'heard a rumour', p: 0.4, price: [2, 3] }, postman: { name: 'The Postman', how: 'saw the envelope', p: 0.55, price: [3, 5] }, maid: { name: 'The Maid', how: 'dusted the table', p: 0.7, price: [5, 8] },
  mirror: { name: 'The Mirror', how: 'shows a bit of it', p: 0.85, price: [11, 15] }, corner: { name: 'The Corner', how: 'lift it and look', p: 1, price: [34, 40] },
};
// how sure: coins when right, coins when wrong
export const BETS = [['A guess', 8, 0], ['I think so', 20, 8], ['Quite sure', 32, 28], ['I swear it', 42, 80]];
export const SUITS = ['Spades', 'Hearts', 'Diamonds', 'Clubs'];
export const SAY = { ask: 'Pick a suit. Then say how sure you are.', ask2: 'New: some people only repeat what another one said.', big: 'A big card! Everything counts three times.', win: 'Yes, {s}! +{n}', lose: 'No, {s}! −{n}', zero: 'No, {s}. A guess costs nothing.', idle: 'You said nothing. The card was {s}.', pick: 'First pick a suit.' };
export const ENDS = { 3: ['The cards respect you', 'The King asked for your opinion.'], 2: ['A good nose', 'It was wrong twice, but politely.'], 1: ['The Barber says you won', 'The Barber says many things. Try again.'] };
