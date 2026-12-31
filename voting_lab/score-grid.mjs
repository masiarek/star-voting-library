// A table of ballots to type in or paste into, with a total under each choice. ballot-kinds.mjs says what a box can hold.
// The extra columns show what each ballot does in the count, such as its runoff vote for a seat.
import {castBallots, nextVoter, pasteRows, readPaste} from './ballots.mjs?v=10';
import {pickList} from './pick-list.mjs?v=4';
import {scores as scale} from './ballot-kinds.mjs?v=5';

export const maxBallots = 100;
const node = (tag,props = {},...children) => {
  const made = Object.assign(document.createElement(tag),props);
  made.append(...children);
  return made;
};

// commit(change) saves the ballots for Undo, runs the change and draws the page again.
// letters are the keys this grid leaves to the page.
export function scoreGrid(box, {commit, tell, onPick, onRow, color, letters = 'bncderfghlmst?'}) {
  let names = [], titles = '', state, kind = scale(), at = {row:0,col:0}, typed = false;
  const head = node('tr'), body = node('tbody'), sums = node('tr');
  box.append(node('table',{},node('thead',{},head),body,node('tfoot',{},sums)));
  // Everything a box can hold, best at the top.
  const options = () => {
    const all = kind.scale.map(({value,head,label}) => ({value,text:String(value),stars:kind.stars ? value : 0,note:head,label}));
    return [...(kind.scale[0].head === 'Best' ? all : all.reverse()),{value:null,text:'Blank',note:kind.blank}];
  };
  const rowsNow = () => state.ballots.length < maxBallots
    ? {rows:[...state.ballots,names.map(() => null)],who:[...state.voters,nextVoter(state.voters,names)]} : {rows:state.ballots,who:state.voters};

  // columns: [{title, votes:[one per row], total}]. A vote names a choice or says Equal.
  function draw(next, {columns = [], totals, picked, foot = 'Total', kind:holds = kind}) {
    const inGrid = body.contains(document.activeElement);
    state = next;
    kind = holds;
    const fresh = names !== state.names, wanted = columns.map(({title}) => title).join();
    if (fresh) {
      names = state.names;
      at = {row:0,col:0};
      box.scrollTop = 0;
    }
    if (fresh || titles !== wanted) {
      titles = wanted;
      head.replaceChildren(node('th',{scope:'col'},'Voter'),
        ...names.map(name => node('th',{scope:'col',className:color(names,name)},name)),
        ...columns.map(({title}) => node('th',{scope:'col',className:'about'},title)),node('th',{},node('span',{className:'unseen'},'Remove')));
    }
    const {rows,who} = rowsNow(), counted = castBallots(state).at;
    // An open ballot is the row in use, also when it came from a link.
    if (picked !== null && !inGrid) at = {row:picked,col:0};
    at.row = Math.min(at.row,rows.length-1);
    body.replaceChildren(...rows.map((row,r) => {
      const name = node('button',{className:'who',tabIndex:-1,title:'Show this ballot (B key)'},who[r]);
      const line = node('tr',{className:(counted.includes(r) ? '' : 'waiting')+(picked === r ? ' picked' : '')},node('td',{},name));
      name.dataset.pick = r;
      name.setAttribute('aria-pressed',String(picked === r));
      row.forEach((score,c) => {
        const cell = kind.marks ? node('button',{className:'cell',type:'button'},kind.show(score))
          : node('input',{className:'cell',type:'text',inputMode:'numeric',autocomplete:'off',value:score ?? ''});
        if (kind.marks) { cell.setAttribute('role',kind.one ? 'radio' : 'checkbox'); cell.setAttribute('aria-checked',String(!!score)); }
        cell.setAttribute('aria-label',who[r]+', '+names[c]);
        Object.assign(cell.dataset,{r,c});
        line.append(node('td',{},cell));
      });
      for (const {votes} of columns) {
        const vote = votes[r] ?? '';
        line.append(node('td',{className:'vote '+(names.includes(vote) ? color(names,vote) : 'equal')},vote));
      }
      const remove = node('button',{className:'remove',tabIndex:-1,title:'Remove '+who[r]+' (Shift and Delete in the row)'},'×');
      remove.setAttribute('aria-label','Remove '+who[r]);
      remove.dataset.remove = r;
      line.append(node('td',{},...(r < state.ballots.length ? [remove] : [])));
      return line;
    }));
    sums.replaceChildren(node('th',{scope:'row'},foot),...names.map((name,i) => node('td',{className:color(names,name)},String(totals[i]))),...columns.map(({total}) => node('td',{className:'about'},total ?? '')),node('td'));
    fit();
    if (inGrid) focus();
  }
  // Many seats or long names need a tighter table.
  function fit() {
    box.classList.remove('tight');
    box.classList.toggle('tight',box.scrollWidth > box.clientWidth);
  }
  addEventListener('resize',fit);
  function focus(row = at.row, col = at.col) {
    const line = body.children[row], cell = line?.querySelectorAll('.cell')[col];
    cell?.focus({preventScroll:true});
    line?.scrollIntoView({block:'nearest'});
  }

  // The next row without a score. After the last one, start again at the top.
  function nextBlank() {
    const blank = rowsNow().rows.map((row,r) => row.every(score => score === null) ? r : -1).filter(r => r >= 0);
    const inGrid = body.contains(document.activeElement), next = (inGrid && blank.find(r => r > at.row)) || blank[0];
    if (next !== undefined) focus(next,0);
  }

  // A copy of the previous ballot fills the blank row with the cursor. From anywhere else it joins at the end.
  function duplicate() {
    const isBlank = row => row.every(score => score === null);
    const here = body.contains(document.activeElement) && isBlank(rowsNow().rows[at.row]), to = here ? at.row : state.ballots.length;
    const previous = state.ballots.slice(0,to).findLast(row => !isBlank(row));
    if (!previous) return tell('There is no previous ballot to duplicate.',true);
    if (to === maxBallots) return tell('The limit is '+maxBallots+' ballots.',true);
    commit(next => {
      if (to === next.ballots.length) next.voters.push(nextVoter(next.voters,names));
      next.ballots[to] = [...previous];
    });
    // Like a typed ballot, the copy leaves the cursor in the next row, ready for another one.
    if (here) focus(Math.min(to+1,rowsNow().rows.length-1),0);
    else end();
  }
  const end = () => { box.scrollTop = box.scrollHeight; };

  // The empty last row turns into a voter with its first score, and back again.
  function setScore(row, col, score) {
    if ((state.ballots[row]?.[col] ?? null) === score) return;
    commit(next => {
      if (row === next.ballots.length) {
        next.voters.push(nextVoter(next.voters,names));
        next.ballots.push(names.map(() => null));
      }
      if (kind.one) next.ballots[row].fill(null);
      next.ballots[row][col] = score;
      if (row === next.ballots.length-1 && next.ballots[row].every(value => value === null)) { next.ballots.pop(); next.voters.pop(); }
    });
  }
  function step(by) {
    const last = rowsNow().rows.length*names.length-1, next = Math.min(Math.max(at.row*names.length+at.col+by,0),last);
    at = {row:Math.floor(next/names.length),col:next%names.length};
    focus();
  }
  // A typed value moves on to the next box. Someone with one vote is done, so that goes to the next voter.
  function enter(score) {
    setScore(at.row,at.col,score);
    if (kind.one && score) focus(Math.min(at.row+1,rowsNow().rows.length-1),0);
    else step(1);
    typed = true;
  }
  // A second click takes a check mark away. A radio button stays chosen, and Delete clears it.
  function toggle() {
    setScore(at.row,at.col,state.ballots[at.row]?.[at.col] && !kind.one ? null : 1);
    focus();
  }
  function paste(text) {
    const inGrid = body.contains(document.activeElement);
    // With no box in use, new rows join at the end.
    const from = inGrid ? at : {row:Math.min(state.ballots.length,maxBallots-1),col:0};
    const pasted = readPaste(text,names,from.col,kind);
    if (pasted.error) return tell(pasted.error,true);
    const {length} = pasted.rows;
    if (from.row+length > maxBallots) return tell('That would be '+(from.row+length)+' ballots. The limit is '+maxBallots+'. Nothing was pasted.',true);
    commit(next => Object.assign(next,pasteRows(next,pasted,from.row,names,kind.one)));
    if (inGrid && (length > 1 || pasted.rows[0].scores.length > 1)) focus(Math.min(from.row+length,rowsNow().rows.length-1),0);
    else body.children[from.row+length-1]?.scrollIntoView({block:'nearest'});
    tell('Pasted '+length+(length === 1 ? ' row' : ' rows')+'. Undo takes '+(length === 1 ? 'it' : 'them')+' back.');
  }

  function removeBallot(row) {
    if (row >= state.ballots.length) return tell('This row has no ballot yet.');
    const name = state.voters[row];
    commit(next => { next.ballots.splice(row,1); next.voters.splice(row,1); },row);
    tell(name+' is removed. Undo brings the ballot back.');
  }

  box.addEventListener('focusin',({target}) => {
    if (!target.matches('.cell')) return;
    at = {row:Number(target.dataset.r),col:Number(target.dataset.c)};
    target.select?.();
    onRow(at.row);
  });
  // Keys are handled below. This is for dictation and other ways to fill a box.
  box.addEventListener('input',({target}) => {
    const last = target.value.trim().slice(-1);
    const value = last ? kind.key(last) : null;
    if (value === undefined) { target.value = state.ballots[at.row]?.[at.col] ?? ''; tell(kind.wrong,true); }
    else if (last) enter(value);
    else setScore(at.row,at.col,null);
  });
  box.addEventListener('click',({target}) => {
    const {pick,remove} = target.dataset;
    if (kind.marks && target.matches('.cell')) {
      at = {row:Number(target.dataset.r),col:Number(target.dataset.c)};
      typed = false;
      toggle();
    }
    if (pick !== undefined) {
      at = {row:Number(pick),col:0};
      onPick(at.row);
    }
    if (remove !== undefined) removeBallot(Number(remove));
  });
  // A right click lists what the box can hold. With Shift, the browser shows its own menu.
  box.addEventListener('contextmenu',event => {
    if (kind.marks || !event.target.matches('.cell') || event.shiftKey) return;
    event.preventDefault();
    const row = Number(event.target.dataset.r), col = Number(event.target.dataset.c);
    focus(row,col);
    const {rows,who} = rowsNow();
    pickList(body.children[row].querySelectorAll('.cell')[col],{label:who[row]+', '+names[col],now:rows[row][col] ?? null,options:options(),
      pick:score => setScore(row,col,score),leave:() => focus(row,col)});
  });
  box.addEventListener('keydown',event => {
    const {key} = event, after = typed;
    if (event.ctrlKey || event.metaKey || event.altKey || !event.target.matches('.cell')) return;
    if (key !== 'Shift') typed = false;
    const last = rowsNow().rows.length-1, value = kind.key(key), end = event.shiftKey ? !at.row && !at.col : at.row === last && at.col === names.length-1;
    if (kind.marks && key === ' ') return; // The browser turns Space into a click.
    if (event.shiftKey && (key === 'Delete' || key === 'Backspace')) {
      // The next ballot moves up into this row, and the cursor stays. A held key removes only one.
      if (!event.repeat) removeBallot(at.row);
      focus(Math.min(at.row,rowsNow().rows.length-1));
    } else if (value !== undefined) enter(value);
    // A digit has already moved on, so the Tab or Enter many people press next stays put.
    else if (after && !event.shiftKey && (key === 'Tab' || key === 'Enter' && !at.col)) { /* already there */ }
    // Safari skips buttons on Tab, and check boxes are buttons here.
    else if (key === 'Tab' && kind.marks && !end) step(event.shiftKey ? -1 : 1);
    else if (key === 'ArrowLeft' || key === 'ArrowRight') step(key === 'ArrowLeft' ? -1 : 1);
    else if (key === 'ArrowUp') focus(Math.max(at.row-1,0));
    else if (key === 'ArrowDown') focus(Math.min(at.row+1,last));
    else if (key === 'Enter') focus(Math.min(at.row+1,last),0);
    else if (key === 'Delete' || key === 'Backspace' && (state.ballots[at.row]?.[at.col] ?? null) !== null) setScore(at.row,at.col,null);
    else if (key === 'Backspace') step(-1);
    else if (/^\d$/.test(key)) tell(kind.wrong,true);
    else if (key.length !== 1 || letters.includes(key.toLowerCase())) return; // The page's own shortcuts.
    event.preventDefault();
  });
  // Another voter's row is chosen without the cursor.
  const show = row => body.children[row]?.scrollIntoView({block:'nearest'});
  return {draw, show, paste, setScore, nextBlank, duplicate, end, row:() => at.row};
}
