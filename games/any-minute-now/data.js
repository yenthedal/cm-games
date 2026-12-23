// Numbers and words for Any Minute Now.
export const GAME_ID = 35;
export const COUNT = 9, RIGHT = 10, WRONG = 5, INKS = 15;
export const ROUND_SECONDS = [300, 240];
export const FUSE = [{ first: 100, every: 25 }, { first: 72, every: 21 }]; // seconds into the round
export const STARS = [70, 45];
export const KINDS = {
  fall: { name: 'People falling', bang: 'WHOOPS' }, drop: { name: 'Things dropping', bang: 'CRASH' }, power: { name: 'Power, gas and sparks', bang: 'FZZZT' },
  move: { name: 'Moving machines', bang: 'OI!' }, ground: { name: 'Ground and ways out', bang: 'FLUMP' },
};
// level 1 is easy to see, 3 is quiet. fixed = what you hear when you circle it. missed = what happens if you do not.
export const PLACES = {
  edge: { level: 1, kind: 'fall', fixed: 'He was walking backwards to admire his tank. Now there is a rail.', missed: 'He stepped back to admire the tank. The tree caught him. Mostly.' },
  hoist: { level: 1, kind: 'drop', fixed: 'He was drinking tea under half a wall. He has moved.', missed: 'The bricks came down. His tea is now a gravel drink.' },
  crates: { level: 1, kind: 'fall', fixed: 'A ladder on boxes on boxes. It is on the floor now.', missed: 'The boxes went left. The ladder went right. He went off it.' },
  stairs: { level: 1, kind: 'fall', fixed: 'Tools on the stairs, and arms too full to see. Cleared, with a rail.', missed: 'She found the spanner. With her foot.' },
  plank: { level: 1, kind: 'fall', fixed: 'Both legs were at one end. The other end was hope.', missed: 'It was a plank. Then it was a see-saw.' },
  truck: { level: 1, kind: 'move', fixed: 'Phone down, one friend waving the driver back.', missed: 'The truck said hello first. His phone did not make it.' },
  bricks: { level: 2, kind: 'drop', fixed: 'Bricks leaning over the front door. Moved to the middle, under a net.', missed: 'One pigeon landed. All the bricks left.' },
  nobalcony: { level: 2, kind: 'fall', fixed: 'A balcony door with no balcony. It is boarded up now.', missed: 'The mirror went first. She held the door frame and said a word.' },
  puddle: { level: 2, kind: 'power', fixed: 'The plug was having a bath. It hangs on the wall now.', missed: 'The puddle hummed. Then the lights went, and so did his hair.' },
  gas: { level: 2, kind: 'power', fixed: 'The flame was pointing at the gas bottle. They have been separated.', missed: 'A warm gas bottle. The kitchen now has a skylight.' },
  sparks: { level: 2, kind: 'power', fixed: 'Sparks were landing on the curtain. He has turned around.', missed: 'The curtain is now lace. Smoky lace.' },
  socket: { level: 2, kind: 'power', fixed: 'Seven plugs in one hole. Now there is one.', missed: 'The socket gave up. It gave up loudly.' },
  nails: { level: 2, kind: 'ground', fixed: 'Nails up, reader coming. The plank is in the bin.', missed: 'He finished the page. Then he found the plank.' },
  doorladder: { level: 3, kind: 'fall', fixed: 'A ladder on a door, and someone turning the handle. It has moved.', missed: 'The door opened. It was only the tea boy. Goodbye, ladder.' },
  hole: { level: 3, kind: 'fall', fixed: 'That nice rug was covering a hole. Boards and a rail now.', missed: 'Someone stepped on the nice rug. He is downstairs now.' },
  shelf: { level: 3, kind: 'drop', fixed: 'Heavy on top, nothing holding it. It is tied back, heavy things low.', missed: 'The shelf lay down for a rest. On the desk.' },
  exit: { level: 3, kind: 'ground', fixed: 'The way out was full of cement. You can leave again.', missed: 'The bell rang. Everyone ran to the exit. Everyone met the cement.' },
  mixer: { level: 3, kind: 'move', fixed: 'Her scarf was reaching for the mixer. It is tucked in.', missed: 'The mixer has a scarf now. She let go just in time.' },
  trench: { level: 3, kind: 'ground', fixed: 'All that soil was sitting on the edge of his hole. Moved, and the sides are held.', missed: 'The side slid in. He is fine, and shorter.' },
};
export const NOTHING = ['Nothing wrong there. The pen says sorry.', 'Just a wall. A good wall.', 'You have circled some air.'];
