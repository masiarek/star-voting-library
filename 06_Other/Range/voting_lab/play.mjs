import {lessons, menu} from './lessons.mjs?v=1';
import {lessons as earlier} from './scenarios.mjs?v=1';
import {count} from './count.mjs?v=3';
import {headline, points, reportText, story, words} from './report.mjs?v=4';
import {fits} from './full-report.mjs?v=4';
import {scores} from '../../../voting_lab/ballot-kinds.mjs?v=3';
import {bar, h, rule, startLab} from '../../../voting_lab/one-screen.mjs?v=12';

startLab({
  method:'range', lessons, menu, old:{empty:'blank'}, earlier:Object.keys(earlier),
  kind:({max}) => scores(max,'point'), fits, count, headline, story, reportText, words,
  foot:{title:'Total',values:({totals}) => totals},
  start:'Type a score to start.',
  // A full bar is the top score from everyone.
  bars:({item:{names,max},report:{totals,ranked,winner,tie},ballots,row,voter,color}) => {
    const most = max*ballots.length;
    return {key:'part of each total',totals:[h('h2',{},'Total points'),rule('Every score counts, from 0 to '+max+'. The highest total wins.',tie.length),h('p',{class:'tip'},'A full bar is '+max+' points from everyone, '+most+' in all.'),
      ...ranked.map(i => bar({name:names[i],color:color(names[i]),size:totals[i]/most,badge:i === winner && 'Wins',mark:row ? row[i]/most : 0,own:row && [voter,row[i]],caption:points(totals[i])}))]};
  }
});
