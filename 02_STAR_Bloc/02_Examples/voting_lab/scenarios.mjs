// Synthetic examples transcribed from the linked Library cases. The lesson tests
// compare the rows, seat counts and draw orders against those sources.
// The Lab's menu, in teaching order. blank is the empty grid with the first lesson's flavors.
// Committee and Art club left the menu. Links to them still open, and the earlier Lab lists them.
export const menu = {
  'Basics': ['first','chocolate','blank'],
  'Go further': ['council','leader','split'],
  'Ties': ['draw']
};

// Five friends and Chocolate have the same ballots as in the STAR Voting Lab.
export const lessons = {
  first: {
    title: 'Five friends · Two ice creams', seats: 2,
    names: ['Chocolate','Vanilla','Mint'], rows: [[5,2,0],[5,2,1],[1,5,2],[4,1,5],[2,5,0]],
    source: 'cases/lab_five_friends_two_ice_creams',
    question: 'What happens after Chocolate wins?',
    lesson: 'The same five friends can buy a second ice cream. Chocolate leaves the list, and every ballot counts again. Now add a Mint fan. Then add another one. Which seat does Mint win?',
    add: [3,0,5]
  },
  chocolate: {
    title: 'Chocolate · Wins both seats', seats: 2,
    names: ['Milk','Dark','Vanilla'], rows: [[5,4,0],[5,3,0],[4,5,0],[3,5,0],[0,0,5],[1,0,5],[2,1,5]],
    source: 'cases/lab_chocolate_wins_both',
    question: 'Does Vanilla get one of the two?',
    lesson: 'Four of the seven friends like chocolate. Their ballots count in full for both seats, so they decide both. Add one more Vanilla fan. What changes when the groups are the same size?',
    add: [1,0,5], more: ['When one group wins every seat ↗','../../01_Learn/majority_sweep.html']
  },
  committee: {
    title: 'Committee · First count', seats: 2,
    names: ['Ann','Bob','Cal','Don'], rows: [[1,0,4,5],[1,2,4,5]],
    source: 'cases/01_c4_b2_bloc-star-2-seats',
    question: 'What happens after Don wins?',
    try: 3,
    lesson: 'Both ballots prefer Don to Cal. Remove Don and count both ballots again. Does Cal get the second seat automatically? Try three winners to see how Ann and Bob split the next runoff.'
  },
  council: {
    title: 'Council · Missing finalist', seats: 2,
    names: ['Ada','Bex','Cyrus','Dov'], rows: [[4,5,5,4],[0,1,0,0],[4,1,0,3],[1,2,2,0],[4,0,4,3]],
    lot: ['Dov','Bex','Ada','Cyrus'], bv: 'xbk9bq', closed: true,
    source: 'bloc_shapes/cases/bloc_condorcet_winner_no_seat',
    question: 'Who never reaches a runoff?',
    try: 3,
    lesson: 'Bex beats any rival in a one-on-one vote. But 9 stars leave Bex in fourth place. Try three winners. Who can finally reach the runoff?'
  },
  leader: {
    title: 'Leader · No seat', seats: 3,
    names: ['Ada','Bo','Cleo','Dev'], rows: [[5,1,0,2],[2,5,3,5],[5,1,1,0],[1,2,3,3],[0,1,1,2]],
    lot: ['Ada','Bo','Cleo','Dev'], bv: 'vxwjc4', closed: true,
    source: 'bloc_shapes/cases/bloc_score_leader_shut_out',
    question: 'Can the star leader miss every seat?',
    lesson: 'Ada leads with 13 stars. Compare the three runoffs. Which three ballots prefer a different candidate every time?'
  },
  split: {
    title: 'Teams · Equal support', seats: 2,
    names: ['Maya','Miles','Mina','Uma','Ugo'],
    rows: [[5,0,0,1,1],[5,0,0,1,1],[5,0,0,1,1],[0,5,0,1,1],[0,5,0,1,1],[0,0,5,1,1],[0,0,5,1,1],
           [0,0,0,5,4],[0,0,0,5,4],[0,0,0,5,4],[0,0,0,5,4],[0,0,0,5,4]],
    lot: ['Maya','Uma','Mina','Miles','Ugo'], bv: 'xpr4wk', closed: true,
    source: 'bloc_shapes/cases/bloc_divided_majority',
    question: 'Do the seven equal ratings still count?',
    lesson: 'Seven ballots rate Uma and Ugo equally. They give neither a vote for seat 1. Now compare Ugo and Maya for seat 2. How many of those seven favor Ugo?'
  },
  draw: {
    title: 'Draw · Tied first seat', seats: 3,
    names: ['Ada','Ben','Cara','Dan','Eve','Finn'],
    rows: [[4,1,2,3,2,0],[3,2,1,4,2,1],[4,2,1,4,3,2],[4,2,1,4,3,1]],
    lot: ['Finn','Ben','Dan','Eve','Ada','Cara'], bv: '9ff9jk',
    source: 'cases/bv130r2_dead_rung_bloc',
    question: 'Why does Dan get the first seat?',
    lesson: 'Dan and Ada tie on votes, stars and five-star ratings. Follow the recorded draw. Then raise Ada’s score on the first ballot to 5. Which seats change?'
  },
  empty: {
    title: 'Art club · Start empty', seats: 2,
    names: ['Jade','Kai','Lee','Sky'], rows: [],
    question: 'Can one group win both seats?',
    lesson: 'Give Jade 5 and Kai 4 on two ballots. Give Lee 5 and Sky 4 on a third. Leave other ratings at zero. Predict both winners, then see what happens if you add a third seat.'
  }
};
