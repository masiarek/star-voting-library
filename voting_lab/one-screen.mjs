// The one-screen Lab for the methods with a single winner and a single round: ballots, text report and bars.
// Each Lab brings its scenarios, its kind of ballot, its count and its words. This file does the rest:
// the menus, the grid, the keys, Undo and the yellow box. The Bloc STAR Lab has its own copy in play.mjs,
// because it also has a number of winners.
import {bar, el, h, paintReport, paper, plural, popup, rule, switches} from './board.mjs?v=15';
import {castBallots, choiceColor, copyTable, nextVoter} from './ballots.mjs?v=10';
import {clearBallot} from './ballot-kinds.mjs?v=5';
import {maxBallots, scoreGrid} from './score-grid.mjs?v=19';
import {keyButtons, notice} from './key-buttons.mjs?v=1';
import {added, stepOf, stories} from './steps.mjs?v=2';
import {readReport, reportLink} from './report-link.mjs?v=8';
import {ballotsHash, compared, copyLink, fromLink, layoutLink, linkButton, linkedBallots, linkedLayout, showAddress} from './lab-link.mjs?v=13';

const library = path => new URL('../'+path+'play.html',import.meta.url).href;
const methods = [
  ['star','Single Winner STAR','https://masiarek.github.io/star-secure-spec/phase1/play.html'],
  ['bloc','Bloc STAR',library('02_STAR_Bloc/02_Examples/voting_lab/')],
  ['approval','Approval Voting',library('04_Approval/02_Examples/voting_lab/')],
  ['robin','Ranked Robin',library('05_Ranked_Robin/02_Examples/voting_lab/')],
  ['range','Range (Score Voting)',library('06_Other/Range/voting_lab/')],
  ['plurality','Plurality (Choose One)',library('06_Other/Plurality/voting_lab/')]
];
// The same voters in other Labs. The STAR Lab calls the five friends surprise.
const together = {
  friends:{star:'surprise',approval:'friends',robin:'friends',range:'friends',plurality:'friends'},
  chocolate:{star:'chocolate',bloc:'chocolate',robin:'chocolate',plurality:'chocolate'},
  rest:{star:'rest',plurality:'rest'},
  lunch:{star:'lunch',range:'lunch'}, dessert:{star:'dessert',range:'dessert'}
};

