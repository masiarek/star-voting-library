import {compareSchulze} from './schulze.mjs?v=1';

// A smaller rank is preferred. Blank (0) is below every marked rank.
export function preference(row, a, b) {
  const left = row[a] || Infinity, right = row[b] || Infinity;
  return left === right ? null : left < right ? a : b;
}

const signed = n => n > 0 ? '+'+n : String(n);
function best(indices, values) {
  const max = Math.max(...indices.map(i=>values[i]));
  return indices.filter(i=>values[i] === max);
}

// Mirror copeland_winner in the Library. Keep all intermediate values so the
// text, charts, downloadable report and explanation describe the same count.
export function count({names,lot}, rows) {
  const n = names.length;
  for (const row of rows) {
    if (row.length !== n || row.some(v=>!Number.isInteger(v) || v<0 || v>n)) throw new RangeError('Invalid rank');
  }
  const field = names.map((_,i)=>i);
  const matrix = names.map(()=>names.map(()=>0));
  const wins = names.map(()=>0), draws = names.map(()=>0);
  const pairs = [];
  for (let a=0; a<n; a++) for (let b=a+1; b<n; b++) {
    for (const row of rows) {
      const pick = preference(row,a,b);
      if (pick === a) matrix[a][b]++;
      if (pick === b) matrix[b][a]++;
    }
    const left = matrix[a][b], right = matrix[b][a];
    const equal = rows.length-left-right;
    pairs.push({a,b,left,right,equal});
    if (left === right) { draws[a]++; draws[b]++; }
    else wins[left>right ? a : b]++;
  }
  if (!rows.length) return {pairs, tie:[], result:'No ballots', note:'Add a ballot to start the count.'};

  const scores = wins.map((w,i)=>w+draws[i]/2);
  const ranked = [...field].sort((a,b)=>scores[b]-scores[a]);
  const leaders = best(field,scores);
  const margins = opponents => field.map(i=>opponents.reduce((sum,j)=>sum+matrix[i][j]-matrix[j][i],0));
  const among = margins(leaders), total = margins(field);
  const tie = [];
  let pool = leaders, reason = '', order;
  for (const [label,values,by] of [
    ['Against tied leaders',among,'on finalist margins'],
    ['Against all choices',total,'on overall margins']
  ]) {
    if (pool.length === 1) break;
    tie.push(label+' · '+pool.map(i=>names[i]+' '+signed(values[i])).join(', ')+'.');
    pool = best(pool,values);
    reason = ' '+by;
  }
  if (pool.length > 1) {
    order = (lot ?? names).map(name=>names.indexOf(name)).filter(i=>pool.includes(i));
    tie.push((lot?'Recorded order':'Practice column order')+' among those still tied · '+order.map(i=>names[i]).join(' → ')+'.');
    reason = lot ? ' by lot' : ' by column order';
  }
  const winner = (order ?? pool)[0];
  const result = names[winner]+' wins'+reason;
  const condorcet = wins[winner] === n-1;
  const note = condorcet ? names[winner]+' beats every rival head-to-head. This is called a Condorcet winner.'
    : pairs.every(p=>p.equal===rows.length) ? 'No ballot expresses a preference between any pair.'
    : 'No choice beats every rival head-to-head.';
  // A drawn matchup alone does not imply a cycle. Find an actual path of wins.
  function findCycle(path) {
    const last = path.at(-1);
    if (matrix[last][path[0]] > matrix[path[0]][last]) return [...path,path[0]];
    for (const j of field) {
      if (path.includes(j) || matrix[last][j] <= matrix[j][last]) continue;
      const cycle = findCycle([...path,j]);
      if (cycle) return cycle;
    }
  }
  let cycle;
  if (!condorcet) for (const i of field) {
    cycle = findCycle([i]);
    if (cycle) break;
  }
  return {pairs,matrix,wins,draws,scores,ranked,leaders,among,total,tie,order,winner,result,note,condorcet,
    copeland:scores.map(s=>2*s-(n-1)),
    schulze:compareSchulze(names,matrix,[winner]),
    cycle:cycle && 'Cycle · '+cycle.slice(1).map((j,k)=>names[cycle[k]]+' beats '+names[j]).join(', ')+'.'};
}

// One-seat Hare count. Only use explicit, distinct marked ranks. No local
// elimination tiebreak policy is assumed for a tie at the bottom.
export function instantRunoff(names, rows) {
  const rounds = [];
  if (!rows.length) return {rounds,note:'Add a ballot to start the count.'};
  const tied = rows.findIndex(row=>{
    const marks = row.filter(Boolean);
    return new Set(marks).size !== marks.length;
  });
  if (tied !== -1) return {rounds,note:'Ballot '+(tied+1)+' uses an equal rank. Give each marked choice a different rank to compare with IRV. Blanks are allowed.'};
  let active = names.map((_,i)=>i);
  while (active.length) {
    const votes = names.map(()=>0);
    let continuing = 0;
    for (const row of rows) {
      let pick;
      for (const i of active) if (row[i] && (pick === undefined || row[i]<row[pick])) pick = i;
      if (pick !== undefined) { votes[pick]++; continuing++; }
    }
    const round = {active,votes,continuing,exhausted:rows.length-continuing};
    rounds.push(round);
    if (!continuing) return {rounds,note:'No ballot has a remaining choice.'};
    const winner = active.find(i=>votes[i]*2>continuing);
    if (winner !== undefined) return {rounds,winner,note:names[winner]+' wins with '+votes[winner]+' of '+continuing+' active votes.'};
    const fewest = Math.min(...active.map(i=>votes[i]));
    const lowest = active.filter(i=>votes[i]===fewest);
    if (lowest.length > 1) {
      const which = active.length===2 ? 'Final tie' : 'Tie for last place';
      return {rounds,note:which+' · '+lowest.map(i=>names[i]).join(' and ')+' each have '+fewest+'. This comparison stops here because a tiebreak rule is needed.'};
    }
    round.out = lowest[0];
    active = active.filter(i=>i!==round.out);
  }
}

