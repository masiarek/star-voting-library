// Ballots for the one-screen labs. Rows of scores, ranks or check marks with a name each, blanks included.
// The STAR Voting Lab in star-secure-spec works the same way (phase1/web/levels.mjs).
import {scores as scale} from './ballot-kinds.mjs?v=2';

export const voterNames = ['Abby','Ben','Cara','Dan','Ella','Finn','Gwen','Hugo','Iris','Jack','Kate','Leo','Mona',
  'Nick','Olga','Paul','Quinn','Ruth','Sam','Tess','Uma','Vic','Wes','Xena','Yuri','Zoe'];

// A flavor keeps its color in every scenario. Other choices use their column.
const flavors = {Chocolate:'chocolate',Vanilla:'vanilla',Mint:'mint',Strawberry:'strawberry',Milk:'milk',Dark:'dark'};
export const choiceColor = (names,name) => Object.hasOwn(flavors,name) ? 'flavor-'+flavors[name] : 'choice-'+names.indexOf(name);

// The next free name. A voter never shares a name with a candidate.
export function nextVoter(voters, candidates = []) {
  const free = voterNames.filter(name => !candidates.includes(name)), name = i => free[i] ?? 'Voter '+(i+1);
  let i = voters.length;
  while (voters.includes(name(i))) i++;
  return name(i);
}

// A blank counts as 0. A row with no scores at all is nobody's ballot yet.
export function castBallots({ballots,voters}) {
  const at = ballots.map((_,i) => i).filter(i => ballots[i].some(score => score !== null));
  return {at, ballots:at.map(i => ballots[i].map(score => score ?? 0)), voters:at.map(i => voters[i])};
}

// Scores copied from a spreadsheet, or typed with commas or spaces. A heading row with these
// choices and a first column of names are both optional. One bad cell stops the whole paste.
export function readPaste(text, names, column = 0, kind = scale()) {
  const lines = text.replace(/\r\n?/g,'\n').split('\n');
  while (lines.length && !lines.at(-1).trim()) lines.pop();
  if (!lines.length) return {error:'There is nothing to paste.'};
  const split = text.includes('\t') ? line => line.split('\t') : /[,;]/.test(text) ? line => line.split(/[,;]/)
    : /^[\d\s]+$/.test(text) ? line => line.trim().split(/ +/) : line => [line];
  const table = lines.map(line => split(line).map(cell => cell.trim()));
  let width = Math.max(...table.map(row => row.length));
  while (width > names.length+1 && table.every(row => !row[width-1])) width--;
  // A full row starts at the first choice, wherever the cursor is.
  const named = width === names.length+1 ? 1 : 0, start = width >= names.length ? 0 : column;
  const under = names.slice(start,start+width-named);
  if (under.length < width-named) {
    return {error:'That is '+width+' columns, but only '+(names.length-start)+' fit here. Nothing was pasted.'};
  }
  const same = under.every((name,i) => name.toLowerCase() === table[0][i+named]?.toLowerCase());
  const heading = same && table.length > 1 ? 1 : 0, rows = [];
  for (const [r,row] of table.entries()) {
    if (r < heading) continue;
    const cells = under.map((_,i) => row[i+named] ?? ''), voter = named && row[0] || null;
    const scores = cells.map(kind.read), bad = scores.indexOf(undefined);
    if (bad >= 0) {
      return {error:(voter ?? 'Row '+(r+1))+', '+under[bad]+' is “'+cells[bad].slice(0,20)+'”. '+kind.use+' Nothing was pasted.'};
    }
    if (kind.one && scores.filter(Boolean).length > 1) return {error:(voter ?? 'Row '+(r+1))+' has more than one check mark. Nothing was pasted.'};
    rows.push({voter,scores});
  }
  return {start,rows};
}

// Fill in pasted rows from one row down. Extra rows become new voters.
export function pasteRows({ballots,voters}, {start,rows}, first, names, one = false) {
  const next = {ballots:ballots.map(row => [...row]),voters:[...voters]};
  rows.forEach(({voter,scores},i) => {
    const at = first+i;
    if (at === next.ballots.length) {
      next.ballots.push(names.map(() => null));
      next.voters.push(voter ?? nextVoter(next.voters,names));
    } else if (voter) next.voters[at] = voter;
    if (one) next.ballots[at].fill(null);
    scores.forEach((score,j) => { next.ballots[at][start+j] = score; });
  });
  return next;
}

// The same table as text for a spreadsheet. Pasted back, it gives the same ballots.
export const copyTable = (names,{ballots,voters}) =>
  [['Voter',...names],...ballots.map((row,i) => [voters[i],...row.map(score => score ?? '')])].map(row => row.join('\t')).join('\n');

// Every ballot that scores each choice differently. With more than six choices there are none.
function* differentScores(choices, used = []) {
  if (used.length === choices) { yield used; return; }
  for (let score = 5; score >= 0; score--) {
    if (!used.includes(score)) yield* differentScores(choices,[...used,score]);
  }
}

// Suggests a different score for each choice, for when no random ballot is clear. isClear tells whether the count
// would name a winner without a tiebreak. The favorite moves along the columns, so try
// every ballot with this turn's favorite before the next. If none is clear, keep the first.
export function suggestedBallot(names, seen, isClear) {
  const n = names.length;
  const spread = names.map((_,i) => 5-Math.floor(i*5/(n-1)));
  const even = names.map((_,favorite) => names.map((_,i) => spread[(i-favorite+n)%n]));
  const wait = scores => (scores.indexOf(Math.max(...scores))-seen%n+n)%n;
  const ideas = [...even,...differentScores(n)].sort((a,b) => wait(a)-wait(b));
  return ideas.find(isClear) ?? ideas[0];
}

// Each practice score is an independent draw. Equal scores and zeros are valid.
export function randomBallot(names, draw = Math.random) {
  return names.map(() => Math.floor(draw()*6));
}

// Add random ballot draws again while the count would need a tiebreak. Equal scores stay
// in play, so some of these ballots show Equal Support.
export function randomClearBallot(names, seen, isClear, draw = Math.random) {
  for (let tries = 0; tries < 300; tries++) {
    const scores = randomBallot(names,draw);
    if (isClear(scores)) return scores;
  }
  return suggestedBallot(names,seen,isClear);
}
