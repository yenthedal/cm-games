// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Bring all trains home quickly, without red lights and without burning too much coal.',
  tour: [
    ['#chart', 'Every sloping line is one train. Steep or flat shows its speed.'],
    ['#tabs', 'Choose a train here. Then change when it leaves and how fast it goes.'],
    ['#cash', 'Coins left. Red lights, coal and every minute cost.'],
    ['#go', 'Send the trains when the lines do not touch.'],
  ],
  quiz: [
    ['You drew each train as a sloping line. For crews that repeat the same work on every floor, this plan is…', 'A line of balance', 'A bar chart', 'An organisation chart', 'Time runs one way, floors the other. The slope is the speed of a crew, the gap is the buffer.'],
    ['The tiler does a floor in 2 days, the plasterer before him needs 4. What is best?', 'Start the tiler later, so he never stops', 'Start both together and let the tiler wait', 'Give the tiler more people', 'A fast crew behind a slow one catches up and stands idle. A later start lets it work without a break.'],
    ['You can pay to speed up one crew. Which one?', 'The slowest one', 'The fastest one', 'The last one', 'The slowest crew sets the pace for the whole building. Speed anywhere else only makes longer waits.'],
  ],
  take: 'For repeating work, compare the slopes. Speed up the slowest crew and start the fast ones later.',
};
