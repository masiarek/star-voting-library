// One Bloc STAR count as a headline, a text report and a few plain bars.
import {tieText} from '../../../voting_lab/tie-text.mjs?v=1';
import {plural, share} from '../../../voting_lab/words.mjs?v=4';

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

const ordinal = n => n+(['th','st','nd','rd'][n%100 > 10 && n%100 < 14 ? 0 : n%10] ?? 'th');
function place(scores, group, i) {
  const at = 1+group.filter(j => scores[j] > scores[i]).length;
  return (group.filter(j => scores[j] === scores[i]).length > 1 ? 'Tied for ' : '')+ordinal(at);
}
// Right-aligned names, then one straight column per number.
function table(rows) {
  const widths = rows[0].map((_,c) => Math.max(...rows.map(row => String(row[c]).length)));
  return rows.map(row => '  '+row.map((cell,c) => c < 2 ? String(cell).padStart(widths[c]) : String(cell).padEnd(widths[c])).join('  —  ').trimEnd());
}

// What each tie step found, as in the STAR Voting Lab. The Full report lists every matchup.
// The first draw in a report also prints the whole order.
const told = (names, steps, order, runoff = false) => tieText(names,steps.map(({told,said,rule,values}) =>
  told ? {...told,runoff} : said ? {said:said.split(/(?<=in advance decides\.) /),order} : {said:['Still tied. '+rule+' · '+values+'.']}));

// Each runoff vote count comes with its percentage. Star totals don't, because shares of the stars possible
// don't add up to 100 and look like a mistake. The screen already shows the method, the scenario and the
// ballots, so the text leaves them out.
export function reportText(ballots, report) {
  const {names,scores,rounds,lot} = report, blocks = [];
  let order = lot;
  const steps = (list,runoff) => { const lines = told(names,list,order,runoff); if (list.some(({said}) => said)) order = undefined; return lines; };
  if (!rounds.length) return 'No ballots yet, so nobody is elected.\n';
  for (const r of rounds) {
    const expressed = ballots.length-r.equal;
    const order = [0,1].sort((a,b) => r.votes[b]-r.votes[a] || (r.pair[b] === r.winner)-(r.pair[a] === r.winner));
    blocks.push(['[Seat '+r.seat+' · Scoring round]',
      ...(r.seat === 1 ? ['The two choices with the most stars advance.']
        : ['Count the same ballots again without '+names[rounds[r.seat-2].winner]+'.']),
      ...table(r.remaining.map(i => [names[i],scores[i],place(scores,r.remaining,i)]))]);
    if (r.scoring.length) blocks.push(['[Seat '+r.seat+' · Scoring tiebreak]',r.opening,...steps(r.scoringSteps)]);
    blocks.push([list(r.pair.map(i => names[i]))+' advance.']);
    blocks.push(['[Seat '+r.seat+' · Automatic runoff]',
      ...(expressed ? [(r.seat === 1 ? 'Each ballot votes for the finalist it scored higher.\n' : '')+'Percent of the '+plural(expressed,'ballot')+' with a preference.'] : []),
      ...table(order.map(k => [names[r.pair[k]],r.votes[k],...(expressed ? [share(r.votes[k],expressed)] : [])])),
      'Equal Support  —  '+r.equal,
      ...(expressed ? ['Majority needed = '+(Math.floor(expressed/2)+1)] : []),
      ...(r.runoff.length ? [] : [r.result])]);
    if (r.runoff.length) blocks.push(['[Seat '+r.seat+' · Runoff tiebreak]',...steps(r.runoffSteps,true),r.result]);
  }
  blocks.push(['[Result]',...rounds.map(r => '  Seat '+r.seat+'  —  '+names[r.winner])]);
  return blocks.map(block => block.join('\n')).join('\n\n')+'\n';
}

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
