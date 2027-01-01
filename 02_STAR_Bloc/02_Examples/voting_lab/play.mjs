import {lessons as examples, menu as groups, storyOf} from './scenarios.mjs?v=4';
import {count} from './count.mjs?v=9';
import {countView, glance, headline, seatVote, seatWords, story} from './report.mjs?v=20';
import {readReport, reportLink} from './full-report.mjs?v=21';
import {bar, el, h, paintReport, paper, plural, popup, rule, switches} from '../../../voting_lab/board.mjs?v=16';
import {castBallots, choiceColor, copyTable, nextVoter, randomClearBallot} from '../../../voting_lab/ballots.mjs?v=10';
import {markLines} from '../../../voting_lab/count-text.mjs?v=1';
import {ballotInWords} from '../../../voting_lab/ballot-words.mjs?v=2';
import {keyButtons, notice} from '../../../voting_lab/key-buttons.mjs?v=1';
import {maxBallots, scoreGrid} from '../../../voting_lab/score-grid.mjs?v=19';
import {ballotsHash, compared, copyLink, fromLink, layoutLink, linkButton, linkedBallots, linkedLayout, showAddress} from '../../../voting_lab/lab-link.mjs?v=13';

const params = new URLSearchParams(location.search);
const lessons = {...examples, blank:{title:'Blank grid · Your own group', seats:2, names:['Chocolate','Vanilla','Mint','Strawberry'], rows:[],
  shows:'Score with your own group and choose how many winners.', question:'How would your group vote?', lesson:'Ask each person for their scores and type them in. Or paste rows from Google Sheets or Excel. Then choose how many winners.'}};
const group = (label,keys) => el('scenario').append(h('optgroup',{label},...keys.map(key => new Option(lessons[key].title,key))));
for (const [label,keys] of Object.entries(groups)) group(label,keys);

// Edits stay with their scenario while the page is open.
const tables = new Map();
let key, item, state, report, picked = null, message = null;
const fresh = () => {
  const voters = [];
  for (const _ of item.rows) voters.push(nextVoter(voters,item.names));
  return {ballots:item.rows.map(row => [...row]),voters,seats:item.seats};
};
// An empty grid is ready for typing. The left and right arrows would then move between its boxes instead of the
// scenarios, so open() doesn't do this.
const startTyping = () => { if (key === 'blank' && !castBallots(state).ballots.length) grid.nextBlank(); };
function open(name, seats) {
  key = Object.hasOwn(lessons,name) ? name : 'first';
  item = lessons[key];
  if (!tables.has(key)) tables.set(key,{names:item.names,...fresh(),past:[],undone:[]});
  state = tables.get(key);
  el('seats').replaceChildren(...item.names.slice(2).map((_,i) => new Option(i+2,i+2)));
  if (Number.isInteger(seats) && seats >= 2 && seats < item.names.length) state.seats = seats;
  picked = message = null;
  // An example that left the menu still opens from a link.
  if (!el('scenario').querySelector('[value="'+key+'"]')) group('From a link',[key]);
  el('scenario').value = key;
  render();
}
// Somebody who opens a link hasn't changed anything yet.
const shared = () => !!state.linked && !state.past.length;
const saved = () => structuredClone({ballots:state.ballots,voters:state.voters,seats:state.seats});
function commit(change, removed) {
  state.past.push(saved());
  if (state.past.length > 200) state.past.shift();
  state.undone = [];
  message = null;
  change(state);
  if (removed !== undefined && picked !== null) picked = picked === removed ? null : picked-(picked > removed);
  render();
}
// Undo and redo take a state from one list and leave the present one in the other.
function step(from, to, text) {
  if (!from.length) return false;
  to.push(saved());
  Object.assign(state,from.pop());
  picked = null;
  message = text ? {text} : null;
  render();
  return true;
}
const undo = () => step(state.past,state.undone,'Undone. The down arrow brings it back.');
const redo = () => step(state.undone,state.past);
// With nothing to bring back, the down arrow adds the yellow box's next ballot.
function forward() {
  const add = document.querySelector('#try.adds:enabled');
  if (redo()) return true;
  add?.click();
  return !!add;
}
function tell(text, bad = false) {
  message = {text,bad};
  showNote();
}
// A key that can't change anything says so beside what it would have changed.
function nothing(name, why, box = 'note') {
  message = {name,why,box};
  showNote();
}
function showNote() {
  el('runoffs').querySelector('.nothing')?.remove();
  el('note').textContent = message?.box === 'note' ? '' : message?.text ?? '5 is best and 0 is worst. A blank counts as 0.';
  el('note').classList.toggle('bad',!!message?.bad);
  if (message?.box) notice(el(message.box),message.name,message.why);
}

