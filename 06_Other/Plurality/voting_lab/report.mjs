// One Plurality count as a headline, a text report and bars.
import {rate} from './count.mjs?v=2';
import {lines, list, plural} from '../../../voting_lab/words.mjs?v=2';

export const majority = votes => Math.floor(votes/2)+1;
export const top = ({totals,ranked}) => ranked.filter(i => totals[i] === totals[ranked[0]]);

export const headline = ({winner,tie}, {lot}) => winner+' wins'+(tie.length ? lot ? ' by lot' : ' by column order' : '');

export function story(report, {names,lot}) {
  const {totals,ranked,winner,marks} = report, first = top(report), most = totals[ranked[0]];
  if (first.length > 1) return [list(first.map(i => names[i]))+' tie with '+plural(most,'vote')+' each. '+winner+' comes first in the '+(lot ? 'draw' : 'column')+' order.'];
  return [winner+' has the most votes, '+most+' of '+marks+'. '+(most >= majority(marks) ? 'That is a majority.' : 'That is not a majority.')];
}

export const words = (_, row, {names}) => 'One vote for '+names[row.indexOf(1)]+'.';

export function reportText({item:{names,lot},report,ballots,voters}) {
  if (!ballots.length) return 'No ballots yet, so nobody is elected.\n';
  const {totals,ranked,winner,marks} = report, first = top(report), most = totals[ranked[0]], need = majority(marks), blocks = [];
  blocks.push(['[Count the votes]','Each ballot has one vote. The most votes win.',...lines(ranked.map(i => [names[i],totals[i],rate(totals[i],marks)]))]);
  if (first.length > 1) blocks.push(['[Tiebreak]',list(first.map(i => names[i]))+' have '+plural(most,'vote')+' each.',
    lot ? 'The draw order decides · '+lot.join(', ')+'.' : 'This example has no draw order, so the order of the columns decides · '+names.join(', ')+'.',winner+' comes first.']);
  blocks.push(['[Majority]','More than half of '+plural(marks,'vote')+' is '+need+'.',
    ...most >= need ? [winner+' has a majority.'] : ['Nobody has a majority. Plurality doesn’t need one.']]);
  if (ballots.length <= 15) blocks.push(['[Who voted for each choice]',...lines(ranked.map(i => [names[i],voters.filter((_,v) => ballots[v][i]).join(', ') || 'nobody']))]);
  blocks.push(['[Result]','  '+winner+'  —  '+most+' of '+plural(marks,'vote')]);
  return blocks.map(block => block.join('\n')).join('\n\n')+'\n';
}
