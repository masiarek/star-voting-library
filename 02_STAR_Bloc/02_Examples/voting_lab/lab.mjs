import {lessons} from './scenarios.mjs?v=1';
import {count, finalistTie, share, unit, transcript} from './count.mjs?v=2';

import {el, scenario, add, dialog, download, updateAddress, showView, startLab} from '../../../voting_lab/practice.mjs?v=3';

const seats = el('seats');
const seat = el('seat');
const undo = [];
let item, rows, report;

function load(lesson, requested) {
  item = lesson;
  el('tie-rules').open = false;
  rows = structuredClone(item.rows);
  undo.length = 0;
  seats.replaceChildren();
  for (let n=2; n<item.names.length; n++) seats.add(new Option(n,n));
  seats.value = [...seats.options].some(o => o.value === requested) ? requested : String(item.seats);
  seat.replaceChildren();
  el('headings').replaceChildren();
  for (const name of ['#', ...item.names,'Prefers','']) {
    const th = add(el('headings'),'th',name);
    th.scope = 'col';
    if (!name) th.setAttribute('aria-label','Remove');
  }
  render();
}

function snapshot() {
  if (undo.length === 100) undo.shift();
  undo.push({rows:structuredClone(rows),seats:report.seats});
}

function append(scores) {
  snapshot();
  rows.push(scores);
  render();
  const grid = el('rows').closest('.grid');
  grid.scrollTop = grid.scrollHeight;
}

function preferences() {
  const round = report.rounds[seat.selectedIndex];
  if (!round) return;
  const [a,b] = round.pair;
  rows.forEach((row,i) => {
    const cell = el('rows').rows[i].cells[item.names.length+1];
    const choice = row[a] === row[b] ? -1 : row[a] > row[b] ? a : b;
    cell.textContent = item.names[choice] ?? 'Equal';
    cell.className = 'c'+choice;
  });
}

function editor() {
  const focus = document.activeElement.id;
  const {names,scores,rounds} = report;
  const index = Math.max(0,Math.min(seat.selectedIndex,rounds.length-1));
  seat.replaceChildren(...rounds.map(r => new Option('Seat '+r.seat,r.seat)));
  seat.selectedIndex = index;
  el('compare').hidden = el('sums').hidden = !rows.length;
  el('count').textContent = rows.length;
  el('undo').disabled = !undo.length;
  el('add').disabled = el('add-random').disabled = rows.length >= 100;
  el('rows').replaceChildren();
  rows.forEach((row,i) => {
    const tr = el('rows').insertRow();
    tr.insertCell().textContent = i+1;
    row.forEach((value,j) => {
      const shell = add(tr.insertCell(),'span','','score');
      add(shell,'span',value).setAttribute('aria-hidden','true');
      const input = add(shell,'select','');
      input.id = 'score-'+i+'-'+j;
      input.setAttribute('aria-label','Ballot '+(i+1)+' '+names[j]);
      for (let n=5;n>=0;n--) {
        const label = n ? n+'  '+'★'.repeat(n)+(n===5?'  Best':'') : '0  Worst';
        input.add(new Option(label,n,false,n===value));
      }
      input.onchange = () => { snapshot(); row[j] = Number(input.value); render(); };
    });
    tr.insertCell();
    const button = add(tr.insertCell(),'button','×');
    button.id = 'remove-'+i;
    button.setAttribute('aria-label','Remove ballot '+(i+1));
    button.onclick = () => { snapshot(); rows.splice(i,1); render(); };
  });
  preferences();
  el('equations').replaceChildren();
  names.forEach((n,i) => add(el('equations'),'p',n+' · '+rows.map(row=>row[i]).join(' + ')+' = '+unit(scores[i],'star')));
  if (focus) el(focus)?.focus({preventScroll:true});
}

