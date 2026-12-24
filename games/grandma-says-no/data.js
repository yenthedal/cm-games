// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 40, DAYS = 2, GUESTS = 12, WAIT = [12, 11.5], STAY = 4; // days in a round, visitors in a day, seconds a visitor waits, how many visitors long a guest stays (from round 2)
export const GOOD = 10, HURT = 20; // points for a right answer, lost for a yes that ends badly
export const ROOMS = ['Barn', 'School', 'Kitchen', 'Tower', 'Garden', 'Cellar']; // three above, three below
// three pairs that hate each other, and climbing
export const PAIRS = { fire: 'straw', straw: 'fire', noise: 'sleep', sleep: 'noise', water: 'wires', wires: 'water' };
export const NEEDS = { fire: 'bucket', climb: 'rope' };
export const FIXED = { fire: 'an oven', straw: 'dry straw', noise: 'a drum class', sleep: 'a sleeping baby', water: 'a fountain', wires: 'open wires' };
export const WISH = {
  fire: ['fry onions', 'light 90 candles', 'eat fire', 'roast corn'], straw: ['store dry straw', 'fold paper birds', 'stuff a pillow', 'use oily paint'], noise: ['play the tuba', 'train my parrots', 'sneeze loudly', 'practise the drum'], sleep: ['take a long nap', 'put the twins to bed', 'hide from work', 'dream a little'],
  water: ['wash an elephant', 'fill a small pool', 'test my boat', 'water 60 plants'], wires: ['charge 40 phones', 'hang fairy lights', 'build a robot', 'fix the radio'], climb: ['fetch a kite', 'count roof tiles', 'wave at the moon', 'free a balloon'],
};
export const OOPS = { fire: 'The straw is toast. So are his socks.', noise: 'The baby is awake. Now everybody is.', water: 'Everybody’s hair stands up.', bucket: 'No bucket! She put it out with soup.', rope: 'No rope! He came down in a hurry.' };
export const SAD = { ok: 'That was safe. A sad visitor goes home.', late: 'Too slow. The visitor went to the neighbours.' };
export const RIGHT = { yes: ['Right! In you go, dear.', 'Right! Wipe your feet.'], clash: 'Right! That would hurt.', gear: 'Right! Something was missing.' };
export const RULES = [['These two never share a room.', 'Tap Yes or No.'], ['New rule: fire needs a bucket, climbing needs a rope.', 'Look at their hands.'], ['Your guests now stay for a while.', 'They count too!'], ['Trouble now goes through doors.', 'Look at the rooms next door too.']];
export const ENDS = { 3: ['Grandma takes a nap', 'She trusts you with the whole house.'], 2: ['Only a little smoke', 'Grandma opens one eye.'], 1: ['Grandma hides the keys', 'And knits you a very thick helmet. Try again.'] };
