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
    shows: 'See how the second seat is filled after the first.',
    question: 'What happens after Chocolate wins?',
    lesson: 'The same five friends can buy a second ice cream. Chocolate leaves the list, and every ballot counts again. Now add a Mint fan. Then add another one. Which seat does Mint win?',
    then: [
      ['Mint is close',
       'Mint has 13 stars now and Vanilla 15, so Vanilla still meets Chocolate for seat 1. For seat 2, Vanilla beats Mint 4–2. What does a second Mint fan do?'],
      ['Mint wins seat 1, not seat 2',
       'Mint passes Vanilla, 18 stars to 15, and beats Chocolate 4–3 for seat 1. Chocolate beats Vanilla 5–2 for seat 2. Now Vanilla has no seat.']
    ],
    add: [3,0,5]
  },
  chocolate: {
    title: 'Chocolate · Wins both seats', seats: 2,
    names: ['Milk','Dark','Vanilla'], rows: [[5,4,0],[5,3,0],[4,5,0],[3,5,0],[0,0,5],[1,0,5],[2,1,5]],
    source: 'cases/lab_chocolate_wins_both',
    shows: 'See why one group can win both seats.',
    question: 'Does Vanilla get one of the two?',
    lesson: 'Four of the seven friends like chocolate. Their ballots count in full for both seats, so they decide both. Add one more Vanilla fan. What changes when the groups are the same size?',
    then: [
      ['Each group gets a seat',
       'The groups are the same size, so both runoffs tie 4–4 and the stars decide. Milk wins seat 1, 21 stars to Vanilla’s 20. Vanilla wins seat 2, 20 stars to Dark’s 18. What does one more Vanilla fan do?'],
      ['Vanilla wins seat 1',
       'Vanilla beats Milk 5–4 for seat 1. Without Vanilla, Milk beats Dark 6–2 for seat 2. Each group still gets a seat.']
    ],
    add: [1,0,5], more: ['When one group wins every seat ↗','../../01_Learn/majority_sweep.html']
  },
  committee: {
    title: 'Committee · First count', seats: 2,
    names: ['Ann','Bob','Cal','Don'], rows: [[1,0,4,5],[1,2,4,5]],
    source: 'cases/01_c4_b2_bloc-star-2-seats',
    question: 'What happens after Don wins?',
    try: 3,
    tried: ['Ann and Bob tie for seat 3','Ann and Bob tie 1–1, with 2 stars each and no ratings of 5 stars. This example has no recorded draw, so column order gives Ann the seat.'],
    lesson: 'Both ballots prefer Don to Cal. Remove Don and count both ballots again. Does Cal get the second seat automatically? Try three winners to see how Ann and Bob split the next runoff.'
  },
  council: {
    title: 'Council · Missing finalist', seats: 2,
    names: ['Ada','Bex','Cyrus','Dov'], rows: [[4,5,5,4],[0,1,0,0],[4,1,0,3],[1,2,2,0],[4,0,4,3]],
    lot: ['Dov','Bex','Ada','Cyrus'], bv: 'xbk9bq', closed: true,
    source: 'bloc_shapes/cases/bloc_condorcet_winner_no_seat',
    shows: 'See that a choice can beat every other one on one and still get no seat.',
    question: 'Who never reaches a runoff?',
    try: 3,
    tried: ['Bex does, for seat 3','Cyrus and Ada have their seats, so Bex meets Dov and wins 3–2. Dov has more stars, 10 to 9, and still loses.'],
    lesson: 'Bex beats any rival in a one-on-one vote. But 9 stars leave Bex in fourth place. Try three winners. Who can finally reach the runoff?'
  },
  leader: {
    title: 'Leader · No seat', seats: 3,
    names: ['Ada','Bo','Cleo','Dev'], rows: [[5,1,0,2],[2,5,3,5],[5,1,1,0],[1,2,3,3],[0,1,1,2]],
    lot: ['Ada','Bo','Cleo','Dev'], bv: 'vxwjc4', closed: true,
    source: 'bloc_shapes/cases/bloc_score_leader_shut_out',
    shows: 'See how the choice with the most stars can miss every seat.',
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
    shows: 'See what equal scores do in each seat’s runoff.',
    question: 'Do the seven equal ratings still count?',
    lesson: 'Seven ballots rate Uma and Ugo equally. They give neither a vote for seat 1. Now compare Ugo and Maya for seat 2. How many of those seven favor Ugo?'
  },
  draw: {
    title: 'Draw · Tied first seat', seats: 3,
    names: ['Ada','Ben','Cara','Dan','Eve','Finn'],
    rows: [[4,1,2,3,2,0],[3,2,1,4,2,1],[4,2,1,4,3,2],[4,2,1,4,3,1]],
    lot: ['Finn','Ben','Dan','Eve','Ada','Cara'], bv: '9ff9jk',
    source: 'cases/bv130r2_dead_rung_bloc',
    shows: 'See a recorded draw settle a tie for the first seat.',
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

// The story follows the ballots and the seats. This counts the ballots the button has added, up to the last
// story in then. It's null when the ballots or the seats are different, because then no story fits them.
export function storyOf({rows,seats,add,then = [],try:other,tried,question,lesson}, ballots, now) {
  const same = n => JSON.stringify([...rows,...Array(n).fill(add)]) === JSON.stringify(ballots);
  if (tried && now === other && same(0)) return tried;
  const n = ballots.length-rows.length;
  return now === seats && n >= 0 && n <= then.length && same(n) ? n ? then[n-1] : [question,lesson] : null;
}
