// Each number is a rank in column order. Zero means the choice was left blank.
const copies = (n, ...ranks) => Array.from({length:n}, () => [...ranks]);
const comparisons = '../../method_comparisons/';
const fell = comparisons+'felsenthal_paradoxes/cases/';
const ties = '../03_Criteria/rr_tiebreaks/cases/';
const nine = [...copies(2,1,2,3), ...copies(3,3,1,2), [2,3,1], ...copies(3,3,2,1)];
const eleven = [...copies(2,1,2,3), ...nine];
const trio = ['Andy','Beth','Carl'];
const names = ['Anika','Beto','Cleo'];

export const lessons = {
  fruit: {
    title: 'Fruit · Read a ranking',
    names: ['Banana','Orange','Apple'], rows: [[1,2,3],[1,2,3],[3,1,2]],
    source: comparisons+'majoritarian_vs_utilitarian/cases/bv2279_qywq7d_ranked_robin',
    bv: 'qywq7d', race: 2,
    question: 'Can one voter support both fruits equally?',
    lesson: 'Two voters prefer Banana to Orange. Give both fruits rank 1 on the first ballot. That voter still prefers both to Apple.',
    action: 'Tie Banana and Orange on ballot 1', change: [[0,1,1]],
    after: 'One ballot now favors each of the two fruits and one is equal. The matchup is a draw. Each fruit earns half a win. Check their margins against Apple to see why Orange wins the tiebreak.'
  },
  chocolate: {
    title: 'Chocolate · Seven friends',
    names: ['Milk','Dark','Vanilla'], rows: [...copies(2,1,2,3),...copies(2,2,1,3),...copies(3,2,3,1)],
    source: comparisons+'split_voting/_main/08c_smallest_spoiler_ranked_robin',
    bv: '9cff2d', race: 3, pair: true, inspect: 1,
    question: 'Who prefers Milk to Vanilla?',
    lesson: 'The two Dark Chocolate fans rank Milk above Vanilla. Both count for Milk in this matchup. Try leaving Milk blank on their ballots.',
    action: 'Clear Milk on ballots 3 and 4', change: [[2,0,0],[3,0,0]],
    after: 'Vanilla now beats Milk 5–2. Dark still beats Vanilla. Open the result to see how the Lab resolves the cycle.'
  },
  nine: {
    title: 'Council · Nine voters',
    names: trio, compare: true, rows: nine, source: fell+'bv2151_97hbpw_ranked_robin', bv: '97hbpw', race: 2,
    question: 'When do the two counts agree?',
    lesson: 'Beth wins both matchups. In instant runoff, Andy finishes last in the first round. His two voters both rank Beth next. Try adding two more voters with that same ranking.',
    action: 'Add two Andy › Beth › Carl ballots', replace: eleven,
    after: 'Beth still beats each rival. Now Beth has the fewest first choices, so instant runoff eliminates Beth first. Compare the two rounds above.'
  },
  eleven: {
    title: 'Council · Eleven voters',
    names: trio, compare: true, rows: eleven, source: fell+'bv2150_dxg8pb_ranked_robin', bv: 'dxg8pb', race: 2,
    question: 'Why do the counts differ?',
    lesson: 'Beth beats Andy and Carl separately. In instant runoff, Beth starts with three first choices, behind both rivals. All three of those ballots list Carl next. Try removing two Andy ballots.',
    action: 'Remove the first two ballots', replace: nine,
    after: 'Andy now has the fewest first choices. His two remaining votes transfer to Beth. Both counts elect Beth.'
  },
  colors: {
    title: 'Colors · Blank ranks',
    names: ['Purple','Green','Blue','Pink'],
    rows: [...copies(7,1,0,0,0), ...copies(6,0,1,2,3), ...copies(2,0,0,1,2),
      [0,2,1,3],[2,0,1,0],[3,2,0,1],[2,0,0,1],[0,0,0,1]],
    source: comparisons+'postit_rcv_example/cases/bv2176_p8dp28_ranked_robin',
    bv: 'p8dp28', race: 3, lot: ['Purple','Green','Blue','Pink'], inspect: 3,
    question: 'How do two blanks count?',
    lesson: 'The first seven voters rank only Purple. They give neither Green nor Blue a vote in that matchup. Rank Blue fourth on the first ballot and leave Green blank.',
    action: 'Give Blue rank 4 on ballot 1', change: [[0,2,4]],
    after: 'A ranked choice is above every blank. Ballot 1 now counts for Blue against Green.'
  },
  trees: {
    title: 'Trees · Two leaders',
    names: ['Alder','Birch','Cedar','Dogwood'],
    rows: [...copies(4,1,2,3,4), ...copies(3,4,3,2,1), [4,1,2,3], [2,3,4,1]],
    source: ties+'bv2270_8h4bvh_head_to_head_vs_margin', bv: '8h4bvh', race: 1,
    question: 'Which matchup breaks the tie?',
    lesson: 'Alder and Birch each win twice. Their own matchup decides which one wins. Swap just those two rankings on the first ballot.',
    action: 'Rank Birch above Alder on ballot 1', change: [[0,0,2],[0,1,1]],
    after: 'Birch now beats all three rivals. No tiebreak is needed.'
  },
  draws: {
    title: 'Draws · Equal support',
    names, rows: [[1,2,3],[1,3,2],[2,1,3],[3,1,2],[2,3,1],[3,2,1]],
    source: ties+'bv2261_y2fbpc_tiebreak_recorded_draws', bv: 'y2fbpc', race: 1,
    lot: ['Anika','Beto','Cleo'],
    question: 'Did anyone give equal ranks?',
    lesson: 'Every voter gives three different ranks. Yet each matchup ends 3–3. Try giving one more voter a say.',
    action: 'Add Beto › Cleo › Anika', append: [3,1,2],
    after: 'Beto wins both matchups 4–3. The recorded draw order no longer matters.'
  },
  cycle: {
    title: 'Cycle · One win each',
    names, rows: [...copies(2,1,2,3),...copies(2,3,1,2),...copies(2,2,3,1)],
    source: ties+'bv2261_y2fbpc_tiebreak_recorded_cycle', bv: 'y2fbpc', race: 2,
    lot: ['Anika','Cleo','Beto'],
    question: 'Can everyone beat someone?',
    lesson: 'Anika beats Beto, Beto beats Cleo, and Cleo beats Anika. Each win is 4–2. What if one more voter picks Cleo first and Anika second?',
    action: 'Add Cleo › Anika › Beto', append: [2,3,1],
    after: 'Each still wins once. Cleo wins by three and loses by one, for a net margin of +2. The margins break the tie.'
  },
  pets: {
    title:'Pets · Why Cat wins', names:['Dog','Cat','Fish'], compare:true, pair:true,
    rows:[...copies(9,1,2,3),...copies(7,3,2,1),...copies(6,3,1,2)],
    replace:[...copies(9,1,2,3),...copies(7,3,2,1),...copies(6,2,1,3)],
    question:'Why do Ranked Robin and Schulze choose Cat?',
    lesson:'Read the 22 STAR ballots in order of preference. The 13 voters who like Cat or Fish best prefer Cat to Dog. Nine Dog fans join the six Cat fans to put Cat over Fish. No winning path can lead back to Cat.',
    action:'Move Dog above Fish for the six Cat fans',
    after:'Cat still beats both rivals. In instant runoff, Cat drops out first and all six votes now transfer to Dog, who wins 15–7.'
  },
  schulze: {
    title: 'Cycle · Different winners',
    names: ['Adèle','Camille','Sophie'],
    rows: [...copies(40,2,1,3), ...copies(35,1,3,2), ...copies(25,3,2,1)],
    replace: [...copies(40,2,1,3), ...copies(35,1,3,2), ...copies(25,2,3,1)],
    question: 'How can the same matchups give two winners?',
    lesson: 'Each candidate wins once. Ranked Robin uses the net margins. Schulze follows the strongest paths. Camille beats Adèle with 65 votes and Adèle beats Sophie with 75. The weaker win, 65, still beats Sophie’s 60 over Camille.',
    action: 'Swap second and third on Sophie’s 25 ballots',
    after: 'All 100 voters kept their first choice. Adèle now beats Camille 60–40 and Sophie 75–25. Both methods elect Adèle.'
  },
  empty: {
    title: 'Music · Start empty', names: ['Jazz','Rock','Folk'], rows: [],
    question: 'Can one ranking change the winner?',
    lesson: 'Start with two opposite rankings. Add a third ballot and rank only your favorite. Compare the matchups before and after.',
    action: 'Start with two opposite rankings', replace: [[1,2,3],[3,2,1]],
    after: 'The two ballots split every matchup. Try adding a ballot with just one choice ranked.'
  }
};
