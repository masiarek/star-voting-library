// The Full report. One Ranked Robin count as a YAML file, with every number the Lab has.
import {count, preference} from './count.mjs?v=3';
import {duel, headline, half, rcv, signed, story} from './report.mjs?v=2';
import {election, most, names as list, numbers, percent, sameBallots, say, steps, table, word} from '../../../voting_lab/yaml.mjs?v=3';

export const fits = (cells, names) => cells.some(Boolean) && cells.every(value => value === null || Number.isInteger(value) && value >= 0 && value <= names.length);
// A row such as Vanilla>Chocolate=Mint. Two signs in a row skip a rank, and a blank is left out.
const written = (cells, codes) => Array.from({length:Math.max(...cells)},(_,i) => codes.filter((__,c) => cells[c] === i+1).join('=')).join('>');

export function yamlReport({title,names,lot,cells,voters,bv}) {
  const rows = cells.map(row => row.map(rank => rank ?? 0)), item = {names,lot}, report = count(item,rows), n = rows.length;
  const {pairs,wins,draws,scores,ranked,leaders,among,total,order,condorcet,schulze} = report, winner = names[report.winner], best = Math.max(...leaders.map(i => among[i]));
  const other = rcv(names,rows), firsts = names.map((_,i) => rows.filter(row => { const top = Math.min(...row.filter(Boolean)); return row[i] === top && row.filter(rank => rank === top).length === 1; }).length);
  const by = leaders.length === 1 ? 'wins' : order ? lot ? 'lot' : 'column order, because there is no draw order' : leaders.filter(i => among[i] === best).length === 1 ? 'margins against the tied choices' : 'margins against every choice';
  const same = pairs.every(({a,b,left,right,equal}) => { const votes = rows.map(row => preference(row,a,b)); return left === votes.filter(v => v === a).length && right === votes.filter(v => v === b).length && equal === votes.filter(v => v === null).length; });
  // Only the methods that elect somebody else. The same winner again would only be clutter.
  const plurality = most(names,firsts), others = [
    ...other && !other.stopped && other.winner !== report.winner ? ['    RCV-IRV:',say(3,'winner',names[other.winner]),'      rounds:',
      ...other.rounds.map(({active,votes,out,exhausted}) => numbers(3,'- votes',active.map(i => [names[i],votes[i]]))+(exhausted ? '\n        no_choice_left: '+exhausted : '')+(out !== undefined ? '\n        out: '+word(names[out]) : ''))] : [],
    ...schulze.different ? ['    Schulze:',list(3,schulze.winners.length > 1 ? 'tied' : 'winner',schulze.winners.map(i => names[i])),
      '      strongest_paths:',...names.map((name,i) => numbers(4,JSON.stringify(name),names.map((to,j) => [to,schulze.paths[i][j]]).filter((_,j) => j !== i)))] : [],
    ...names.includes(plurality) && plurality !== winner ? ['    Plurality:',say(3,'winner',plurality),numbers(3,'first_choices',names.map((name,i) => [name,firsts[i]]))] : []
  ];
  return [
    election({title,method:'RankedRobin',names,lotOrder:lot,cells:rows,voters,winners:[winner],id:bv,grid:{note:'best first. A choice that is missing was left blank and ranks last',row:written}},'Ranked Robin Lab'),
    ['lab_report:',say(1,'result',headline(report,item)),steps(1,'why',story(report,item)),
      '  ballots: {counted: '+n+', with_a_blank: '+rows.filter(row => row.includes(0)).length+', with_equal_ranks: '+rows.filter(row => { const ranks = row.filter(Boolean); return new Set(ranks).size < ranks.length; }).length+'}'].join('\n'),
    ['  matchups:',say(2,'rule','Each ballot votes for the choice it ranks higher. The choice with more votes wins the matchup.'),'    pairs:',
      ...pairs.map(duel).map(({a,b,x,y,equal,draw}) => {
        const side = pick => voters.filter((_,v) => preference(rows[v],a,b) === pick);
        return ['      - '+(draw ? 'draw: '+JSON.stringify(names[a]+' and '+names[b]) : 'winner: '+word(names[a])),
          '        votes: {'+word(names[a])+': '+x+', '+word(names[b])+': '+y+', Equal: '+equal+'}',
          ...x+y ? ['        of_ballots_with_a_preference: {'+word(names[a])+': '+percent(x,x+y)+', '+word(names[b])+': '+percent(y,x+y)+'}'] : [],
          '        voters:',list(5,word(names[a]),side(a)),list(5,word(names[b]),side(b)),list(5,'Equal',side(null))].join('\n');
      }),say(2,'beats_every_other',condorcet ? winner : 'nobody')+'   # the Condorcet winner'].join('\n'),
    ['  standings:',say(2,'rule','A win counts 1, and a draw counts ½ for both. The most wins the election.'),
      table(2,'choices',ranked.map(i => [names[i],[['score',scores[i]],['wins',wins[i]],['draws',draws[i]],['losses',names.length-1-wins[i]-draws[i]],['margin',signed(total[i]).replace('−','-')]]]),'margin is all votes for a choice minus all votes against it')].join('\n'),
    leaders.length > 1 && ['  tiebreak:',list(2,'tied',leaders.map(i => names[i])),numbers(2,'margins_against_the_tied_choices',leaders.map(i => [names[i],among[i]])),
      ...by === 'margins against the tied choices' ? [] : [numbers(2,'margins_against_every_choice',leaders.filter(i => among[i] === best).map(i => [names[i],total[i]]))],
      ...order ? [list(2,lot ? 'draw_order' : 'column_order',lot ?? names)] : []].join('\n'),
    [say(1,'winner',winner),say(1,'decided_by',by)].join('\n'),
    table(1,'ranks',names.map((name,c) => [name,[...names.map((_,i) => [i+1,rows.filter(row => row[c] === i+1).length]),['blank',rows.filter(row => !row[c]).length]]]),'how many ballots gave each rank'),
    sameBallots(1,cells,'ranks'),
    others.length > 0 && ['  other_methods:   # only those with a different winner','    note: The same rankings, counted another way. People might vote differently with another method.',...others].join('\n'),
    ['  checks:   # this page counts again and compares','    matchups: '+(same ? 'same' : 'DIFFERENT')].join('\n')
  ].filter(Boolean).join('\n\n')+'\n';
}
