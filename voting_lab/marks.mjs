import {el, scenario, add, dialog, download, updateAddress, showView, startLab} from './practice.mjs?v=4';
import {choiceColor, drawBars, voterNames} from './bars.mjs?v=1';

// Approval permits independent checks. Plurality uses one radio group per
// ballot, including an explicit blank option for clearing a vote.
export function startMarks(method, lessons, {count, rate, transcript}) {
  const single = method==='plurality';
  const undo = [];
  const grid = el('rows').closest('.grid');
  const totals = add(add(grid.querySelector('table'),'tfoot',''),'tr','');
  totals.id = method+'-totals';
  // Each ballot keeps its voter through edits, removal and Undo.
  let item, rows, voters, seen, drawn, report, title;
  const tint = i => choiceColor(item.names,item.names[i]);

  function load(lesson) {
    item = lesson;
    rows = structuredClone(item.rows);
    undo.length = 0;
    voters = [];
    seen = 0;
    drawn = null;
    el('headings').replaceChildren();
    for (const name of ['Voter', ...item.names,single?'Blank':'Checks','']) {
      const th = add(el('headings'),'th',name);
      th.scope = 'col';
      if (!name) th.setAttribute('aria-label','Remove');
    }
    render();
  }

  function snapshot() {
    if (undo.length === 100) undo.shift();
    undo.push(structuredClone({rows,voters,seen}));
  }

  // New ballots join at the end. A name is never handed to a second person.
  function nameVoters() {
    voters.length = Math.min(voters.length,rows.length);
    while (voters.length < rows.length) voters.push({id:seen, name:voterNames[seen++] ?? ''});
  }

  function append(row) {
    snapshot();
    rows.push([...row]);
    render();
    grid.scrollTop = grid.scrollHeight;
  }

  function choice(index) {
    return item.names.map((_,j)=>Number(j===index));
  }

  function editor() {
    const focus = document.activeElement.id;
    const scroll = grid.scrollTop;
    el('rows').replaceChildren();
    rows.forEach((row,i) => {
      const tr = el('rows').insertRow();
      const {name:person} = voters[i];
      const voter = tr.insertCell();
      voter.className = 'voter';
      add(voter,'small',i+1);
      voter.append(person ? ' '+person : '');
      const options = single ? [...row, Number(!row.includes(1))] : row;
      options.forEach((value,j) => {
        const box = add(add(tr.insertCell(),'label',''),'input','');
        box.type = single ? 'radio' : 'checkbox';
        if (single) box.name = 'ballot-'+i;
        box.checked = Boolean(value);
        box.id = 'check-'+i+'-'+j;
        box.setAttribute('aria-label','Ballot '+(i+1)+' · '+(single ? item.names[j] ?? 'Leave blank' : 'Approve '+item.names[j]));
        box.onchange = () => {
          snapshot();
          if (single) rows[i] = choice(j);
          else row[j] = Number(box.checked);
          render(false);
        };
      });
      if (!single) tr.insertCell();
      const remove = add(tr.insertCell(),'button','×');
      remove.id = 'remove-'+i;
      remove.title = 'Remove '+(person ? person+'’s ballot' : 'ballot '+(i+1));
      remove.setAttribute('aria-label',remove.title);
      remove.onclick = () => {
        snapshot();
        rows.splice(i,1);
        voters.splice(i,1);
        render();
        (el('remove-'+Math.min(i,rows.length-1)) ?? el('add')).focus({preventScroll:true});
      };
    });
    if (focus) el(focus)?.focus({preventScroll:true});
    grid.scrollTop = scroll;
  }

  function showTotals() {
    if (!single) rows.forEach((row,i) => {
      el('rows').rows[i].cells[item.names.length+1].textContent = row.reduce((n,v)=>n+v,0);
    });
    totals.replaceChildren();
    add(totals,'th','Total').scope = 'row';
    report.totals.forEach((n,i) => add(totals,'td',n,tint(i)));
    add(totals,'td',single?report.blank:report.marks);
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
    download('save-text',text,method+'_'+scenario.value);
    const pre = el('live-text');
    pre.replaceChildren();
    for (const [i,line] of text.split('\n').entries()) {
      if (i) pre.append('\n');
      if (line === report.result) resultLink(pre);
      else if (line === report.tie[1]) add(pre,'strong',line,'draw');
      else pre.append(line);
    }
    const charts = el('charts');
    // Keep the bars that are on screen, so a changed vote moves to its new row.
    const box = charts.querySelector('.vote-tiles') ?? document.createElement('div');
    box.className = 'vote-tiles';
    if (!rows.length) {
      drawn = null;
      charts.replaceChildren();
      return add(charts,'p',report.result);
    }
    for (const node of [...charts.children]) if (!node.contains(box)) node.remove();
    const section = box.parentNode ?? add(charts,'section','');
    for (const node of [...section.children]) if (node !== box) node.remove();
    const base = single ? report.marks : rows.length;
    add(section,'h3',single?'Share of valid votes':'Approval by choice');
    add(section,'p',single ? 'Each vote counts for one choice. Blank ballots are left out of the percentages.' :
      'Each bar shows the share of all ballots that approved that choice. One ballot can approve several choices.');
    // One tile per voter. Leave room for one more, so a new ballot extends the bars.
    const slots = Math.max(rows.length,item.rows.length+1);
    const lines = report.ranked.map(i => {
      const n = report.totals[i];
      return {
        name:item.names[i], color:tint(i), size:base/slots, caption:base ? n+' of '+base+' · '+rate(n,base) : '0 votes',
        parts:rows.length <= 24 ? rows.flatMap((row,b) => row[i] ? [{id:voters[b].id, size:1/slots,
          text:rows.length <= 9 && voters[b].name || (rows.length <= 12 ? String(b+1) : '')}] : [])
          : [{id:'all', size:n/slots, text:''}]
      };
    });
    const heading = [...section.children].filter(node => node !== box);
    if (box.parentNode) heading.forEach(node => section.insertBefore(node,box));
    else section.append(box);
    drawBars(box,lines,drawn === item);
    drawn = item;
    if (single) {
      add(section,'p','Valid votes · '+base+'   ·   Blank ballots · '+report.blank);
      if (base) add(section,'p',report.note);
    } else add(section,'p','Total approvals · '+report.marks+'   ·   Ballots with no checks · '+report.blank);
    report.tie.forEach((line,i)=>add(section,'p',line,i===1?'draw':''));
    resultLink(add(section,'strong',''));
  }

  function render(rebuild=true) {
    nameVoters();
    report = count(item,rows);
    const standard = JSON.stringify(rows) === JSON.stringify(item.rows);
    title = standard ? item.title : item.title.split(' · ')[0]+' · Edited ballots';
    scenario.selectedOptions[0].text = title;
    el('count').textContent = rows.length;
    el('undo').disabled = !undo.length;
    el('add').disabled = el('add-random').disabled = rows.length >= 100;
    el('sums').hidden = !rows.length;
    el('references').hidden = !standard || !item.source;
    if (single) {
      el('paired').hidden = !standard || !item.pair;
      if (item.pair && standard) {
        const link = new URL(el('lab-star').href);
        link.searchParams.set('scenario',scenario.value);
        el('compare-star').href = link;
        el('comparison').textContent = item.pair;
      }
    }
    const tried = item.after && JSON.stringify(rows) === JSON.stringify(experiment());
    el('lesson').textContent = tried ? item.after : (standard?'':'Original example · ')+item.lesson;
    el('try').textContent = item.action;
    el('try').hidden = !standard && !item.compare;
    el('walk-title').textContent = !rows.length ? 'No ballots' :
      !report.marks ? (single?'No votes · Tie':'No approvals · Tie') :
      report.tie.length ? report.result.slice(0,-1) : report.winner+' wins'+(single?' · '+report.totals[report.ranked[0]]+' of '+report.marks:'');
    if (rebuild) editor();
    showTotals();
    showReports();
    showView();
  }

  function fullReport() {
    const text = transcript(title,item.names,rows,report,true);
    el('details').textContent = text;
    download('save-full',text,method+'_'+scenario.value+'_full');
    dialog('report');
    updateAddress();
  }

  function experiment() {
    if (!item.changes) return structuredClone(item.append);
    const next = structuredClone(item.rows);
    for (const [i,j] of item.changes) next[i] = choice(j);
    return next;
  }

  el('try').onclick = () => {
    if (item.compare) {
      scenario.value = item.compare;
      scenario.onchange();
    } else if (item.mark) {
      const [i,j] = item.mark;
      el('check-'+i+'-'+j).click();
    } else if (single) {
      snapshot();
      rows = experiment();
      render();
      el('undo').focus({preventScroll:true});
    } else append(item.append);
  };
  el('add').onclick = () => {
    append(item.names.map(()=>0));
    el('check-'+(rows.length-1)+'-0').focus();
  };
  el('add-random').onclick = () => append(single ? choice(Math.floor(Math.random()*item.names.length)) : item.names.map(()=>Math.floor(Math.random()*2)));
  el('undo').onclick = () => { ({rows,voters,seen} = undo.pop()); render(); };
  startLab(lessons, method, load, fullReport);
}
