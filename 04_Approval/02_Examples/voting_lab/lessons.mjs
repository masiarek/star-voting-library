// The scenarios of the one-screen Lab, in teaching order. The ballots come from the linked Library cases, and
// test_approval_lab.py counts every step again. scenarios.mjs has the earlier Lab's words for the same ballots.
import {lessons as earlier} from './scenarios.mjs?v=1';
import {pageOf} from '../../../voting_lab/steps.mjs?v=2';

// Pets, Strict and Favorites left the menu. Links to them still open.
export const menu = {
  'Basics': ['friends','fruit','blank'],
  'Go further': ['broad'],
  'Ties': ['club']
};
const from = (key,words) => {
  const {names,rows,lot,source,bv,race} = earlier[key];
  return {names,rows,lot,source,bv,race,page:pageOf(source),...words};
};
const ratings = ['The nine voters’ ratings ↗','../../../01_STAR/05_Practice/cases/cases_pages/ex13_opinions.html'];

export const lessons = {
  // The same five friends as in Ice cream · Runoff surprise in the STAR Voting Lab. A score of 3 or more is a check mark here.
  friends:{
    title:'Five friends · Ice cream', names:['Vanilla','Chocolate','Mint'],
    rows:[[1,0,0],[1,1,0],[1,1,0],[0,1,0],[0,1,0]], lot:['Mint','Vanilla','Chocolate'],
    source:'../../method_comparisons/ice_cream/cases/bv2307_qfd68v_ice_cream_approval', bv:'qfd68v', race:2, closed:true,
    page:pageOf('../../method_comparisons/ice_cream/cases/bv2307_qfd68v_ice_cream_approval'),
    shows:'See how check marks add up, and what happens when two friends check fewer flavors.',
    question:'Which flavor wins?',
    lesson:'Each friend checks every flavor they like. Ben and Cara like Vanilla best, and they check Chocolate too. So Chocolate wins with 4 check marks. What if those two check only Vanilla?',
    steps:[
      {label:'Uncheck Chocolate for both',change:[[1,1,0],[2,1,0]],title:'Vanilla wins',
        text:'Vanilla still has 3 check marks, and Chocolate has only 2 now. Nobody changed their favorite. Where people draw the line can change the winner. What if someone new checks Chocolate and Mint?'},
      {add:[0,1,1],title:'A tie',
        text:'Vanilla and Chocolate both have 3 check marks, so the draw order decides. Vanilla comes before Chocolate there.'}
    ]
  },
  fruit:from('fruit',{
    title:'Fruit · Every box checked',
    shows:'See what a ballot with every box checked does.',
    question:'Does checking everything help anyone?',
    lesson:'All three ballots check Orange, and two also check Banana. Add a ballot that checks every fruit. Does the order change?',
    steps:[{add:[1,1,1],title:'The order stays the same',
      text:'Every fruit gets 1 more, so Orange still leads Banana by 1, now 4 to 3. A ballot changes the order only if it leaves a box empty.'}]
  }),
  broad:from('broad',{
    title:'Panel · Where to draw the line',
    shows:'See the same nine opinions give three different winners.',
    question:'Whom would you check?',
    lesson:'Nine voters scored Ash, Beck and Cora from 0 to 5 stars. Here they check everyone with 3 stars or more, and Ash wins with 7. What if they need 4 stars for a check mark?',
    steps:[
      {label:'Check only 4 or 5 stars',change:[[3,2,0],[4,2,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0]],title:'Beck wins at 4 stars',
        text:'Beck keeps all 5 check marks. Ash drops from 7 to 3, and Cora from 6 to 4. What if they check only their favorite?'},
      {label:'Check only 5 stars',change:[[0,1,0],[1,1,0],[2,1,0]],title:'Cora wins at 5 stars',
        text:'Cora has 4 check marks, Ash 3 and Beck 2. The nine opinions never changed, but every line gave another winner. On a real ballot, each voter draws their own line.'}
    ],
    more:ratings
  }),
  strict:from('strict',{
    title:'Panel · 4 stars or more', question:'Who wins with fewer check marks?',
    lesson:'The nine voters check only people they gave 4 or 5 stars. Beck wins with 5. With 3 stars or more, Ash would win.', more:ratings
  }),
  favorites:from('favorites',{
    title:'Panel · Favorites only', question:'Can 4 of 9 be enough?',
    lesson:'Each voter checks only their favorite. Cora wins with 4 check marks, because Ash has 3 and Beck has 2. The most check marks win, even without half of the voters.', more:ratings
  }),
  club:from('club',{
    title:'Club · A close count',
    shows:'See what happens when two choices have the same number of check marks.',
    question:'What happens if Ann catches Bob?',
    lesson:'Bob has 4 check marks and Ann has 3. Add a ballot that checks only Ann.',
    steps:[
      {add:[1,0,0],title:'Bob wins the tie',text:'Ann and Bob both have 4 check marks, so the draw order decides. Bob comes before Ann there. What does one more vote for Ann do?'},
      {add:[1,0,0],title:'Ann wins',text:'Ann has 5 check marks and Bob has 4. A tie is gone as soon as one more ballot checks only one of the two.'}
    ]
  }),
  pets:from('pets',{
    title:'Pets · Two check marks each', question:'Can one choice be on every ballot?',
    lesson:'Everyone checks two pets, and Cat is on all 22 ballots. Dog has 9 check marks and Fish has 13.'
  }),
  blank:{
    title:'Blank grid · Your own group', names:['Chocolate','Vanilla','Mint','Strawberry'], rows:[],
    shows:'Count the check marks of your own group.',
    question:'Which flavors does your group like?',
    lesson:'Ask each person which flavors they like, and check those boxes. Or paste rows from Google Sheets or Excel, with 1 for a check mark.'
  }
};
