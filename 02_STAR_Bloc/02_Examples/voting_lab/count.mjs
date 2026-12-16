// Teaching model for complete, equally weighted 0–5 practice ballots.
// Candidate indices always refer to the original columns, even in later seats.
export function count({names, lot}, ballots, seats) {
  const order = lot ?? names;
  if (!Number.isInteger(seats) || seats < 2 || seats >= names.length) throw new RangeError('Invalid seat count');
  const ids = names.map((_,i) => i);
  const scores = ids.map(i => ballots.reduce((n,row) => n + row[i],0));
  const fives = ids.map(i => ballots.filter(row => row[i] === 5).length);
  const over = ids.map(i => ids.map(j => ballots.filter(row => row[i] > row[j]).length));
  const priority = ids.map(i => order.indexOf(names[i]));
  const rounds = [];
  const summary = (group, metric) => group.map(i => names[i]+' '+metric[i]).join(', ');

  // Keep candidates already above the cutoff. Apply each subsequent test
  // only to candidates still tied across the last available place.
  function select(group, places, tests, trace) {
    const chosen = [];
    for (const [rule,metric] of tests) {
      const slots = places - chosen.length;
      const sorted = [...group].sort((a,b) => metric[b] - metric[a]);
      const cutoff = metric[sorted[slots-1]];
      trace.push(rule+' · '+summary(group,metric));
      chosen.push(...sorted.filter(i => metric[i] > cutoff));
      group = sorted.filter(i => metric[i] === cutoff);
      if (chosen.length + group.length === places) return [...chosen,...group];
    }
    group.sort((a,b) => priority[a]-priority[b]);
    trace.push((lot ? 'Recorded lot order' : 'Column order for practice')+' · '+group.map(i => names[i]).join(' → '));
    return [...chosen,...group.slice(0,places-chosen.length)];
  }

  let remaining = [...ids].sort((a,b) => scores[b]-scores[a]);
  for (let seat=1; ballots.length && seat<=seats; seat++) {
    const scoring = [], runoff = [];
    const guaranteed = remaining.filter(i => scores[i] > scores[remaining[1]]);
    const tied = remaining.filter(i => scores[i] === scores[remaining[1]]);
    let pair = remaining.slice(0,2);
    if (guaranteed.length + tied.length > 2) {
      scoring.push('Tie for '+(guaranteed.length?'one finalist spot':'two finalist spots')+' at '+unit(scores[remaining[1]],'star')+'.');
      const wins = ids.map(i => tied.filter(j => over[i][j] > over[j][i]).length);
      for (const [k,a] of tied.entries()) {
        for (const b of tied.slice(k+1)) {
          scoring.push(names[a]+' vs '+names[b]+' · '+over[a][b]+'–'+over[b][a]);
        }
      }
      pair = guaranteed.concat(select(tied,2-guaranteed.length,[
        ['Matchups won',wins],['Five-star ratings',fives]
      ],scoring));
    }
    const [a,b] = pair;
    const x = over[a][b], y = over[b][a];
    const equal = ballots.length - x - y;
    const winner = x === y
      ? select(pair,1,[['Total stars',scores],['Five-star ratings',fives]],runoff)[0]
      : x > y ? a : b;
    const reason = ['', ' on total stars', ' on five-star ratings', ' by lot'][runoff.length];
    const result = names[winner]+' wins seat '+seat+reason+'.';
    rounds.push({seat,remaining,pair,votes:[x,y],equal,winner,scoring,runoff,result});
    remaining = remaining.filter(i => i !== winner);
  }
  return {names,lot:order,scores,fives,over,rounds,seats};
}

export const share = (n,total) => total ? Number((n*100/total).toFixed(1))+'%' : '—';
export const unit = (n,word) => n+' '+word+(n===1?'':'s');

// One rendering feeds the live report and the plain-text download.
export function transcript(title, ballots, {names,scores,rounds,seats}) {
  const lines = ['[Bloc STAR Voting · '+seats+' winners]',title+' · Practice',''];
  if (!rounds.length) return [...lines,'Add a ballot to begin. No seats awarded.'].join('\n');
  lines.push('Tabulating '+unit(ballots.length,'ballot')+'. Each seat uses every ballot.');
  const row = values => values.map((v,i) => String(v).padStart(names[i].length)).join(', ');
  lines.push(row(names),...ballots.map(row));
  const width = Math.max(...names.map(name => name.length));
  for (const r of rounds) {
    lines.push('', '[Seat '+r.seat+' · Scoring round]');
    if (r.seat > 1) lines.push('Remove '+names[rounds[r.seat-2].winner]+'. Keep all ballots.');
    for (const i of r.remaining) lines.push('  '+names[i].padStart(width)+'  —  '+unit(scores[i],'star').padStart(String(Math.max(...scores)).length+6));
    if (r.scoring.length) lines.push('[Scoring tiebreak]',...r.scoring);
    lines.push(r.pair.map(i => names[i]).join(' and ')+' advance.', '', '[Seat '+r.seat+' · Automatic runoff]');
    const expressed = ballots.length-r.equal;
    const digits = String(ballots.length).length;
    r.pair.forEach((i,k) => {
      const n = r.votes[k];
      lines.push('  '+names[i].padStart(width)+'  '+String(n).padStart(digits)+
        (expressed ? ' of '+expressed+' ('+share(n,expressed)+')' : ' votes'));
    });
    lines.push('Equal support · '+r.equal, unit(ballots.length,'ballot')+' − '+r.equal+' equal = '+expressed+' with a preference');
    if (expressed) lines.push('Majority threshold · '+unit(Math.floor(expressed/2)+1,'vote'));
    if (r.runoff.length) lines.push('[Runoff tiebreak]',...r.runoff);
    lines.push(r.result);
  }
  lines.push('', '[Result]', ...rounds.map(r => 'Seat '+r.seat+'  ·  '+names[r.winner]));
  return lines.join('\n')+'\n';
}
