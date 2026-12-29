// A right click on a score box opens a list of everything the box can hold, best at the top. A click picks.
// So do a digit, and the arrows with Enter. Esc or a click anywhere else closes the list.
// The STAR Voting Lab has the same list (star-secure-spec/phase1/web/pick-list.mjs). Keep the two in step.
import {star} from './board.mjs?v=12';

const node = (tag,props = {},...children) => {
  const made = Object.assign(document.createElement(tag),props);
  made.append(...children);
  return made;
};
let shut = () => {};

// options: [{value,text,stars,note,label}]. pick gets the value, and leave puts the cursor back in the box.
export function pickList(box, {label, options, now, pick, leave}) {
  shut();
  const items = options.map(({value,text,stars = 0,note = '',label:said = text}) => {
    const item = node('button',{type:'button',tabIndex:-1,onclick:() => done(value)},node('b',{},text),node('span',{},...Array.from({length:stars},star)),node('small',{},note));
    item.setAttribute('role','menuitemradio');
    item.setAttribute('aria-checked',String(value === now));
    item.setAttribute('aria-label',said+(note ? ', '+note : ''));
    // The mouse and the arrows move the same highlight.
    item.onpointermove = () => { if (document.activeElement !== item) item.focus({preventScroll:true}); };
    return item;
  });
  const list = node('div',{className:'picks',tabIndex:-1},...items);
  list.setAttribute('role','menu');
  list.setAttribute('aria-label',label);
  const outside = ({target}) => { if (!list.contains(target)) shut(); };
  shut = () => {
    shut = () => {};
    list.remove();
    box.classList.remove('listed');
    for (const type of ['pointerdown','wheel']) removeEventListener(type,outside,true);
    removeEventListener('resize',outside);
  };
  function done(value) {
    shut();
    if (value !== undefined) pick(value);
    leave();
  }
  list.oncontextmenu = event => event.preventDefault();
  // The page's own shortcuts wait until the list is closed.
  list.onkeydown = event => {
    const {key} = event, at = items.indexOf(document.activeElement), {length} = items;
    event.stopPropagation();
    if (event.metaKey || event.ctrlKey || event.altKey || key === 'Enter' || key === ' ') return;
    const to = {ArrowDown:at+1,ArrowUp:at < 0 ? length-1 : at-1+length,Home:0,End:length-1}[key];
    const typed = options.find(({value,text}) => key === text || value === null && (key === 'Delete' || key === 'Backspace'));
    if (to !== undefined) items[to%length].focus();
    else if (typed) done(typed.value);
    else if (key === 'Escape' || key === 'Tab') done();
    event.preventDefault();
  };
  document.body.append(list);
  box.classList.add('listed');
  // Under the box if there is room, else above it, else beside it.
  const {left,right,top,bottom} = box.getBoundingClientRect(), {offsetWidth:wide,offsetHeight:tall} = list, gap = 4;
  const under = bottom+gap+tall <= innerHeight, above = top-gap-tall >= 0;
  list.style.top = (under ? bottom+gap : above ? top-gap-tall : Math.max(0,innerHeight-tall-gap))+'px';
  list.style.left = Math.max(gap,Math.min(under || above ? left : right+gap,innerWidth-wide-gap))+'px';
  for (const type of ['pointerdown','wheel']) addEventListener(type,outside,true);
  addEventListener('resize',outside);
  (now === null ? list : items.find(item => item.getAttribute('aria-checked') === 'true') ?? list).focus({preventScroll:true});
}
