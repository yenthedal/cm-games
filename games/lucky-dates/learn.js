// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Promise a day that is early, but not too early.',
  tour: [
    ['#perch', 'Each step hides six marbles. A marble is the number of days the step may take.'],
    ['#month', 'Choose the day you promise. Earlier pays more, and late costs 30.'],
    ['#go', 'Then the parrot pulls the marbles.'],
  ],
  quiz: [
    ['You looked at lucky, usual and bad days for each step. Which method does this?', 'PERT', 'A bill of quantities', 'A bar chart with one date', 'PERT uses an optimistic, a most likely and a pessimistic time for each activity and gives a range of finish dates.'],
    ['Optimistic 4, most likely 5, pessimistic 12 days. What does PERT expect?', '6 days', '5 days', '7 days', '(4 + 4 × 5 + 12) ÷ 6 = 6. The bad side is longer than the lucky side, so the average is later than “usual”.'],
    ['Two paths must both be ready. Each is on time with a chance of 7 in 10. And both?', 'About 5 in 10', '7 in 10', '14 in 10, so it is sure', '0.7 × 0.7 is about 0.5. This is merge bias: more paths meeting means less chance to be on time.'],
  ],
  take: 'Never promise the sum of the usual days. Say a date together with its chance.',
};
