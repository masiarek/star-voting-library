// Single-seat Choose-One, matching the Library's plurality_single_tally.
// The radio editor prevents multiple marks. Reject them from a count as well.
const unit = (n,label) => n+' '+label+(n===1?'':'s');
export const rate = (n,total) => total ? Number((100*n/total).toFixed(1))+'%' : 'Unavailable';

export function count({names,lot}, rows) {
  const totals = names.map(()=>0);
  let blank = 0, over = 0;
  const votes = rows.map(row => {
    if (row.length !== names.length || row.some(v=>v!==0 && v!==1)) throw new RangeError('Use one 0 or 1 per choice');
    const j = row.indexOf(1);
    if (j<0) { blank++; return 'Blank'; }
    if (row.lastIndexOf(1)!==j) { over++; return 'Overvote'; }
    totals[j]++;
    return names[j];
  });
  const marks = rows.length-blank-over;
  const order = lot ?? names;
  const ranked = names.map((_,i)=>i).sort((a,b)=>totals[b]-totals[a] || order.indexOf(names[a])-order.indexOf(names[b]));
  const top = totals[ranked[0]];
  const leaders = rows.length ? ranked.filter(i=>totals[i]===top).map(i=>names[i]) : [];
  const winner = leaders[0];
  const tie = [];
  let result = 'Add a ballot to begin.';
  if (leaders.length === 1) result = winner+' wins with '+top+' of '+unit(marks,'vote')+' ('+rate(top,marks)+').';
  if (leaders.length > 1) {
    tie.push(marks ? 'Tied at '+unit(top,'vote')+' each · '+leaders.join(', ')+'.'
      : 'No valid votes. All choices are tied at zero.');
    tie.push((lot?'Recorded lot order':'Column order for practice')+' · '+order.join(' → '));
    tie.push('The first tied choice in this order wins. Skip anyone outside the tie.');
    result = winner+(lot?' wins by lot.':' wins by practice order.');
  }
  const majority = Math.floor(marks/2)+1;
  const note = !marks ? 'No valid votes to compare.' : top>=majority ?
    winner+' has a majority (more than half of the votes).' :
    'A majority would take '+unit(majority,'vote')+'. Plurality only requires the most votes.';
  return {totals,marks,blank,over,ranked,votes,winner,tie,result,note};
}

export function transcript(title, names, rows, report, full=false) {
  const {totals,marks,blank,over,ranked,votes,tie,result,note} = report;
  const lines = ['[Plurality · Single winner]',title+' · Practice','',
    'Tabulating '+unit(rows.length,'ballot')+'.','Each voter can choose one option.'];
  votes.forEach((name,i)=>lines.push('  '+String(i+1).padStart(String(rows.length).length)+'  '+name));
  lines.push('', '[Vote totals]', 'Valid votes · '+marks+'     Blank ballots · '+blank);
  if (over) lines.push('More than one mark · '+over+' (excluded)');
  lines.push('');
  const width = Math.max(...names.map(name=>name.length));
  for (const i of ranked) {
    const share = marks ? ' of '+marks+'  ('+rate(totals[i],marks)+')' : '';
    lines.push('  '+names[i].padStart(width)+'  '+String(totals[i]).padStart(String(marks).length)+share);
  }
  if (marks) lines.push('',note);
  if (tie.length) lines.push('','[Tiebreak]',...tie);
  lines.push('', '[Result]',result);
  if (full && rows.length) {
    lines.push('', '[Which ballots counted for each choice?]');
    for (const name of [...names,'Blank','Overvote']) {
      const ids = votes.flatMap((v,i)=>v===name?[i+1]:[]);
      if (ids.length) lines.push(name.padStart(width)+'  '+ids.join(', '));
    }
    lines.push('', '[Check the count]', marks+' valid + '+blank+' blank + '+over+' overvotes = '+rows.length+' ballots');
    if (marks) lines.push('Lead over second place · '+unit(totals[ranked[0]]-totals[ranked[1]],'vote'));
  }
  return lines.join('\n');
}