function runoffTie(round) {
  const [a,b] = round.pair;
  const {names,scores,fives,lot} = report;
  const lines = [];
  const line = text => lines.push(text);
  const title = 'Why did '+names[round.winner]+' win the seat?';
  line('The runoff tied '+round.votes.join('–')+'. Equal ratings give neither finalist a vote.');
  line('First compare stars on all ballots. '+names[a]+' received '+unit(scores[a],'star')+' and '+names[b]+' received '+unit(scores[b],'star')+'.');
  if (round.runoff.length > 1) line('Those totals tied. Count five-star ratings. '+names[a]+' received '+fives[a]+' and '+names[b]+' received '+fives[b]+'.');
  if (round.runoff.length > 2) {
    line('The five-star counts also tied. '+(item.lot
      ? 'Use the recorded draw for this lesson.'
      : 'This example has no recorded draw, so the Lab uses column order for practice.')+
      ' Skip everyone except the two tied finalists. The first of those two wins.');
    line('Full order · '+lot.join(' → '));
  }
  line(round.result);
  return {title,lines};
}

function tieLink(parent,round,{title,lines},label) {
  const heading = 'Seat '+round.seat+' · '+title;
  const button = add(parent,'button',label ?? heading,'tie-link');
  button.title = heading;
  if (label) button.setAttribute('aria-label',label+' · '+heading);
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-controls','tie-help');
  button.onclick = () => {
    el('tie-title').textContent = heading;
    el('tie-steps').replaceChildren();
    for (const text of lines) add(el('tie-steps'),'p',text);
    dialog('tie-help');
  };
}

function tieRules() {
  el('order-source').textContent = report.recordedDraw
    ? 'This lesson uses a recorded draw. Skip anyone outside the tie.'
    : 'This lesson has no recorded draw. The Lab uses ballot column order for practice.';
  el('order-names').textContent = report.lot.join(' → ');
  const cases = el('tie-cases');
  cases.replaceChildren();
  for (const r of report.rounds) {
    if (r.scoring.length) tieLink(cases,r,finalistTie(report,r));
    if (r.runoff.length) tieLink(cases,r,runoffTie(r));
  }
}

function resultLink(parent,r) {
  if (!r.runoff.length) return parent.append(r.result);
  tieLink(parent,r,runoffTie(r),r.result);
}

function filename() {
  return 'bloc_'+scenario.value+'_'+seats.value+'_seats';
}

function isOrder(line) {
  return line.startsWith('Recorded lot order') || line.startsWith('Column order for practice');
}

function textReport(title) {
  const text = transcript(title,rows,report);
  download('save-text',text,filename());
  const pre = el('live-text');
  pre.replaceChildren();
  const scoringTies = report.rounds.filter(r => r.scoring.length);
  for (const [i,line] of text.split('\n').entries()) {
    if (i) pre.append('\n');
    const result = report.rounds.find(r => r.result === line);
    if (line==='[Scoring tiebreak]') {
      const r = scoringTies.shift();
      tieLink(pre,r,finalistTie(report,r),line);
    } else if (result) resultLink(pre,result);
    else if (isOrder(line)) add(pre,'strong',line,'draw');
    else pre.append(line);
  }
}

