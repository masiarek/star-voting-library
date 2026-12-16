// Practice copies of the Library's choose-one ballots. The STAR Lab has
// separate scores for the same examples. Never infer them from these votes.
const votes = (n, choice) => Array.from({length:n}, () => [0,1,2].map(j=>Number(j===choice)));

export const lessons = {
  chocolate: {
    title: 'Chocolate · Split vote',
    names: ['Milk','Dark','Vanilla'],
    rows: [...votes(2,0), ...votes(2,1), ...votes(3,2)],
    source: '../../method_comparisons/split_voting/_main/08a_smallest_spoiler_plurality',
    bv: '9cff2d', race: 1, lot: ['Vanilla','Dark','Milk'],
    pair: 'Four voters prefer both chocolates to Vanilla. Milk beats Dark 4–2 in STAR, with one equal rating.',
    question: 'What if the chocolate fans agreed?',
    lesson: 'Two people pick Milk Chocolate and two pick Dark Chocolate. Vanilla wins with three votes. Suppose both Dark fans switch to Milk. Will Vanilla still win?',
    action: 'Move both Dark votes to Milk', changes: [[2,0],[3,0]],
    after: 'Milk wins 4–3. Nobody changed their vote for Vanilla. Undo to see the split again.'
  },
  pets: {
    title: 'Pets · 22 voters',
    names: ['Dog','Cat','Fish'],
    rows: [...votes(9,0), ...votes(7,2), ...votes(6,1)],
    source: '../../method_comparisons/pet_poll_four_methods/cases/bv2132_ykjjhy_pet_plurality',
    bv: 'ykjjhy', race: 1, lot: ['Dog','Fish','Cat'],
    pair: 'STAR elects Cat 15–7. All nine Dog voters prefer Cat to Fish.',
    question: 'Can nine votes win out of 22?',
    lesson: 'Dog leads with 9. The other 13 votes split between Fish and Cat. Try moving two Dog votes to Fish. Does the new leader have a majority?',
    action: 'Move two Dog votes to Fish', changes: [[0,2],[1,2]],
    after: 'Fish wins with 9 of 22. A majority would take 12 votes. Undo to see the original count.'
  },
  lunch: {
    title: 'Lunch · Tied leaders',
    names: ['Sushi','Tacos','Pizza'],
    rows: [...votes(2,0), ...votes(2,1), ...votes(1,2)],
    source: 'cases/lunch_choose_one_dead_tie', bv: 'q2rkfm', lot: ['Sushi','Tacos','Pizza'],
    note: 'The Lab uses the Library’s fixed draw. BetterVoting can draw a different winner.',
    question: 'Which lunch does the Pizza voter prefer next?',
    lesson: 'Sushi and Tacos each have two votes. The ballot only tells us that the last voter chose Pizza. Try one possible second choice.',
    action: 'Switch Pizza to Tacos', changes: [[4,1]],
    after: 'Tacos wins 3–2. Undo and switch the last vote to Sushi instead.'
  },
  empty: {
    title: 'Meeting · Start empty',
    names: ['Mon','Tue','Wed'], rows: [],
    question: 'Can you win with less than half?',
    lesson: 'Start with two votes for Monday and one each for Tuesday and Wednesday. Add one more Tuesday vote. What breaks the tie?',
    action: 'Start with four votes', append: [...votes(2,0),...votes(1,1),...votes(1,2)]
  }
};
