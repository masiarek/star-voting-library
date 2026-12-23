import {criteria, guides} from './criteria.mjs?v=2';
import {count} from '../../05_Ranked_Robin/02_Examples/voting_lab/count.mjs?v=3';

function add(parent,tag,value='') {
  const node = document.createElement(tag);
  node.textContent = value;
  parent.append(node);
  return node;
}
function example(parent,[method,prompt,sets,,labels]) {
  const box = add(parent,'section');
  box.className = 'trial';
  const ranked = method==='Ranked';
  add(box,'h3',ranked ? 'Ranked Robin and Copeland' : 'STAR');
  add(box,'p',prompt);
  const ol = add(box,'ol');
  sets.forEach((set,index)=>{
    const ballots = set.split(' ').map(s=>Array.from(s,Number));
    const names = Array.from(labels?.[index] ?? 'ABCDE'.slice(0,ballots[0].length));
    const li = add(ol,'li');
    if (ranked) {
      const rows = ballots.map(row=>row.map(v=>v ? 1+row.filter(x=>x>v).length : 0));
      const r = count({names},rows);
      const orders = ballots.map(row=>[...new Set(row)].sort((a,b)=>b-a)
        .map(score=>names.filter((_,i)=>row[i]===score).join('=')).join('›'));
      add(li,'strong',names[r.winner]+' wins');
      add(li,'span',' · Wins minus losses · '+names.map((n,i)=>n+' '+r.copeland[i]).join(', '));
      add(li,'code',orders.join('  ·  '));
    } else {
      // These exercises have a clear finalist pair and a strict runoff result.
      const totals = names.map((_,i)=>ballots.reduce((n,b)=>n+b[i],0));
      const [a,b] = names.map((_,i)=>i).sort((i,j)=>totals[j]-totals[i]);
      const x = ballots.filter(row=>row[a]>row[b]).length;
      const y = ballots.filter(row=>row[b]>row[a]).length;
      add(li,'strong',names[x>y?a:b]+' wins '+Math.max(x,y)+'–'+Math.min(x,y));
      add(li,'span',' · Stars · '+names.map((n,i)=>n+' '+totals[i]).join(', '));
      add(li,'code',names.join('')+'  ·  '+set.split(' ').join('  ·  '));
    }
  });
  add(box,'small',ranked?'One ranking per ballot. › means preferred, = means equal, including choices left together at the bottom.':'One digit per candidate in the order shown. Each group of digits is one ballot.');
}
const marks = {y:['✓','Guaranteed'],n:['×','Can fail'],x:['—','Outside the definition']};
const body = document.getElementById('body');
const rows = criteria.map(([name,question,ratings,reason,examples=[]],i)=>{
  const row = body.insertRow();
  row.id = name.toLowerCase().replaceAll(' ','-');
  const label = add(row,'th');
  label.scope = 'row';
  label.className = 'criterion';
  const button = add(label,'button');
  button.className = 'details';
  button.setAttribute('aria-label',name+' details');
  const guide = add(label,'a');
  guide.href = guides[name];
  add(guide,'strong',name);
  add(guide,'span',question);
  for (const mark of ratings) {
    const [symbol,meaning] = marks[mark];
    const badge = add(row.insertCell(),'b',symbol);
    badge.className = mark;
    badge.title = meaning;
    badge.setAttribute('role','img');
    badge.setAttribute('aria-label',meaning);
  }
  const more = body.insertRow();
  more.className = 'reason';
  more.id = 'why-'+(i+1);
  // A guide can link back to its open example, e.g. compare.html#mutual-majority.
  more.hidden = location.hash !== '#'+row.id;
  const cell = more.insertCell();
  cell.colSpan = 4;
  add(cell,'p',reason);
  for (const data of examples) example(cell,data);
  button.setAttribute('aria-controls',more.id);
  button.setAttribute('aria-expanded',String(!more.hidden));
  button.onclick = ()=>{
    more.hidden = !more.hidden;
    button.setAttribute('aria-expanded',String(!more.hidden));
  };
  return {row,more,button,filters:[true,new Set(ratings).size>1,examples.length>0]};
});
const filters = [...document.querySelectorAll('.filters button')];
function show(index) {
  filters.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  let n = 0;
  for (const {row,more,button,filters:matches} of rows) {
    row.hidden = !matches[index];
    more.hidden = row.hidden || button.getAttribute('aria-expanded')==='false';
    if (!row.hidden) n++;
  }
  document.getElementById('amount').textContent = n+' of '+rows.length+' criteria';
}
filters.forEach((button,i)=>button.onclick=()=>show(i));
show(0);
