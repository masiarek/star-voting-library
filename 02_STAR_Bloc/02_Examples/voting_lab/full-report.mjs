// The Full report. One Bloc STAR count as a YAML file, with every number the Lab has.
import {count} from './count.mjs?v=6';
import {headline, story} from './report.mjs?v=17';
import {nextVoter} from '../../../voting_lab/ballots.mjs?v=10';
import {election, headToHead, most, names as list, numbers, runoff, sameBallots, say, scores, steps, totals} from '../../../voting_lab/yaml.mjs?v=3';

const usualVoters = (names, ballots) => {
  const voters = [];
  while (voters.length < ballots) voters.push(nextVoter(voters,names));
  return voters;
};

// The ballots follow the # in the link, so they stay in the browser. A dash is a blank, and the voters
// are named only if they aren't the usual ones in the usual order.
export function reportLink({title,names,lot,seats,cells,voters,bv}) {
  const link = new URLSearchParams({title,seats,rows:cells.map(row => row.map(score => score ?? '-').join('')).join('.')});
  for (const name of names) link.append('choice',name);
  if (lot) link.set('draw',lot.map(name => names.indexOf(name)).join('.'));
  const usual = usualVoters(names,cells.length);
  if (voters.some((name,i) => name !== usual[i])) for (const name of voters) link.append('voter',name);
  if (bv) link.set('bv',bv);
  return 'full-report.html#'+link;
}
// Null when an edited link doesn't describe a count.
export function readReport(hash) {
  const link = new URLSearchParams(hash.replace(/^#/,'')), text = name => name.replace(/\p{C}/gu,'').trim();
  const names = link.getAll('choice').map(text), written = (link.get('rows') ?? '').split('.').filter(Boolean), seats = Number(link.get('seats'));
  const draw = link.get('draw')?.split('.').map(Number), bv = link.get('bv');
  if (new Set(names).size !== names.length || names.length > 10 || names.some(name => !name || name === 'Equal Support')) return null;
  if (!Number.isInteger(seats) || seats < 2 || seats >= names.length) return null;
  if (!written.length || written.some(row => !/^[0-5-]+$/.test(row) || row.length !== names.length || /^-+$/.test(row))) return null;
  if (draw && [...draw].sort((a,b) => a-b).join() !== names.map((_,i) => i).join()) return null;
  const cells = written.map(row => [...row].map(score => score === '-' ? null : Number(score))), voters = link.getAll('voter').map(name => text(name) || 'A voter');
  return {title:text(link.get('title') ?? ''),names,lot:draw?.map(i => names[i]),seats,cells,
    voters:voters.length === cells.length ? voters : usualVoters(names,cells.length),bv:/^[a-z0-9]{4,12}$/.test(bv ?? '') ? bv : null};
}

export function yamlReport({title,names,lot,seats,cells,voters,bv}) {
  const rows = cells.map(row => row.map(score => score ?? 0)), report = count({names,lot},rows,seats), {rounds} = report;
  const winners = rounds.map(({winner}) => names[winner]), again = same => same ? 'same' : 'DIFFERENT';
  const by = ['runoff votes','total stars','five-star ratings',lot ? 'lot' : 'column order, because there is no draw order'];
  const seat = round => {
    const {pair,votes,equal,winner,scoring,runoff:tiebreak,remaining} = round, finalists = pair.map(i => names[i]);
    return ['  seat_'+round.seat+':','    scoring_round:',
      say(3,'rule',round.seat === 1 ? 'The two choices with the most stars go to the runoff.' : 'Count the same ballots again without '+winners[round.seat-2]+'.'),
      totals(3,report.scores.map((n,i) => remaining.includes(i) ? n : null),names,finalists),list(3,'finalists',finalists),
      ...scoring.length ? [steps(3,'tiebreak',scoring)] : [],
      runoff(2,{pair:finalists,votes,equal,winner:names[winner],decidedBy:by[tiebreak.length],tiebreak},rows,names,voters)].join('\n');
  };
  // Only the methods that clearly elect somebody else. The same winners again would only be clutter.
  const others = [['Score Voting','stars',report.scores],...[[3,'3 or more stars'],[4,'4 or 5 stars'],[5,'5 stars']].map(([least,label]) =>
    ['Approval Voting if '+label+' mean yes','approvals',names.map((_,i) => rows.filter(row => row[i] >= least).length)])].filter(([,,values]) => {
    const place = [...values].sort((a,b) => b-a), last = place[seats-1];
    return last > place[seats] && names.some((name,i) => values[i] >= last && !winners.includes(name));
  });
  return [
    election({title,method:'Bloc STAR',seats,names,lotOrder:lot,cells,voters,winners,id:bv},'Bloc STAR Lab'),
    ['lab_report:',say(1,'result',headline(report)),steps(1,'why',story(report)),
      '  ballots: {counted: '+rows.length+', with_a_blank: '+cells.filter(row => row.includes(null)).length+', all_zeros: '+rows.filter(row => !row.some(Boolean)).length+'}'].join('\n'),
    ...rounds.map(seat),
    scores(1,names,cells),
    sameBallots(1,cells),
    headToHead(1,names,rows),
    others.length > 0 && ['  other_methods:   # only those with different winners','    note: Estimates from the same scores. People might vote differently on another ballot.',
      ...others.flatMap(([method,what,values]) => ['    '+method+':',say(3,'winners',most(names,values,seats)),numbers(3,what,names.map((name,i) => [name,values[i]]))])].join('\n'),
    ['  checks:   # this page counts again and compares',
      '    stars: '+again(report.scores.every((n,i) => n === rows.reduce((sum,row) => sum+row[i],0))),
      '    runoff_votes: '+again(rounds.every(({pair:[a,b],votes:[x,y]}) => x === rows.filter(row => row[a] > row[b]).length && y === rows.filter(row => row[b] > row[a]).length))].join('\n')
  ].filter(Boolean).join('\n\n')+'\n';
}
