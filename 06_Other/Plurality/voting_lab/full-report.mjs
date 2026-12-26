// The Full report. One Plurality count as a YAML file, with every number the Lab has.
import {count} from './count.mjs?v=2';
import {headline, majority, story, top} from './report.mjs?v=1';
import {election, names as list, percent, say, steps, table} from '../../../voting_lab/yaml.mjs?v=3';

export const fits = cells => cells.filter(value => value === 1).length === 1 && cells.every(value => value === null || value === 0 || value === 1);

export function yamlReport({title,names,lot,cells,voters,bv}) {
  const rows = cells.map(row => row.map(value => value ?? 0)), item = {names,lot}, report = count(item,rows), {totals,ranked,winner,marks} = report;
  const first = top(report), most = totals[ranked[0]], need = majority(marks), who = i => voters.filter((_,v) => rows[v][i]);
  return [
    election({title,method:'Plurality',names,lotOrder:lot,cells:rows,voters,winners:[winner],id:bv,grid:{note:'1 is the vote'}},'Plurality Lab'),
    ['lab_report:',say(1,'result',headline(report,item)),steps(1,'why',story(report,item)),'  ballots: {counted: '+rows.length+'}'].join('\n'),
    ['  count:',say(2,'rule','Each ballot has one vote. The most votes win.'),
      table(2,'votes',ranked.map(i => [names[i],[['votes',totals[i]],['of_all_votes',percent(totals[i],marks)]]])),
      '    voters:',...ranked.map(i => list(3,JSON.stringify(names[i]),who(i)))].join('\n'),
    first.length > 1 && ['  tiebreak:',list(2,'tied',first.map(i => names[i])),list(2,lot ? 'draw_order' : 'column_order',lot ?? names),say(2,'rule','The first tied choice in this order wins.')].join('\n'),
    [say(1,'winner',winner),say(1,'decided_by',first.length > 1 ? lot ? 'lot' : 'column order, because there is no draw order' : 'votes')].join('\n'),
    ['  majority:   # more than half of the votes. Plurality doesn’t need one','    votes_needed: '+need,say(2,'reached_by',most >= need ? winner : 'nobody'),
      '    voted_for_someone_else: '+(marks-totals[names.indexOf(winner)])+'   # not for the winner'].join('\n'),
    ['  other_methods:',say(2,'note','A choose-one ballot shows only the favorite, so no other method can be counted from these votes.')].join('\n'),
    ['  checks:   # this page counts again and compares','    votes: '+(totals.every((total,i) => total === who(i).length) && marks === rows.length ? 'same' : 'DIFFERENT')].join('\n')
  ].filter(Boolean).join('\n\n')+'\n';
}
