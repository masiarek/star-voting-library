// One runoff round of a STAR count in words: the scoring round, the runoff and every tie step between them.
// The layout follows the Library's version of Larry Hastings' starvote: a heading and a rule for each step, a row for
// each choice, and a sentence that says where it stands. Step by step and the Lab's text report both print it, so they
// can't drift apart. The STAR Voting Library's Bloc STAR Lab has the same file (voting_lab/count-text.mjs).
const places = ['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
const spell = ['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
export const list = names => new Intl.ListFormat('en').format(names);
const plural = (n,word) => n+' '+word+(n === 1 ? '' : 's');
const share = (n,all) => (100*n/all).toFixed(1).replace('.0','')+'%';
const capital = text => text[0].toUpperCase()+text.slice(1);
const wayTie = n => (n === 8 || n === 11 ? 'an ' : 'a ')+spell[n]+'-way tie for ';
const tie = (n,at,still = '') => 'There’s '+still+wayTie(n)+places[at]+'.';
const advance = names => list(names)+(names.length === 1 ? ' advances' : ' advance');
const ordinal = n => n+(['th','st','nd','rd'][n%100 > 10 && n%100 < 14 ? 0 : n%10] ?? 'th');
const rank = (i,group,value) => ({at:1+group.filter(j => value(j) > value(i)).length, tied:group.filter(j => value(j) === value(i)).length > 1});

// The page marks some lines: gold for the winner, purple for the other finalist, and a box around the sentence that
// settles the scoring round. A badge stands on the row where the count decides, so a tied choice has none yet.
export const mark = (line,role,badge = '') => ({line,role,badge});
const rules = {lost:'Compare the tied choices one on one.\nThe choice with the fewest matchups lost comes first.',votes:'Compare the tied choices one on one.\nThe one with more votes advances.',
  fives:'Count the five-star ratings. More is better.',stars:'Compare the total stars. The finalist with more stars wins.'};
const number = {lost:'First',votes:'First',stars:'First',fives:'Second'};

// Choices are numbers, their places in `names`. `left` are the ones still running, `finalists` and `winner` come from the
// count, and `votes` are the runoff votes in the order of `finalists`. A tie step has the choices still in the tie (group),
// a number for each (values) and what it settled: `through` got a place and `out` is out. A draw is a step with `said`.
// `wide` spells the places out, where a page has the room for it.
// The caller sets `tieRule` and `drew` for the first tie and the first draw of a whole report, because each is told once.
export function roundBlocks({names,left,scores,finalists,winner,votes,equal,scoring = [],runoff = [],lot,seat,intro = 'The two choices with the most stars advance.',tieRule,drew = false,wide = false}) {
  const width = Math.max('Equal Support'.length,...names.map(name => name.length)), stars = i => scores[i], called = ids => list(ids.map(i => names[i]));
  const row = (name,n,note) => '   '+name.padEnd(width)+'  —  '+String(n).padStart(3)+(note ? '  —  '+note : '');
  const order = [...left].sort((a,b) => scores[b]-scores[a]), cutoff = scores[order[1]], group = order.filter(i => scores[i] === cutoff), safe = order.filter(i => scores[i] > cutoff), open = 2-safe.length;
  const other = finalists.find(i => i !== winner), pair = [winner,other], got = i => votes[finalists.indexOf(i)], role = i => i === winner ? 'winner' : 'finalist';
  const title = text => '['+(seat ? 'Seat '+seat+' · ' : '')+text+']', wins = names[winner]+' wins'+(seat ? ' seat '+seat : '');
  const spot = ({at,tied}) => wide ? tied ? 'Tied for '+places[at]+' place' : capital(places[at])+' place' : (tied ? 'Tied for ' : '')+ordinal(at);
  const through = (i,line,yes) => yes ? mark(line,role(i),wide ? 'Finalist (Advances)' : 'Finalist') : line, settled = (ids,how = '') => mark(advance(ids.map(i => names[i]))+how+'.','settled');

  function steps(all, round, seated) {
    const blocks = [], first = round === 'Scoring round';
    let gone = seated, tied = [];
    for (const step of all) {
      if (step.said) {
        const picked = first ? (lot ?? names).map(name => names.indexOf(name)).filter(i => tied.includes(i) && finalists.includes(i)) : [winner], how = lot ? ' by lot' : ' by column order';
        blocks.push([title(round+' · '+(lot ? 'The draw' : 'Column order')),'The ballots don’t break this tie, so the '+(!lot ? 'order of the columns decides.' : drew ? 'same draw decides.' : 'order drawn in advance decides.'),
          ...lot && !drew ? ['Draw · '+lot.join(', ')+'.'] : [],'Still tied · '+called(tied)+'.',first ? settled(picked,how) : wins+how+'.']);
        drew = true;
        continue;
      }
      const {kind,group,values,through:ahead = [],out = []} = step, heading = title(round+' · '+number[kind]+' tiebreaker');
      const value = i => kind === 'lost' ? -values[i] : values[i], at = i => { const {at,tied} = rank(i,group,value); return {at:at+gone,tied}; };
      const lines = [...group].sort((a,b) => value(b)-value(a)).map(i => {
        const line = row(names[i],values[i]+(kind === 'lost' ? ' lost' : ''),out.includes(i) && first ? 'Out' : spot(at(i)));
        return first ? through(i,line,ahead.includes(i)) : mark(line,role(i),ahead.includes(i) ? 'Winner' : 'Finalist');
      });
      if (kind === 'votes') lines.push(row('Equal Support',step.equal));
      gone += ahead.length;
      tied = group.filter(i => !ahead.includes(i) && !out.includes(i));
      const who = ahead.map(i => names[i]), end = tied.length ? who.length ? advance(who)+', but there’s still '+wayTie(tied.length)+places[gone+1]+'.'
        : out.length ? called(out)+(out.length === 1 ? ' is' : ' are')+' out, but there’s still '+wayTie(tied.length)+places[gone+1]+'.' : tie(tied.length,gone+1,'still ')
        : first ? settled(finalists) : wins+'.';
      if (blocks.at(-1)?.[0] === heading) blocks.at(-1).push('Now compare only '+called(group)+', on the same ballots.',...lines,end);
      else blocks.push([heading,rules[kind],...lines,end]);
    }
    return blocks;
  }

  const stand = [title('Scoring round'),intro,...order.map(i => through(i,row(names[i],scores[i],spot(rank(i,order,stars))),scores[i] > cutoff || scores[i] === cutoff && group.length === open)),
    group.length === open ? settled(finalists) : safe.length ? advance([names[order[0]]])+', but there’s '+wayTie(group.length)+'second.' : tie(group.length,1)];
  const level = votes[0] === votes[1], expressed = votes[0]+votes[1];
  const final = [title('Automatic runoff'),...(seat ?? 1) === 1 ? ['Each ballot gives one vote to the finalist it scored higher.','Equal scores give neither finalist a vote.'] : [],
    ...pair.map((i,k) => mark(row(names[i],got(i),spot({at:level ? 1 : k+1,tied:level})),role(i),level || k ? 'Finalist' : 'Winner')),row('Equal Support',equal),
    level ? tie(2,1) : wins+'.',...expressed ? [(equal ? 'Of the '+plural(expressed,'ballot')+' with a preference ('+(expressed+equal)+' in all) · ' : plural(expressed,'ballot')+' with a preference · ')+pair.map(i => names[i]+' '+share(got(i),expressed)).join(', ')+'.'] : []];
  const first = steps(scoring,'Scoring round',safe.length), second = steps(runoff,'Automatic runoff',0), ties = [...first,...second];
  // The first tie says whose rule breaks it, because other programs can pick another winner.
  if (tieRule) ties[0]?.splice(1,0,tieRule);
  return {blocks:[stand,...first,final,...second],tied:ties.length > 0,drew};
}

// The blocks as one text, with an empty line between them, and the marks by line number.
export function joinBlocks(blocks) {
  const lines = blocks.flatMap((block,i) => i ? ['',...block] : block).flatMap(one => one.line ? one : one.split('\n'));
  return {text:lines.map(one => one.line ?? one).join('\n')+'\n',marks:lines.flatMap(({role,badge},at) => role ? {at,role,badge} : [])};
}

// Put each marked line of a painted report in a box of its own. The spaces before a row stay outside it.
// The style sheet writes the badges, from data-badge, so a selection and Copy leave them out.
export function markLines(box, marks) {
  const lines = [[]];
  for (const node of box.childNodes) node.data === '\n' ? lines.push([]) : lines.at(-1).push(node);
  for (const {at,role,badge} of marks) {
    const line = lines[at], span = Object.assign(document.createElement('span'),{className:'mark '+role});
    if (badge) span.dataset.badge = badge;
    const words = line[0].textContent.trim() ? line : line.slice(1);
    words[0].before(span);
    span.append(...words);
  }
}
