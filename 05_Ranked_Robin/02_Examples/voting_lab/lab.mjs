import {add,el,params} from '../../../voting_lab/practice.mjs?v=5';
import {startNumbers,bar} from '../../../voting_lab/numbers.mjs?v=6';
import {choiceColor} from '../../../voting_lab/colors.mjs?v=3';
import {lessons} from './scenarios.mjs?v=3';
import {count,transcript,preference,instantRunoff,comparison} from './count.mjs?v=3';

const pair = el('pair');
const irv = el('irv');
let compare = params.has('compare') ? params.get('compare')==='irv' : null;
let expanded;

function setup(item) {
  el('pet-source').hidden = item!==lessons.pets;
  pair.replaceChildren();
  const {names} = item;
  names.forEach((a,i)=>names.slice(i+1).forEach(b=>pair.add(new Option(a+' vs '+b))));
  pair.selectedIndex = item.inspect ?? 0;
  expanded = compare ?? Boolean(item.compare);
  irv.open = expanded;
}
irv.ontoggle = () => {
  if (expanded===irv.open) return;
  compare = expanded = irv.open;
  const url = new URL(location.href);
  if (compare) url.searchParams.set('compare','irv');
  else url.searchParams.delete('compare');
  if (url.href!==location.href) history.replaceState(null,'',url);
};

function matchup(parent, names, {a,b,left,right,equal}) {
  const label = add(parent,'div','','line');
  add(label,'span',names[a]+' '+left,choiceColor(names,names[a]));
  add(label,'span','Equal '+equal);
  add(label,'span',right+' '+names[b],choiceColor(names,names[b]));
  const track = add(parent,'div','','split');
  track.setAttribute('aria-hidden','true');
  for (const [n,color] of [[left,choiceColor(names,names[a])],[equal,'equal'],[right,choiceColor(names,names[b])]]) {
    add(track,'span','',color).style.flex = n;
  }
}

function update({names},rows,r) {
  const flag = el('schulze');
  flag.hidden = !rows.length;
  flag.textContent = r.schulze?.summary ?? '';
  flag.classList.toggle('different',Boolean(r.schulze?.different));
  function inspect() {
    const p = r.pairs[pair.selectedIndex];
    const {a,b} = p;
    el('match').replaceChildren();
    if (rows.length) matchup(el('match'),names,p);
    names.forEach((name,j)=>{
      el('headings').cells[j+1].className = j===a || j===b ? choiceColor(names,name) : '';
    });
    rows.forEach((row,i)=>{
      const cells = el('rows').rows[i].cells;
      const selected = preference(row,a,b);
      const who = cells[names.length+1];
      who.textContent = selected===null?'Equal':names[selected];
      who.className = selected===null?'':choiceColor(names,names[selected]);
      names.forEach((_,j)=>cells[j+1].firstChild.classList.toggle('marked',j===a || j===b));
    });
    document.querySelectorAll('.matchup').forEach((button,i)=>button.setAttribute('aria-pressed',String(pair.selectedIndex===i)));
  }
  pair.onchange = inspect;
  inspect();
  add(el('equations'),'p','Read from favorite to last. An equals sign means no preference.');
  rows.forEach((row,i)=>{
    const levels = Array.from({length:names.length},(_,k)=>k+1).concat(0);
    const ranks = levels.map(rank=>{
      const group = names.filter((_,j)=>row[j]===rank).join(' = ');
      return group && !rank ? group+' (blank)' : group;
    }).filter(Boolean);
    add(el('equations'),'p',(i+1)+' · '+ranks.join(' > '));
  });
  const panel = el('rounds');
  panel.replaceChildren();
  const lines = comparison(names,r,instantRunoff(names,rows));
  add(panel,'h3','Ranked Robin');
  add(panel,'p',r.result+'. '+r.note);
  add(panel,'h3','Instant runoff');
  for (const line of lines) add(panel,'p',line,line.startsWith('Round')?'round':'');
}

function charts({names},rows,r) {
  const box = add(el('charts'),'section','');
  add(box,'h3','Head-to-head matchups');
  add(box,'p','Pick a pair to see each voter’s preference in the ballot table. Gray marks equal rankings.');
  r.pairs.forEach((p,i)=>{
    const button = add(box,'button','','matchup');
    matchup(button,names,p);
    button.setAttribute('aria-pressed',String(pair.selectedIndex===i));
    button.onclick = () => {
      pair.selectedIndex = i;
      pair.onchange();
      if (matchMedia('(max-width:960px)').matches) pair.focus();
    };
  });
  const scores = add(el('charts'),'section','');
  add(scores,'h3','Standings');
  add(scores,'p','A win counts as 1. A draw gives both choices ½. Each choice faces '+(names.length-1)+' rivals.');
  for (const i of r.ranked) bar(scores,names[i],choiceColor(names,names[i]),r.scores[i],names.length-1,r.scores[i]+' of '+(names.length-1));
  add(scores,'p','Copeland · wins minus losses · '+r.ranked.map(i=>names[i]+' '+r.copeland[i]).join(', '));
  if (r.schulze.detail) add(scores,'p',r.schulze.detail);
}

function random({names}) {
  const row = names.map((_,i)=>i+1);
  for (let i=row.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [row[i],row[j]] = [row[j],row[i]];
  }
  return row;
}

startNumbers('robin',lessons,{count,transcript,setup,update,charts,random});