const grid = scoreGrid(el('grid'),{commit, tell, color:choiceColor, onPick:row => { picked = picked === row ? null : row; render(); },
  // An open ballot follows the cursor from row to row.
  onRow:row => { if (picked !== null && picked !== row) { picked = row; render(); } }});

// The address has the scenario, the seats and the layout, and the ballots once somebody changes them.
function address() {
  const {at} = castBallots(state);
  return '?scenario='+key+'&seats='+state.seats+layoutLink(document.body.classList,at.indexOf(picked))+ballotsHash(el('full').href,at.map(row => state.ballots[row]),at.map(nameAt),fresh());
}
const copyAddress = () => copyLink(address(),castBallots(state).at.map(nameAt),tell);
function render() {
  const {at,ballots} = castBallots(state), {names} = item;
  report = count(item,ballots,state.seats);
  const original = JSON.stringify(ballots) === JSON.stringify(item.rows), same = original && state.seats === item.seats;
  const title = original ? item.title : item.title.split(' · ')[0]+' · '+(key === 'blank' ? 'Your own group' : 'Edited ballots');
  // One column per seat with each ballot's runoff vote. The bottom row adds them up.
  const columns = Array.from({length:state.seats},(_,i) => {
    const round = report.rounds[i], votes = [];
    if (round) at.forEach((row,b) => { votes[row] = seatVote(report,round,ballots[b]); });
    return {title:'Seat\u00a0'+(i+1)+' vote',votes,total:round ? [...round.votes].sort((a,b) => b-a).join('–') : ''};
  });
  grid.draw(state,{columns,totals:report.scores,picked});
  el('seats').value = state.seats;
  el('count').textContent = ballots.length;
  el('undo').disabled = !state.past.length;
  el('add-random').disabled = state.ballots.length >= maxBallots;
  el('copy').disabled = !ballots.length;
  if (message?.box) message = null;
  showNote();
  el('result').textContent = headline(report);
  el('why').replaceChildren(...(ballots.length ? story(report) : ['Type a score to start.']).map(line => h('span',{},line)));
  const {text,marks} = countView(report);
  paintReport(el('text'),text,names,choiceColor);
  markLines(el('text'),marks);
  el('full').hidden = !ballots.length;
  el('full').href = reportLink({title,names,lot:item.lot,seats:state.seats,cells:at.map(row => state.ballots[row]),voters:at.map(nameAt),bv:same && item.bv});
  // The public reports describe the starting ballots and seats, so they go away after an edit.
  el('original').hidden = !same || !item.source;
  el('bettervoting').hidden = !item.closed;
  if (item.closed) el('bettervoting').href = 'https://bettervoting.com/'+item.bv+'/results';
  if (item.source) el('hastings').href = '../'+item.source.replace('cases/','cases/cases_pages/')+'.html#what-the-engine-says';
  showAddress(address());
  el('earlier').href = 'play-classic.html?scenario='+(key === 'blank' ? 'empty' : key)+'&seats='+state.seats;
  const mine = picked === null ? -1 : at.indexOf(picked), row = mine < 0 ? null : ballots[mine];
  bars(ballots.length,row);
  const used = document.activeElement?.closest('#side') && document.activeElement.getAttribute('aria-label');
  el('side').replaceChildren(picked === null ? lesson(ballots) : paper({title:nameAt(picked)+'’s ballot', names, color:choiceColor,
    scores:state.ballots[picked] ?? names.map(() => null),
    words:row ? seatWords(report,row) : 'Click a score, or type in the row above.',
    onScore:(i,score) => grid.setScore(picked,i,score), onClose:() => { picked = null; render(); }}));
  if (used) el('side').querySelector('[aria-label="'+CSS.escape(used)+'"]')?.focus();
  drawWords(!!row);
}
// With the text and the graph hidden, the open ballot is explained in plain words in the empty space.
function drawWords(counted) {
  const {names} = item, inUse = el('words').contains(document.activeElement);
  if (picked === null) return el('words').replaceChildren(h('p',{},state.ballots.length ? 'Choose a voter’s name to read that ballot in plain words.' : 'Score a ballot to read it in plain words.'));
  const votes = counted ? report.rounds.map(round => ({label:'Seat '+round.seat+' vote',pair:round.pair.map(i => names[i])})) : [];
  const next = picked < state.ballots.length && h('button',{id:'next-voter',title:'Read the next ballot (down arrow key)',onclick:() => read(1)},'Next voter · '+nameAt(picked+1));
  el('words').replaceChildren(...ballotInWords({h, color:choiceColor, names, votes, scores:state.ballots[picked] ?? names.map(() => null), who:nameAt(picked)}),...next ? [next] : []);
  if (inUse) el('words').querySelector('#next-voter')?.focus();
}
// The next or the previous voter, up to the blank row for one more.
function read(by) {
  const to = picked+by;
  if (to < 0 || to > Math.min(state.ballots.length,maxBallots-1)) return false;
  picked = to;
  render();
  grid.show(to);
  return true;
}
const reading = () => picked !== null && ['no-text','no-graph'].every(name => document.body.classList.contains(name));
// B shows the ballot of the row in use, or hides the open one.
const flipBallot = () => { picked = picked === null ? grid.row() : null; render(); };
const nameAt = row => state.voters[row] ?? nextVoter(state.voters,item.names);

