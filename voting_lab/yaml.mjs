// Writes a count as YAML. The first part is the Library's format for one election, so other tools
// can open the file: https://masiarek.github.io/star-voting-library/07_Concepts/tabulation_engines/shared_election_format/
// The STAR Voting Lab has the same file in phase1/web/yaml.mjs of star-secure-spec. Change both.
const width = 104;
const list = names => new Intl.ListFormat('en').format(names);
export const percent = (n,total) => (100*n/total).toFixed(1).replace('.0','')+'%';

// Some words, such as No or On, are not text to every YAML reader, and neither are names that start with
// a digit. Those get quotes, and so does a name with a sign that means something in YAML.
const special = text => /^(?:y|n|yes|no|on|off|true|false|null)$/i.test(text);
export const word = text => /^\p{L}[\p{L}\p{M}\p{N} '’()+/&!?.-]*$/u.test(text) && !special(text) ? text : JSON.stringify(text);
const sentence = text => /^(?:\p{L}|\d+ .*\p{L})/u.test(text) && !/: |:$| #|\n/.test(text) && !special(text) ? text : JSON.stringify(text);

const indent = depth => '  '.repeat(depth);
// Continue a long line below, indented further. YAML reads it as one line.
function wrap(line, depth, parts) {
  const lines = [line];
  for (const [i,part] of parts.entries()) {
    if (i && (lines.at(-1)+' '+part).length > width) lines.push(indent(depth+2)+part);
    else lines[lines.length-1] += (i ? ' ' : '')+part;
  }
  return lines.join('\n');
}
export const say = (depth, key, text) => wrap(indent(depth)+key+': ',depth,sentence(text).split(' '));
export const names = (depth, key, items, write = word) => wrap(indent(depth)+key+': [',depth,items.length ? items.map((item,i) => write(item)+(i < items.length-1 ? ',' : ']')) : [']']);
export const numbers = (depth, key, pairs, note = '') => wrap(indent(depth)+key+': {',depth,pairs.map(([name,n],i) => word(name)+': '+n+(i < pairs.length-1 ? ',' : '}')))+(note && '   # '+note);
export const steps = (depth, key, lines) => [indent(depth)+key+':',...lines.map(line => wrap(indent(depth+1)+'- ',depth,sentence(line).split(' ')))].join('\n');
const pad = (items, end) => { const size = Math.max(...items.map(item => item.length)); return items.map(item => end ? item.padStart(size) : item.padEnd(size)); };
// One line per name with the numbers in straight columns.
export function table(depth, key, rows, note = '') {
  const heads = pad(rows.map(([name]) => word(name)+':'));
  const columns = rows[0][1].map((_,c) => pad(rows.map(([,cells]) => cells[c] ? String(cells[c][1]) : ''),true));
  return [indent(depth)+key+':'+(note && '   # '+note),...rows.map(([,cells],r) => indent(depth+1)+heads[r]+' {'+cells.map((cell,c) => cell && cell[0]+': '+columns[c][r]).filter(Boolean).join(', ')+'}')].join('\n');
}

const ordinal = n => n+(['th','st','nd','rd'][n%100 > 10 && n%100 < 14 ? 0 : n%10] ?? 'th');
// grid is for ballots without scores from 0 to 5: {note, row(cells,codes)}. Rows with a row() name their choices, so they need no heading.
export function election({title,method,seats = 1,names:choices,lotOrder,cells,voters,winners,id,grid}, lab) {
  const quoted = text => JSON.stringify(text);
  // Some signs in a name would break the grid. Then every choice gets a short code there.
  const coded = choices.some(name => /[,:>=#"~&?%]|^-$/.test(name)), code = name => coded ? 'C'+(choices.indexOf(name)+1) : name;
  const row = grid?.row ? scores => grid.row(scores,choices.map(code)) : scores => scores.map(score => score ?? '-').join(',');
  const wide = Math.max(...cells.map(scores => row(scores).length));
  return ['# Full report · '+lab,'# The ballots first, then every step of the count.','',
    'format_version: 1','election_title: '+quoted(title || 'Practice ballots'),'election_status: example',
    ...id ? ['bv_election_id: '+quoted(id),'bv_results_url: https://bettervoting.com/'+id+'/results'] : [],'',
    'voting_method: '+method,'num_winners: '+seats,
    ...coded ? ['candidates:',...choices.map(name => '  - {code: '+code(name)+', name: '+quoted(name)+'}')] : [names(0,'candidates',choices,quoted)],
    ...lotOrder ? [names(0,'lot_numbers',lotOrder.map(code),quoted)+'   # the draw order, for a tie nothing else breaks'] : [],'',
    'ballots: |-   # one line per voter, '+(grid?.note ?? '5 is best')+(!grid?.row && cells.flat().includes(null) ? ', - is a blank and counts as 0' : ''),
    ...grid?.row ? [] : ['  '+choices.map(code).join(',')],...cells.map((scores,i) => '  '+row(scores).padEnd(wide)+'   # '+voters[i]),'',
    names(0,'expected_winners',winners.map(code),quoted)].join('\n');
}

export function totals(depth, scores, choices, finalists) {
  const order = choices.map((_,i) => i).filter(i => scores[i] !== null).sort((a,b) => scores[b]-scores[a]), shown = pad(order.map(i => word(choices[i])+':')), stars = pad(order.map(i => String(scores[i])),true);
  const place = i => (order.filter(j => scores[j] === scores[i]).length > 1 ? 'tied for ' : '')+ordinal(1+order.filter(j => scores[j] > scores[i]).length);
  return [indent(depth)+'stars:',...order.map((i,at) => indent(depth+1)+shown[at]+' '+stars[at]+'   # '+place(i)+(finalists.includes(choices[i]) ? ', goes to the runoff' : ''))].join('\n');
}
// How many ballots gave each score.
export function scores(depth, choices, cells, max = 5, unit = 'stars') {
  const middle = values => { const sorted = [...values].sort((a,b) => a-b), half = sorted.length/2; return Number.isInteger(half) ? (sorted[half-1]+sorted[half])/2 : sorted[Math.floor(half)]; };
  return table(depth,'scores',choices.map((name,c) => {
    const given = cells.map(row => row[c]), counted = given.map(score => score ?? 0), stars = counted.reduce((sum,score) => sum+score,0);
    return [name,[...Array.from({length:max+1},(_,i) => max-i).map(score => [score,given.filter(value => value === score).length]),['blank',given.filter(value => value === null).length],
      [unit,stars],['average',(stars/cells.length).toFixed(2)],['median',middle(counted)]]];
  }),'how many ballots gave each score');
}
// A runoff with both percentages, and who voted for whom.
export function runoff(depth, {pair,votes,equal,winner,decidedBy,tiebreak = []}, rows, choices, voters) {
  const all = rows.length, expressed = all-equal, [a,b] = pair.map(name => choices.indexOf(name));
  const order = [0,1].sort((i,j) => votes[j]-votes[i] || (pair[j] === winner)-(pair[i] === winner));
  const voted = test => voters.filter((_,i) => test(rows[i][a]-rows[i][b]));
  const people = [['Equal Support',voted(gap => !gap)]];
  for (const k of [...order].reverse()) people.unshift([pair[k],voted(gap => k ? gap < 0 : gap > 0)]);
  return [indent(depth)+'automatic_runoff:',
    say(depth+1,'rule','Each ballot gives one vote to the finalist it scored higher.'),
    table(depth+1,'votes',[...order.map(k => [pair[k],[['votes',votes[k]],['of_all_ballots',percent(votes[k],all)],expressed ? ['of_ballots_with_a_preference',percent(votes[k],expressed)] : null]]),
      ['Equal Support',[['votes',equal],['of_all_ballots',percent(equal,all)],null]]]),
    say(depth+1,'math',all+(all === 1 ? ' ballot' : ' ballots')+' − '+equal+' with Equal Support = '+expressed+' with a preference'),
    ...expressed ? [indent(depth+1)+'majority: '+(Math.floor(expressed/2)+1)] : [],
    indent(depth+1)+'voters:',...people.map(([name,who]) => names(depth+2,word(name),who)),
    ...tiebreak.length ? [steps(depth+1,'tiebreak',tiebreak)] : [],
    say(depth+1,'winner',winner),say(depth+1,'decided_by',decidedBy ?? 'runoff votes')].join('\n');
}
// Every pair once, with the choice that more ballots prefer in front.
export function headToHead(depth, choices, rows) {
  const pairs = [], won = choices.map(() => 0), lost = choices.map(() => 0);
  choices.forEach((_,i) => choices.slice(i+1).forEach((__,k) => {
    const j = i+1+k, x = rows.filter(row => row[i] > row[j]).length, y = rows.filter(row => row[j] > row[i]).length;
    if (x !== y) { won[x > y ? i : j]++; lost[x > y ? j : i]++; }
    pairs.push(x >= y ? [[i,x],[j,y],rows.length-x-y] : [[j,y],[i,x],rows.length-x-y]);
  }));
  const side = s => pad(pairs.map(pair => word(choices[pair[s][0]])+':')), n = s => pad(pairs.map(pair => String(pair[s][1])),true), [left,right,x,y] = [side(0),side(1),n(0),n(1)];
  const only = wins => choices[wins.indexOf(choices.length-1)] ?? 'none';
  return [indent(depth)+'head_to_head:',indent(depth+1)+'pairs:   # how many ballots prefer each one',
    ...pairs.map((pair,p) => indent(depth+2)+'- {'+left[p]+' '+x[p]+', '+right[p]+' '+y[p]+', Equal Support: '+pair[2]+'}'),
    say(depth+1,'beats_every_other',only(won))+'   # the Condorcet winner',
    say(depth+1,'loses_to_every_other',only(lost))+'   # the Condorcet loser'].join('\n');
}
// The winners of a count where the most votes win. A tie for the last place stays open.
export function most(choices, values, seats = 1) {
  const order = choices.map((_,i) => i).sort((a,b) => values[b]-values[a]), last = values[order[seats-1]];
  if (!values.some(Boolean)) return 'nobody has any';
  const sure = order.filter(i => values[i] > last), tied = order.filter(i => values[i] === last);
  if (sure.length+tied.length === seats) return list(order.slice(0,seats).map(i => choices[i]));
  return (sure.length ? list(sure.map(i => choices[i]))+', then a' : 'a')+' tie between '+list(tied.map(i => choices[i]));
}
export const sameBallots = (depth, cells, what = 'scores') => {
  const groups = new Map();
  for (const row of cells) { const key = row.map(score => score ?? '-').join(','); groups.set(key,(groups.get(key) ?? 0)+1); }
  const repeated = [...groups].filter(([,n]) => n > 1).sort((a,b) => b[1]-a[1]);
  return repeated.length ? [indent(depth)+'same_'+what+':   # ballots with exactly the same '+what,...repeated.map(([row,n]) => indent(depth+1)+'- {ballots: '+n+', '+what+': "'+row+'"}')].join('\n') : null;
};

// Sections and notes get their own color. Everything else is plain text.
export const parts = text => text.split(/((?:^|(?<=\n)) *[\w -]+:(?=\n|   #)|(?:^|(?<= {3})|(?<=\n))#.*)/).map((part,i) => [part,i%2 ? part.startsWith('#') ? 'note' : 'section' : null]);