/* lab = {
  method            the Lab's value in the Method menu
  lessons, menu     the scenarios, and the groups of the menu with their keys. blank is the empty grid
  old               scenarios with another name now, such as {empty:'blank'}
  kind(item)        what a box can hold, from ballot-kinds.mjs
  fits              whether a row is a real ballot, from the Lab's full-report.mjs
  count(item,rows)  the report. It has a list called tie, which is empty for a clear result
  headline, story, reportText, words   the report in words
  foot              {title, values(report)} for the bottom row of the ballots
  columns           extra columns of the ballots, if any
  bars              {totals, runoffs} for the panel on the right
  start, sample     what to do with an empty grid, and the word for a starting ballot
  keys              the Lab's own keys, as {m:{say,run}}
  opened            runs after another scenario opens
} */
export function startLab(lab) {
  const params = new URLSearchParams(location.search), {lessons, menu, old = {}, keys = {}} = lab, first = menu.Basics[0];
  el('method').replaceChildren(...methods.map(([value,label,url]) => { const option = new Option(label,value); option.dataset.url = url; return option; }));
  el('method').value = lab.method;
  const group = (label,names) => el('scenario').append(h('optgroup',{label},names.map(name => new Option(lessons[name].title,name))));
  for (const [label,names] of Object.entries(menu)) group(label,names);

  // Edits stay with their scenario while the page is open.
  const saves = new Map();
  let key, item, kind, state, report, view, picked = null, message = null;
  // A result such as 3–2 stays on one line.
  const whole = text => text.replace(/(\d)–(\d)/g,'$1\u2060–\u2060$2');
  const cells = rows => rows.map(row => row.map(kind.cell));
  const fresh = () => {
    const voters = [];
    for (const _ of item.rows) voters.push(nextVoter(voters,item.names));
    return {ballots:cells(item.rows),voters};
  };
  function open(name) {
    name = old[name] ?? name;
    key = Object.hasOwn(lessons,name) ? name : first;
    item = lessons[key];
    kind = lab.kind(item);
    if (!saves.has(key)) saves.set(key,{names:item.names,...fresh(),past:[],undone:[]});
    state = saves.get(key);
    picked = message = null;
    // An example that left the menu still opens from a link.
    if (!el('scenario').querySelector('[value="'+key+'"]')) group('From a link',[key]);
    el('scenario').value = key;
    lab.opened?.(item);
    render();
  }
  // An empty grid is ready for typing. The left and right arrows would then move between its boxes instead of the
  // scenarios, so open() doesn't do this.
  const startTyping = () => { if (key === 'blank' && !castBallots(state).ballots.length) grid.nextBlank(); };
  // Somebody who opens a link hasn't changed anything yet.
  const shared = () => !!state.linked && !state.past.length;
  const saved = () => structuredClone({ballots:state.ballots,voters:state.voters});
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
  // With nothing to bring back, the down arrow takes the yellow box's next step.
  function forward() {
    const next = document.querySelector('#try.adds:enabled');
    if (redo()) return true;
    next?.click();
    return !!next;
  }
  // A key without anything to do says so.
  function nothing(name, why) {
    message = {name,why};
    showNote();
  }
  function tell(text, bad = false) {
    message = {text,bad};
    showNote();
  }
  function showNote() {
    el('note').textContent = message?.why ? '' : message?.text ?? kind.note;
    el('note').classList.toggle('bad',!!message?.bad);
    if (message?.why) notice(el('note'),message.name,message.why);
  }

  const grid = scoreGrid(el('grid'),{commit, tell, color:choiceColor, letters:'bncdrfghlmst?'+Object.keys(keys).join(''),
    onPick:row => { picked = picked === row ? null : row; render(); },
    // An open ballot follows the cursor from row to row.
    onRow:row => { if (picked !== null && picked !== row) { picked = row; render(); } }});
  // B shows the ballot of the row in use, or hides the open one.
  const flipBallot = () => { picked = picked === null ? grid.row() : null; render(); };
  const nameAt = row => state.voters[row] ?? nextVoter(state.voters,item.names);

  // The address has the scenario and the layout, and the ballots once somebody changes them.
  const address = () => '?scenario='+key+layoutLink(document.body.classList,view.at.indexOf(picked))+ballotsHash(el('full').href,view.at.map(row => state.ballots[row]),view.voters,fresh());
  const copyAddress = () => copyLink(address(),view.voters,tell);
  function render() {
    const {at,ballots} = castBallots(state), {names} = item;
    report = lab.count(item,ballots);
    const original = JSON.stringify(ballots) === JSON.stringify(item.rows);
    const title = original ? item.title : item.title.split(' · ')[0]+' · '+(key === 'blank' ? 'Your own group' : 'Edited ballots');
    view = {item,report,ballots,at,voters:at.map(nameAt)};
    // One vote per ballot in each extra column. Rows that aren't ballots yet stay empty.
    const columns = (ballots.length ? lab.columns?.(view) : null) ?? [];
    grid.draw(state,{columns:columns.map(({title:head,votes,total}) => ({title:head,total,votes:at.reduce((all,row,b) => { all[row] = votes[b]; return all; },[])})),
      totals:lab.foot.values(report),foot:lab.foot.title,picked,kind});
    el('count').textContent = ballots.length;
    el('undo').disabled = !state.past.length;
    el('add-random').disabled = state.ballots.length >= maxBallots;
    el('copy').disabled = !ballots.length;
    if (message?.why) message = null;
    showNote();
    el('result').textContent = ballots.length ? lab.headline(report,item) : 'No ballots yet';
    el('why').replaceChildren(...(ballots.length ? lab.story(report,item) : [lab.start]).map(line => h('span',{},whole(line))));
    paintReport(el('text'),lab.reportText(view),names,choiceColor);
    el('full').hidden = !ballots.length;
    el('full').href = reportLink({title,names,lot:item.lot,max:item.max,cells:at.map(row => state.ballots[row]),voters:view.voters,bv:original && item.bv});
    // The public reports describe the starting ballots, so they go away after an edit.
    el('original').hidden = !original || !item.page;
    el('bettervoting').hidden = !item.closed;
    if (item.closed) el('bettervoting').href = 'https://bettervoting.com/'+item.bv+'/results';
    if (item.page) { el('library').href = item.page; el('library').textContent = (item.star ? 'The same voters with STAR' : 'The Library’s own count')+' ↗'; }
    showAddress(address());
    if (el('earlier')) el('earlier').href = 'play-classic.html?scenario='+(key === 'blank' ? 'empty' : key);
    const mine = picked === null ? -1 : at.indexOf(picked), row = mine < 0 ? null : ballots[mine];
    bars(row);
    const used = document.activeElement?.closest('#side') && document.activeElement.getAttribute('aria-label');
    el('side').replaceChildren(picked === null ? lesson(ballots) : paper({title:nameAt(picked)+'’s ballot', names, kind, color:choiceColor,
      scores:state.ballots[picked] ?? names.map(() => null),
      words:row ? lab.words(report,row,item) : kind.words,
      onScore:(i,value) => grid.setScore(picked,i,value), onClose:() => { picked = null; render(); }}));
    if (used) el('side').querySelector('[aria-label="'+CSS.escape(used)+'"]')?.focus();
  }
  function bars(row) {
    const {ballots} = view, shown = ballots.length ? lab.bars({...view,row,color:name => choiceColor(item.names,name)}) : null;
    el('key').hidden = !row || !shown?.key;
    if (row && shown?.key) el('key').textContent = 'Outlined: '+nameAt(picked)+'’s '+shown.key+'.';
    el('totals').replaceChildren(...shown?.totals ?? [h('p',{class:'tip'},'The bars appear with the first ballot.')]);
    el('runoffs').replaceChildren(...shown?.runoffs ?? []);
  }

  // After other changes, compare the count with the one before them.
  function changed(ballots) {
    if (!ballots.length) return lab.start+' Reset brings the example back.';
    return compared(lab.headline(lab.count(item,item.rows),item),lab.headline(report,item),shared());
  }
  // Every step has its own story. The box is as tall as its longest one, so the button stays in place.
  function lesson(ballots) {
    const all = stories(item), n = item.rows.length ? stepOf(item,ballots) : 0, story = (shared() && !item.rows.length ? fromLink : all[n] ?? [shared() ? fromLink[0] : 'You changed the ballots',changed(ballots)]).map(whole);
    // A step of the story needs no link. Your own ballots do.
    const own = ballots.length > 0 && (n < 0 || !item.rows.length);
    const {steps = [],more} = item, now = steps[n];
    const stack = (part,make) => h('div',{class:'stack'},make({},story[part]),all.map(other => make({class:'spare','aria-hidden':'true'},other[part])));
    const newcomer = s => { const voters = [...fresh().voters]; for (const {add} of steps.slice(0,s)) for (const _ of added(add)) voters.push(nextVoter(voters,item.names)); return nextVoter(voters,item.names); };
    const label = (one,s) => one.label ?? '＋ Add '+newcomer(s)+' · '+kind.tell(one.add,item.names);
    const labels = [...steps.map(label),'Next scenario →'], text = labels[n < 0 ? 0 : n];
    const inside = h('span',{class:'stack'},h('span',{},text),labels.map(other => h('span',{class:'spare','aria-hidden':'true'},other)));
    const take = () => {
      commit(state => {
        const {at} = castBallots(state);
        for (const [r,c,value] of now.change ?? []) state.ballots[at[r]][c] = kind.cell(value);
        for (const row of added(now.add)) { state.voters.push(nextVoter(state.voters,item.names)); state.ballots.push(row.map(kind.cell)); }
      });
      if (now.add) grid.end();
    };
    const button = !steps.length || n < 0 ? null
      : now ? h('button',{id:'try',class:'adds',title:'Take this step (down arrow key)','aria-label':text,'aria-keyshortcuts':'ArrowDown',disabled:state.ballots.length+added(now.add).length > maxBallots,onclick:take},inside)
      : h('button',{id:'try',title:'Next scenario (right arrow key)','aria-label':'Next scenario',onclick:() => { move(1); startTyping(); }},inside);
    return h('div',{class:'lesson'},h('div',{class:'line'},stack(0,(props,text) => h('h3',props,text)),button),
      stack(1,(props,text) => h('p',props,text,' ',own && !props.class && linkButton(copyAddress),' ',more && h('a',{href:more[1],target:'_blank',rel:'noopener'},more[0]))));
  }

  const edited = () => JSON.stringify(state.ballots) !== JSON.stringify(cells(item.rows));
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
    open(first);
    if (start()) tell('Back to the start. Undo brings your ballots back.');
  };
  const move = by => { const {options,selectedIndex:i} = el('scenario'); open(options[(i+by+options.length)%options.length].value); };
  el('scenario').onchange = () => open(el('scenario').value);
  el('previous').onclick = () => move(-1);
  el('next').onclick = () => move(1);
  el('reset').onclick = () => { if (start()) tell('Back to the starting ballots. Undo brings yours back.'); startTyping(); };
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
    el('sequence').replaceChildren(h('tr',{},['Scenario','What it shows','Choices','Ballots'].map(text => h('th',{scope:'col'},text))),
      ...Object.entries(menu).flatMap(([label,names]) => [h('tr',{},h('th',{class:'group',colspan:4,scope:'colgroup'},label)),...names.map(name => {
        const {title,shows,names:choices,rows} = lessons[name];
        return h('tr',{'aria-current':name === key && 'true'},h('td',{},h('a',{href:'?scenario='+name,onclick:go(name)},title)),h('td',{},shows),
          ...[choices.length,name === 'blank' ? 'Yours' : rows.length].map(n => h('td',{},String(n))));
      })]));
    el('lessons').showModal();
  };
  const more = popup(el('more'));
  el('method').onchange = () => {
    const {value,selectedOptions:[option]} = el('method'), target = new URL(option.dataset.url), same = together[key]?.[value];
    el('method').value = lab.method;
    if (value === lab.method) return;
    if (same) target.searchParams.set('scenario',same);
    location.assign(target);
  };
  el('add-random').onclick = () => {
    const {ballots} = castBallots(state), row = clearBallot(kind,item.names,scores => !lab.count(item,[...ballots,scores]).tie.length);
    commit(now => { now.voters.push(nextVoter(now.voters,item.names)); now.ballots.push(row.map(kind.cell)); });
    grid.end();
  };
  el('copy').onclick = async () => {
    const {at} = castBallots(state);
    try {
      await navigator.clipboard.writeText(copyTable(item.names,{ballots:at.map(i => state.ballots[i]),voters:at.map(i => state.voters[i])}));
      tell('Copied '+plural(at.length,'ballot')+'. Paste into Google Sheets or Excel.');
    } catch { tell('This browser did not allow copying.',true); }
  };

  // One-letter keys also work in the ballots.
  const flip = switches(() => {
    if (message?.why) { message = null; showNote(); }
    if (state) showAddress(address());
  });
  // A menu used with the mouse has just let go of the keyboard (see switches in board.mjs).
  addEventListener('change',({target}) => { if (target.matches('select') && document.activeElement === document.body) startTyping(); });
  const letters = {b:flipBallot,n:() => grid.nextBlank(),d:() => grid.duplicate(),t:flip.text,h:flip.text,g:flip.graph,m:more,r:() => el('add-random').click(),s:() => edited() ? el('reset').click() : nothing('S',key === 'blank' ? 'The grid is already empty.' : 'These are already the starting ballots.'),c:() => el('copy').disabled ? nothing('C','There are no ballots to copy yet.') : el('copy').click(),l:copyAddress,f:() => el('full').hidden ? nothing('F','There are no ballots to report yet.') : el('full').click(),'?':() => el('help').click(),
    ...Object.fromEntries(Object.entries(keys).map(([letter,{run}]) => [letter,run]))};
  const holds = lab.kind(lessons[first]);
  const line = ([name,text]) => h('tr',{},h('th',{},name),h('td',{},text)), part = text => h('tr',{},h('th',{colspan:2,class:'part'},text));
  el('keys').replaceChildren(part('Anywhere'),...[['← and →','Previous or next scenario'],['↓','Take the yellow box’s next step, or bring back what you undid'],['↑','Undo'],
    ['B','Show the ballot of the voter you’re on, or hide it'],['N','Go to the next blank ballot'],['D','Duplicate the previous ballot. The copy fills the blank row you’re in, or joins at the end'],['R','Add a random ballot'],['S','Start over with the starting ballots, like Reset. Undo brings yours back'],...Object.entries(keys).map(([letter,{say}]) => [letter.toUpperCase(),say]),['C','Copy the ballots'],['L','Copy a link that opens the Lab just as you see it'],['F','Open the Full report'],['T','Hide the text report, or bring it back'],['G','Hide the graph, or bring it back. With both hidden, only the ballots show'],['M','Open the More menu. M again closes it'],['Esc','Clear the yellow notice, or close the open ballot'],['?','Open this list. ? again or Esc closes it']].map(line),
    part('In the ballots'),...[...holds.keys,['Tab, arrows, Enter','Move between boxes. Enter goes to the next voter, and Esc gets you out'],['Delete',holds.empty],['Shift and Delete','Remove this voter’s ballot. Undo brings it back'],
    ['A voter’s name','Click it to show that voter’s ballot'],['Paste','Fill in rows copied from Google Sheets, Excel or a report'],['Cmd or Ctrl and Z','Undo. With Shift, bring it back']].map(line));
  keyButtons(el('how'),{...letters,'←':() => move(-1),'→':() => move(1),'↑':() => undo() || nothing('↑','There’s nothing to undo.'),
    '↓':() => forward() || nothing('↓','There’s nothing to bring back, and no next step.')});
  addEventListener('keydown',event => {
    if (document.querySelector('dialog[open]')) return;
    if (state && (event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'z') { event.preventDefault(); (event.shiftKey ? redo : undo)(); }
    if (event.key === 'Escape') {
      // A yellow notice goes first. The next Esc closes the open ballot.
      if (message?.why) {
        event.preventDefault();
        message = null;
        return showNote();
      }
      if (picked !== null) { picked = null; render(); }
      else if (document.activeElement.matches('.cell')) document.activeElement.blur();
    }
    // The grid has already used the arrows that move between boxes.
    if (!state || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey && event.key.length > 1) return;
    const by = {ArrowLeft:-1,ArrowRight:1}[event.key], back = {ArrowUp:undo,ArrowDown:forward}[event.key], press = letters[event.key.toLowerCase()], {target} = event, text = el('text');
    if (by && !target.closest('input,select:not(#scenario)')) {
      event.preventDefault();
      if (!event.repeat) move(by);
    }
    // A menu keeps its letters.
    if (press && (target.matches('.cell') || !target.closest('input,select'))) {
      event.preventDefault();
      if (!event.repeat) press();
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

  // This screen is laid out for a computer, so a phone gets the earlier page.
  const wanted = params.get('scenario');
  // A few examples stayed on the earlier page, such as one with scores up to 10.
  const stayed = wanted && !lessons[old[wanted] ?? wanted] && lab.earlier.includes(wanted);
  // The ballots in the link, read before the address changes. Another link in the same tab starts again.
  const linked = lessons[old[wanted] ?? wanted ?? first], sent = linkedBallots(location.hash,hash => readReport(hash,lab.fits),linked,maxBallots), layout = linkedLayout(location.search);
  addEventListener('hashchange',() => location.reload());
  if (stayed || matchMedia('(max-width:700px)').matches) {
    // The earlier page has only the scenarios from before.
    if (wanted && !lab.earlier.includes(wanted)) params.delete('scenario');
    // It can't open ballots from a link, but the Full report can show them.
    location.replace(sent?.cells ? reportLink({...sent,title:linked.title.split(' · ')[0]+' · Ballots from a link'}) : 'play-classic.html'+(params.size ? '?'+params : ''));
  } else {
    for (const part of layout.hide) flip[part]();
    open(wanted);
    if (sent?.cells) {
      Object.assign(state,{ballots:cells(sent.cells),voters:sent.voters,linked:true});
      render();
    } else if (sent) tell(sent.error,true);
    picked = sent?.error ? null : view.at[layout.ballot] ?? null;
    if (picked !== null) render();
    startTyping();
  }
  // Until here, an error makes the page get a new copy of itself. See fresh.js.
  window.started = true;
  return {render,view:() => view};
}
export {bar, el, h, plural, rule};
