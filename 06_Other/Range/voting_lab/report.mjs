// One Range count as a headline, a text report and bars.
import {count as starCount} from '../../../02_STAR_Bloc/02_Examples/voting_lab/count.mjs?v=4';
import {lines, list, plural} from '../../../voting_lab/words.mjs?v=2';

export const points = n => plural(n,'point');

export const headline = ({winner,tie}, {names,lot}) => names[winner]+' wins'+(tie.length ? lot ? ' by lot' : ' by column order' : '');

export function story({totals,ranked,winner,leaders,tie}, {names,lot}) {
  if (tie.length) return [list(leaders.map(i => names[i]))+' tie with '+points(totals[winner])+' each. '+names[winner]+' comes first in the '+(lot ? 'draw' : 'column')+' order.'];
  const second = ranked.filter(i => totals[i] === totals[ranked[1]]);
  return [names[winner]+' has the most points, '+totals[winner]+'. '+list(second.map(i => names[i]))+(second.length > 1 ? ' have ' : ' has ')+totals[second[0]]+(second.length > 1 ? ' each.' : '.')];
}

export const words = (_, row, {names}) => names.map((name,i) => name+' +'+row[i]).join(' · ');

// STAR on the same scores: the two highest totals, then a runoff. It uses a 0–5 ballot and needs three choices here.
// The Bloc Lab's first seat is a STAR election. A tie that only a draw can break stays open.
export function star({names,max,lot}, rows) {
  if (max !== 5 || names.length < 3) return null;
  const {pair,votes:[x,y],equal,winner,scoringSteps,runoff} = starCount({names,lot},rows,2).rounds[0];
  const drawn = !lot && (scoringSteps.some(({rule}) => rule.startsWith('Column order')) || runoff.some(line => line.startsWith('Column order')));
  const [a,b] = winner === pair[1] ? [[pair[1],y],[pair[0],x]] : [[pair[0],x],[pair[1],y]];
  return {first:a,second:b,equal,winner:drawn ? undefined : winner,plain:!scoringSteps.length && !runoff.length};
}

export function reportText({item,report,ballots}) {
  if (!ballots.length) return 'No ballots yet, so nobody is elected.\n';
  const {names,lot,max} = item, {totals,ranked,winner,leaders,tie} = report, n = ballots.length, blocks = [];
  blocks.push(['[Add the scores]','Every score counts, from 0 to '+max+'. The highest total wins.',
    ...lines(ranked.map(i => [names[i],totals[i],'average '+(totals[i]/n).toFixed(2)]))]);
  // The sums themselves, while they fit on a line.
  if (n <= 9) blocks.push(['[Where the points come from]','One score per ballot, in the order of the ballots.',...lines(ranked.map(i => [names[i],ballots.map(row => row[i]).join(' + '),totals[i]]))]);
  if (tie.length) blocks.push(['[Tiebreak]',list(leaders.map(i => names[i]))+' have '+points(totals[winner])+' each.',
    lot ? 'The draw order decides · '+lot.join(', ')+'.' : 'This example has no draw order, so the order of the columns decides · '+names.join(', ')+'.',names[winner]+' comes first.']);
  blocks.push(['[Result]','  '+names[winner]+'  —  '+points(totals[winner])]);
  const other = star(item,ballots);
  if (other?.plain) blocks.push(['[STAR on the same ballots]','STAR adds a runoff between the two highest totals.','Each ballot votes for the one it scored higher.',
    ...lines([other.first,other.second].map(([i,votes]) => [names[i],plural(votes,'vote')])),...other.equal ? ['Equal Support  —  '+other.equal] : [],
    names[other.winner]+' wins'+(other.winner === winner ? ' here too.' : '. That is a different winner.')]);
  return blocks.map(block => block.join('\n')).join('\n\n')+'\n';
}
