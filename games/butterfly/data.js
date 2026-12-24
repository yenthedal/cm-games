// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 26, WINDOWS = 3, TIME = [75, 62]; // windows in each round, seconds for each
export const LEADS = 3; // pieces of lead for each window. Lead makes a pane hold one more broken neighbour
export const PANES = [19, 24], VALUE = 4; // panes in a window, and coins for each pane that survives because of you
export const NAMES = ['The old chapel', 'The railway station', 'The palace stairs', 'The judge’s hall', 'The tea planter’s club', 'The night market gate'];
export const SAY = { ask: 'Tap a pane to give it lead. Then let the wind in.', two: 'Two panes are cracked today. The lead is still three.', left: '{n} lead left.', none: 'No lead left. Tap a pane to take it back.', go: 'One pane breaks. Then its neighbours wait.', end: '{b} of {n} panes broke. Without you, it is {w}.', late: 'The wind did not wait.' };
export const ENDS = { 3: ['Hardly a draught', 'You put the lead where the crack had to pass.'], 2: ['Some fresh air', 'One small pane opened a big door.'], 1: ['An open window', 'The view is better now. Try again.'] };
