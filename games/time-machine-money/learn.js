// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Pick the letters that are worth the most today.',
  tour: [
    ['#letters', 'Each letter pays coins, but in different years.'],
    ['#jar', 'Coins in the jar grow every year. So early coins are better.'],
    ['#fuel', 'The round arrow brings a letter back to today. You have three trips.'],
  ],
  quiz: [
    ['You brought later coins back to today. This is called…', 'Discounting', 'Depreciation', 'Inflation', 'Discounting turns future money into present value, using the interest it could have earned.'],
    ['Your money grows 10 in 100 a year. What is ₹121 in two years worth today?', '₹100', '₹121', '₹101', '121 ÷ 1.1 ÷ 1.1 = 100. In two years ₹100 in the jar would be ₹121 as well.'],
    ['A project has a net present value below zero. What does it mean?', 'The jar would earn more', 'It makes no profit in any year', 'It takes too long to build', 'A negative NPV can still return more coins than it costs, but fewer than the same money would earn elsewhere.'],
  ],
  take: 'Put all payments on the same day before you compare them.',
};