function bars(ballots, row) {
  const view = glance(report,ballots), {names} = item, color = name => choiceColor(names,name);
  el('key').hidden = !row;
  if (row) el('key').textContent = 'Outlined: '+nameAt(picked)+'’s '+(report.rounds.some(round => seatVote(report,round,row) === 'Equal') ? 'ballot in each runoff.' : 'runoff votes.');
  if (!view) {
    el('totals').replaceChildren(h('h2',{},'Star totals'),h('p',{class:'tip'},'The bars appear with the first score.'));
    return el('runoffs').replaceChildren();
  }
  const most = view.totals[0].most;
  el('totals').replaceChildren(h('h2',{},'Star totals'),rule('For each seat, the two choices with the most stars advance. A winner leaves the list.'),h('p',{class:'tip'},'The same for every seat.'),
    ...view.totals.map(line => bar({...line,color:color(line.name),badge:line.seat && 'Seat '+line.seat,caption:plural(line.n,'star')})));
  // The bars count every ballot, with Equal Support as its own bar, so no ballot seems to be left out.
  // The switch keeps only the ballots with a preference. Their percentages are the ones in the text report.
  const every = ballots < 3 ? ['the one ballot','both ballots'][ballots-1] : 'all '+ballots+' ballots', out = document.body.classList.contains('equal-out');
  const used = !!equalSwitch() && document.activeElement === equalSwitch();
  el('runoffs').replaceChildren(...view.seats.map(({seat,votes,equal,expressed,majority},i) => {
    const vote = row && seatVote(report,report.rounds[i],row), whole = equal && !(expressed && out), all = whole ? ballots : expressed;
    const even = equal && {name:'Equal Support',caption:plural(equal.n,'ballot')+' · '+(whole ? equal.share : 'no bar')};
    return h('div',{},h('h2',{},'Seat '+seat+' runoff'),
      rule(i ? 'Count the same ballots again without '+names[report.rounds[i-1].winner]+'.' : 'Each ballot gives one vote to the finalist it scored higher. More votes win the seat.',votes[0].n === votes[1].n),
      votes.map(line => ({...line,...whole && line.all})).map(line => bar({...line,color:color(line.name),half:expressed/2/all,mark:vote === line.name ? 1/all : 0,caption:plural(line.n,'vote')+' · '+line.share})),
      whole ? bar({...even,color:'equal',size:equal.size,mark:vote === 'Equal' ? 1/all : 0}) : even && h('p',{class:'equal-line'+(vote === 'Equal' ? ' chosen' : '')},h('strong',{},even.name),h('span',{},even.caption)),
      h('p',{class:'tip'},!expressed ? 'Every ballot shows Equal Support, so neither finalist gets a vote.'
        : whole ? 'Majority is '+majority+' of the '+expressed+' with a preference.' : 'Of '+plural(expressed,'ballot')+' with a preference. Majority is '+majority+'.'));
  }),...view.seats.some(({equal,expressed}) => equal && expressed) ? [h('p',{class:'tip counts'},h('span',{},'Counting '+(out ? 'preferences only' : every)),
    h('button',{class:'small',title:(out ? 'Put Equal Support back in the bars' : 'Take Equal Support out of the bars')+' (E key)',onclick:flipEqual},out ? every[0].toUpperCase()+every.slice(1) : 'Preferences only'),
    h('a',{href:'../../../01_STAR/01_Learn/the_count/runoff_percentages.html#the-short-version-percent-of-whom',target:'_blank',rel:'noopener',title:'The same votes as a share of every ballot, and of the ballots with a preference'},'Why two percentages? ↗'))] : []);
  if (used) equalSwitch()?.focus();
}
const equalSwitch = () => el('runoffs').querySelector('.counts button');
// E takes Equal Support out of the runoff bars, or puts it back. The choice stays for every scenario, and in the address.
const flipEqual = () => {
  if (document.body.classList.contains('no-graph')) return nothing('E','The graph is hidden. G brings it back.');
  if (!equalSwitch()) return nothing('E',!el('runoffs').firstChild ? 'There’s no runoff to show yet.' : el('runoffs').querySelector('.bar .equal') ? 'Every ballot shows Equal Support there, so the bars have nothing else to show.'
    : 'No ballot gives two finalists the same score, so there’s no Equal Support to take out.','runoffs');
  document.body.classList.toggle('equal-out');
  render();
};

