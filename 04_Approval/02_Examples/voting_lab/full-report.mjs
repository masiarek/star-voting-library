// The Full report. One Approval count as a YAML file, with every number the Lab has.
import {count} from './count.mjs?v=2';
import {headline, perBallot, story} from './report.mjs?v=3';
import {election, headToHead, names as list, numbers, percent, sameBallots, say, steps, table} from '../../../voting_lab/yaml.mjs?v=3';

export const fits = cells => cells.includes(1) && cells.every(value => value === null || value === 0 || value === 1);

export function yamlReport({title,names,lot,cells,voters,bv}) {
  const rows = cells.map(row => row.map(value => value ?? 0)), item = {names,lot}, report = count(item,rows), {totals,ranked,winner,marks} = report;
  const n = rows.length, first = ranked.filter(i => totals[i] === totals[ranked[0]]), who = i => voters.filter((_,v) => rows[v][i]);
  return [
    election({title,method:'Approval',names,lotOrder:lot,cells:rows,voters,winners:[winner],id:bv,grid:{note:'1 is a check mark'}},'Approval Voting Lab'),
    ['lab_report:',say(1,'result',headline(report,item)),steps(1,'why',story(report,item)),
      '  ballots: {counted: '+n+', check_marks: '+marks+', average_per_ballot: '+(marks/n).toFixed(2)+'}'].join('\n'),
    ['  count:',say(2,'rule','Each check mark adds 1 to that choice. The most check marks win.'),
      table(2,'check_marks',ranked.map(i => [names[i],[['votes',totals[i]],['of_all_ballots',percent(totals[i],n)]]]),'one ballot can check several, so these can add up to more than 100%'),
      '    voters:',...ranked.map(i => list(3,JSON.stringify(names[i]),who(i)))].join('\n'),
    first.length > 1 && ['  tiebreak:',list(2,'tied',first.map(i => names[i])),list(2,lot ? 'draw_order' : 'column_order',lot ?? names),say(2,'rule','The first tied choice in this order wins.')].join('\n'),
    [say(1,'winner',winner),say(1,'decided_by',first.length > 1 ? lot ? 'lot' : 'column order, because there is no draw order' : 'check marks')].join('\n'),
    ['  check_marks_per_ballot:   # check marks, and how many ballots have that many',...perBallot(rows).map(([boxes,ballots]) => '    '+boxes+': '+ballots)].join('\n'),
    ['  checked_together:   # voters who checked both',...names.map((name,i) => numbers(2,JSON.stringify(name),names.map((other,j) => [other,i === j ? null : rows.filter(row => row[i] && row[j]).length]).filter(([,both]) => both !== null)))].join('\n'),
    sameBallots(1,rows,'marks'),
    headToHead(1,names,rows),
    ['  checks:   # this page counts again and compares',
      '    check_marks: '+(totals.every((total,i) => total === who(i).length) && marks === rows.flat().filter(Boolean).length ? 'same' : 'DIFFERENT')].join('\n')
  ].filter(Boolean).join('\n\n')+'\n';
}
