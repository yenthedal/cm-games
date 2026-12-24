// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Open the café on time and spend as little as you can.',
  tour: [
    ['#jobs', 'These bars are the jobs. Pay to make one shorter, and watch what happens to the opening day.'],
    ['#opens', 'The café opens on this day. Not every payment moves it.'],
    ['#total', 'This is your total bill, with the cost of each day and of being late. Lower is better.'],
    ['#go', 'Happy with it? Lock it in. Then a surprise may come.'],
  ],
  quiz: [
    ['You paid to shorten a job, and opening day did not move. Why?', 'The job was not on the critical path', 'The job was too cheap to matter', 'You paid for it too late in the day', 'Only jobs on the critical path control the finish. Any other job had spare time already, so making it shorter only adds more spare time.'],
    ['A tower is two weeks late. Lifts are critical, painting has three weeks of float. Where does overtime money go?', 'To the lift crew', 'To the painters, because they are cheaper', 'Half to each, to be fair', 'Crash the critical activity with the lowest cost per day saved. Overtime for painters buys no day at all.'],
    ['Crashing a job one day costs ₹8k. Each day of delay costs ₹5k. What is better?', 'Accept the later day', 'Crash it, because earlier is always better', 'Crash two jobs to be safe', 'Crash only while a saved day costs less than a late day. The cheapest total is the goal, not the shortest time.'],
  ],
  take: 'Before you pay for speed, ask two things: is this job on the critical path, and does the saved day cost less than the late day?',
};