// Every added ballot gets its own story. After other changes, compare the count with the one before them.
function changed(ballots) {
  if (!ballots.length) return 'Type a score to start, or choose Reset to bring the example back.';
  return compared(headline(count(item,item.rows,item.seats)),headline(report),shared());
}
function lesson(ballots) {
  const {question,lesson:text,then = [],tried} = item, stories = [[question,text],...then,...tried ? [tried] : []];
  const known = !item.rows.length ? shared() ? fromLink : stories[0] : storyOf(item,ballots,state.seats), own = ballots.length > 0 && (!known || !item.rows.length);
  const story = known ?? [shared() ? fromLink[0] : 'You changed the '+(JSON.stringify(ballots) === JSON.stringify(item.rows) ? 'number of winners' : 'ballots'),changed(ballots)];
  // The box is as tall as its longest story, so the button stays in place.
  const stack = (part,make) => h('div',{class:'stack'},make({},story[part]),stories.map(other => make({class:'spare','aria-hidden':'true'},other[part])));
  const {add,more} = item, full = state.ballots.length >= maxBallots, target = state.seats === item.seats ? item.try : item.seats;
  const seats = n => h('button',{id:'try',onclick:() => commit(now => { now.seats = n; })},'Try '+n+' winners');
  const action = add ? h('button',{id:'try',class:'adds',title:'Add this ballot (down arrow key)','aria-keyshortcuts':'ArrowDown',disabled:full,onclick:() => { commit(now => { now.voters.push(nextVoter(now.voters,item.names)); now.ballots.push([...add]); }); grid.end(); }},'＋ Add '+add.join(' · '))
    : item.try ? seats(target) : null;
  return h('div',{class:'lesson'},h('div',{class:'line'},stack(0,(props,text) => h('h3',props,text)),action),
    stack(1,(props,text) => h('p',props,text,' ',own && !props.class && linkButton(copyAddress),' ',more && h('a',{href:more[1],target:'_blank',rel:'noopener'},more[0]))));
}

