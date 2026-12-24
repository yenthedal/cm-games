// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 21, WISHES = 9, TIME = [28, 28]; // wishes in a round, seconds for each
export const MOOD = 3, MAX = 5, SPARE = 6, LATE = 8, TIP = 7, OUT = -40, GROW = 3, BASE = 60, INSIDE = 0.4; // hearts at the start and at most, spare days, cost of a late day, tip for a heart, thrown out, growth after each gift, pay, share of wishes that are in the drawing
// Things in the drawing: how many, cost of one more, days
export const PLAN = { tower: [2, 4, 15, 3], window: [3, 6, 6, 1], flag: [1, 3, 4, 1], tree: [2, 5, 5, 1], gate: [1, 2, 10, 2], dragon: [1, 2, 13, 2] };
export const WORDS = { tower: ['tower', 'towers'], window: ['window', 'windows'], flag: ['flag', 'flags'], tree: ['tree', 'trees'], gate: ['door', 'doors'], dragon: ['dragon', 'dragons'] };
// Never in the drawing: cost, days, words
export const EXTRA = { moat: [14, 3, 'A river around it. With opinions.'], croc: [8, 1, 'A crocodile. A friendly one. Not too friendly.'], swing: [5, 1, 'A swing. For state business.'], slide: [11, 2, 'A slide from the bedroom to breakfast.'], moon: [12, 2, 'A second moon. The first is often late.'], cannon: [9, 1, 'A cannon that fires laddus.'], whale: [16, 3, 'A whale. In the kitchen.'], statue: [10, 2, 'A statue of me, looking at a statue of me.'] };
export const ASK = ['I want {n} in total. Naturally.', 'One moment. Should there not be {n}?', 'My cousin has {n}. So have I.', 'I dreamed of {n}. Dreams are orders.', '{n}, please. I can count.'];
export const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
export const SAY = { ask2: 'New: he tells everybody about your gifts. Each gift makes all later wishes 3 bigger.', in: 'It was in the drawing. He was only testing you.', angry: 'He points at the drawing. It is there.', gift: 'A gift! He hugs you. −{c}', price: 'He pays, and sighs. +{c}', no: 'He eats a cushion.', late: 'And {n} late.', out: 'You may now design the dungeon. From inside.', idle: 'You say nothing. He takes it as a yes.' };
export const ENDS = { 3: ['The king draws you with a crown', 'It is mostly crown.'], 2: ['The castle stands', 'It leans a little toward the whale.'], 1: ['He has one more thing', 'So have you: another try.'] };
