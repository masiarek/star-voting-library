// Small helpers the one-screen labs share.
import {scores as scale} from './ballot-kinds.mjs?v=5';

export const el = id => document.getElementById(id);
import {reportParts} from './words.mjs?v=4';
export {plural, share} from './words.mjs?v=4';

export function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key,value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) node[key] = value;
    else node.setAttribute(key,value === true ? '' : value);
  }
  node.append(...children.flat().filter(child => child !== null && child !== undefined && child !== false));
  return node;
}

export const paintReport = (box, text, names, color) => box.replaceChildren(...reportParts(text,names,color).map(([part,kind]) => kind ? h('b',{class:kind},part) : part));

// What the bars count, in the words of the text report. It shows only while that report is hidden.
export const rule = (text, tied) => h('p',{class:'rule'},text+(tied ? ' It’s a tie, so a tiebreak decides.' : ''));

// A plain bar with its numbers printed. half is where the dashed line stands, as a share of the track. The chosen voter's vote in a runoff or matchup is outlined at the end.
export function bar({name,color,size,badge,half,mark = 0,caption}) {
  const fill = h('b',{class:color}), part = h('i');
  fill.style.width = (size*100).toFixed(3)+'%';
  part.style.width = size ? (mark/size*100).toFixed(3)+'%' : '0';
  if (mark) fill.append(part);
  const line = half ? h('u') : null;
  if (line) line.style.left = (half*100).toFixed(3)+'%';
  return h('div',{class:'bar'},h('p',{},h('strong',{class:color},name,badge ? h('em',{},badge) : null),h('span',{},caption)),
    h('div',{class:'track','aria-hidden':'true'},fill,line));
}

// A star like the ones at the top of a BetterVoting ballot.
export function star() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg'), path = document.createElementNS('http://www.w3.org/2000/svg','path');
  svg.setAttribute('viewBox','-28 -28 56 56');
  svg.setAttribute('aria-hidden','true');
  path.setAttribute('d','M0-26 7.6-8.7 26-7 12 5.4 15.7 24 0 14 -16.2 23.3 -12.4 5.4 -26-7 -7.6-8.7Z');
  svg.append(path);
  return svg;
}

// One voter's ballot, laid out like the paper one. A STAR ballot has stars at the top. A second click clears a score, but a radio button stays chosen.
export function paper({title,names,scores,color,words,onScore,onClose,kind = scale()}) {
  return h('div',{class:'paper'},
    h('div',{class:'line'},h('h3',{},title),h('button',{class:'small',title:'Hide this ballot (B key)',onclick:onClose},'Close')),
    h('table',{class:kind.marks && 'checks'},kind.marks ? null : h('tr',{},h('td'),kind.scale.map(({head}) => h('th',{},head))),
      kind.stars ? h('tr',{'aria-hidden':'true'},h('td'),kind.scale.map(({value:n}) => h('td',{},h('span',{class:'star'},n ? star() : null,h('b',{},String(n)))))) : null,
      names.map((name,i) => h('tr',{class:kind.stars && 'choice'},h('th',{scope:'row',class:color(names,name)},name),kind.scale.map(({value,label,text}) =>
        h('td',{},h('button',{...kind.one ? {role:'radio','aria-checked':String(scores[i] === value)} : {'aria-pressed':String(scores[i] === value)},'aria-label':name+', '+label,
          onclick:() => onScore(i,scores[i] === value && !kind.one ? null : value)},text ?? String(value))))))),
    h('p',{class:'tip'},words));
}

// T hides the text report and G hides the graph. T used to be H, and H still works.
// The other one gets the room, and the ballots stay where they are.
// The buttons that bring them back are in the part that still shows, or in the empty graph panel.
// changed runs after each switch, so that the page address can keep the layout.
export function switches(changed) {
  // A menu used with the mouse lets go of the keyboard after a choice, so that the one-letter keys work at once.
  let clicked = null;
  addEventListener('pointerdown',({target}) => { clicked = target.closest?.('select') ?? null; });
  addEventListener('change',({target}) => { if (target === clicked) target.blur(); });
  const hidden = document.body.classList, shows = h('div',{id:'shows'});
  const [text,graph] = [['text','text report','T'],['graph','graph','G']].map(([part,name,key]) => {
    const flip = () => {
      back.hidden = !hidden.toggle('no-'+part);
      if (hidden.contains('no-graph') && !hidden.contains('no-text')) el('full').before(shows);
      else el('glance').prepend(shows);
      changed();
    };
    const back = h('button',{id:'show-'+part,class:'small',title:'Bring the '+name+' back ('+key+' key)',hidden:true,onclick:flip},'Show '+name);
    shows.append(back);
    return flip;
  });
  el('glance').prepend(shows);
  return {text,graph};
}

// The More menu closes after a choice, on Escape and on a click anywhere else.
// It gives the page a way to open and close the menu, for the M key.
export function popup(menu) {
  let from = null;
  // Opening it with a key lets Tab reach its links. Closing it with a key goes back to the box you were in.
  const toggle = () => {
    const top = menu.querySelector('summary');
    menu.open = !menu.open;
    if (menu.open) from = document.activeElement;
    (!menu.open && from?.isConnected && from.matches('.cell') ? from : top).focus();
  };
  menu.onclick = ({target}) => { if (target.closest('a,.menu button')) menu.open = false; };
  addEventListener('pointerdown',({target}) => { from = null; if (!menu.contains(target)) menu.open = false; });
  menu.onkeydown = event => {
    if (event.key !== 'Escape' || !menu.open) return;
    event.stopPropagation();
    toggle();
  };
  return toggle;
}