const edited = () => JSON.stringify(state.ballots) !== JSON.stringify(item.rows) || state.seats !== item.seats;
const start = () => {
  if (!edited()) return false;
  picked = null;
  commit(now => Object.assign(now,fresh()));
  return true;
};
// The title goes home, to the first example as it started. Other scenarios keep their edits.
el('home').onclick = event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  open('first');
  if (start()) tell('Back to the start. Undo brings your ballots back.');
};
const move = by => { const {options,selectedIndex:i} = el('scenario'); open(options[(i+by+options.length)%options.length].value); };
el('scenario').onchange = () => open(el('scenario').value);
el('previous').onclick = () => move(-1);
el('next').onclick = () => move(1);
el('reset').onclick = () => { if (start()) tell('Back to the starting ballots. Undo brings your scores back.'); startTyping(); };
el('seats').onchange = () => commit(now => { now.seats = Number(el('seats').value); });
el('undo').onclick = undo;
el('help').onclick = () => el('how').showModal();
// Every scenario with what it shows. A choice opens here, and the ballots of the others stay as they are.
el('guide').onclick = () => {
  const go = name => event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    open(name);
    el('lessons').close();
    startTyping();
  };
  el('sequence').replaceChildren(h('tr',{},['Scenario','What it shows','Choices','Ballots','Winners'].map(text => h('th',{scope:'col'},text))),
    ...Object.entries(groups).flatMap(([label,keys]) => [h('tr',{},h('th',{class:'group',colspan:5,scope:'colgroup'},label)),...keys.map(name => {
      const {title,shows,names,rows,seats} = lessons[name];
      return h('tr',{'aria-current':name === key && 'true'},h('td',{},h('a',{href:'?scenario='+name,onclick:go(name)},title)),h('td',{},shows),
        ...[names.length,name === 'blank' ? 'Yours' : rows.length,seats].map(n => h('td',{},String(n))));
    })]));
  el('lessons').showModal();
};
const more = popup(el('more'));
el('method').onchange = () => {
  const {value,selectedOptions:[option]} = el('method'), target = option.dataset.url && new URL(option.dataset.url);
  el('method').value = 'bloc';
  if (!target) return;
  // The same friends vote in these labs too.
  if ({first:['star'],chocolate:['star','robin','plurality']}[key]?.includes(value)) target.searchParams.set('scenario',key);
  location.assign(target);
};
el('add-random').onclick = () => {
  const {ballots} = castBallots(state), isClear = scores =>
    count(item,[...ballots,scores],state.seats).rounds.every(({scoring,runoff}) => !scoring.length && !runoff.length);
  const scores = randomClearBallot(item.names,state.ballots.length,isClear);
  commit(now => { now.voters.push(nextVoter(now.voters,item.names)); now.ballots.push(scores); });
  grid.end();
};
el('copy').onclick = async () => {
  const {at} = castBallots(state);
  try {
    await navigator.clipboard.writeText(copyTable(item.names,{ballots:at.map(i => state.ballots[i]),voters:at.map(i => state.voters[i])}));
    tell('Copied '+plural(at.length,'ballot')+'. Paste into Google Sheets or Excel.');
  } catch { tell('This browser did not allow copying.',true); }
};
const flip = switches(() => {
  if (message?.box) { message = null; showNote(); }
  if (state) showAddress(address());
});
// A menu used with the mouse has just let go of the keyboard (see switches in board.mjs).
addEventListener('change',({target}) => { if (target.matches('select') && document.activeElement === document.body) startTyping(); });
// Up and down go through the changes. With a ballot in plain words, they go from voter to voter.
const up = () => reading() ? read(-1) : undo(), down = () => reading() ? read(1) : forward();
// The one-letter keys. A key without anything to do says so.
const press = {b:flipBallot,n:() => grid.nextBlank(),d:() => grid.duplicate(),t:flip.text,h:flip.text,g:flip.graph,e:flipEqual,m:more,r:() => el('add-random').click(),s:() => edited() ? el('reset').click() : nothing('S',key === 'blank' ? 'The grid is already empty.' : 'These are already the starting ballots.'),c:() => el('copy').disabled ? nothing('C','There are no ballots to copy yet.') : el('copy').click(),l:copyAddress,f:() => el('full').hidden ? nothing('F','There are no ballots to report yet.') : el('full').click(),'?':() => el('help').click()};
keyButtons(el('how'),{...press,'←':() => move(-1),'→':() => move(1),
  '↑':() => up() || nothing('↑',reading() ? 'This is the first voter.' : 'There’s nothing to undo.'),
  '↓':() => down() || nothing('↓',reading() ? 'This is the last voter.' : 'There’s nothing to bring back, and no ballot to add.')});
