// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Win jobs that still leave you money after the real cost.',
  tour: [
    ['#poster', 'The job on offer, with Chotu’s guess of its cost. He is often wrong.'],
    ['#rivals', 'The others who also want this job.'],
    ['#ask', 'Your price. The lowest price wins.'],
    ['#bid', 'Stamp it, or let it pass.'],
  ],
  quiz: [
    ['You won often and still lost money. What is this called?', 'The winner’s curse', 'Bad luck', 'A markup', 'The lowest bid usually comes from the lowest guess. So winning is itself a sign that your guess was too low.'],
    ['Ten bidders instead of three want the same job, and the ground is uncertain. Your markup should…', 'Go up, or you do not bid', 'Go down, to win for sure', 'Stay as always', 'More bidders and rougher guesses make it likelier that the winner has guessed too low.'],
    ['Your price is 20 in 100 below the second lowest. What do you do first?', 'Look for what you missed', 'Celebrate', 'Lower the next bid too', 'Nine others read the same drawings. A big gap usually means a forgotten item.'],
  ],
  take: 'Do not ask “can I win it?”. Ask “if I win it, what did the others know?”.',
};
