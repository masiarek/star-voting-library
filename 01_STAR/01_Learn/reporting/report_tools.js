// Local practice imports and derived reports. The versioned Library engine result
// is always kept separate and can be exported unchanged for the built-in cases.
const ReportTools = (() => {
  "use strict";
  const requireValue = (ok, message) => { if (!ok) throw new Error(message); };
  const unique = items => new Set(items).size === items.length;
  const text = s => typeof s === "string" && s.trim().length > 0;
  const quote = x => '"' + String(x).replaceAll('"','""') + '"';
  const csv = rows => rows.map(row => row.map(quote).join(",")).join("\r\n") + "\r\n";
  const formats = {
    yaml:["Library YAML",/\.ya?ml$/i], scores:["Score CSV",/\.csv$/i],
    bv:["BetterVoting STAR JSON",/\.json$/i], bvcsv:["BetterVoting STAR CSV",/\.csv$/i],
    library:["Library full text",/\.txt$/i], lab:["Lab live text",/\.txt$/i],
    ranks:["Rank CSV · model stars",/\.csv$/i]
  };

  // BetterVoting stores a score the voter left blank as null and counts it as 0.
  function betterVoting(input) {
    let blanks = 0;
    let archive;
    try { archive = JSON.parse(input); } catch { throw new Error("Invalid JSON. Check the quotes and commas."); }
    const races = archive?.Election?.races, ballots = archive?.Ballots;
    requireValue(Array.isArray(races) && races.length === 1 && Array.isArray(ballots),
      "Select a BetterVoting archive containing Election, one race and Ballots. A result summary has no ballot rows.");
    const race = races[0];
    requireValue(race?.voting_method === "STAR" && race.num_winners === 1 && text(race.race_id),
      "The race must be STAR with one winner and a race ID.");
    const list = race.candidates;
    requireValue(Array.isArray(list) && list.length >= 2 && list.length <= 20 &&
      list.every(c => text(c?.candidate_id) && text(c.candidate_name)), "Check the candidate names and IDs. Use 2–20 candidates.");
    const ids = list.map(c => c.candidate_id);
    requireValue(unique(ids), "Duplicate candidate ID in election setup.");
    requireValue(ballots.length > 0 && ballots.length <= 1000, "Use 1–1,000 ballots.");
    const rows = ballots.map((b,i) => {
      const where = "Ballot " + (i+1) + ". ";
      const votes = b?.votes;
      requireValue(Array.isArray(votes) && votes.length === 1 && votes[0]?.race_id === race.race_id,
        where + "Expected one vote for the declared race.");
      const marks = votes[0].scores;
      requireValue(Array.isArray(marks) && marks.length === ids.length &&
        marks.every(m => ids.includes(m?.candidate_id)) && unique(marks.map(m => m.candidate_id)),
        where + "Include every candidate ID exactly once.");
      const byId = new Map(marks.map(m => [m.candidate_id,m.score]));
      return ids.map((id,j) => {
        const n = byId.get(id);
        if (n === null) { blanks++; return 0; }
        requireValue(Number.isInteger(n) && n >= 0 && n <= 5, where + "Candidate " + (j+1) + " needs an integer from 0 to 5.");
        return n;
      });
    });
    // Drop the archive's identifiers, metadata and any recorded winner.
    return {grid:csv([list.map(c => c.candidate_name), ...rows]), blanks};
  }

  function table(s, options = {}) {
    try { return StarFiles.parseCsv(s, {bom:true, trim:true, ...options}); }
    catch { throw new Error("Check the number of columns, commas and quoted fields in the CSV."); }
  }

  // Score tables may be pasted from a spreadsheet, which separates cells with tabs.
  // A blank cell stops the import unless the reader chooses to count it as zero.
  // "-" is the Library's own mark for a blank. Row numbers stay those of the source,
  // so completely blank ballots are listed in skip and removed after the row checks.
  function scoreTable(s, blanks) {
    const source = s.replace(/\n+$/,"\n");
    const header = source.split("\n",1)[0];
    const delimiter = ["\t",",",";"].find(mark => header.includes(mark));
    requireValue(delimiter, "Put the names on row 1 and separate the cells with commas, tabs or semicolons. A space does not separate cells, because a name can contain one.");
    const [names,...rows] = table(source, {delimiter, relax_column_count:true});
    const blank = x => x === "" || x === "-";
    rows.forEach((row,i) => row.forEach((x,j) => requireValue(!/^\d+$/.test(x) || Number(x) <= 5, "Score row " + (i+1) + ", column " + (j+1) +
      ". This cell is " + x.slice(0,6) + ". STAR uses whole numbers from 0 to 5. A file on a larger scale, such as 0–9, is a Score Voting file. Squeezing it into 0–5 can change the winner.")));
    const notes = delimiter === "," ? [] : ["Cells were separated by " + (delimiter === ";" ? "semicolons." : "tabs.")];
    if (blanks !== "zero") {
      rows.forEach((row,i) => row.forEach((x,j) => requireValue(!blank(x), "Score row " + (i+1) + ", column " + (j+1) +
        ". This cell is blank. Correct the file, or set Blank cells to Count as 0 stars.")));
      return {grid:csv([names,...rows]), note:notes.join(" "), skip:new Set()};
    }
    const skip = new Set(rows.flatMap((row,i) => row.length === names.length && row.every(blank) ? [i] : []));
    const filled = rows.filter((_,i) => !skip.has(i)).flat().filter(blank).length;
    if (filled) notes.push(filled + (filled === 1 ? " blank cell" : " blank cells") + " counted as 0 stars.");
    if (skip.size) notes.push(skip.size + (skip.size === 1 ? " completely blank ballot" : " completely blank ballots") + " set aside.");
    return {grid:csv([names,...rows.map(row => row.map(x => blank(x) ? "0" : x))]), note:notes.join(" "), skip};
  }

  function modelRanks(s) {
    const [names,...rows] = table(s);
    requireValue(names && names.length >= 2 && names.length <= 20 && rows.length && rows.length <= 1000,
      "Start with 2–20 names and include 1–1,000 complete rank rows.");
    let collisions = 0;
    const grid = rows.map((row,i) => {
      const where = "Rank row " + (i+1) + ". ";
      requireValue(row.every(x => /^[1-9]\d*$/.test(x) && +x <= names.length),
        where + "Rank every choice from 1 to the number of candidates.");
      const tiers = [...new Set(row.map(Number))].sort((a,b) => a-b);
      requireValue(tiers.length > 1 && tiers.every((v,j) => v === j+1),
        where + "Use consecutive ranks from 1, with at least two different ranks.");
      if (tiers.length > 6) collisions++;
      return row.map(rank => Math.round(5 * (tiers.length - Number(rank)) / (tiers.length - 1)));
    });
    return {grid:csv([names,...grid]), note:"Modeled stars from dense ranks. Best group 5, last 0, equal spacing, halves rounded up. " +
      collisions + " of " + rows.length + " rows merged distinct ranks. Original intensities are unknown."};
  }

  function validate(input, type, filename = "", {blanks = "stop"} = {}) {
    requireValue(Object.hasOwn(formats,type), "Choose the source format.");
    const [format,extension] = formats[type];
    requireValue(!filename || extension.test(filename), "The file extension does not match " + format + ". Check your source selection.");
    requireValue(!(type==="scores" && /(^|-)ranks\.csv$/i.test(filename)), "This is a rank export. Select Rank CSV to model scores.");
    requireValue(text(input), "Choose a file or paste the complete ballot table.");
    const bytes = new TextEncoder().encode(input).length;
    requireValue(bytes <= (type === "bv" ? 2*1024*1024 : 32768), type === "bv" ? "Use a JSON file up to 2 MiB." : "Use a file up to 32 KiB.");
    let grid = input.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n"), note = "", skip = new Set(), bvBlanks = 0;
    if (type === "library") {
      const data = /^=+\nSOURCE FILE:[^\n]+\nTABULATED FILE:[^\n]+\n=+\n([\s\S]+?)\n=+\nTABULATION RESULTS\n=+\n/.exec(grid);
      requireValue(data, "Use a Library full text report with the original YAML before TABULATION RESULTS.");
      grid = data[1];
      note = "Read the source YAML. The printed result was not used.";
    } else if (type === "lab") {
      const m = /^Tabulating (\d+) ballots?\.\n([\s\S]+?)\n\n\[Scoring round\]$/m.exec(grid);
      requireValue(grid.startsWith("[Single Winner STAR Voting]\n") && m && m[2].split("\n").length === Number(m[1])+1,
        "Use the Lab live text with the stated number of rows preceding [Scoring round].");
      grid = m[2];
      note = "Read only the Lab score rows. Custom tie settings do not transfer.";
    } else if (type === "bv") ({grid,blanks:bvBlanks} = betterVoting(grid));
    else if (type === "bvcsv") {
      const rows = table(grid);
      requireValue(rows[0]?.[0] === "ballot_id" && rows[0][1] === "voter_group" &&
        !rows[0].some(n => n.includes("!!") || ["overvote_rank","has_duplicate_rank"].includes(n)),
        "Expected one STAR race with ballot_id, voter_group, then candidate columns.");
      grid = csv(rows.map((row,i) => row.slice(2).map(x => {
        if (i === 0 || x !== "") return x;
        bvBlanks++;
        return "0";
      })));
    } else if (type === "ranks") {
      ({grid,note} = modelRanks(grid));
    } else if (type === "scores") {
      requireValue(!/^\s*"?ballot_id"?\s*[,;\t]/i.test(grid), "Choose BetterVoting STAR CSV to remove metadata columns.");
      ({grid,note,skip} = scoreTable(grid,blanks));
    }
    const yaml = type === "yaml" || type === "library";
    const {choices,rows} = StarFiles.parsePractice(grid, yaml ? "input.yaml" : "input.csv", "report");
    const bv = type === "bv" || type === "bvcsv";
    const flat = row => row.every(x => x === row[0]);
    const counted = bv ? rows.filter(row => !flat(row)) : rows.filter((_,i) => !skip.has(i));
    const excluded = rows.length - counted.length;
    requireValue(counted.length, bv ? "All BetterVoting rows were flat. No ballots remain to count." : "Every ballot is blank. No scores to count.");
    if (bv) note = "BetterVoting practice rule. " + excluded + " flat rows set aside. " +
      (bvBlanks ? bvBlanks + (bvBlanks === 1 ? " blank score" : " blank scores") + " counted as 0, as BetterVoting does. " : "") + "No identifiers retained.";
    else if (counted.some(flat)) note += " Complete equal-score rows retained under the Library rule.";
    return {names:choices, rows:counted, received:rows.length, excluded, format, note:note.trim()};
  }

  // The Library's two tie ladders. `order` lists every candidate, first in the draw first.
  // See 01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md.
  function ladders(names, rows, order, drawn) {
    const ids = names.map((_,i) => i), and = group => new Intl.ListFormat("en").format(group.map(i => names[i]));
    const values = (group,counts) => group.map(i => names[i]+" "+counts[i]).join(", ");
    const stars = ids.map(i => rows.reduce((n,r) => n+r[i],0)), fives = ids.map(i => rows.filter(r => r[i]===5).length);
    const over = (i,j) => rows.filter(r => r[i]>r[j]).length;
    const steps = [], record = (stage,tied,at,rung,advanced,lines) => steps.push({stage,tied:tied.map(i => names[i]),at,rung,
      advanced:advanced.map(i => names[i]),eliminated:tied.filter(i => !advanced.includes(i)).map(i => names[i]),lines});
    const byDraw = group => [...group].sort((a,b) => order.indexOf(names[a])-order.indexOf(names[b]));
    // Fill the open places from five-star ratings, then from the draw.
    function further(group,places,lines) {
      const cut = group.map(i => fives[i]).sort((a,b) => b-a)[places-1];
      const up = group.filter(i => fives[i]>cut), level = group.filter(i => fives[i]===cut);
      lines.push("Five-star ratings · "+values(group,fives)+".");
      if (up.length+level.length===places) return ["five-star",[...up,...level]];
      const list = byDraw(level);
      lines.push("Still tied. "+(drawn ? "Draw order" : "Ballot column order")+" · "+list.map(i => names[i]).join(" → ")+".");
      return ["lot",[...up,...list.slice(0,places-up.length)]];
    }
    const cutoff = [...stars].sort((a,b) => b-a)[1];
    let pair = ids.filter(i => stars[i]>cutoff);
    const tied = ids.filter(i => stars[i]===cutoff), places = 2-pair.length;
    if (tied.length===places) pair = [...pair,...tied].sort((a,b) => stars[b]-stars[a]);
    else {
      const lines = [and(tied)+" tie at "+cutoff+(cutoff===1 ? " star" : " stars")+" for "+(places===1 ? "one place." : "two places.")], through = [];
      let group = tied, rung = "head-to-head";
      // Whoever lost the most matchups is out, then compare the rest again. A drawn matchup is a loss for neither.
      while (through.length+group.length>places) {
        const lost = ids.map(i => group.filter(j => over(j,i)>over(i,j)).length), most = Math.max(...group.map(i => lost[i]));
        const better = group.filter(i => lost[i]<most), rest = group.filter(i => lost[i]===most);
        if (group.length===2) lines.push("Head-to-head · "+names[group[0]]+" "+over(...group)+", "+names[group[1]]+" "+over(group[1],group[0])+".");
        else lines.push("Matchups lost · "+values(group,lost)+".");
        if (!better.length) {
          const [by,chosen] = further(group,places-through.length,lines);
          rung = by; group = chosen;
          break;
        }
        if (through.length+better.length>=places) { lines.push(and(rest)+(rest.length===1 ? " is" : " are")+" out."); group = better; }
        else { through.push(...better); lines.push(and(better)+" advances with fewer losses."); group = rest; }
        if (through.length+group.length>places) lines.push("Compare "+and(group)+" again.");
      }
      const advanced = [...through,...group];
      lines.push(and(advanced)+(advanced.length===1 ? " advances." : " advance."));
      record("finalists",tied,cutoff,rung,advanced,lines);
      pair = [...pair,...advanced];
    }
    const [a,b] = pair, x = over(a,b), y = over(b,a);
    let winner = x>y ? a : b;
    if (x===y) {
      const lines = ["The runoff ties "+x+"–"+y+".","Total stars · "+values(pair,stars)+"."];
      let rung = "score";
      if (stars[a]!==stars[b]) winner = stars[a]>stars[b] ? a : b;
      else [rung,[winner]] = further(pair,1,lines);
      lines.push(names[winner]+" wins "+{score:"on total stars","five-star":"on five-star ratings",lot:drawn ? "by lot" : "by ballot column order"}[rung]+".");
      record("winner",pair,x,rung,[winner],lines);
    }
    return {finalists:pair.map(i => names[i]),winner:names[winner],steps};
  }

  // Without `order`, the practice preview stops before any tie rule. It never masquerades as
  // the Library --json contract or silently applies candidate order.
  // A Lab link says which order the Lab used, so the preview can finish the count.
  function preview(data, {order,drawn = true} = {}) {
    const {names,rows,format,note,received,excluded} = data;
    const n = rows.length, settled = order && ladders(names,rows,order,drawn);
    const scoring = names.map((candidate,i) => ({candidate,value:rows.reduce((v,r) => v+r[i],0)}))
      .sort((a,b) => b.value-a.value);
    if (!settled && scoring[2]?.value === scoring[1].value) {
      return {stop:"Tie at the finalist cutoff (" + scoring[1].value + " stars). No finalists selected. Check the election’s tiebreak rule.",scoring};
    }
    const prefer = Object.fromEntries(names.map((a,i) => [a,Object.fromEntries(names.flatMap((b,j) => {
      if (i===j) return [];
      const x = rows.filter(r => r[i]>r[j]).length, y = rows.filter(r => r[j]>r[i]).length;
      return [[b,{for:x,against:y,equal_support:n-x-y}]];
    }))]));
    const [a,b] = settled ? settled.finalists : scoring.slice(0,2).map(s => s.candidate), pair = prefer[a][b];
    const votes = [pair.for,pair.against], d = votes[0]+votes[1];
    if (!settled && pair.for === pair.against) {
      return {stop:"Runoff tied. " + a + " " + pair.for + "–" + pair.against + " " + b +
        ". Equal Support " + pair.equal_support + ". " + (d ? "" : "No preference votes. Finalist percentages are undefined. ") +
        "No winner selected. Check the election’s tiebreak rule.",scoring};
    }
    const groups = new Map();
    for (const row of rows) {
      const key = row.join(",");
      if (!groups.has(key)) groups.set(key,[0,row.map(String)]);
      groups.get(key)[0]++;
    }
    const winner = settled ? settled.winner : pair.for > pair.against ? a : b;
    const runoff = {finalists:[a,b].map((candidate,i) => ({candidate,preferred_by:votes[i]})),
      equal_support:pair.equal_support,decided_voters:d,ballots_cast:n,majority:d ? Math.floor(d/2)+1 : 0,tied:pair.for===pair.against};
    return {id:"practice", local:true, names, groups:[...groups.values()].sort((x,y) => y[0]-x[0]),
      originalRows:rows, received,excluded, short:"My practice ballots", title:format, source:format,
      why:note || "Single-winner preview from complete score rows.", status:{kind:"example",text:"Practice · local preview"},
      result:{election:{ballots_cast:n},rounds:{scoring,finalists:[a,b],runoff},result:{winners:[winner]},
        pairwise:{prefer},tiebreaks:settled ? settled.steps : []}};
  }

  // Ballots sent by a Lab link, after the # so they stay in the browser. Several seats make one
  // report each, because Bloc STAR repeats the same count without the winners so far.
  //   rows=520.052.205  choice=Chocolate&choice=Vanilla&choice=Mint  draw=2.1.0  seats=2  title=…
  function fromLab(params) {
    const names = params.getAll("choice"), seats = Number(params.get("seats") ?? 1), draw = params.get("draw");
    requireValue(/^[0-5]+(\.[0-5]+)*$/.test(params.get("rows") ?? ""),"The link has no complete ballots.");
    const rows = params.get("rows").split(".").map(row => [...row].map(Number));
    requireValue(rows.every(row => row.length===names.length),"The ballots and the choices in the link don’t match.");
    requireValue(Number.isInteger(seats) && seats>=1 && (seats===1 || seats<names.length),"Check the number of winners in the link.");
    const places = draw===null ? names.map((_,i) => i) : draw.split(".").map(Number);
    requireValue(places.length===names.length && unique(places) && places.every(i => i in names),"Check the draw order in the link.");
    const checked = validate(csv([names,...rows]),"scores"), title = (params.get("title") ?? "").trim().slice(0,120) || "Ballots from the Lab";
    const reports = [], won = [];
    for (let seat=1; seat<=seats; seat++) {
      const left = checked.names.map((_,i) => i).filter(i => !won.includes(checked.names[i]));
      const c = preview({...checked,names:left.map(i => checked.names[i]),rows:checked.rows.map(row => left.map(i => row[i]))},
        {order:places.map(i => checked.names[i]).filter(name => !won.includes(name)),drawn:draw!==null});
      reports.push({...c,id:"lab"+(seats>1 ? "-seat-"+seat : ""),lab:true,seat:seats>1 ? seat : null,seats,field:checked.names,without:[...won],
        short:title+(seats>1 ? " · Seat "+seat : ""),title:title+(seats>1 ? " · Seat "+seat+" of "+seats : ""),source:"STAR Voting Lab",
        why:seats===1 ? "" : seat===1 ? "Every ballot counts in full for each seat." : "The same ballots, without "+won.join(" and ")+".",
        status:{kind:"example",text:"Practice ballots from the Lab"}});
      won.push(c.result.result.winners[0]);
    }
    return reports;
  }

  const scores = c => c.originalRows || c.groups.flatMap(([n,row]) => Array.from({length:n},() => row.map(Number)));
  // Conversion runs independently of winner selection, including on valid ties.
  function convert(checked,kind) {
    const {names,rows,note,format}=checked;
    if (kind==="ranks" || kind==="notes") {
      const result=rankExport({names,originalRows:rows,title:format,why:note,status:{text:"Practice · derived from validated rows"}});
      return kind==="ranks" ? ["ranks.csv",csv([names,...result.ranks])] : ["conversion.txt",result.report];
    }
    requireValue(kind==="yaml" || kind==="scores","Select a ballot format.");
    const yaml=kind==="yaml";
    if (yaml) requireValue(names.every(n => !/[#,"\\]/.test(n) && n===n.trim()),
      "Some names contain separators or quotes. Use score CSV to keep the names intact.");
    const output=yaml ? "# "+format+". "+note+"\nvoting_method: STAR\nnum_winners: 1\nballots: |-\n"+
      [names,...rows].map(r=>"  "+r.join(",")).join("\n")+"\n" : csv([names,...rows]);
    const parsed=validate(output,yaml ? "yaml" : "scores");
    requireValue(JSON.stringify(parsed.names)===JSON.stringify(names) && JSON.stringify(parsed.rows)===JSON.stringify(rows),
      "The conversion changed a name or mark. No file created.");
    return [yaml ? "election.yaml" : "scores.csv", output];
  }
  const dense = row => {
    const levels = [...new Set(row)].sort((a,b) => b-a);
    return row.map(n => levels.indexOf(n)+1);
  };
  function rankExport(c) {
    const rows = scores(c);
    requireValue(rows.every(row => row.every(Number.isInteger)), "Rank export needs explicit scores, including zeros. Review missing marks first.");
    const ranks = rows.map(dense);
    const tied = ranks.filter(row => !unique(row)).length;
    const shared = ranks.filter(row => row.filter(n => n===1).length>1).length;
    const report = ["Derived ranks · " + c.title, c.status.text, c.why,
      "Columns in order · " + c.names.join(", "), rows.length + " counted rows in, " + ranks.length + " rank rows out.",
      "Highest score = rank 1. Equal scores share a rank. The next distinct score gets the next integer.",
      "Zero is ranked. Unresolved blanks block conversion. No alphabetical or random tiebreak.",
      tied + " rows with equal scores, including " + shared + " with shared favorites.",
      "Gaps between star ratings are lost. This is not a strict ranking or a new vote."].join("\n");
    return {ranks,report};
  }
  function comparisons(c) {
    const rows = scores(c), names = c.names;
    const top = counts => names.filter((_,i) => counts[i] === Math.max(...counts)).join(" / ");
    const byName = new Map(c.result.rounds.scoring.map(s => [s.candidate,s.value]));
    const items = [["Score Voting",top(names.map(n => byName.get(n))),"Most total stars. No runoff."]];
    if (rows.some(row => row.some(x => !Number.isInteger(x)))) {
      return [...items,["Other projections","Withheld","Resolve missing marks before deriving preferences."]];
    }
    for (const cutoff of [3,4,5]) {
      const counts = names.map((_,i) => rows.filter(row => row[i]>=cutoff).length);
      items.push(["Approval at "+cutoff+"+",top(counts),"Assume at least "+cutoff+" stars means approval. Counts in column order · "+counts.join(", ")+"."]);
    }
    const active = names.map((_,i) => i);
    let result,reason;
    while (active.length) {
      const counts = names.map(() => 0);
      let ambiguous = 0;
      for (const row of rows) {
        const best = Math.max(...active.map(i => row[i]));
        const first = active.filter(i => row[i] === best);
        if (first.length!==1) ambiguous++;
        else counts[first[0]]++;
      }
      if (ambiguous) {
        result = "Withheld";
        reason = "Shared highest remaining score on "+ambiguous+" ballot(s). No order assumed.";
      } else if (active.length===names.length) {
        items.push(["Plurality",top(counts),"One vote per sole favorite · "+counts.join(", ")+"."]);
      }
      if (ambiguous) {
        if (active.length===names.length) items.push(["Plurality",result,reason]);
        break;
      }
      const winner = active.find(i => counts[i]>rows.length/2);
      if (winner !== undefined) {
        result=names[winner]; reason="Majority after "+(names.length-active.length)+" elimination(s)."; break;
      }
      const least = Math.min(...active.map(i => counts[i]));
      const last = active.filter(i => counts[i]===least);
      if (last.length!==1) { result="Withheld"; reason="Tie for elimination. No draw assumed."; break; }
      active.splice(active.indexOf(last[0]),1);
    }
    return [...items,["RCV-IRV",result,reason+" Rank all scores, including zero."]];
  }

  function summary(A) {
    const c = A.c, r = A.r;
    requireValue(A.totalsOk && A.runoffOk && c.groups.reduce((n,[k]) => n+k,0)===A.cast,
      "The score or runoff check failed. Review the ballot source.");
    const candidates = A.order.map(n => {
      const d = A.dist[n], buckets = [0,1,2,3,4,5].map(i => d[i]);
      const at = i => {
        let seen=d.blank;
        return buckets.findIndex(count => (seen+=count)>i);
      };
      const median=(at(Math.floor((A.cast-1)/2))+at(Math.floor(A.cast/2)))/2;
      return {candidate:n,stars:A.totals[n],mean:+(A.totals[n]/A.cast).toFixed(3),median,
        ...Object.fromEntries(buckets.map((k,i) => ["stars_"+i,k])),blank:d.blank,
        finalist:A.fins.includes(n),runoff_votes:A.pref[n] ?? null};
    });
    const pairs = A.names.flatMap((a,i) => A.names.slice(i+1).map(b => {
      const x = A.pw[a][b];
      requireValue(x.for+x.against+x.equal_support===A.cast, "Pairwise total mismatch. Check the source.");
      return {first:a,second:b,prefer_first:x.for,prefer_second:x.against,equal_support:x.equal_support,margin:x.for-x.against};
    }));
    const methods=comparisons(c).map(([method,leaders,assumption]) => ({method,leaders,assumption}));
    return {report_version:"1.0", title:c.title, status:A.status, source:c.source || c.why,
      origin:c.local ? "Browser practice preview" : r.engine, note:c.why,
      winner:A.winner, received:c.received ?? A.cast, excluded:c.excluded ?? 0, counted:A.cast,
      columns:A.names, candidates,runoff:A.run,tiebreaks:r.tiebreaks, pairs, comparisons:methods};
  }

  // Fixed field names and list elements. No user strings in element names.
  function xml(name,value) {
    const escape = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
    if (value===null) return "<"+name+' null="true"/>';
    const children=Array.isArray(value) ? value.map(x => xml("item",x)).join("") :
      typeof value==="object" ? Object.entries(value).map(([k,v]) => xml(k,v)).join("") : escape(value);
    return "<"+name+">"+children+"</"+name+">";
  }

  function download(A,kind) {
    const c = A.c, info=summary(A);
    if (kind==="engine") {
      requireValue(!c.local, "Only built-in cases have a Library engine result.");
      return ["engine.json",JSON.stringify(A.r,null,2)];
    }
    if (kind==="json") return ["summary.json",JSON.stringify(info,null,2)];
    if (kind==="yaml") return ["summary.yaml",StarFiles.stringify(info,{aliasDuplicateObjects:false})];
    if (kind==="xml") return ["summary.xml",'<?xml version="1.0" encoding="UTF-8"?>\n'+xml("star_report",info)];
    if (kind==="ranks" || kind==="notes") {
      const {ranks,report} = rankExport(c);
      return kind==="ranks" ? ["ranks.csv",csv([A.names,...ranks])] : ["conversion.txt",report];
    }
    if (kind==="scores") {
      const rows=scores(c);
      requireValue(rows.every(r => r.every(Number.isInteger)), "Blank marks present. Use the source file to preserve the marks.");
      return ["scores.csv",csv([A.names,...rows])];
    }
    const data=info[kind];
    requireValue(["pairs","candidates","comparisons"].includes(kind),"Choose a report format.");
    return [kind+".csv",csv([Object.keys(data[0]),...data.map(r => Object.values(r).map(x => x ?? ""))])];
  }
  return {validate,formats,preview,fromLab,summary,rankExport,download,convert};
})();
