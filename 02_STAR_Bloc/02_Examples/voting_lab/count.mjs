import {tieOpening} from '../../../voting_lab/tie-text.mjs?v=2';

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

  const called = group => new Intl.ListFormat('en').format(group.map(i => names[i]));

  // Keep candidates already above the cutoff. Apply each subsequent test
  // only to candidates still tied across the last available place.
  function select(group, places, tests, steps, chosen = []) {
    for (const [rule,metric] of tests) {
      const slots = places - chosen.length;
      const sorted = [...group].sort((a,b) => metric[b] - metric[a]);
      const cutoff = metric[sorted[slots-1]];
      const step = {rule, group, values:summary(group,metric)}, above = sorted.filter(i => metric[i] > cutoff);
      steps.push(step);
      chosen.push(...above);
      group = sorted.filter(i => metric[i] === cutoff);
      // The same step as numbers, for the short text report (tie-text.mjs).
      const settled = chosen.length+group.length === places;
      step.told = {kind:rule === 'Total stars' ? 'stars' : 'fives', group:step.group, values:metric, through:settled ? [...above,...group] : above, out:sorted.filter(i => metric[i] < cutoff)};
      if (settled) return [...chosen,...group];
    }
    group = [...group].sort((a,b) => priority[a]-priority[b]);
    const first = group.slice(0,places-chosen.length);
    steps.push({rule:lot ? 'Recorded lot order' : 'Column order for practice', group, values:group.map(i => names[i]).join(' → '),
      said:lot && 'Still tied. The order drawn in advance decides. '+called(first)+(first.length === 1 ? ' comes' : ' come')+' before '+called(group.slice(first.length))+'.'});
    return [...chosen,...first];
  }

  const describe = ({rule,values,said}) => said || rule+' · '+values;
  let remaining = [...ids].sort((a,b) => scores[b]-scores[a]);
  for (let seat=1; ballots.length && seat<=seats; seat++) {
    const scoring = [], scoringSteps = [], runoffSteps = [];
    const guaranteed = remaining.filter(i => scores[i] > scores[remaining[1]]);
    const tied = remaining.filter(i => scores[i] === scores[remaining[1]]);
    let pair = remaining.slice(0,2);
    let opening = null;
    if (guaranteed.length + tied.length > 2) {
      opening = tieOpening(tied.length,2-guaranteed.length,scores[remaining[1]]);
      scoring.push('Tie for '+(guaranteed.length?'one finalist spot':'two finalist spots')+' at '+unit(scores[remaining[1]],'star')+'.');
      // The Library's rule. Whoever lost the most matchups drops out, and those
      // still tied are compared again. A drawn matchup is a loss for neither.
      // If too few would be left, the others advance and the rest are compared again.
      const places = 2-guaranteed.length, through = [];
      let group = tied;
      while (through.length+group.length > places) {
        for (const [k,a] of group.entries()) {
          for (const b of group.slice(k+1)) scoring.push(names[a]+' vs '+names[b]+' · '+over[a][b]+'–'+over[b][a]);
        }
        const lost = ids.map(i => group.filter(j => over[j][i] > over[i][j]).length);
        const most = Math.max(...group.map(i => lost[i])), better = group.filter(i => lost[i] < most);
        const step = {rule:'Matchups lost', group, values:summary(group,lost), out:[]};
        // With two left, the votes say more than who lost.
        const [a,b] = group, votes = ids.map(i => i === a ? over[a][b] : over[b][a]);
        step.told = group.length === 2 ? {kind:'votes',group,values:votes,equal:ballots.length-over[a][b]-over[b][a]} : {kind:'lost',group,values:lost};
        scoringSteps.push(step);
        scoring.push(describe(step));
        if (!better.length) break;
        if (through.length+better.length >= places) {
          step.out = step.told.out = group.filter(i => lost[i] === most);
          if (through.length+better.length === places) step.told.through = better;
          scoring.push('Eliminated · '+step.out.map(i => names[i]).join(', '));
          group = better;
        } else {
          through.push(...better);
          step.told.through = better;
          scoring.push(better.map(i => names[i]).join(', ')+' advances with fewer losses.');
          group = group.filter(i => lost[i] === most);
        }
        if (through.length+group.length > places) scoring.push('Compare those still tied again.');
      }
      const after = scoringSteps.length;
      pair = guaranteed.concat(through.length+group.length === places ? [...through,...group]
        : select(group,places,[['Five-star ratings',fives]],scoringSteps,through));
      scoring.push(...scoringSteps.slice(after).map(describe));
    }
    const [a,b] = pair;
    const x = over[a][b], y = over[b][a];
    const equal = ballots.length - x - y;
    const winner = x === y
      ? select(pair,1,[['Total stars',scores],['Five-star ratings',fives]],runoffSteps)[0]
      : x > y ? a : b;
    const runoff = runoffSteps.map(describe);
    const reason = ['', ' on total stars', ' on five-star ratings', lot ? ' by lot' : ' by column order'][runoff.length];
    const result = names[winner]+' wins seat '+seat+reason+'.';
    rounds.push({seat,remaining,pair,votes:[x,y],equal,winner,opening,scoring,scoringSteps,runoff,runoffSteps,result});
    remaining = remaining.filter(i => i !== winner);
  }
  return {names,lot:order,recordedDraw:Boolean(lot),scores,fives,over,rounds,seats};
}

