// The Full report. One Range count as a YAML file, with every number the Lab has.
import {count} from './count.mjs?v=3';
import {headline, star, story} from './report.mjs?v=2';
import {election, headToHead, names as list, numbers, percent, sameBallots, say, scores, steps, table, word} from '../../../voting_lab/yaml.mjs?v=3';

export const fits = (cells, names, max = 5) => cells.some(value => value !== null) && cells.every(value => value === null || Number.isInteger(value) && value >= 0 && value <= max);

export function yamlReport({title,names,lot,max = 5,cells,voters,bv}) {
  const rows = cells.map(row => row.map(score => score ?? 0)), item = {names,lot,max}, report = count(item,rows), {totals,ranked,leaders,tie} = report;
  const n = rows.length, winner = names[report.winner], other = star(item,rows);
  return [
    election({title,method:'Range',names,lotOrder:lot,cells,voters,winners:[winner],id:bv,grid:{note:max+' is best and 0 is worst'}},'Range Voting Lab'),
    ['lab_report:',say(1,'result',headline(report,item)),steps(1,'why',story(report,item)),
      '  ballots: {counted: '+n+', with_a_blank: '+cells.filter(row => row.includes(null)).length+', all_zeros: '+rows.filter(row => !row.some(Boolean)).length+'}',
      '  scale: {lowest: 0, highest: '+max+'}'].join('\n'),
    ['  count:',say(2,'rule','Add all scores of each choice. The highest total wins.'),
      table(2,'totals',ranked.map(i => [names[i],[['points',totals[i]],['average',(totals[i]/n).toFixed(2)],['of_the_most_possible',percent(totals[i],max*n)]]]),max*n+' points are possible, '+max+' from each ballot')].join('\n'),
    tie.length > 0 && ['  tiebreak:',list(2,'tied',leaders.map(i => names[i])),list(2,lot ? 'draw_order' : 'column_order',lot ?? names),say(2,'rule','The first tied choice in this order wins.')].join('\n'),
    [say(1,'winner',winner),say(1,'decided_by',tie.length ? lot ? 'lot' : 'column order, because there is no draw order' : 'points')].join('\n'),
    scores(1,names,cells,max,'points'),
    sameBallots(1,cells),
    headToHead(1,names,rows),
    ['  other_methods:','    note: The same scores, counted another way. People might vote differently with another method.','    STAR:',
      ...!other ? ['      winner: not counted','      note: STAR uses scores from 0 to 5, and this comparison needs three choices.']
        : [say(3,'winner',other.winner === undefined ? 'not decided' : names[other.winner]),list(3,'finalists',[other.first,other.second].map(([i]) => names[i])),
          '      runoff_votes: {'+[other.first,other.second].map(([i,votes]) => word(names[i])+': '+votes).join(', ')+', Equal Support: '+other.equal+'}',
          ...other.winner === undefined ? ['      note: A tie here needs a draw order.'] : []]].join('\n'),
    ['  checks:   # this page counts again and compares','    points: '+(totals.every((total,i) => total === rows.map(row => row[i]).reduce((sum,score) => sum+score,0)) ? 'same' : 'DIFFERENT')].join('\n')
  ].filter(Boolean).join('\n\n')+'\n';
}
