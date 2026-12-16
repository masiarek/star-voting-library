import {lessons} from './scenarios.mjs?v=1';
import {count, rate, transcript} from './count.mjs?v=1';
import {el, scenario, add, dialog, download, updateAddress, showView, startLab} from '../../../voting_lab/practice.mjs?v=1';

const undo = [];
const grid = el('rows').closest('.grid');
const totals = add(add(grid.querySelector('table'),'tfoot',''),'tr','');
totals.id = 'approval-totals';
let item, rows, report, title;

function load(lesson) {
  item = lesson;
  rows = structuredClone(item.rows);
  undo.length = 0;
  el('headings').replaceChildren();
  for (const name of ['#', ...item.names,'Checks','']) {
    const th = add(el('headings'),'th',name);
    th.scope = 'col';
    if (!name) th.setAttribute('aria-label','Remove');
  }
  render();
}

function snapshot() {
  if (undo.length === 100) undo.shift();
  undo.push(structuredClone(rows));
}

function append(row) {
  snapshot();
  rows.push([...row]);
  render();
  grid.scrollTop = grid.scrollHeight;
}

function editor() {
  const focus = document.activeElement.id;
  const scroll = grid.scrollTop;
  el('rows').replaceChildren();
  rows.forEach((row,i) => {
    const tr = el('rows').insertRow();
    tr.insertCell().textContent = i+1;
    row.forEach((value,j) => {
      const box = add(add(tr.insertCell(),'label',''),'input','');
      box.type = 'checkbox';
      box.checked = Boolean(value);
      box.id = 'check-'+i+'-'+j;
      box.setAttribute('aria-label','Ballot '+(i+1)+' · Approve '+item.names[j]);
      box.onchange = () => {
        snapshot();
        row[j] = Number(box.checked);
        render(false);
      };
    });
    tr.insertCell();
    const remove = add(tr.insertCell(),'button','×');
    remove.id = 'remove-'+i;
    remove.setAttribute('aria-label','Remove ballot '+(i+1));
    remove.onclick = () => {
      snapshot();
      rows.splice(i,1);
      render();
      (el('remove-'+Math.min(i,rows.length-1)) ?? el('add')).focus({preventScroll:true});
    };
  });
  if (focus) el(focus)?.focus({preventScroll:true});
  grid.scrollTop = scroll;
}

function showTotals() {
  rows.forEach((row,i) => {
    el('rows').rows[i].cells[item.names.length+1].textContent = row.reduce((n,v)=>n+v,0);
  });
  totals.replaceChildren();
  add(totals,'th','Total').scope = 'row';
  report.totals.forEach((n,i) => add(totals,'td',n,'c'+i));
  add(totals,'td',report.marks);
  add(totals,'td','');
  el('equations').replaceChildren();
  item.names.forEach((name,i) => {
    add(el('equations'),'p',name+' · '+rows.map(row=>row[i]).join(' + ')+' = '+report.totals[i]);
  });
}

function resultLink(parent) {
  if (!report.tie.length) return parent.append(report.result);
  const link = add(parent,'button',report.result,'tie-link');
  link.setAttribute('aria-haspopup','dialog');
  link.setAttribute('aria-controls','tie-help');
  link.onclick = () => {
    const steps = el('tie-steps');
    steps.replaceChildren();
    add(steps,'p',report.tie[0]);
    add(steps,'p',item.lot ? 'A draw sets a fixed order before counting. The Lab reuses this example’s draw after each edit.'
      : 'There is no recorded draw for Meeting. The Lab uses the order of the columns for this exercise.');
    add(steps,'p',report.tie[1],'draw');
    add(steps,'p',report.tie[2]+' '+report.result);
    dialog('tie-help');
  };
}

function showReports() {
  const text = transcript(title,item.names,rows,report);
  download('save-text',text,'approval_'+scenario.value);
  const pre = el('live-text');
  pre.replaceChildren();
  for (const [i,line] of text.split('\n').entries()) {
    if (i) pre.append('\n');
    if (line === report.result) resultLink(pre);
    else if (line === report.tie[1]) add(pre,'strong',line,'draw');
    else pre.append(line);
  }
  const charts = el('charts');
  charts.replaceChildren();
  if (!rows.length) return add(charts,'p',report.result);
  const section = add(charts,'section','');
  add(section,'h3','Approval by choice');
  add(section,'p','Each bar shows the share of all ballots that approved that choice. One ballot can approve several choices.');
  for (const i of report.ranked) {
    const n = report.totals[i];
    const bar = add(section,'div',item.names[i],'bar c'+i);
    const track = add(bar,'div','');
    track.setAttribute('aria-hidden','true');
    add(track,'div','').style.width = 100*n/rows.length+'%';
    bar.append(n+' of '+rows.length+' · '+rate(n,rows.length));
  }
  add(section,'p','Total approvals · '+report.marks+'   ·   Ballots with no checks · '+report.blank);
  report.tie.forEach((line,i)=>add(section,'p',line,i===1?'draw':''));
  resultLink(add(section,'strong',''));
}

function render(rebuild=true) {
  report = count(item,rows);
  const standard = JSON.stringify(rows) === JSON.stringify(item.rows);
  title = standard ? item.title : item.title.split(' · ')[0]+' · Edited ballots';
  scenario.selectedOptions[0].text = title;
  el('count').textContent = rows.length;
  el('undo').disabled = !undo.length;
  el('add').disabled = el('add-random').disabled = rows.length >= 100;
  el('sums').hidden = !rows.length;
  el('references').hidden = !standard || !item.source;
  el('source-note').textContent = el('references').hidden ? '' :
    (item.race ? 'BetterVoting · Race '+item.race+'. ' : '')+'Public votes can change the charts.';
  el('lesson').textContent = (standard?'':'Original example · ')+item.lesson;
  el('try').textContent = item.action;
  el('try').hidden = !standard && !item.compare;
  el('walk-title').textContent = !rows.length ? 'No ballots' :
    !report.marks ? 'No approvals · Tie' : report.tie.length ? report.result.slice(0,-1) : report.winner+' wins';
  if (rebuild) editor();
  showTotals();
  showReports();
  showView();
}

function fullReport() {
  const text = transcript(title,item.names,rows,report,true);
  el('details').textContent = text;
  download('save-full',text,'approval_'+scenario.value+'_full');
  dialog('report');
  updateAddress();
}

el('try').onclick = () => {
  if (item.compare) {
    scenario.value = item.compare;
    scenario.onchange();
  } else if (item.mark) {
    const [i,j] = item.mark;
    el('check-'+i+'-'+j).click();
  } else append(item.append);
};
el('add').onclick = () => {
  append(item.names.map(()=>0));
  el('check-'+(rows.length-1)+'-0').focus();
};
el('add-random').onclick = () => append(item.names.map(()=>Math.floor(Math.random()*2)));
el('undo').onclick = () => { rows = undo.pop(); render(); };
startLab(lessons, 'approval', load, fullReport);
