import {lessons} from './scenarios.mjs?v=1';
import {count, share, unit, transcript} from './count.mjs?v=1';

const el = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const scenario = el('scenario');
const seats = el('seats');
const seat = el('seat');
const undo = [];
let item, rows, report;
let charts = params.get('report') === 'steps';

function add(parent, tag, text, style) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (style) node.className = style;
  parent.append(node);
  return node;
}

function dialog(id) {
  el(id).showModal();
  el(id).scrollTop = 0;
}

for (const [key,example] of Object.entries(lessons)) {
  scenario.add(new Option(example.title,key));
  const li = add(el('sequence'),'li','');
  const link = add(li,'a',example.title);
  link.href = '?scenario='+key;
  link.target = '_blank';
  link.rel = 'noopener';
  li.append(' · '+example.question+' '+example.lesson);
}
if (Object.hasOwn(lessons,params.get('scenario'))) scenario.value = params.get('scenario');

// The address contains only lesson settings. Changes to ballots stay in memory.
let timer;
function updateAddress() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const url = new URL(location.href);
    url.searchParams.set('scenario',scenario.value);
    url.searchParams.set('seats',seats.value);
    url.searchParams.set('report',el('report').open ? 'advanced' : charts ? 'steps' : 'text');
    if (url.href !== location.href) history.replaceState(null,'',url);
  },125);
}

function neighbor(delta) {
  return (scenario.selectedIndex+delta+scenario.length)%scenario.length;
}

function load(requested) {
  item = lessons[scenario.value];
  rows = structuredClone(item.rows);
  undo.length = 0;
  el('sums').open = false;
  el('live-text').scrollTop = 0;
  el('rows').closest('.grid').scrollTop = 0;
  for (const option of scenario.options) option.text = lessons[option.value].title;
  el('position').textContent = (scenario.selectedIndex+1)+' of '+scenario.length;
  el('previous').title = 'Previous · '+scenario.options[neighbor(-1)].text;
  el('next').title = 'Next · '+scenario.options[neighbor(1)].text;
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
  el('tip').textContent = item.question;
  if (item.source) {
    el('hastings').href = '../'+item.source.replace('cases/','cases/cases_pages/')+'.html#what-the-engine-says';
    el('bettervoting').hidden = !item.bv;
    if (item.bv) el('bettervoting').href = 'https://bettervoting.com/'+item.bv+'/results';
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

function explain(round) {
  const [a,b] = round.pair;
  const {names,scores,fives,lot} = report;
  const steps = el('tie-steps');
  steps.replaceChildren();
  const line = text => add(steps,'p',text);
  el('tie-title').textContent = 'Why did '+names[round.winner]+' win seat '+round.seat+'?';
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
  dialog('tie-help');
}

function resultLink(parent,r) {
  if (!r.runoff.length) return parent.append(r.result);
  const button = add(parent,'button',r.result,'tie-link');
  button.title = 'What broke the tie?';
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-controls','tie-help');
  button.onclick = () => explain(r);
}

function download(id, text, suffix) {
  el(id).href = 'data:text/plain;charset=utf-8,'+encodeURIComponent(text);
  el(id).download = 'bloc_'+scenario.value+'_'+seats.value+'_seats'+suffix+'.txt';
}

function isOrder(line) {
  return line.startsWith('Recorded lot order') || line.startsWith('Column order for practice');
}

function textReport(title) {
  const text = transcript(title,rows,report);
  download('save-text',text,'');
  const pre = el('live-text');
  pre.replaceChildren();
  for (const [i,line] of text.split('\n').entries()) {
    if (i) pre.append('\n');
    const result = report.rounds.find(r => r.result === line);
    if (result) resultLink(pre,result);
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

function showView() {
  el('lab').classList.toggle('text',!charts);
  el('live-text').hidden = charts;
  el('charts').hidden = !charts;
  el('show-text').setAttribute('aria-pressed',String(!charts));
  el('show-charts').setAttribute('aria-pressed',String(charts));
  updateAddress();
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
  download('save-full',text,'_full');
  dialog('report');
  updateAddress();
}

el('help').onclick = () => dialog('instructions');
el('guide').onclick = () => dialog('lessons');
el('advanced').onclick = fullReport;
el('report').onclose = updateAddress;
el('method').onchange = () => {
  if (el('method').value !== 'star') return;
  el('method').value = 'bloc';
  location.assign('https://masiarek.github.io/star-secure-spec/phase1/play.html'+(charts?'?report=steps':''));
};
for (const [id,delta] of [['previous',-1],['next',1]]) {
  el(id).onclick = () => { scenario.selectedIndex = neighbor(delta); load(); };
}
el('reset').onclick = scenario.onchange = () => load();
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
el('show-text').onclick = () => { charts = false; showView(); };
el('show-charts').onclick = () => { charts = true; showView(); };
load(params.get('seats'));
el('lab').hidden = false;
if (params.get('report') === 'advanced') fullReport();
