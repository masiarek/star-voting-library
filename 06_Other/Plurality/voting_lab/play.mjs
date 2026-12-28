import {lessons, menu} from './lessons.mjs?v=2';
import {lessons as earlier} from './scenarios.mjs?v=2';
import {count, rate} from './count.mjs?v=2';
import {headline, reportText, story, words} from './report.mjs?v=2';
import {fits} from './full-report.mjs?v=3';
import {marks} from '../../../voting_lab/ballot-kinds.mjs?v=3';
import {bar, h, plural, rule, startLab} from '../../../voting_lab/one-screen.mjs?v=10';

const one = marks(true);
startLab({
  method:'plurality', lessons, menu, old:{empty:'blank'}, earlier:Object.keys(earlier),
  kind:() => one, fits, count, headline, story, reportText, words,
  foot:{title:'Total',values:({totals}) => totals},
  start:'Check a box to start.',
  bars:({item:{names},report:{totals,ranked,winner,tie,marks:all},row,color}) => ({key:'votes',totals:[h('h2',{},'Votes'),rule('Each ballot has one vote. The most votes win.',tie.length),
    ...ranked.map(i => bar({name:names[i],color:color(names[i]),size:totals[i]/all,badge:names[i] === winner && 'Wins',
      mark:row?.[i] ? 1/all : 0,caption:plural(totals[i],'vote')+' · '+rate(totals[i],all)}))]})
});
