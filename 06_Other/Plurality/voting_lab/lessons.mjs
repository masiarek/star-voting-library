// The scenarios of the one-screen Lab, in teaching order. The ballots come from the linked Library cases, and
// test_one_screen_labs.py counts every step again. scenarios.mjs has the earlier Lab's words for the same ballots.
import {lessons as earlier} from './scenarios.mjs?v=2';
import {pageOf} from '../../../voting_lab/steps.mjs?v=2';

// Pets left the menu. A link to it still opens.
export const menu = {
  'Basics': ['friends','chocolate','rest','blank'],
  'Ties': ['lunch']
};
const from = (key,words) => {
  const {names,rows,lot,source,bv,race} = earlier[key];
  return {names,rows,lot,source,bv,race,page:source && pageOf(source),...words};
};

export const lessons = {
  // The first choices of the same five friends as in Ice cream · Runoff surprise in the STAR Voting Lab.
  friends:{
    title:'Five friends · Ice cream', names:['Vanilla','Chocolate','Mint'],
    rows:[[1,0,0],[1,0,0],[1,0,0],[0,1,0],[0,1,0]], lot:['Mint','Vanilla','Chocolate'],
    source:'../../method_comparisons/ice_cream/cases/bv2307_qfd68v_ice_cream_plurality', bv:'qfd68v', race:3, closed:true,
    page:pageOf('../../method_comparisons/ice_cream/cases/bv2307_qfd68v_ice_cream_plurality'),
    shows:'See one vote per ballot, a majority and a tie.',
    question:'Which flavor wins?',
    lesson:'Each friend votes for one flavor. Vanilla wins with 3 of 5 votes. That is more than half, so it is a majority. Now a friend who likes Chocolate best joins.',
    steps:[
      {add:[0,1,0],title:'A tie',
        text:'Vanilla and Chocolate both have 3 votes, so the draw order decides. Vanilla comes before Chocolate there. Add one more Chocolate fan.'},
      {add:[0,1,0],title:'Chocolate wins',
        text:'Chocolate has 4 of 7 votes, and Vanilla has 3. One vote was enough to end the tie.'}
    ]
  },
  chocolate:from('chocolate',{
    title:'Chocolate · Split vote', closed:true,
    shows:'See two similar choices split their votes.',
    question:'Can the largest group lose?',
    lesson:'Four of seven people vote for a chocolate, but they split 2 and 2. So Vanilla wins with 3 votes. What if the two Dark fans vote for Milk?',
    steps:[{label:'Move both Dark votes to Milk',change:[[2,0,1],[2,1,0],[3,0,1],[3,1,0]],title:'Milk wins',
      text:'Milk has 4 votes and Vanilla still has 3. The Dark fans had to give up their first choice for that. This problem is called vote splitting.'}],
    more:['What vote splitting does ↗','../../../07_Concepts/topics/spoiler_effect.html']
  }),
  rest:{
    title:'Chocolate against the rest', names:['Chocolate','Vanilla','Mint','Strawberry','Coffee'],
    rows:[[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],
    lot:['Chocolate','Coffee','Strawberry','Mint','Vanilla'],
    source:'cases/bv2391_r4pryf_lab_chocolate_rest_plurality', bv:'r4pryf', race:1, closed:true,
    page:pageOf('cases/bv2391_r4pryf_lab_chocolate_rest_plurality'),
    shows:'See one group beat a majority that splits its votes.',
    question:'Did most friends vote for Chocolate?',
    lesson:'No. Chocolate has 3 of 7 votes. The other four friends each love a different flavor, so they split their votes 1–1–1–1. What if all four vote for Vanilla?',
    steps:[{label:'All four for Vanilla',change:[[4,2,0],[4,1,1],[5,3,0],[5,1,1],[6,4,0],[6,1,1]],title:'Vanilla wins',
      text:'Vanilla has 4 votes and Chocolate has 3. Three friends had to give up their favorite for that. With stars, they don’t have to.'}],
    more:['Same voters in STAR ↗','https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=rest']
  },
  lunch:from('lunch',{
    title:'Lunch · Two leaders',
    shows:'See a tie, and what this ballot can’t tell you.',
    question:'Which lunch would the Pizza fan pick next?',
    lesson:'Sushi and Tacos both have 2 votes, so the draw order decides, and Sushi comes first. Ella voted for Pizza. Nobody asked which of the other two Ella likes more. What if it is Tacos?',
    steps:[{label:'Move Ella’s vote to Tacos',change:[[4,2,0],[4,1,1]],title:'Tacos wins',
      text:'Tacos has 3 of 5 votes now. One second choice would have settled the tie, but a choose-one ballot has no room for it.'}]
  }),
  pets:from('pets',{
    title:'Pets · 9 of 22 votes', question:'Can 9 of 22 votes win?',
    lesson:'Dog wins with 9 votes. The other 13 voters split between Fish and Cat. A majority would be 12 votes.',
    steps:[{label:'Move two Dog votes to Fish',change:[[0,0,0],[0,2,1],[1,0,0],[1,2,1]],title:'Fish wins',
      text:'Now Fish has 9 votes, and Dog has 7. Fish has no majority either.'}]
  }),
  blank:{
    title:'Blank grid · Your own group', names:['Chocolate','Vanilla','Mint','Strawberry'], rows:[],
    shows:'Count one vote per person in your own group.',
    question:'Which flavor does your group pick?',
    lesson:'Ask each person for one favorite flavor, and choose it in that person’s row. Or paste rows from Google Sheets or Excel, with 1 for the vote.'
  }
};
