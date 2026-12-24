// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Find the pipe with as few holes as you can.',
  tour: [
    ['.map', 'Below the street, each paper points to another place.'],
    ['#papers', 'Four papers. After each street you see who was right.'],
    ['#spots', 'Tap a number to dig there. A hole costs 12.'],
    ['#go', 'Or leave it. Sometimes this is better.'],
  ],
  quiz: [
    ['You learned which paper to believe. For a utility map this is judging the…', 'Reliability of records', 'Scale of the map', 'Depth of cover', 'Every record has a source and an age, and some were checked in the ground.'],
    ['Three plans show the pipe on the left. All were copied from one sheet of 1964. How many witnesses?', 'One', 'Three', 'None', 'Copies repeat the same mistake. Only separate observations support each other.'],
    ['Plans disagree and you must dig tomorrow. What is best?', 'Check with an instrument or a test hole', 'Go with the majority', 'Take the newest plan', 'A small check on the spot is worth more than votes between papers.'],
  ],
  take: 'Ask each line: who looked, when, and is this a copy?',
};
