// Same sum and fallback order as Range_tabulation_engine/range_tabulation.py.
// Keep the example's scale fixed even if its highest score is edited away.
export function count({names, max}, rows) {
  const totals = names.map(()=>0);
  for (const row of rows) {
    if (row.length !== names.length || row.some(v=>!Number.isInteger(v) || v<0 || v>max)) throw new RangeError('Invalid score');
    row.forEach((v,i)=>totals[i]+=v);
  }
  const ranked = names.map((_,i)=>i).sort((a,b)=>totals[b]-totals[a]);
  const winner = ranked[0];
  if (!rows.length) return {totals,tie:[],result:'No ballots',note:'Add a ballot to start the count.'};
  const leaders = ranked.filter(i=>totals[i]===totals[winner]);
  const tie = leaders.length>1 ? [
    leaders.map(i=>names[i]).join(' and ')+' share the highest total of '+totals[winner]+'.',
    'Practice column order · '+leaders.map(i=>names[i]).join(' → ')+'.'
  ] : [];
  const note = tie.length ? 'This example uses the first tied column as its tiebreak.' :
    names[winner]+' leads '+names[ranked[1]]+' by '+(totals[winner]-totals[ranked[1]])+'.';
  const result = names[winner]+(tie.length?' wins by column order':' wins');
  return {totals,ranked,leaders,winner,tie,note,result};
}

export function transcript(title, {names,max}, rows, r, full=false) {
  const out = ['[Range Voting · Single winner]',title+' · Practice','Scores from 0 to '+max+' · '+rows.length+' '+(rows.length===1?'ballot':'ballots')];
  if (!rows.length) return [...out,'',r.note].join('\n');
  const width = Math.max(6,...names.map(s=>s.length));
  out.push('','[Scores]','     '+names.map(s=>s.padStart(width)).join(' '));
  rows.forEach((row,j)=>out.push(String(j+1).padStart(3)+'  '+row.map(v=>String(v).padStart(width)).join(' ')));
  out.push('','[Totals]','Add every score. The highest total wins.','',
    'Choice'.padEnd(width)+'  Total  Average');
  for (const i of r.ranked) {
    out.push(names[i].padEnd(width)+String(r.totals[i]).padStart(7)+(r.totals[i]/rows.length).toFixed(2).padStart(9));
  }
  if (full) {
    out.push('','[Arithmetic]','Each choice can receive up to '+(rows.length*max)+'. Averages include zeros.');
    names.forEach((name,i)=>out.push(name+' · '+rows.map(row=>row[i]).join(' + ')+' = '+r.totals[i],
      '  '+r.totals[i]+' ÷ '+rows.length+' ≈ '+(r.totals[i]/rows.length).toFixed(2)));
  }
  if (r.tie.length) out.push('','[Tiebreak]',...r.tie);
  return [...out,'',r.note,'','[Result]',r.result+'.'].join('\n');
}
