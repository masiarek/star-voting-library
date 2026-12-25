// Small helpers the one-screen labs share.
export const el = id => document.getElementById(id);
export const plural = (n,unit) => n+' '+unit+(n === 1 ? '' : 's');
export const share = (n,total) => (100*n/total).toFixed(1).replace('.0','')+'%';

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

// A plain bar with its numbers printed. The chosen voter's part is outlined at the end.
export function bar({name,color,size,badge,half,mark = 0,caption}) {
  const fill = h('b',{class:color}), part = h('i');
  fill.style.width = (size*100).toFixed(3)+'%';
  part.style.width = size ? (mark/size*100).toFixed(3)+'%' : '0';
  if (mark) fill.append(part);
  return h('div',{class:'bar'},h('p',{},h('strong',{},name,badge ? h('em',{},badge) : null),h('span',{},caption)),
    h('div',{class:'track','aria-hidden':'true'},fill,half ? h('u') : null));
}

// One voter's ballot, laid out like the paper one. A second click clears a score.
export function paper({title,names,scores,color,words,onScore,onClose}) {
  const range = [0,1,2,3,4,5];
  return h('div',{class:'paper'},
    h('div',{class:'line'},h('h3',{},title),h('button',{class:'small',onclick:onClose},'Close')),
    h('table',{},h('tr',{},h('td'),range.map(n => h('th',{},n === 0 ? 'Worst' : n === 5 ? 'Best' : ''))),
      names.map((name,i) => h('tr',{},h('th',{scope:'row',class:color(names,name)},name),range.map(n =>
        h('td',{},h('button',{'aria-pressed':String(scores[i] === n),'aria-label':name+', '+plural(n,'star'),
          onclick:() => onScore(i,scores[i] === n ? null : n)},String(n))))))),
    h('p',{class:'tip'},words));
}

// The More menu closes after a choice, on Escape and on a click anywhere else.
export function popup(menu) {
  menu.onclick = ({target}) => { if (target.closest('a,.menu button')) menu.open = false; };
  addEventListener('pointerdown',({target}) => { if (!menu.contains(target)) menu.open = false; });
  menu.onkeydown = event => {
    if (event.key !== 'Escape' || !menu.open) return;
    event.stopPropagation();
    menu.open = false;
    menu.querySelector('summary').focus();
  };
}
