// One seat, one independent yes/no mark per choice. No conversion from STAR.
const unit = (n,label) => n+' '+label+(n===1?'':'s');
export const rate = (n,total) => total ? Number((100*n/total).toFixed(1))+'%' : 'Unavailable';

export function count({names,lot}, rows) {
  const totals = names.map(()=>0);
  let blank = 0;
  for (const row of rows) {
    if (row.length !== names.length || row.some(v=>v!==0 && v!==1)) throw new RangeError('Use one 0 or 1 per choice');
    if (!row.includes(1)) blank++;
    row.forEach((v,i) => { totals[i] += v; });
  }
  const marks = totals.reduce((a,b)=>a+b,0);
  const order = lot ?? names;
  const ranked = names.map((_,i)=>i).sort((a,b)=>totals[b]-totals[a] || order.indexOf(names[a])-order.indexOf(names[b]));
  const top = totals[ranked[0]];
  const leaders = rows.length ? ranked.filter(i=>totals[i]===top).map(i=>names[i]) : [];
  const winner = leaders[0];
  const tie = [];
  let result = 'Add a ballot to begin.';
  if (leaders.length === 1) result = winner+' wins with '+unit(top,'approval')+'.';
  if (leaders.length > 1) {
    if (!marks) tie.push('No one received an approval. All choices are tied at zero.');
    else tie.push('Tied at '+unit(top,'approval')+' each · '+leaders.join(', ')+'.');
    tie.push((lot?'Recorded lot order':'Column order for practice')+' · '+order.join(' → '));
    tie.push('The first tied choice in this order wins. Skip anyone outside the tie.');
    result = winner+(lot?' wins by lot.':' wins by practice order.');
  }
  return {totals,marks,blank,ranked,winner,tie,result};
}

export function transcript(title, names, rows, report, full=false) {
  const {totals,marks,blank,ranked,tie,result} = report;
  const n = rows.length;
  const lines = ['[Approval Voting · Single winner]',title+' · Practice','',
    'Tabulating '+unit(n,'ballot')+'.','1 = approved     0 = unchecked'];
  if (n) {
    const cell = (v,i)=>String(v).padStart(names[i].length);
    lines.push('',names.join(', '), ...rows.map(row=>row.map(cell).join(', ')));
  }
  lines.push('', '[Approval totals]', 'Each check gives one vote to that choice.',
    'The choice with the most approvals wins.', '', 'Share of all '+unit(n,'ballot')+' approving each choice');
  const width = Math.max(...names.map(name=>name.length));
  for (const i of ranked) {
    lines.push('  '+names[i].padStart(width)+'  '+String(totals[i]).padStart(String(n).length)+
      ' of '+n+'  ('+rate(totals[i],n)+')');
  }
  lines.push('', 'Total approvals · '+marks, 'Ballots with no approvals · '+blank,
    'Approvals per ballot · '+(n?Number((marks/n).toFixed(2)):'Unavailable'));
  if (marks>n) lines.push('One ballot can approve several choices, so the rates can add up to more than 100%.');
  if (tie.length) lines.push('','[Tiebreak]',...tie);
  lines.push('', '[Result]',result);
  if (full && n) {
    lines.push('', '[How many choices did each ballot approve?]');
    const sizes = rows.map(row=>row.reduce((a,b)=>a+b,0));
    for (let i=0; i<=names.length; i++) lines.push(unit(i,'check')+' · '+unit(sizes.filter(v=>v===i).length,'ballot'));
    lines.push('', '[Choices approved together]', 'Read across a row to see how many ballots checked both choices.',
      'The diagonal shows the total for each choice.', '');
    const col = x=>String(x).padStart(width+2);
    lines.push(col('')+names.map(col).join(''));
    names.forEach((name,i) => lines.push(col(name)+names.map((_,j)=>col(rows.filter(row=>row[i] && row[j]).length)).join('')));
  }
  return lines.join('\n');
}
