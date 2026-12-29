import {lessons, menu} from './lessons.mjs?v=3';
import {lessons as earlier} from './scenarios.mjs?v=3';
import {count, preference} from './count.mjs?v=3';
import {duel, half, headline, reportText, story, words} from './report.mjs?v=3';
import {fits} from './full-report.mjs?v=3';
import {ranks} from '../../../voting_lab/ballot-kinds.mjs?v=3';
import {bar, el, h, rule, startLab} from '../../../voting_lab/one-screen.mjs?v=12';

// The ballots show one matchup at a time. A click on a matchup, or the V key (for versus), shows another.
let shown = 0;
const show = n => { shown = n; lab.render(); };
const next = () => show((shown+1)%lab.view().report.pairs.length);
const compare = new URLSearchParams(location.search).get('compare') === 'irv';

function matchup({item:{names},report,ballots,row,color}, i) {
  const {a,b,x,y,equal} = duel(report.pairs[i]), vote = row && preference(row,a,b);
  const side = (choice,votes,style) => {
    const fill = h('b',{class:color(names[choice])+' '+style}), mine = h('i');
    fill.style.width = 100*votes/ballots.length+'%';
    if (vote === choice) { mine.style.width = 100/votes+'%'; fill.append(mine); }
    return fill;
  };
  return h('button',{class:'duel','aria-pressed':String(i === shown),title:'Show these votes in the ballots',onclick:() => show(i)},
    h('span',{class:'names'},h('strong',{class:color(names[a])},names[a]+' '+x),equal > 0 && h('span',{},equal+' equal'),h('strong',{class:color(names[b])},y+' '+names[b])),
    h('span',{class:'track','aria-hidden':'true'},side(a,x,'left'),side(b,y,'right')));
}

const lab = startLab({
  method:'robin', lessons, menu, old:{empty:'blank'}, earlier:Object.keys(earlier),
  kind:({names}) => ranks(names.length), fits, count, headline, story, reportText, words,
  foot:{title:'Wins',values:({scores = []}) => scores.map(half)},
  start:'Type a rank to start. 1 is best.',
  opened:({pair = 0}) => { shown = pair; },
  columns:({item:{names},report:{pairs},ballots}) => {
    const {a,b,left,right} = pairs[shown];
    return [{title:names[a]+' or '+names[b]+'?',votes:ballots.map(row => names[preference(row,a,b)] ?? 'Equal'),total:left+'–'+right}];
  },
  keys:{v:{say:'Show the next matchup in the ballots',run:() => { if (lab.view().ballots.length) next(); }}},
  bars:view => {
    const {item:{names},report:{ranked,scores,winner,leaders},color} = view, most = names.length-1;
    return {key:'vote in each matchup',totals:[h('h2',{},'Matchup wins'),rule('A win counts 1, and a draw counts ½ for both. The choice with the most wins is elected.',leaders.length > 1),...ranked.map(i => bar({name:names[i],color:color(names[i]),size:scores[i]/most,badge:i === winner && 'Wins',caption:half(scores[i])+' of '+most}))],
      runoffs:[h('h2',{},'Matchups'),rule('Each ballot votes for the choice it ranks higher.'),h('p',{class:'tip'},'Click one to see its votes in the ballots.'),...view.report.pairs.map((_,i) => matchup(view,i))]};
  }
});
// Links from the RCV-IRV pages open the report at that count.
if (compare) {
  const title = [...el('text').querySelectorAll('b')].find(({textContent}) => textContent.startsWith('[RCV-IRV'));
  if (title) el('text').scrollTop = title.offsetTop-el('text').offsetTop;
}
