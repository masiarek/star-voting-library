// One Bloc STAR count as a headline, a text report and a few plain bars.
import {plural, share} from '../../../voting_lab/board.mjs?v=1';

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

// The Library's report page counts the ballots in this link again and shows every number.
// They follow the #, so they stay in the browser.
export function fullReport(title, {names,lot,recordedDraw,seats}, ballots) {
  const link = new URLSearchParams({title,seats,rows:ballots.map(row => row.join('')).join('.')});
  for (const name of names) link.append('choice',name);
  if (recordedDraw) link.set('draw',lot.map(name => names.indexOf(name)).join('.'));
  return '../../../01_STAR/01_Learn/reporting/report_styles.html#'+link;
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

// Every count comes with its percentage. The screen already shows the method, the scenario and the
// ballots, so only the saved file repeats them.
export function reportText(title, ballots, report, toSave = false) {
  const {names,scores,rounds,seats} = report, blocks = !toSave ? [] : [['[Bloc STAR Voting · '+seats+' winners]',title+' · Practice']];
  if (!rounds.length) return [...blocks,['No ballots yet, so nobody is elected.\n']].map(block => block.join('\n')).join('\n\n');
  const line = values => values.map((value,i) => String(value).padStart(names[i].length)).join(', ');
  if (toSave) blocks.push(['Tabulating '+plural(ballots.length,'ballot')+'. Each counts for every seat.',line(names),...ballots.map(line)]);
  for (const r of rounds) {
    const expressed = ballots.length-r.equal, most = 5*ballots.length;
    const order = [0,1].sort((a,b) => r.votes[b]-r.votes[a] || (r.pair[b] === r.winner)-(r.pair[a] === r.winner));
    blocks.push(['[Seat '+r.seat+' · Scoring round]',
      ...(r.seat === 1 ? ['The two choices with the most stars advance.','Percent of the '+most+' stars possible.']
        : ['Count the same ballots again without '+names[rounds[r.seat-2].winner]+'.']),
      ...table(r.remaining.map(i => [names[i],scores[i],place(scores,r.remaining,i),share(scores[i],most)]))]);
    if (r.scoring.length) blocks.push(['[Seat '+r.seat+' · Scoring tiebreak]',...r.scoring]);
    blocks.push([list(r.pair.map(i => names[i]))+' advance.']);
    blocks.push(['[Seat '+r.seat+' · Automatic runoff]',
      ...(expressed ? [(r.seat === 1 ? 'Each ballot votes for the finalist it rated higher.\n' : '')+'Percent of the '+plural(expressed,'ballot')+' with a preference.'] : []),
      ...table(order.map(k => [names[r.pair[k]],r.votes[k],...(expressed ? [share(r.votes[k],expressed)] : [])])),
      'Equal Support  —  '+r.equal+(r.equal ? '  —  '+share(r.equal,ballots.length)+' of '+(ballots.length === 1 ? '' : 'all ')+ballots.length : ''),
      ...(expressed ? ['Majority needed = '+(Math.floor(expressed/2)+1)] : []),
      ...(r.runoff.length ? [] : [r.result])]);
    if (r.runoff.length) blocks.push(['[Seat '+r.seat+' · Runoff tiebreak]',...r.runoff,r.result]);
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
    .map(i => ({name:names[i],n:scores[i],most,share:share(scores[i],most),size:scores[i]/most,seat:seatOf(i)}));
  return {totals,seats:rounds.map(({seat,pair,votes,equal,winner}) => {
    const expressed = ballots-equal;
    return {seat,expressed,majority:Math.floor(expressed/2)+1,
      votes:[0,1].sort((a,b) => votes[b]-votes[a] || (pair[b] === winner)-(pair[a] === winner)).map(k => ({name:names[pair[k]],n:votes[k],share:expressed ? share(votes[k],expressed) : null,size:expressed ? votes[k]/expressed : 0})),
      equal:equal ? {n:equal,share:share(equal,ballots)} : null};
  })};
}
