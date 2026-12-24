// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Keep the bell on time, even when the crow breaks a toy.',
  tour: [
    ['#table', 'Each toy waits for all the rods that point to it. Follow the rods to the bell.'],
    ['#coins', 'Guards cost 3 coins each. What you keep is your score.'],
    ['#test', 'A test run shows the town without the crow. Look which toys finish last.'],
    ['#crow', 'When your guards are placed, let the crow in.'],
  ],
  quiz: [
    ['One chain of toys decided when the bell rang. In a project this chain is called…', 'The critical path', 'The supply chain', 'The chain of command', 'It is the longest chain of dependent jobs. Its length is the shortest possible project time.'],
    ['A job on the critical path slips by two days. Nothing else changes. What happens to the finish?', 'It slips by two days', 'Nothing, if other jobs are early', 'It slips by one day on average', 'Critical jobs have no float, so each lost day reaches the finish. Early jobs elsewhere cannot give it back.'],
    ['You shorten the critical path by five days. What must you check next?', 'Whether another path is now the longest', 'Whether the crew wants a day off', 'Nothing, the project is five days shorter', 'A second path can become critical. Then only part of the five days is really gained.'],
  ],
  take: 'Find the longest chain first and guard it. After every change, look for the longest chain again.',
};
