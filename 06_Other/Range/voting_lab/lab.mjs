import {add,el,scenario} from '../../../voting_lab/practice.mjs?v=5';
import {startNumbers,bar} from '../../../voting_lab/numbers.mjs?v=6';
import {choiceColor} from '../../../voting_lab/colors.mjs?v=1';
import {lessons} from './scenarios.mjs?v=1';
import {count,transcript} from './count.mjs?v=3';

const totals = add(el('rows').closest('table').createTFoot(),'tr','');
function setup(item) {
  el('directions').textContent = 'Give each choice a score from 0 (worst) to '+item.max+' (best). You can give the same score to several choices. The highest column total wins.';
}
function update(item,rows,r,standard) {
  totals.replaceChildren();
  add(totals,'th','Total').setAttribute('aria-label','Column totals');
  item.names.forEach((name,i)=>{
    add(totals,'td',r.totals[i],choiceColor(item.names,name));
    add(el('equations'),'p',name+' · '+rows.map(row=>row[i]).join(' + ')+' = '+r.totals[i]);
  });
  add(totals,'td','');
  el('paired').hidden = !standard || !item.pair;
  if (standard && item.pair) {
    const star = new URL(el('lab-star').href);
    star.searchParams.set('scenario',scenario.value);
    el('compare-star').href = star;
    el('comparison').textContent = scenario.value==='lunch'
      ? 'Range elects Tacos 11–10 on total scores. STAR elects Pizza because two of three voters prefer it to Tacos.'
      : 'Both elect Pie. Two voters score the finalists equally, so Pie wins the STAR runoff 1–0.';
  }
}
function charts({names,max},rows,r) {
  const box = add(el('charts'),'section','');
  add(box,'h3','Total scores');
  add(box,'p',rows.length+' × '+max+' = '+(rows.length*max)+' possible for each choice.');
  for (const i of r.ranked) bar(box,names[i],choiceColor(names,names[i]),r.totals[i],max*rows.length,r.totals[i]+' of '+(max*rows.length));
  add(box,'h3','Average score');
  for (const i of r.ranked) bar(box,names[i],choiceColor(names,names[i]),r.totals[i]/rows.length,max,(r.totals[i]/rows.length).toFixed(2)+' of '+max);
}
const random = item=>item.names.map(()=>Math.floor(Math.random()*(item.max+1)));
startNumbers('range',lessons,{count,transcript,setup,update,charts,random});