function chartReport() {
  const {names, scores, rounds} = report;
  const charts = el('charts');
  charts.replaceChildren();
  if (!rounds.length) return add(charts,'p','Add a ballot to begin. No seats awarded.');
  function bar(parent,i,n,limit,label) {
    const row = add(parent,'div',names[i],'bar c'+i);
    const track = add(row,'div','');
    track.setAttribute('aria-hidden','true');
    add(track,'div','').style.width = (limit ? 100*n/limit : 0)+'%';
    row.append(label);
  }
  for (const r of rounds) {
    const section = add(charts,'section','');
    add(section,'h3','Seat '+r.seat+' · '+names[r.winner]);
    add(section,'p',r.seat===1?'Scoring round · The two highest totals advance.':'Scoring round · Remove '+names[rounds[r.seat-2].winner]+'. Keep all ballots.');
    for (const i of r.remaining) bar(section,i,scores[i],rows.length*5,unit(scores[i],'star'));
    if (r.scoring.length) tieLink(section,r,finalistTie(report,r),'Scoring tiebreak');
    for (const line of r.scoring) add(section,'p',line,isOrder(line)?'draw':'');
    const total = rows.length-r.equal;
    add(section,'p','Automatic runoff · '+total+' of '+rows.length+' preferred a finalist. Equal support · '+r.equal);
    r.pair.forEach((i,k) => {
      const n = r.votes[k];
      bar(section,i,n,total,unit(n,'vote')+(total?' · '+share(n,total):''));
    });
    for (const line of r.runoff) add(section,'p',line,isOrder(line)?'draw':'');
    resultLink(add(section,'strong',''),r);
  }
}

function render() {
  report = count(item,rows,Number(seats.value));
  const original = JSON.stringify(item.rows) === JSON.stringify(rows);
  const standard = original && item.seats === report.seats;
  const title = original ? item.title : item.title.split(' · ')[0]+' · Edited ballots';
  scenario.selectedOptions[0].text = title;
  el('references').hidden = !standard || !item.source;
  el('source-note').textContent = el('references').hidden ? '' :
    item.bv ? 'Starting ballots only. Public votes can change the BetterVoting charts.' : 'Starting ballots · Library example';
  el('lesson').textContent = (standard?'':'Original example · ')+item.lesson;
  el('try').textContent = 'Try '+(report.seats===2 ? 3 : 2)+' winners';
  el('walk-title').textContent = rows.length ? 'Winners · '+report.rounds.map(r => item.names[r.winner]).join(', ') : 'No ballots';
  editor();
  tieRules();
  textReport(title);
  chartReport();
  showView();
}

// Full tabulation separates actual runoffs from hypothetical pairings.
function fullReport() {
  const {names, scores, fives, over, lot, rounds} = report;
  const lines = [el('live-text').textContent];
  if (rows.length) {
    const col = s => String(s).padStart(8);
    lines.push('[All candidates]', ['Name','Stars','Fives'].map(col).join(''));
    names.forEach((n,i) => lines.push([n,scores[i],fives[i]].map(col).join('')));
    lines.push('', '[All head-to-head comparisons]', 'Each row counts ballots rating the row candidate above the column candidate.',
      'Only the two finalists in each seat’s runoff decide that seat.',col('')+names.map(col).join(''));
    names.forEach((n,i) => lines.push(col(n)+over[i].map((v,j)=>col(i===j?'—':v)).join('')));
    lines.push('', '[Preference on each ballot]', col('Ballot')+rounds.map(r=>col('Seat '+r.seat)).join(''));
    rows.forEach((row,i) => lines.push(col(i+1)+rounds.map(({pair:[a,b]}) =>
      col(row[a]===row[b]?'Equal':names[row[a]>row[b]?a:b])).join('')));
    lines.push('', item.lot ? '[Recorded draw order]' : '[Column order for practice]', lot.join(' → '), 'Use this order only after all earlier tiebreaks tie.');
  }
  const text = lines.join('\n');
  el('details').textContent = text;
  download('save-full',text,filename()+'_full');
  dialog('report');
  updateAddress();
}

seats.onchange = () => { snapshot(); render(); };
seat.onchange = preferences;
el('try').onclick = () => {
  seats.value = seats.value==='2' ? '3' : '2';
  seats.onchange();
};
el('add').onclick = () => {
  append(item.names.map(()=>0));
  el('score-'+(rows.length-1)+'-0').focus();
};
el('add-random').onclick = () => append(item.names.map(()=>Math.floor(Math.random()*6)));
el('undo').onclick = () => {
  const previous = undo.pop();
  rows = previous.rows;
  seats.value = String(previous.seats);
  render();
};
startLab(lessons, 'bloc', load, fullReport);
