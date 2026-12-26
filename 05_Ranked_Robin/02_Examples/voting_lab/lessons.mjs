// The scenarios of the one-screen Lab, in teaching order. The ballots come from the linked Library cases, and
// test_one_screen_labs.py counts every step again. scenarios.mjs has the earlier Lab's words for the same ballots.
import {lessons as earlier} from './scenarios.mjs?v=3';
import {pageOf} from '../../../voting_lab/steps.mjs?v=2';

// The others left the menu. Links to them still open.
export const menu = {
  'Basics': ['friends','chocolate','blank'],
  'Go further': ['nine','schulze'],
  'Ties': ['circle','trees']
};
const from = (key,words) => {
  const {names,rows,lot,source,bv,race} = earlier[key];
  return {names,rows,lot,source,bv,race,page:source && pageOf(source),...words};
};
const everyone = (first,last,cells) => Array.from({length:last-first+1},(_,i) => cells.map(([c,value]) => [first+i,c,value])).flat();
const council = ['How RCV-IRV counts ↗','../../../06_Other/RCV_IRV/concepts/RCV-IRV-Hare.html'];

// pair is the matchup that the ballots show first.
export const lessons = {
  // The same five friends as in Ice cream · Runoff surprise in the STAR Voting Lab, with their stars as ranks.
  friends:{
    title:'Five friends · Ice cream', names:['Vanilla','Chocolate','Mint'],
    rows:[[1,2,2],[1,2,3],[1,2,3],[3,1,2],[3,1,2]],
    page:pageOf('../../01_STAR/02_Examples/voting_lab/cases/bv2299_77qq74_lab_ice_cream'), star:true,
    shows:'See how every pair of choices meets, and what a draw is worth.',
    question:'Which flavor wins every matchup?',
    lesson:'Each friend ranks the flavors, and 1 is best. Then every pair of flavors meets. Vanilla beats Chocolate 3–2 and Mint 3–2, so Vanilla wins. Now add a friend who likes Chocolate best.',
    steps:[
      {add:[3,1,2],title:'A draw counts ½',
        text:'Vanilla and Chocolate draw 3–3, so each gets ½. Chocolate also beats Mint 5–0, which makes 1½ wins. Vanilla has two draws, which make 1. Add one more Chocolate fan.'},
      {add:[3,1,2],title:'Chocolate wins every matchup',
        text:'Chocolate beats Vanilla 4–3 and Mint 6–0. A choice that wins every matchup always wins the election.'}
    ]
  },
  chocolate:from('chocolate',{
    title:'Chocolate · No split vote', pair:1, closed:true,
    shows:'See why two similar choices don’t hurt each other, and what a blank does.',
    question:'Do two chocolates split the vote?',
    lesson:'Vanilla has the most first ranks, three of seven. But all four chocolate fans rank Milk above Vanilla, so Milk beats Vanilla 4–3. Milk beats Dark 5–2 too. What if the two Dark fans leave Milk blank?',
    steps:[{label:'Clear Milk for both Dark fans',change:[[2,0,0],[3,0,0]],title:'Vanilla wins on margins',
      text:'A blank ranks last. So the two Dark fans now vote for Vanilla against Milk, and Vanilla wins that matchup 5–2. Every choice wins one matchup and loses one. Vanilla has the best margin, +2.'}]
  }),
  nine:from('nine',{
    title:'Council · Two more ballots', pair:2,
    shows:'See two extra ballots change the RCV-IRV winner but not the Ranked Robin winner.',
    question:'Can two more ballots change the winner?',
    lesson:'Beth beats Andy 6–3 and Carl 5–4. RCV-IRV elects Beth too, as the text report shows below the result. Now add two voters who rank Andy first, Beth second and Carl last.',
    steps:[{label:'Add two Andy fans',add:[[1,2,3],[1,2,3]],title:'Only in RCV-IRV',
      text:'Beth still beats Andy 6–5 and Carl 7–4. In RCV-IRV, Beth now has the fewest first choices, drops out, and Carl wins 7–4. The two new voters ranked Carl last.'}],
    more:council
  }),
  schulze:from('schulze',{
    title:'Cycle · Two ways to break it',
    shows:'See Ranked Robin and Schulze pick different winners from the same matchups.',
    question:'What if everyone beats someone?',
    lesson:'Camille beats Adèle 65–35, Adèle beats Sophie 75–25, and Sophie beats Camille 60–40. Ranked Robin compares the margins, and Adèle has the best one, +20. Schulze, another way to count, picks Camille.',
    steps:[{label:'Swap 2 and 3 for Sophie’s fans',change:everyone(75,99,[[0,2],[1,3]]),title:'No cycle, no disagreement',
      text:'Nobody’s first choice changed. Adèle now beats Camille 60–40 and Sophie 75–25, so Ranked Robin and Schulze both pick Adèle.'}],
    more:['How the two rules compare ↗','../../../method_comparisons/robin_star/index.html']
  }),
  circle:{
    title:'Circle · A perfect tie', names:['Chocolate','Vanilla','Mint'], rows:[[1,2,3],[3,1,2],[2,3,1]], lot:['Chocolate','Vanilla','Mint'],
    source:'cases/bv2375_2cyyxj_1_three_flavors_circle', page:pageOf('cases/bv2375_2cyyxj_1_three_flavors_circle'), bv:'2cyyxj', race:1, closed:true,
    shows:'See a tie that only the draw order can break.',
    question:'What if three flavors go in a circle?',
    lesson:'Chocolate beats Vanilla, Vanilla beats Mint, and Mint beats Chocolate, each 2–1. Everyone has one win, and every margin is 0. So the draw order decides, and Chocolate comes first there.',
    steps:[{add:[2,3,1],title:'One ballot breaks the circle',
      text:'Mint beats Chocolate 3–1 and draws 2–2 with Vanilla. That is 1½ wins. Chocolate has 1 win and Vanilla ½.'}]
  },
  trees:from('trees',{
    title:'Trees · Two leaders',
    shows:'See the matchup between two leaders break their tie.',
    question:'Which of the two leaders wins?',
    lesson:'Alder and Birch each win two matchups. Then only the votes between the two leaders count. Alder beat Birch 5–4, so Alder has the better margin and wins.',
    steps:[{label:'Swap 1 and 2 on Abby’s ballot',change:[[0,0,2],[0,1,1]],title:'Birch wins every matchup',
      text:'Now Birch beats Alder 5–4. That makes three wins, so there is no tie to break.'}]
  }),
  fruit:from('fruit',{
    title:'Fruit · Equal ranks', question:'Can a voter like two fruits equally?',
    lesson:'Banana beats Orange 2–1 and Apple 2–1. What if the first voter ranks Banana and Orange both 1?',
    steps:[{label:'Rank both 1 on Abby’s ballot',change:[[0,1,1]],title:'Orange wins on margins',
      text:'Abby gives neither fruit a vote in their matchup, so it is a 1–1 draw. Both have 1½ wins. Against every choice, Orange has a margin of +3 and Banana of +1.'}]
  }),
  eleven:from('eleven',{
    title:'Council · Eleven ballots', pair:2, question:'Why do the two counts differ?',
    lesson:'Beth beats Andy 6–5 and Carl 7–4. In RCV-IRV, Beth has the fewest first choices, drops out, and Carl wins 7–4.', more:council
  }),
  colors:from('colors',{
    title:'Colors · Many blanks', pair:3, question:'How do two blanks count?',
    lesson:'Seven voters rank only Purple. Their blanks for Green and Blue count as equal, so those ballots give neither a vote. Green beats Blue 7–4 on the ballots that rank one above the other.',
    steps:[{label:'Rank Blue 4 on Abby’s ballot',change:[[0,2,4]],title:'Any rank beats a blank',
      text:'Abby’s ballot now votes for Blue against Green, 7–5. Green and Blue still have two wins each, and Green still wins on margins.'}]
  }),
  draws:from('draws',{
    title:'Draws · Six orders', question:'What if every matchup is a draw?',
    lesson:'All six possible rankings appear once, so every matchup is 3–3. Nothing separates the three, and the draw order decides.'
  }),
  cycle:from('cycle',{
    title:'Cycle · One win each', question:'Can everyone beat someone?',
    lesson:'Anika beats Beto, Beto beats Cleo, and Cleo beats Anika, each 4–2. All margins are 0, so the draw order decides.',
    steps:[{add:[2,3,1],title:'Cleo wins on margins',
      text:'Everyone still has one win. Cleo won by 3 votes and lost by 1, so Cleo has a margin of +2. Anika has 0 and Beto −2.'}]
  }),
  pets:from('pets',{
    title:'Pets · Why Cat wins', pair:0, question:'Who beats both of the others?',
    lesson:'Cat beats Dog 13–9 and Fish 15–7. RCV-IRV drops Cat first, because only six voters rank Cat first, and Fish wins.',
    steps:[{label:'Move Dog above Fish for Cat’s fans',change:everyone(16,21,[[0,2],[2,3]]),title:'Cat still wins',
      text:'Cat still beats Dog 13–9 and Fish 15–7. In RCV-IRV the six votes now go to Dog, and Dog wins 15–7.'}]
  }),
  blank:{
    title:'Blank grid · Your own group', names:['Chocolate','Vanilla','Mint','Strawberry'], rows:[],
    shows:'Rank with your own group.',
    question:'How would your group rank them?',
    lesson:'Ask each person for their order, with 1 for the best. Equal ranks are fine. Or paste rows from Google Sheets or Excel.'
  }
};