addEventListener('keydown',event => {
  if (document.querySelector('dialog[open]')) return;
  if (state && (event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'z') { event.preventDefault(); (event.shiftKey ? redo : undo)(); }
  if (event.key === 'Escape') {
    // A yellow notice goes first. The next Esc closes the open ballot.
    if (message?.box) {
      event.preventDefault();
      message = null;
      return showNote();
    }
    if (picked !== null) { picked = null; render(); }
    else if (document.activeElement.matches('.cell')) document.activeElement.blur();
  }
  // The grid has already used the arrows that move between score boxes.
  if (!state || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey && event.key.length > 1) return;
  const by = {ArrowLeft:-1,ArrowRight:1}[event.key], back = {ArrowUp:up,ArrowDown:down}[event.key], {target} = event, text = el('text');
  if (by && !target.closest('input,select:not(#scenario)')) {
    event.preventDefault();
    if (!event.repeat) move(by);
  }
  // One-letter keys also work in the score boxes. A menu or a name being typed keeps its letters.
  const run = press[event.key.toLowerCase()];
  if (run && (target.matches('.cell') || !target.closest('input,select'))) {
    event.preventDefault();
    if (!event.repeat) run();
  }
  // Up and down keep scrolling the text report after a click in it, and the page in a window too small for the whole Lab.
  const long = box => box.scrollHeight > box.clientHeight+1, scrolls = long(document.documentElement) || target === text && long(text);
  if (back && !event.repeat && !scrolls && !target.closest('input,select,#more') && back()) event.preventDefault();
});
addEventListener('paste',event => {
  if (document.querySelector('dialog[open]')) return;
  event.preventDefault();
  grid.paste(event.clipboardData.getData('text/plain'));
});

// The ballots in the link, read before the address changes. Another link in the same tab starts again.
const linked = lessons[params.get('scenario') ?? 'first'], sent = linkedBallots(location.hash,readReport,linked,maxBallots), layout = linkedLayout(location.search);
addEventListener('hashchange',() => location.reload());
// This screen is laid out for a computer, so a phone gets the earlier page.
if (matchMedia('(max-width:700px)').matches) {
  if (params.get('scenario') === 'blank') params.set('scenario','empty');
  // It can't open ballots from a link, but the Full report can show them.
  location.replace(sent?.cells ? reportLink({...sent,title:linked.title.split(' · ')[0]+' · Ballots from a link'}) : 'play-classic.html'+(params.size ? '?'+params : ''));
} else {
  for (const part of layout.hide) flip[part]();
  document.body.classList.toggle('equal-out',layout.noEqual);
  open(params.get('scenario'),Number(params.get('seats')) || undefined);
  if (sent?.cells) {
    Object.assign(state,{ballots:sent.cells,voters:sent.voters,seats:sent.seats,linked:true});
    render();
  } else if (sent) tell(sent.error,true);
  picked = sent?.error ? null : castBallots(state).at[layout.ballot] ?? null;
  if (picked !== null) render();
  startTyping();
}
// Until here, an error makes the page get a new copy of itself. See voting_lab/fresh.js.
window.started = true;
