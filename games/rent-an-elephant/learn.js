// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Have enough elephants each week for the lowest total cost.',
  tour: [
    ['#odds', 'Each square shows how many are needed in that week.'],
    ['#kinds', 'Choose how many you own. The game rents the rest.'],
    ['#cash', 'What is left of the pay is yours.'],
  ],
  quiz: [
    ['You asked in how many weeks an elephant really works. For a machine this is its…', 'Utilisation', 'Capacity', 'Depreciation', 'Utilisation is the share of time a machine works. It decides between buying and renting.'],
    ['Owning costs 60 for the job. Renting costs 5 a week. From how many weeks is owning cheaper?', 'More than 12', 'More than 5', 'Always, it is yours', '60 ÷ 5 = 12 weeks is the break-even point. Below it, rent.'],
    ['One excavator works every week, a second one in 3 of 30 weeks. What is best?', 'Own the first, rent the second', 'Own both, to be safe', 'Rent both, to be flexible', 'Decide for each machine alone. The first is busy, the second would mostly eat and sleep.'],
  ],
  take: 'Decide machine by machine. Own what works most of the time, and rent the peaks.',
};
