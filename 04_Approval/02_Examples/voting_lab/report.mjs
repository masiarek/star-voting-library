// One Approval count as a headline, a text report and bars.
import {lines, list, plural} from '../../../voting_lab/words.mjs?v=2';

const marks = n => plural(n,'check mark'), top = ({totals,ranked}) => ranked.filter(i => totals[i] === totals[ranked[0]]);

export const headline = (report, {lot}) => report.winner+' wins'+(report.tie.length ? lot ? ' by lot' : ' by column order' : '');

export function story(report, {names,lot}) {
  const {totals,ranked,winner,ballots} = report, first = top(report), n = totals[ranked[0]];
  if (first.length > 1) return [list(first.map(i => names[i]))+' tie with '+marks(n)+' each. '+winner+' comes first in the '+(lot ? 'draw' : 'column')+' order.'];
  return [n+' of '+plural(ballots,'ballot')+(n === 1 ? ' checks ' : ' check ')+winner+'. '+names[ranked[1]]+' has '+totals[ranked[1]]+'.'];
}

export const words = (_, row, {names}) => {
  const checked = names.filter((_,i) => row[i]);
  return checked.length > 1 ? 'One check mark each for '+list(checked)+'.' : 'One check mark for '+checked[0]+'.';
};

// How many boxes each ballot checks, such as [[1,3],[2,2]] for three ballots with one and two with two.
export function perBallot(ballots) {
  const counts = new Map();
  for (const row of ballots) { const n = row.filter(Boolean).length; counts.set(n,(counts.get(n) ?? 0)+1); }
  return [...counts].sort(([a],[b]) => a-b);
}

export function reportText({item:{names,lot},report,ballots,voters}) {
  if (!ballots.length) return 'No ballots yet, so nobody is elected.\n';
  const {totals,ranked,winner,marks:all} = report, first = top(report), blocks = [];
  blocks.push(['[Count the check marks]','Each check mark adds 1 to that choice.','The most check marks win.',
    ...lines(ranked.map(i => [names[i],totals[i]+' of '+plural(ballots.length,'ballot')]))]);
  if (first.length > 1) blocks.push(['[Tiebreak]',list(first.map(i => names[i]))+' have '+marks(totals[first[0]])+' each.',
    lot ? 'The draw order decides · '+lot.join(', ')+'.' : 'This example has no draw order, so the order of the columns decides · '+names.join(', ')+'.',winner+' comes first.']);
  if (ballots.length <= 15) blocks.push(['[Who checked each choice]',...lines(ranked.map(i => [names[i],voters.filter((_,v) => ballots[v][i]).join(', ') || 'nobody']))]);
  blocks.push(['[Check marks on each ballot]',...lines(perBallot(ballots).map(([n,b]) => [marks(n),plural(b,'ballot')])),
    'That makes '+marks(all)+' on '+plural(ballots.length,'ballot')+'.']);
  blocks.push(['[Result]','  '+winner+'  —  '+marks(totals[ranked[0]])]);
  return blocks.map(block => block.join('\n')).join('\n\n')+'\n';
}
