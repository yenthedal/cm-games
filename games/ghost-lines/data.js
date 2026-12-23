// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 53, W = 20, H = 18, POTS = 4, HOLES = 5, TIMES = [110, 88]; // picture size in feet across and in echo steps down; seconds for each garden
export const SOILS = [0.5, 0.63, 0.78, 0.98, 1.22, 1.53]; // feet per echo step: slow wet soil makes narrow arches, dry soil makes wide ones
export const AIR = 4, FULL = 25, HALF = 12, EMPTY = 8, NEAR = 0.8; // echoes from the air; points; how close sideways, in feet
export const CLOSE = [0.13, 0.32]; // depth error for a whole pot, and for a cracked one
export const GARDENS = ['The rose garden', 'The elephant yard', 'After the rain', 'The queen’s pond'];
export const SAY = { ask: 'Slide your yellow arch onto an echo.', rain: 'It rained on the {s} half. Wet earth answers slowly.', pot: 'A brass pot, whole, {d} feet down!', crack: 'Crack. The pot was {d} feet deep, not {e}.', miss: 'Nothing at {e} feet. Yet something here still answers.', tree: 'Empty. That echo came down from the tree.', twice: 'Empty. The thing above it answered twice.', stone: 'A stone. It is as surprised as you.', earth: 'Earth. Very good earth.', again: 'You already dug that one.', last: 'No holes left.', all: 'All four pots!' };
export const ENDS = { 3: ['The ghost can rest', 'Every arch told you something, and you listened.'], 2: ['The ghost is hopeful', 'Some pots cracked, and some holes are just holes.'], 1: ['The gardener is furious', 'So many holes. The ghost says you may try again.'] };
