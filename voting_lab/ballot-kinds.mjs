// What one box on a ballot can hold. The grid, the paper ballot, pasting and the random ballot all ask here.
// An empty box is null. The count gets 0 for it.
const range = (from,to) => Array.from({length:to-from+1},(_,i) => from+i);
const digit = (key,from,to) => /^\d$/.test(key) && Number(key) >= from && Number(key) <= to ? Number(key) : undefined;
const pick = (list,draw) => list[Math.floor(draw()*list.length)];

// Scores from 0 to max. unit names one point, such as a star.
export const scores = (max = 5, unit = 'star') => ({
  max, name:'scores', stars:unit === 'star',
  note:max+' is best and 0 is worst. A blank counts as 0.', blank:'counts as 0',
  wrong:'Scores go from 0 to '+max+'.',
  use:'Use 0 to '+max+', or leave it blank.',
  cell:n => n,
  key:key => digit(key,0,max),
  read:text => text === '' ? null : digit(text,0,max),
  show:String,
  scale:range(0,max).map(n => ({value:n,head:n === 0 ? 'Worst' : n === max ? 'Best' : '',label:n+' '+unit+(n === 1 ? '' : 's')})),
  tell:row => row.map(n => n ?? '–').join(' · '),
  random:(names,draw = Math.random) => names.map(() => Math.floor(draw()*(max+1))),
  every:names => names.reduce(rows => rows.flatMap(row => range(0,max).map(n => [...row,n])),[[]]),
  keys:[['0 to '+max,'Score this box and move to the next one'],['Right click','Pick the score from a list']],
  empty:'Clear a score. A row with no scores isn’t counted',
  words:'Click a score, or type in the row above.'
});

// Ranks from 1 to the number of choices. Several choices can share a rank.
export const ranks = choices => ({
  max:choices, name:'ranks',
  note:'1 is best. Equal ranks are fine. A blank ranks last.', blank:'ranks last',
  wrong:'Ranks go from 1 to '+choices+'.',
  use:'Use 1 to '+choices+', or leave it blank.',
  cell:n => n || null,
  key:key => key === '0' ? null : digit(key,1,choices),
  read:text => text === '' || text === '0' ? null : digit(text,1,choices),
  show:String,
  scale:range(1,choices).map(n => ({value:n,head:n === 1 ? 'Best' : n === choices ? 'Worst' : '',label:'rank '+n})),
  tell:row => row.map(n => n || '–').join(' · '),
  // Every order is as likely as any other. One ballot in four gives two choices the same rank.
  random:(names,draw = Math.random) => {
    const left = range(1,choices), row = names.map(() => left.splice(Math.floor(draw()*left.length),1)[0]);
    if (draw() < .25) { const n = 1+Math.floor(draw()*(choices-1)); return row.map(rank => rank > n ? rank-1 : rank); }
    return row;
  },
  every:names => names.reduce(rows => rows.flatMap(row => range(1,choices).filter(n => !row.includes(n)).map(n => [...row,n])),[[]]),
  keys:[['1 to '+choices,'Rank this box and move to the next one'],['Right click','Pick the rank from a list'],['0','Leave it blank and move on']],
  empty:'Clear a rank. A row with no ranks isn’t counted',
  words:'Click a rank, or type in the row above.'
});

// Check marks in square boxes, as many as a voter likes. With one, a ballot has a single vote, so the boxes are radio buttons.
const yes = new Set(['1','x','✓','✔','yes','true']), no = new Set(['','0','no','false']);
export const marks = (one = false) => ({
  max:1, name:'ballots', marks:true, one,
  note:one ? 'Choose one for each voter.' : 'Check every choice you like. Empty means no.',
  wrong:one ? 'Type 1 or X to choose.' : 'Type 1 or X to check a box.',
  use:'Use 1 for a '+(one ? 'vote' : 'check mark')+', or leave it blank.',
  cell:n => n ? 1 : null,
  key:key => yes.has(key.toLowerCase()) ? 1 : key === '0' ? null : undefined,
  read:text => yes.has(text.toLowerCase()) ? 1 : no.has(text.toLowerCase()) ? null : undefined,
  // The style sheet draws the dot of a radio button.
  show:n => n && !one ? '✓' : '',
  scale:[{value:1,head:'',label:one ? 'vote' : 'check mark',text:one ? '' : '✓'}],
  tell:(row,names) => names.filter((_,i) => row[i]).join(' + '),
  random:(names,draw = Math.random) => {
    const first = Math.floor(draw()*names.length);
    return names.map((_,i) => Number(i === first || !one && names.length > 2 && draw() < .4));
  },
  every:names => one ? names.map((_,i) => names.map((__,j) => Number(i === j)))
    : names.reduce(rows => rows.flatMap(row => [[...row,1],[...row,0]]),[[]]).filter(row => row.includes(1) && row.includes(0)),
  keys:[['Click, or Space',one ? 'Choose this one instead of the voter’s other choice' : 'Check or uncheck this box'],['1 or X',one ? 'Choose this one and go to the next voter' : 'Check this box and move to the next one'],['0','Leave it empty and move on']],
  empty:one ? 'Take the vote away. A row without a vote isn’t counted' : 'Uncheck a box. A row with no check marks isn’t counted',
  words:'Click a '+(one ? 'circle' : 'box')+' here, or in the row above.'
});

// A random ballot that leaves a clear winner, if one can. isClear tells whether the count needs no tiebreak.
export function clearBallot(kind, names, isClear, draw = Math.random) {
  for (let tries = 0; tries < 300; tries++) {
    const row = kind.random(names,draw);
    if (isClear(row)) return row;
  }
  const clear = kind.every(names).filter(isClear);
  return clear.length ? pick(clear,draw) : kind.random(names,draw);
}