export function comparison(names, report, irv) {
  const lines = [];
  const {rounds,winner} = irv;
  rounds.forEach((r,i)=>{
    lines.push('Round '+(i+1)+' · '+r.active.map(j=>names[j]+' '+r.votes[j]).join(', ')+'.'+
      (r.exhausted?' Inactive ballots · '+r.exhausted+'.':''));
    if (r.out !== undefined) {
      const next = rounds[i+1];
      const moved = next.active.filter(j=>next.votes[j]>r.votes[j]).map(j=>(next.votes[j]-r.votes[j])+' to '+names[j]);
      if (next.exhausted>r.exhausted) moved.push((next.exhausted-r.exhausted)+' with no remaining choice');
      lines.push(names[r.out]+' has the fewest votes and drops out.'+(moved.length?' Transfers · '+moved.join(', ')+'.':''));
    }
  });
  lines.push(irv.note);
  if (winner !== undefined) {
    const w = report.winner;
    if (winner === w) lines.push('Both methods elect '+names[w]+'.');
    else if (report.condorcet) lines.push('Ranked Robin elects '+names[w]+', who beats '+names[winner]+' '+report.matrix[w][winner]+'–'+report.matrix[winner][w]+' head-to-head. IRV eliminated '+names[w]+' in round '+(1+rounds.findIndex(r=>r.out===w))+'.');
    else lines.push('Ranked Robin elects '+names[w]+'. '+report.note);
  }
  return lines;
}

export function transcript(title, {names}, rows, r, full=false) {
  const out = ['[Ranked Robin · Single winner]',title+' · Practice',rows.length+' '+(rows.length===1?'ballot':'ballots')];
  if (!rows.length) return [...out,'',r.note].join('\n');
  const width = Math.max(6,...names.map(x=>x.length));
  const label = i=>names[i].padEnd(width);
  if (full) {
    out.push('','[Rankings]','1 is first. A dash means unranked.','     '+names.map((_,i)=>label(i)).join('  '));
    rows.forEach((row,j)=>out.push(String(j+1).padStart(3)+'  '+row.map(v=>String(v||'–').padEnd(width)).join('  ').trimEnd()));
    out.push('','[Head-to-head matrix]','Each cell counts ballots preferring its row over its column.',
      ' '.repeat(width+2)+names.map(s=>s.padStart(width)).join(' '));
    r.matrix.forEach((row,i)=>out.push(label(i)+'  '+row.map((v,j)=>String(i===j?'–':v).padStart(width)).join(' ')));
  }
  out.push('','[Head-to-head matchups]','Each ballot counts for the higher-ranked choice.','Equal ranks or two blanks give neither a vote.','');
  for (const {a,b,left,right,equal} of r.pairs) {
    out.push(label(a)+' '+String(left).padStart(3)+' – '+String(right).padEnd(3)+' '+label(b)+'  Equal '+equal);
  }
  out.push('','[Standings]','A win counts as 1. A draw gives each side ½.','',
    'Choice'.padEnd(width)+'  Wins  Draws  Losses  Score');
  for (const i of r.ranked) {
    const losses = names.length-1-r.wins[i]-r.draws[i];
    out.push(label(i)+String(r.wins[i]).padStart(6)+String(r.draws[i]).padStart(7)+String(losses).padStart(8)+String(r.scores[i]).padStart(7));
  }
  out.push('','[Copeland · wins minus losses]',r.ranked.map(i=>names[i]+' '+signed(r.copeland[i])).join(', '),
    (r.leaders.length>1 ? 'Shared first place' : 'First place')+' · '+r.leaders.map(i=>names[i]).join(', '),
    'Both scales give the same standings before any tiebreak.','',r.note);
  if (r.cycle) out.push(r.cycle);
  if (r.tie.length) {
    out.push('','[Tiebreak]','Margin = votes for minus votes against.','Add margins against tied leaders first. Use all rivals only if needed.',...r.tie);
    if (full) {
      const margins = (i,opponents,amount)=>{
        const terms = opponents.filter(j=>j!==i).map(j=>'('+r.matrix[i][j]+' − '+r.matrix[j][i]+')');
        out.push(names[i]+' · '+terms.join(' + ')+' = '+signed(amount));
      };
      out.push('','Margins against tied leaders');
      for (const i of r.leaders) margins(i,r.leaders,r.among[i]);
      const stillTied = best(r.leaders,r.among);
      if (stillTied.length>1) {
        out.push('','Margins against all choices');
        for (const i of stillTied) margins(i,names.map((_,j)=>j),r.total[i]);
      }
    }
  }
  out.push('','[Schulze · winning votes]',r.schulze.summary);
  if (r.schulze.detail) out.push(r.schulze.detail);
  if (full) {
    out.push('Each path counts as much as its weakest win. A zero means no winning path.',
      ' '.repeat(width+2)+names.map(s=>s.padStart(width)).join(' '));
    r.schulze.paths.forEach((row,i)=>out.push(label(i)+'  '+row.map((v,j)=>String(i===j?'–':v).padStart(width)).join(' ')));
  }
  return [...out,'','[Result]',r.result+'.'].join('\n');
}
