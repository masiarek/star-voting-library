// The tie steps of a text report, in the layout of its scoring round. Larry Hastings' starvote prints ties this way.
// A step that leaves everybody tied gets one line. A step that separates them gets a row for each choice.
// The STAR Voting Library's Bloc STAR Lab has the same file (voting_lab/tie-text.mjs).
const each = {
  lost:n => n ? 'Everybody lost '+n+(n === 1 ? ' matchup' : ' matchups') : 'Nobody lost a matchup',
  votes:(n,equal) => n+' to '+n+(equal ? ', Equal Support '+equal : ''),
  fives:n => n+' each', stars:n => n+' each'
};
const label = {lost:'One on one', votes:'One on one', fives:'Five-star ratings', stars:'Total stars'};
// What a number counts, where the rows would mislead without it: 0 lost beats 1 lost, and right below it 2 votes beat 1.
const unit = {lost:' lost'};
const rule = {lost:'Fewer matchups lost is better.', votes:'The choice with more votes advances.', fives:'More is better.', stars:'More is better.'};
// The same comparison again, among fewer choices. It says so, because that is why it can end differently.
const repeat = {lost:'Fewer lost is better.', votes:'More votes is better.'};
const count = ['no','one','two','three','four','five','six','seven','eight','nine','ten'];
const spell = n => count[n] ?? String(n);

export const tieOpening = (tied, places, stars) => {
  const n = spell(tied);
  return n[0].toUpperCase()+n.slice(1)+' choices tie at '+stars+(stars === 1 ? ' star' : ' stars')+' for '+spell(places)+(places === 1 ? ' spot.' : ' spots.');
};

// A step has the choices still in the tie (group), a number for each (values, by choice), and what it settled.
// A draw brings its own words (said), and the first one in a report the whole order too.
// `through` got a place and `out` is out. Anybody else is still tied. A runoff step names 1st and 2nd instead.
export function tieText(names, steps) {
  const width = Math.max('Equal Support'.length,...names.map(name => name.length)), seen = new Set();
  const row = (...cells) => [cells[0].padStart(width),...cells.slice(1)].join('  —  ');
  return steps.flatMap(({kind,group,values,equal = 0,through = [],out = [],runoff,said,order}) => {
    if (said) return order ? [said[0],'Draw · '+order.join(', ')+'.',...said.slice(1)] : said;
    const again = seen.has(label[kind]), title = again ? 'Again, only the '+spell(group.length)+' still tied' : label[kind];
    seen.add(label[kind]);
    if (group.every(i => values[i] === values[group[0]])) return [title+' · '+each[kind](values[group[0]],equal)+'.'];
    const better = kind === 'lost' ? (a,b) => values[a]-values[b] : (a,b) => values[b]-values[a];
    const place = i => through.includes(i) ? runoff ? '1st' : 'Advances' : out.includes(i) ? runoff ? '2nd' : 'Out' : 'Still tied';
    return [title+' · '+(again ? repeat : rule)[kind],
      ...[...group].sort(better).map(i => row(names[i],String(values[i]).padStart(3)+(unit[kind] ?? ''),place(i))),
      ...kind === 'votes' ? [row('Equal Support',String(equal).padStart(3))] : []];
  });
}
