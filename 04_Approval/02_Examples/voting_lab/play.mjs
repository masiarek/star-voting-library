import {lessons, menu} from './lessons.mjs?v=3';
import {lessons as earlier} from './scenarios.mjs?v=1';
import {count} from './count.mjs?v=2';
import {headline, reportText, story, words} from './report.mjs?v=3';
import {fits} from './full-report.mjs?v=3';
import {marks} from '../../../voting_lab/ballot-kinds.mjs?v=3';
import {bar, h, plural, rule, startLab} from '../../../voting_lab/one-screen.mjs?v=11';

const boxes = marks();
startLab({
  method:'approval', lessons, menu, old:{empty:'blank'}, earlier:Object.keys(earlier),
  kind:() => boxes, fits, count, headline, story, reportText, words,
  foot:{title:'Total',values:({totals}) => totals},
  start:'Check a box to start.',
  bars:({item:{names},report:{totals,ranked,winner,tie},ballots,row,color}) => ({key:'check marks',totals:[h('h2',{},'Check marks'),rule('Each check mark adds 1 to that choice. The most check marks win.',tie.length),
    ...ranked.map(i => bar({name:names[i],color:color(names[i]),size:totals[i]/ballots.length,badge:names[i] === winner && 'Wins',
      mark:row?.[i] ? 1/ballots.length : 0,caption:totals[i]+' of '+plural(ballots.length,'ballot')}))]})
});
