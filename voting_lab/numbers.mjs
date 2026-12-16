import {el, scenario, add, dialog, download, updateAddress, showView, startLab} from './practice.mjs?v=3';

// The two numeric ballot editors share controls, history and report handling.
// Their counting rules and method-specific displays live in the respective labs.
export function startNumbers(method, lessons, {count, transcript, setup, update, charts, extra, random}) {
  const grid = el('rows').closest('.grid');
  const undo = [];
  const ranking = method==='robin';
  const mark = v=>ranking && !v ? '–' : String(v);
  let item, rows, trial, report, title;

  function load(lesson) {
    item = lesson;
    rows = structuredClone(item.rows);
    trial = structuredClone(item.replace ?? item.rows);
    if (item.append) trial.push(item.append);
    for (const [i,j,v] of item.change ?? []) trial[i][j] = v;
    undo.length = 0;
    el('headings').replaceChildren();
    grid.querySelector('table').classList.toggle('many',ranking && item.names.length===4);
    const headings = ['#',...item.names,...(ranking?['Prefers']:[]),''];
    headings.forEach(name=>{
      const th = add(el('headings'),'th',name);
      th.scope = 'col';
      if (name.length>6) th.dataset.long = 'true';
      if (!name) th.setAttribute('aria-label','Remove');
    });
    setup(item);
    render(true);
  }

  function snapshot() {
    if (undo.length===100) undo.shift();
    undo.push(structuredClone(rows));
  }

  function buildEditor() {
    const scroll = grid.scrollTop;
    const focus = document.activeElement.id;
    el('rows').replaceChildren();
    rows.forEach((row,i)=>{
      const tr = el('rows').insertRow();
      tr.insertCell().textContent = i+1;
      row.forEach((v,j)=>{
        const box = add(tr.insertCell(),'label','','score');
        const text = add(box,'span',mark(v));
        text.setAttribute('aria-hidden','true');
        const select = add(box,'select','');
        select.id = (ranking?'rank-':'score-')+i+'-'+j;
        select.setAttribute('aria-label','Ballot '+(i+1)+', '+item.names[j]+(ranking?' rank':' score'));
        for (let k=0; k<=(item.max ?? item.names.length); k++) {
          select.add(new Option(ranking && !k?'Blank':String(k),String(k)));
        }
        select.value = v;
        select.onchange = () => {
          snapshot();
          row[j] = Number(select.value);
          text.textContent = mark(row[j]);
          render(false);
        };
      });
      if (ranking) tr.insertCell();
      const remove = add(tr.insertCell(),'button','×');
      remove.setAttribute('aria-label','Remove ballot '+(i+1));
      remove.id = 'remove-'+i;
      remove.onclick = () => {
        snapshot();
        rows.splice(i,1);
        render(true);
        (el('remove-'+Math.min(i,rows.length-1)) ?? el('add')).focus({preventScroll:true});
      };
    });
    if (focus) el(focus)?.focus({preventScroll:true});
    grid.scrollTop = scroll;
  }

  function resultLink(parent, line) {
    if (!report.tie.length) return parent.append(line);
    const link = add(parent,'button',line,'tie-link');
    link.setAttribute('aria-haspopup','dialog');
    link.setAttribute('aria-controls','tie-help');
    link.onclick = () => {
      const steps = el('tie-steps');
      steps.replaceChildren();
      add(steps,'p',report.note);
      if (ranking) {
        add(steps,'p','The highest matchup score is shared by '+report.leaders.map(i=>item.names[i]).join(', ')+'. A margin is votes for minus votes against. Add these margins against the tied leaders first. If the lead is still tied, compare the remaining leaders against the full field.');
        if (report.order) add(steps,'p',item.lot ? 'The margins are still equal. The Lab reuses the example’s fixed order, including after edits. The first remaining name wins.' : 'The margins are still equal. This exercise has no recorded draw, so the first remaining column wins.');
      }
      for (const step of report.tie) add(steps,'p',step,step.includes('order')?'draw':'');
      add(steps,'strong',report.result+'.');
      dialog('tie-help');
    };
  }

  function render(rebuild) {
    report = count(item,rows);
    const standard = JSON.stringify(rows) === JSON.stringify(item.rows);
    const tried = !standard && JSON.stringify(rows) === JSON.stringify(trial);
    title = standard ? item.title : item.title.split(' · ')[0]+' · Edited ballots';
    scenario.selectedOptions[0].text = title;
    el('count').textContent = rows.length;
    el('undo').disabled = !undo.length;
    el('add').disabled = el('add-random').disabled = rows.length>=100;
    el('sums').hidden = !rows.length;
    el('references').hidden = !standard || !item.source;
    el('source-note').textContent = el('references').hidden ? '' :
      (item.bv ? 'BetterVoting · Race '+item.race+'. Public votes can change the charts.' : 'Starting ballots · '+item.title);
    el('tip').textContent = standard || tried ? item.question : 'Your practice ballots';
    el('lesson').textContent = standard ? item.lesson : tried ? item.after :
      'Change another '+(ranking?'rank':'score')+' to see how the count responds. Reset restores the starting example.';
    el('try').hidden = !standard;
    el('try').textContent = item.action;
    if (rebuild) buildEditor();
    el('equations').replaceChildren();
    update(item,rows,report,standard);
    el('walk-title').replaceChildren();
    resultLink(el('walk-title'),report.result);
    const text = transcript(title,item,rows,report);
    const pre = el('live-text');
    pre.replaceChildren();
    text.split('\n').forEach((line,i)=>{
      if (i) pre.append('\n');
      if (line===report.result+'.') resultLink(pre,line);
      else if (report.tie.includes(line) && line.includes('order')) add(pre,'strong',line,'draw');
      else pre.append(line);
    });
    download('save-text',text,method+'_'+scenario.value);
    const panel = el('charts');
    panel.replaceChildren();
    if (rows.length) {
      charts(item,rows,report);
      add(panel,'p',report.note);
      if (report.cycle) add(panel,'p',report.cycle);
      for (const step of report.tie) add(panel,'p',step,step.includes('order')?'draw':'');
      resultLink(add(panel,'strong',''),report.result+'.');
    } else add(panel,'p',report.note);
    showView();
  }

  function append(row) {
    snapshot();
    rows.push(row);
    render(true);
    grid.scrollTop = grid.scrollHeight;
  }
  el('add').onclick = () => append(item.names.map(()=>0));
  el('add-random').onclick = () => append(random(item));
  el('undo').onclick = () => {
    rows = undo.pop();
    render(true);
  };
  el('try').onclick = () => {
    snapshot();
    rows = structuredClone(trial);
    render(true);
    el('undo').focus({preventScroll:true});
  };
  startLab(lessons,method,load,()=>{
    const full = transcript(title,item,rows,report,true)+(extra?.() ?? '');
    el('details').textContent = full;
    download('save-full',full,method+'_'+scenario.value+'_full');
    dialog('report');
    updateAddress();
  });
}

export function bar(parent, name, index, value, max, caption) {
  const row = add(parent,'div',name,'bar c'+index);
  const track = add(row,'div','');
  track.setAttribute('aria-hidden','true');
  add(track,'div','').style.width = 100*value/max+'%';
  row.append(caption);
}
