export const lessons = {
  trees: {
    title: 'Trees · 0 to 9', max: 9, names: ['Ash','Birch','Cedar'],
    rows: [[9,7,0],[9,6,1],[0,8,9],[1,9,8],[0,9,7]], source: 'cases/range_101_0to9_c3_b5',
    question: 'How much does the size of a gap matter?',
    lesson: 'The first two voters each give Ash a 9. They also give Birch a 7 and a 6. What if both lowered Birch to 0?',
    action: 'Clear the first two Birch scores', change: [[0,1,0],[1,1,0]],
    after: 'Birch loses 13 points and keeps the lead. The maximum score on each ballot is still 9.'
  },
  club: {
    title: 'Club · 0 to 5', max: 5, names: ['Amy','Beth','Cole'],
    rows: [[5,4,0],[5,3,1],[0,4,5],[1,5,4],[0,5,5]], source: 'cases/range_101_c3_b5',
    question: 'Can two choices get a 5?',
    lesson: 'The last ballot gives both Beth and Cole a 5. Lower only Beth’s score on that ballot.',
    action: 'Give Beth 0 on ballot 5', change: [[4,1,0]],
    after: 'Beth loses five points. Cole’s total stays the same because the scores count independently.'
  },
  lunch: {
    title: 'Lunch · 0 to 5', max: 5, names: ['Pizza','Tacos','Soup'],
    rows: [[5,4,0],[5,4,0],[0,3,0]], pair: true,
    question: 'How can a runoff change the winner?',
    lesson: 'Tacos leads by one point. Two voters prefer Pizza and one prefers Tacos. The STAR runoff counts each preference once. Try widening one voter’s gap.',
    action: 'Give Tacos 2 on ballot 1', change: [[0,1,2]],
    after: 'Pizza now leads on total score too. All three voters still prefer the same finalist.'
  },
  dessert: {
    title: 'Dessert · 0 to 5', max: 5, names: ['Cake','Pie','Flan'],
    rows: [[5,5,0],[5,5,0],[0,1,0]], pair: true,
    question: 'What stayed the same as Lunch?',
    lesson: 'Both examples start with totals of 10, 11 and 0. In Dessert two voters give the finalists equal scores. Only the third voter prefers one finalist. Remove that one point.',
    action: 'Give Pie 0 on ballot 3', change: [[2,1,0]],
    after: 'Cake and Pie have equal totals. The Lab uses column order to break this practice tie.'
  },
  sullivan: {
    title: 'Sullivan · 0 to 10', max: 10, names: ['A','B','C','D'],
    rows: [[10,0,0,0],[5,7,10,8],[0,4,10,8],[7,7,1,10],[7,9,7,4],
      [6,6,9,4],[8,3,10,3],[0,8,5,5],[8,0,10,6],[10,3,8,10]],
    source: 'cases/range_sullivan_score_c4_b10',
    question: 'Does a zero count in the average?',
    lesson: 'Every score counts, including zero. Add one ballot that gives all four choices a zero. Compare the totals and the averages.',
    action: 'Add four zeros', append: [0,0,0,0],
    after: 'The totals are unchanged. Each average now divides the same total by eleven.'
  },
  empty: {
    title: 'Drinks · Start empty', max: 5, names: ['Tea','Juice','Water'], rows: [],
    question: 'Can a choice win without a single 5?',
    lesson: 'Give Water a 4 twice and the other drinks a 5 and a 0 each. Then add a ballot of your own.',
    action: 'Start with two ballots', replace: [[5,0,4],[0,5,4]],
    after: 'Water has 8 points. Tea and Juice have 5 each. Try a third ballot.'
  }
};
