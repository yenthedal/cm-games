// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Collect the boxes and break nothing else.',
  tour: [
    ['#garden', 'The garden. Something is under many squares.'],
    ['#tools', 'Listen, peek or dig. Looking costs a little, a wrong dig costs 25.'],
    ['#sketch', 'The old sketch. It is old.'],
    ['#stop', 'Stop when digging no longer pays.'],
  ],
  quiz: [
    ['Finding out what is buried before you dig is…', 'Subsurface utility engineering', 'Trenching', 'Geology', 'SUE collects records, surface signs, instrument readings and test holes, and says how sure each line is.'],
    ['You listened, and something hard was there. What do you do before digging?', 'Peek at this spot', 'Dig quickly', 'Trust the sketch', 'A signal says that something is there, not what. A small hole shows it for little money.'],
    ['A drawing from 1985 shows no pipe here. What does it tell you?', 'Little, it may be missing', 'The ground is empty', 'The pipe is deeper', 'Records are quality level D. What is not drawn can still be there.'],
  ],
  take: 'Look in steps, from cheap to sure: records, surface, instruments, test hole. Then dig.',
  named: '.ways',
};
