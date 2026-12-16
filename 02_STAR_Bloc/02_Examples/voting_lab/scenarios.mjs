// Synthetic examples transcribed from the linked Library cases. The lesson tests
// compare the rows, seat counts and draw orders against those sources.
export const lessons = {
  committee: {
    title: 'Committee · First count', seats: 2,
    names: ['Ann','Bob','Cal','Don'], rows: [[1,0,4,5],[1,2,4,5]],
    source: 'cases/01_c4_b2_bloc-star-2-seats',
    question: 'What happens after Don wins?',
    lesson: 'Both ballots prefer Don to Cal. Remove Don and count both ballots again. Does Cal get the second seat automatically? Try three winners to see how Ann and Bob split the next runoff.'
  },
  council: {
    title: 'Council · Missing finalist', seats: 2,
    names: ['Ada','Bex','Cyrus','Dov'], rows: [[4,5,5,4],[0,1,0,0],[4,1,0,3],[1,2,2,0],[4,0,4,3]],
    lot: ['Dov','Bex','Ada','Cyrus'], bv: 'xbk9bq',
    source: 'bloc_shapes/cases/bloc_condorcet_winner_no_seat',
    question: 'Who never reaches a runoff?',
    lesson: 'Bex beats any rival in a one-on-one vote. But 9 stars leave Bex in fourth place. Change Winners to 3. Who can finally reach the runoff?'
  },
  leader: {
    title: 'Leader · No seat', seats: 3,
    names: ['Ada','Bo','Cleo','Dev'], rows: [[5,1,0,2],[2,5,3,5],[5,1,1,0],[1,2,3,3],[0,1,1,2]],
    lot: ['Ada','Bo','Cleo','Dev'], bv: 'vxwjc4',
    source: 'bloc_shapes/cases/bloc_score_leader_shut_out',
    question: 'Can the star leader miss every seat?',
    lesson: 'Ada leads with 13 stars. Switch the Prefers column from one seat to the next. Which three ballots prefer a different candidate every time?'
  },
  split: {
    title: 'Teams · Equal support', seats: 2,
    names: ['Maya','Miles','Mina','Uma','Ugo'],
    rows: [[5,0,0,1,1],[5,0,0,1,1],[5,0,0,1,1],[0,5,0,1,1],[0,5,0,1,1],[0,0,5,1,1],[0,0,5,1,1],
           [0,0,0,5,4],[0,0,0,5,4],[0,0,0,5,4],[0,0,0,5,4],[0,0,0,5,4]],
    lot: ['Maya','Uma','Mina','Miles','Ugo'], bv: 'xpr4wk',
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
    lesson: 'Dan and Ada tie on votes, stars and five-star ratings. Follow the recorded draw. Then raise Ada’s first score to 5. Which seats change?'
  },
  empty: {
    title: 'Art club · Start empty', seats: 2,
    names: ['Jade','Kai','Lee','Sky'], rows: [],
    question: 'Can one group win both seats?',
    lesson: 'Give Jade 5 and Kai 4 on two ballots. Give Lee 5 and Sky 4 on a third. Leave other ratings at zero. Predict both winners, then see what happens if you add a third seat.'
  }
};
