// Numbers and words. Change these to rebalance the game. Lengths are in steps on a table of 100 by 112 steps
export const GAME_ID = 29, JOBS = 2, PARCELS = 7, SPOTS = 3, TIME = [112, 98]; // jobs in each round, parcels, places for the crane, seconds for each job
export const PAY = 20, TURN = 15, HOOK = 1; // coins for a parcel in its place; degrees the crane turns in one minute; minutes to hook on each parcel
export const REACH = [62, 46, 32]; // how far the crane can carry a light, a middle and a heavy parcel
export const WIND = [24, 34]; // round 2: the wind rises between these two minutes, and kites can no longer be lifted
export const NAMES = ['The paper school', 'The paper bridge', 'The paper market', 'The paper hospital'];
export const SAY = { spot: 'First choose where the bird stands: tap 1, 2 or 3.', reach: '{n} of {t} parcels can be reached from here. Tap a parcel to lift it.', all: 'Everything can be reached from here. Tap a parcel to lift it.', far: 'Too heavy for that distance.', below: 'Its lower neighbour must be there first.', wind: 'The wind takes kites now. It would fly away.', lift: '{p} is in place. {m} minutes so far.', gust: 'The wind is up. No more kites.', end: '{n} parcels placed in {m} minutes: {c} coins.', idle: 'Nobody moved. The bird fell asleep.', warn: 'Wind comes at minute {m}. Then kites cannot be lifted.' };
export const ENDS = { 3: ['A bird with a plan', 'Hardly a turn without a parcel.'], 2: ['A dizzy bird', 'It turned a little more than it carried.'], 1: ['A paper carousel', 'Very pretty from above. Try again.'] };