// Explain only the tests actually reached, using the same groups as the count.
export function finalistTie({names,scores,over,recordedDraw}, round) {
  const matchups = round.scoringSteps.filter(step => step.rule === 'Matchups lost'), tied = matchups[0].group;
  const [fives,order] = round.scoringSteps.slice(matchups.length);
  const list = ids => new Intl.ListFormat('en').format(ids.map(i => names[i]));
  const promoted = round.pair.filter(i => tied.includes(i));
  const other = round.pair.find(i => !tied.includes(i));
  const title = 'Why did '+list(promoted)+' advance?';
  const lines = [
    (other===undefined ? '' : names[other]+' already had a place in the runoff. ')+
    list(tied)+' tied at '+unit(scores[tied[0]],'star')+' for '+(other===undefined?'both places.':'the other place.')
  ];
  const [a,b] = tied;
  if (tied.length===2) {
    lines.push('Compare the two on each ballot. '+unit(over[a][b],'voter')+' preferred '+names[a]+' and '+unit(over[b][a],'voter')+' preferred '+names[b]+'. Equal scores count for neither.');
  } else {
    lines.push('Compare each pair in the tie. The candidate scored higher on more ballots wins that matchup. Whoever lost the most matchups is out.');
    for (const [i,{values,out}] of matchups.entries()) lines.push((i ? 'Compare those still tied again. ' : '')+'Matchups lost · '+values+'.'+(out.length ? ' '+list(out)+(out.length === 1 ? ' is' : ' are')+' out.' : ''));
  }
  if (fives) lines.push('For those still tied, compare five-star ratings. '+fives.values+'.');
  if (order) lines.push((recordedDraw
    ? 'The five-star counts also tie. Use the recorded draw, keeping only the candidates still tied.'
    : 'The five-star counts also tie. This lesson has no recorded draw, so the Lab uses ballot column order for practice.')+' '+order.values+'.');
  const margin = round.winner===round.pair[0] ? round.votes : [...round.votes].reverse();
  lines.push(list(promoted)+(promoted.length===1?' advances':' advance')+' to the runoff. '+
    (round.runoff.length ? round.result : names[round.winner]+' wins the runoff '+margin.join('–')+'.'));
  // Only state a hypothetical outcome when both head-to-head wins are strict.
  if (tied.length===2 && tied.every(i => over[other][i] > over[i][other])) {
    const rival = tied.find(i => !promoted.includes(i));
    lines.push('Even if '+names[rival]+' had advanced, '+names[other]+' would have won '+over[other][rival]+'–'+over[rival][other]+'.');
  }
  return {title,lines};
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
