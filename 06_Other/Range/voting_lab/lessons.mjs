// The scenarios of the one-screen Lab, in teaching order. The ballots come from the linked Library cases, and
// test_one_screen_labs.py counts every step again. scenarios.mjs has the earlier Lab's words for the same ballots.
import {lessons as earlier} from './scenarios.mjs?v=1';
import {pageOf} from '../../../voting_lab/steps.mjs?v=2';

// Club left the menu, and a link to it still opens. Sullivan needs scores up to 10, so its link opens the earlier page.
export const menu = {
  'Basics': ['friends','trees','blank'],
  'Go further': ['lunch'],
  'Ties': ['dessert']
};
const from = (key,words) => {
  const {names,rows,max,source} = earlier[key];
  return {names,rows,max,source,page:source && pageOf(source),...words};
};
const star = name => ({page:pageOf('../../01_STAR/02_Examples/voting_lab/cases/'+name), star:true});

export const lessons = {
  // The same five ballots as in Ice cream · Runoff surprise in the STAR Voting Lab.
  friends:{
    title:'Five friends · Ice cream', max:5, names:['Vanilla','Chocolate','Mint'],
    rows:[[5,0,0],[5,4,1],[5,4,1],[0,5,2],[0,5,2]], ...star('bv2299_77qq74_lab_ice_cream'),
    shows:'See how scores add up, and what happens when two friends score a flavor lower.',
    question:'Which flavor wins?',
    lesson:'Add each column. Chocolate wins with 18 points, and Vanilla has 15. Ben and Cara like Vanilla best, and their 4s for Chocolate add 8 of its points. What if both give Chocolate a 0?',
    steps:[{label:'Give Chocolate 0 on both ballots',change:[[1,1,0],[2,1,0]],title:'Vanilla wins',
      text:'Chocolate drops to 10 points, so Vanilla wins with 15. Nobody changed their favorite. In Range Voting, points for your second choice can make your favorite lose.'}],
    more:['Why STAR adds a runoff ↗','../concepts/range_voting.html']
  },
  trees:from('trees',{
    title:'Trees · Scores from 0 to 9',
    shows:'Try a longer scale, and see a second choice win.',
    question:'Can a second choice win?',
    lesson:'This ballot goes from 0 to 9. Birch gets the top score from only two voters, but everyone gives it a 6 or more. So Birch wins with 39 points. What if Ash’s two fans give Birch a 0?',
    steps:[{label:'Give Birch 0 on both ballots',change:[[0,1,0],[1,1,0]],title:'Birch still wins',
      text:'Birch loses 13 points and still leads, 26 to 25. Cedar is only 1 point behind now. Every point counts, not only the top scores.'}]
  }),
  lunch:from('lunch',{
    title:'Lunch · A one-point lead', ...star('bv2300_qdpg77_lab_lunch'),
    shows:'See the highest total win, although two of three voters prefer another choice.',
    question:'Which lunch do most people prefer?',
    lesson:'Tacos wins, 11 points to 10. But Abby and Ben both score Pizza higher than Tacos. STAR adds a runoff with one vote per ballot, and there Pizza wins 2–1. What if Abby scores Tacos lower?',
    steps:[{label:'Give Tacos 2 on Abby’s ballot',change:[[0,1,2]],title:'Pizza wins',
      text:'Tacos loses 2 points, so Pizza wins 10 to 9. Abby liked Pizza best before too. In Range the size of the gap counts. In a STAR runoff only the order counts.'}]
  }),
  dessert:from('dessert',{
    title:'Dessert · One point decides', ...star('bv2301_w4jf67_lab_dessert'),
    shows:'See one point decide, and what happens without it.',
    question:'How much is one point worth?',
    lesson:'Abby and Ben give Cake and Pie a 5 each, so they add the same to both. Cara gives Pie a single point, and Pie wins, 11 to 10. What if Cara gives Pie a 0?',
    steps:[{label:'Give Pie 0 on Cara’s ballot',change:[[2,1,0]],title:'A tie',
      text:'Cake and Pie both have 10 points. This example has no draw order, so the first column wins, and that is Cake. A real election decides before the vote how to break a tie.'}]
  }),
  club:from('club',{
    title:'Club · Two top scores', question:'Can two choices get a 5?',
    lesson:'The last voter gives both Beth and Cole a 5. Beth wins with 21 points, and Cole has 15. What if that voter gives Beth a 0?',
    steps:[{label:'Give Beth 0 on Ella’s ballot',change:[[4,1,0]],title:'Beth still wins',
      text:'Beth drops to 16 points, and Cole still has 15. A score for one choice never changes the points of another.'}]
  }),
  blank:{
    title:'Blank grid · Your own group', max:5, names:['Chocolate','Vanilla','Mint','Strawberry'], rows:[],
    shows:'Score with your own group.',
    question:'How would your group score them?',
    lesson:'Ask each person for a score from 0 to 5 for every flavor. Or paste rows from Google Sheets or Excel.'
  }
};
