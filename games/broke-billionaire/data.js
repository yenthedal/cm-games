// Numbers and words. Change these to rebalance the game. Money is in thousands of rupees.
export const GAME_ID = 12, MONTHS = 8, START = 10, RENT = 2, INTEREST = 0.25, LATE = 2; // LATE: how many months a slow client delays
export const TIMES = [36, 28]; // seconds for each month
export const NAMES = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
export const SLOW = [[0, 0, 0, 0.5, 0.5, 0.5, 0.4, 0.3], [0.5, 0.5, 0.5, 0.6, 0.6, 0.5, 0.4, 0.3]], SLIP = 0.6; // chance that an offer comes from a slow client, by month; chance that a slow client really is late
export const KINDS = { // spend, profit, months to wait
  quick: { spend: [3, 5], profit: [2, 3], wait: 1 }, mid: { spend: [5, 8], profit: [4, 6], wait: 2 }, big: { spend: [9, 13], profit: [9, 13], wait: 3 },
};
export const JOBS = { quick: ['Paint a gate', 'Mend a tap', 'Fix a swing', 'Patch a wall', 'Hang a door', 'Clean a tank'], mid: ['Build a garage', 'Tile a bathroom', 'Raise a terrace room', 'Lay a drive', 'New shop front'], big: ['Paint a palace', 'Build a school wing', 'Redo a cinema', 'Build a guest house', 'Restore a clock tower'] };
export const BILLS = ['The roof leaked', 'The scooter died', 'The goat ate the plans'];
export const SAY = {
  first: 'Jobs cost money now and pay later. Tap one to take it.', next: 'New offers, new month.', slow: 'Clients marked “slow” pay more. When, only they know.', short: 'The box is empty. Lalaji lends you {n}, at a quarter more every month.', late: '{j} has not paid. “Next month, surely.”', paid: '{j} paid {n}.', bill: '{b}. Pay {n}.', owed: 'You still owe Lalaji {n}.',
};
export const ENDS = { 3: ['Rich, and it is even real', 'You can hear the box from the street.'], 2: ['Comfortable enough', 'Some of the wealth is still in other people’s pockets.'], 1: ['A billionaire, on paper', 'The paper is excellent. The box contains one button. Try again.'] };
