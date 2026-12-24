// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'No tube may touch another when you switch the sign on.',
  tour: [
    ['#view', 'The tubes from the street. Crossing in the same layer means touching.'],
    ['#tubes', 'Each tube has a price for each step it moves.'],
    ['#front, #back', 'Push the chosen tube one layer to the front or back.'],
    ['#go', 'Switch it on when all is clear.'],
  ],
  quiz: [
    ['Two things in the same place in a 3D model are a…', 'Hard clash', 'Clearance clash', 'Variation', 'A clearance clash is different: they do not touch, but there is no room to work or insulate.'],
    ['A small cable tray crosses a big duct and a sloping drain. Who moves first?', 'The cable tray', 'The drain', 'The duct', 'The tray is cheap and flexible. A drain needs its slope, and a duct is big and expensive to bend.'],
    ['The software shows 900 clashes. What now?', 'Group them, and solve the big systems first', 'Solve them from number 1 to 900', 'Ignore it, the site will solve it', 'One moved duct can clear a hundred clashes. And before moving anything, check what it hits next.'],
  ],
  take: 'Move what is cheapest to move, and look where it lands. On paper a move costs minutes, on site days.',
};
