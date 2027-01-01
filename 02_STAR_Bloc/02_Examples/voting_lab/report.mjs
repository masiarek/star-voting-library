// One Bloc STAR count as a headline, a text report and a few plain bars.
import {joinBlocks, mark, roundBlocks} from '../../../voting_lab/count-text.mjs?v=1';
import {share} from '../../../voting_lab/words.mjs?v=4';

const list = names => new Intl.ListFormat('en').format(names);
const reason = round => round.result.split('wins seat '+round.seat)[1].slice(0,-1);

export function headline({names,rounds}) {
  if (!rounds.length) return 'No ballots yet';
  return list(rounds.map(({winner}) => names[winner]))+' win';
}

// A short line per seat, such as "Seat 1 · Chocolate beats Vanilla 3 to 2." If a draw picked the
// finalists, the line says that first, because another draw could have changed the winner.
// A winner with fewer stars than the other finalist gets a second sentence. The Library's reporting
// checklist asks for one, because someone will notice.
export function story({names,scores,rounds,recordedDraw}) {
  return rounds.map(round => {
    const {pair,votes,winner,seat} = round, other = pair.find(i => i !== winner), won = votes[pair.indexOf(winner)], lost = votes[pair.indexOf(other)];
    const draw = round.scoringSteps.find(({rule}) => /order/.test(rule)), drawn = draw ? draw.group.filter(i => pair.includes(i)) : [];
    return 'Seat '+seat+' · '+(drawn.length ? list(drawn.map(i => names[i]))+' reached the runoff by '+(recordedDraw ? 'lot' : 'column order')+'. ' : '')+names[winner]+(won > lost ? ' beats '+names[other]+' '+won+' to '+lost
      : ' and '+names[other]+' tie '+won+' to '+lost+'. '+names[winner]+' wins'+reason(round))+'.'+(scores[other] > scores[winner] ? ' '+names[other]+' has more stars.' : '');
  });
}

// What one ballot does for each seat.
export const seatVote = ({names},{pair:[a,b]},row) => row[a] === row[b] ? 'Equal' : names[row[a] > row[b] ? a : b];
export function seatWords(report, row) {
  return report.rounds.map(round => {
    const vote = seatVote(report,round,row);
    return 'Seat '+round.seat+' · '+(vote === 'Equal' ? 'Equal Support for '+list(round.pair.map(i => report.names[i])) : 'One vote for '+vote)+'.';
  }).join(' ');
}

// The count in words, as in the STAR Voting Lab (count-text.mjs), once for each seat, with the lines that the page marks.
// The screen already shows the method, the scenario and the ballots, so the text leaves them out. The tie rule and the
// draw order are told once, at the first tie and the first draw.
export function countView(report) {
  const {names,scores,rounds,lot,recordedDraw} = report, blocks = [];
  if (!rounds.length) return {text:'No ballots yet, so nobody is elected.\n',marks:[]};
  let tieRule = 'Tie rule · the STAR Voting Library’s.', drew = false;
  for (const r of rounds) {
    const seat = roundBlocks({names,scores,left:r.remaining,finalists:r.pair,winner:r.winner,votes:r.votes,equal:r.equal,seat:r.seat,
      intro:r.seat === 1 ? undefined : 'Count the same ballots again without '+names[rounds[r.seat-2].winner]+'.',
      scoring:r.scoringSteps.map(({told}) => told ?? {said:true}),runoff:r.runoffSteps.map(({told}) => told ?? {said:true}),lot:recordedDraw ? lot : undefined,tieRule,drew});
    blocks.push(...seat.blocks);
    drew = seat.drew;
    if (seat.tied) tieRule = undefined;
  }
  return joinBlocks([...blocks,['[Winners]',...rounds.map(({seat,winner}) => mark('Seat '+seat+'  —  '+names[winner],'winner'))]]);
}
export const reportText = report => countView(report).text;

// The star totals are the same for every seat, so they need only one set of bars.
// Each seat adds its own runoff.
export function glance({names,scores,rounds}, ballots) {
  if (!rounds.length) return null;
  const most = 5*ballots, seatOf = i => rounds.find(({winner}) => winner === i)?.seat ?? null;
  const totals = names.map((_,i) => i).sort((a,b) => scores[b]-scores[a])
    .map(i => ({name:names[i],n:scores[i],most,size:scores[i]/most,seat:seatOf(i)}));
  return {totals,seats:rounds.map(({seat,pair,votes,equal,winner}) => {
    const expressed = ballots-equal;
    return {seat,expressed,majority:Math.floor(expressed/2)+1,
      votes:[0,1].sort((a,b) => votes[b]-votes[a] || (pair[b] === winner)-(pair[a] === winner)).map(k => ({name:names[pair[k]],n:votes[k],share:expressed ? share(votes[k],expressed) : null,size:expressed ? votes[k]/expressed : 0,all:{share:share(votes[k],ballots),size:votes[k]/ballots}})),
      equal:equal ? {n:equal,share:share(equal,ballots),size:equal/ballots} : null};
  })};
}
