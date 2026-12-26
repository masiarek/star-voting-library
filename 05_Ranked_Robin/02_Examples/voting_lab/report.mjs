// One Ranked Robin count as a headline, a text report and bars.
import {instantRunoff, preference} from './count.mjs?v=3';
import {lines, list, plural} from '../../../voting_lab/words.mjs?v=2';

// Half a win reads as ½.
export const half = n => (n%1 ? (Math.floor(n) || '')+'½' : String(n));
export const signed = n => n > 0 ? '+'+n : n < 0 ? '−'+-n : '0';
// A matchup with its winner first. A draw keeps the order of the ballot.
export function duel({a,b,left,right,equal}) {
  return left >= right ? {a,b,x:left,y:right,equal,draw:left === right} : {a:b,b:a,x:right,y:left,equal,draw:false};
}
const reason = ({tie,order}, lot) => !tie.length ? '' : order ? lot ? ' by lot' : ' by column order' : ' on margins';

export const headline = (report, {names,lot}) => names[report.winner]+' wins'+reason(report,lot);

const record = ({wins,draws,pairs}, i) => {
  const losses = pairs.filter(({a,b}) => a === i || b === i).length-wins[i]-draws[i];
  return [wins[i] && plural(wins[i],'win'),draws[i] && plural(draws[i],'draw'),losses && (losses === 1 ? '1 loss' : losses+' losses')].filter(Boolean).join(', ');
};
const against = ({matrix}, i, others, names) => list(others.map(j => names[j]+' '+matrix[i][j]+'–'+matrix[j][i]));

export function story(report, {names,lot}) {
  const {winner,condorcet,leaders,scores,order} = report, others = names.map((_,i) => i).filter(i => i !== winner);
  if (condorcet) return [names[winner]+' wins every matchup, against '+against(report,winner,others,names)+'.'];
  if (leaders.length === 1) return ['Nobody wins every matchup. '+names[winner]+' has the most wins, '+half(scores[winner])+' of '+others.length+'.'];
  return [list(leaders.map(i => names[i]))+' tie with '+(scores[winner] === 1 ? '1 win' : half(scores[winner])+' wins')+' each. '
    +names[winner]+(order ? ' comes first in the '+(lot ? 'draw' : 'column')+' order.' : ' has the best margin.')];
}

// What one ballot does in every matchup.
export const words = ({pairs}, row, {names}) => pairs.map(({a,b}) => {
  const vote = preference(row,a,b), other = vote === a ? b : a;
  return vote === null ? names[a]+' = '+names[b] : names[vote]+' over '+names[other];
}).join(' · ');

// RCV-IRV needs a different rank for each choice. Without that, there is nothing to compare.
export function rcv(names, ballots) {
  const {rounds,winner} = instantRunoff(names,ballots);
  if (!rounds.length) return null;
  const last = rounds.at(-1), fewest = Math.min(...last.active.map(i => last.votes[i])), low = last.active.filter(i => last.votes[i] === fewest);
  return {rounds,winner,stopped:winner === undefined ? list(low.map(i => names[i]))+' tie for '+(last.active.length === 2 ? 'the win' : 'last place')+', and RCV-IRV rules differ on what comes next.' : null};
}
const cycleOf = ({cycle}) => cycle?.replace('Cycle · ','').replace(/, (?=[^,]*$)/,', and ');

export function reportText({item:{names,lot},report,ballots}) {
  if (!ballots.length) return 'No ballots yet, so nobody is elected.\n';
  const {pairs,ranked,scores,winner,leaders,among,total,order,condorcet,schulze,matrix} = report, blocks = [];
  blocks.push(['[Compare every pair]','Each ballot votes for the choice it ranks higher.',
    ...lines(pairs.map(duel).map(({a,b,x,y,equal,draw}) => [names[a]+(draw ? ' ties ' : ' beats ')+names[b],x+'–'+y,...pairs.some(pair => pair.equal) ? [equal ? equal+' equal' : ''] : []]))]);
  blocks.push(['[Count the wins]','A win counts 1, and a draw counts ½ for both.',...lines(ranked.map(i => [names[i],half(scores[i]),record(report,i)])),
    ...(condorcet ? [names[winner]+' beats every other choice.','That makes '+names[winner]+' the Condorcet winner.'] : [cycleOf(report)].filter(Boolean))]);
  if (leaders.length > 1) {
    const best = Math.max(...leaders.map(i => among[i])), left = leaders.filter(i => among[i] === best);
    blocks.push(['[Tiebreak]','A margin is the votes for a choice minus the votes against it.','Only the matchups between the tied choices count first.',
      ...lines(leaders.map(i => [names[i],signed(among[i])])),
      ...(left.length > 1 ? ['Then the margins against every choice.',...lines(left.map(i => [names[i],signed(total[i])]))] : []),
      ...(order ? [lot ? 'The draw order decides · '+lot.join(', ')+'.' : 'This example has no draw order, so the order of the columns decides · '+names.join(', ')+'.'] : []),
      names[winner]+(order ? ' comes first.' : ' has the best margin.')]);
  }
  blocks.push(['[Result]','  '+names[winner]+'  —  '+half(scores[winner])+' of '+plural(names.length-1,'matchup')]);
  // The other two counts show up only when they have something to say. The Full report always has both.
  const other = rcv(names,ballots);
  if (other && !other.stopped) {
    const {rounds,winner:w} = other;
    blocks.push(['[RCV-IRV on the same ballots]','Each ballot counts for its highest choice left. The last one drops out.',
      ...rounds.map(({active,votes,out,exhausted},i) => 'Round '+(i+1)+' · '+active.map(j => names[j]+' '+votes[j]).join(', ')+(exhausted ? ', no choice left '+exhausted : '')+'.'+(out !== undefined ? ' '+names[out]+' drops out.' : '')),
      names[w]+' wins'+(w === winner ? ' here too.' : '. That is a different winner.'),
      ...(w !== winner && matrix[winner][w] > matrix[w][winner] ? ['In their matchup, '+names[winner]+' beats '+names[w]+' '+matrix[winner][w]+'–'+matrix[w][winner]+'.'] : [])]);
  }
  if (schulze.different) blocks.push(['[Schulze on the same ballots]','Schulze is another way to count matchups.',
    schulze.winners.length > 1 ? 'It leaves a tie between '+list(schulze.winners.map(i => names[i]))+'.' : 'It picks '+names[schulze.winners[0]]+'. That is a different winner.']);
  return blocks.map(block => block.join('\n')).join('\n\n')+'\n';
}
