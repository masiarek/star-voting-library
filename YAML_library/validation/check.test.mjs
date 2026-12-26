import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync, readdirSync} from "node:fs";
import {parsePractice as parse,readPractice} from "./practice-file.mjs";
import {parsePractice as bundled} from "./dist/practice-file.mjs";

const read = path => readFileSync(path, "utf8");
const fixtures = path => readdirSync(path).filter(f=>f.endsWith(".yaml"));
const cases = "../../01_STAR/02_Examples/voting_lab/cases";
const negatives = fixtures("../2_negative");
const examples = fixtures(cases);
// Practice files hold two to five choices. A bigger Lab example gets a clear message instead.
const tooBig = new Set(["bv2378_8wbwxg_lab_six_flavors.yaml","bv2379_2j69cf_lab_ice_cream_party.yaml"]);
const sample = read(cases+"/bv2298_xwr4m3_lab_snacks.yaml");
test("fixture discovery",()=>{
  assert.ok(negatives.length>=36);
  assert.ok(examples.length>=9);
});
for (const file of negatives) {
  test("reject "+file,()=>{
    const text=read("../2_negative/"+file);
    for(const target of ["room","lab"]) {
      for (const fn of [parse,bundled]) assert.throws(()=>fn(text,file,target), e=>e.constructor===Error && !!e.message);
    }
  });
}
for (const folder of [cases,"../1_positive"]) {
  for (const file of fixtures(folder).filter(file=>!tooBig.has(file))) test("admit Lab example "+file,()=>{
    const source=read(folder+"/"+file);
    const data=parse(source,file,"lab");
    assert.ok(data.rows.length);
    assert.deepEqual(bundled(source,file,"lab"),data);
    if (data.draw) assert.throws(()=>parse(source,file,"room"),/draw/);
    else assert.deepEqual(parse(source,file,"room"),data);
  });
}
for (const file of tooBig) test("reject too many choices in "+file,()=>{
  const source=read(cases+"/"+file);
  for (const target of ["lab","room"]) for (const fn of [parse,bundled]) assert.throws(()=>fn(source,file,target),/2–5 choice names/);
});
test("BV11 uses the three equal ballots and ignores the issue link and expected winner",()=>{
  const file="01_STAR/04_Real_Elections/abstain_bugs/cases/bv11_6xhfp8_full_equal_support.yaml";
  const example=read("../../"+file);
  const expected={choices:["Ann","Bob"],rows:[[5,5],[5,5],[5,5]],draw:undefined};
  const altered=example.replace(/^bv_github_issue:.*$/m,"bv_github_issue: https://example.invalid/")
    .replace(/expected_winners:\s*- Ann/,"expected_winners: [Bob]");
  assert.ok(altered.includes("example.invalid") && altered.includes("[Bob]"));
  for (const target of ["lab","room"]) {
    for (const fn of [parse,bundled]) {
      assert.deepEqual(fn(example,file,target),expected);
      assert.deepEqual(fn(altered,file,target),expected);
      assert.throws(()=>fn(example+"\nunknown_rule: yes\n",file,target),/unsupported field/);
    }
  }
});
test("single winner synonyms, declarations and boundaries",()=>{
  for(const name of ["STAR","Star Voting","Single Winner STAR","Single-Winner STAR Voting","single_winner_star_voting"]) {
    const s=sample.replace("voting_method: STAR","voting_method: "+name);
    assert.deepEqual(parse(s,"snacks.yml","lab"),parse(sample,"snacks.yaml","lab"));
  }
  for (const name of ["Bloc STAR","STAR PR","STARR","RR","Approval",""]) {
    assert.throws(()=>parse(sample.replace("voting_method: STAR","voting_method: "+name),"x.yaml","lab"),/voting_method/);
  }
  assert.throws(()=>parse("A,B\n5,4\n0,","sample.csv","lab"),/row 2, column 2/);
  const csv="A,B\n"+"0,0\n".repeat(100);
  assert.equal(parse(csv,"x.csv","lab").rows.length,100);
  assert.throws(()=>parse(csv+"1,0","x.csv","lab"),/100/);
  assert.throws(()=>parse(csv,"x.csv","room"),/50/);
});
test("the Room keeps different marks distinct, the Lab takes explicit scores",()=>{
  const s="voting_method: STAR\nnum_winners: 1\nballots: |-\n  A,B,C\n  0,-,&\n  ~,~,~";
  assert.deepEqual(parse(s,"test.yml","room").rows,[[0,"BLANK","ABSTAIN"],Array(3).fill("RACE_ABSTAIN")]);
  assert.throws(()=>parse(s,"test.yml","lab"),/Room/);
  assert.throws(()=>parse(s.replace("~,~,~","~,0,~"),"test.yml","room"),/every column/);
  for(const row of ["-,-,&","0,?,1","%,%,%","0,1,","0,1,6"])
    assert.throws(()=>parse(s.replace("~,~,~",row),"test.yml","room"));
});
test("local files reject bad encodings and oversized input before parsing",async()=>{
  await assert.rejects(readPractice(new File([new Uint8Array([255])],"x.csv"),"room"),/UTF-8/);
  await assert.rejects(readPractice(new File(["a".repeat(32769)],"x.csv"),"lab"),/32 KB/);
});

// The reporting page is standalone. Exercise its actual parser, the published
// examples and format boundaries, including the whole negative YAML corpus.
import vm from "node:vm";
const reports = "../../01_STAR/01_Learn/reporting/";
const sampleFile = name => read(reports+"samples/"+name);
const context = vm.createContext({TextEncoder,TextDecoder});
const reporter = vm.runInContext(read(reports+"report-parser.js")+"\n"+read(reports+"report_tools.js")+"\nReportTools",context);
const {validate,preview,rankExport} = reporter;
test("published parser matches the pinned build",()=>{
  assert.equal(read(reports+"report-parser.js")===read("dist/report-parser.js"),true);
});
test("negative YAML cases are also refused by reporting",()=>{
  for (const name of negatives) assert.throws(()=>validate(read("../2_negative/"+name),"yaml"),name);
});
test("BV2187 source, Library text, Lab live text and CSV agree",()=>{
  const id="bv2187_qrw6wb_ann-bob-cal";
  const folder="../../01_STAR/02_Examples/cases/";
  const csv=sampleFile("ann-bob-cal.csv");
  for (const [type,s] of [["scores",csv],["yaml",read(folder+id+".yaml")],
    ["library",read(folder+"cases_tabulated/"+id+"_tabulated.txt")],
    ["lab","[Single Winner STAR Voting]\nExample\nTabulating 3 ballots.\n"+csv+"\n[Scoring round]\n"]]) {
    const c=preview(validate(s,type));
    assert.equal(c.result.result.winners[0],"Bob");
    assert.equal(c.result.rounds.runoff.decided_voters,3);
    assert.equal(c.result.pairwise.prefer.Bob.Ann.for,2);
    assert.equal(rankExport(c).ranks[1].join(","),"2,1,3");
  }
});
test("reject a wrong declaration, an ambiguous mark, a bad header and out-of-bounds input",()=>{
  assert.throws(()=>validate("A,B\n1,0","scores","wrong.yaml"),/extension/);
  assert.throws(()=>validate("A,B\n1,0","lab"),/Lab/);
  assert.throws(()=>validate("A,B\n1,0","library"),/Library/);
  assert.throws(()=>validate(sampleFile("invalid-score.csv"),"scores"),/row 2, column 2/);
  assert.throws(()=>validate(sampleFile("missing-score.csv"),"scores"),/row 1, column 2/);
  assert.throws(()=>validate("A,a\n2,5","scores"),/different name/);
  assert.throws(()=>validate("A,B\n2,5.5","scores"),/column 2/);
  assert.throws(()=>validate("A,B\n2,5,1","scores"),/row 1/);
  assert.throws(()=>validate("A,B\n"+"1,0\n".repeat(1001),"scores"),/1000/);
  assert.throws(()=>validate("A,B\n"+"1,0\n".repeat(9000),"scores"),/32/);
});
test("blank score cells stop the import unless the reader counts them as zero",()=>{
  const zero={blanks:"zero"};
  for (const mark of [""," ","-"]) {
    const s="Ann,Bob,Cal\n5,"+mark+",0\n3,5,2\n5,4,1\n";
    assert.throws(()=>validate(s,"scores"),/row 1, column 2.*Count as 0 stars/);
    const c=validate(s,"scores","",zero);
    assert.equal(c.rows.map(r=>r.join(",")).join(" "),"5,0,0 3,5,2 5,4,1");
    assert.match(c.note,/^1 blank cell counted as 0 stars\.$/);
    assert.match(preview(c).why,/1 blank cell counted/);
    assert.match(reporter.convert(c,"notes")[1],/1 blank cell counted/);
    assert.equal(validate(reporter.convert(c,"yaml")[1],"yaml").rows[0].join(","),"5,0,0");
  }
  const c=validate("A,B\n,\n5,\n-,3\n","scores","",zero);
  assert.deepEqual([c.received,c.excluded,c.rows.length],[3,1,2]);
  assert.match(c.note,/2 blank cells counted as 0 stars\. 1 completely blank ballot set aside\./);
  assert.throws(()=>validate("A,B\n,\n-,-","scores","",zero),/Every ballot is blank/);
  // Row numbers match the source even after a blank ballot. Width still counts.
  assert.throws(()=>validate("A,B\n,\n5,9","scores","",zero),/row 2, column 2/);
  assert.throws(()=>validate("A,B,C\n5,4","scores","",zero),/row 1 needs one score/);
  // The choice applies to score tables only.
  assert.throws(()=>validate("A,B\n1,","ranks","",zero),/Rank row 1/);
});
test("score tables pasted from a spreadsheet use tabs or semicolons, never spaces",()=>{
  for (const mark of ["\t",";",", "]) {
    const c=validate(["Ann Lee,Bob,Cal","5,4,0","3,5,2","0,3,5"].join("\n").replaceAll(",",mark)+"\n\n","scores");
    assert.equal(c.names[0],"Ann Lee");
    assert.equal(preview(c).result.result.winners[0],"Bob");
  }
  assert.match(validate("A\tB\n5\t\n1\t2","scores","",{blanks:"zero"}).note,/tabs\. 1 blank cell/);
  assert.throws(()=>validate("Ann Bob\n5 4","scores"),/A space does not separate cells/);
  assert.throws(()=>validate("ballot_id\tA\tB\nx\t1\t2","scores"),/BetterVoting/);
});
test("real BetterVoting exports with blank scores match the published totals and winner",()=>{
  const exports=[
    "01_STAR/01_Learn/reporting/cases/bv2284_8q3xcg_weak_mandate",
    "01_STAR/02_Examples/cases/bv2373_b7m6kv_three_flavors",
    "01_STAR/03_Criteria/none_of_the_above/cases/bv215_26khr3_nota_wins",
    "01_STAR/04_Real_Elections/pet_real_bv_election/cases/flat_scores_abstention_c3_b8",
    "01_STAR/04_Real_Elections/pet_real_bv_election/cases/small_abstention_c2_b5",
    "01_STAR/04_Real_Elections/pet_real_bv_election/cases/bv2283_hb4qvv_all_equal_recheck",
    "01_STAR/04_Real_Elections/pet_real_bv_election/cases/best_pet_c7_b461",
  ];
  for (const name of exports) {
    const text=read("../../"+name+"_bv_export.json"), archive=JSON.parse(text);
    const result=[archive.Results].flat()[0], stats=result.summaryData;
    const nulls=archive.Ballots.flatMap(b=>b.votes[0].scores).filter(s=>s.score===null).length;
    assert(nulls>0,name);
    const data=validate(text,"bv"), c=preview(data);
    assert.equal(data.rows.length,stats.nTallyVotes,name);
    assert.equal(data.excluded,stats.nAbstentions,name);
    assert.match(data.note,new RegExp("\\b"+nulls+" blank scores? counted as 0"),name);
    assert.equal(c.result.result.winners[0],result.elected[0].name,name);
    for (const {candidate,value} of c.result.rounds.scoring)
      assert.equal(value,stats.candidates.find(x=>x.name===candidate).score,name+" "+candidate);
  }
  const b=validate("ballot_id,voter_group,A,B\nx,,5,\ny,,,\nz,,2,4","bvcsv");
  assert.deepEqual([b.received,b.excluded,b.rows.length],[3,1,2]);
  assert.match(b.note,/3 blank scores counted as 0/);
});
test("a larger score scale is refused with its reason",()=>{
  for (const mark of ["6","9","10"]) assert.throws(()=>validate("A,B\n5,4\n"+mark+",0","scores"),/row 2, column 1.*0 to 5.*Score Voting file/);
});
test("BetterVoting uses IDs, discards private metadata and reports excluded flat rows",()=>{
  const raw=JSON.parse(read(cases+"/bv2371_9wrtc2_lab_your_turn_bv_export.json"));
  raw.Ballots[0].votes[0].scores.reverse();
  const c=preview(validate(JSON.stringify(raw),"bv"));
  assert.equal(c.result.result.winners[0],"Strawberry");
  assert.equal(c.result.rounds.runoff.equal_support,1);
  assert(!JSON.stringify(c).includes(raw.Ballots[0].ballot_id));
  raw.Ballots[0].votes[0].scores[0].candidate_id="bad";
  assert.throws(()=>validate(JSON.stringify(raw),"bv"),/ID/);
  raw.Election.races.push({});
  assert.throws(()=>validate(JSON.stringify(raw),"bv"),/one race/);
  const b=validate(sampleFile("practice-bv.csv"),"bvcsv");
  assert.equal(b.excluded,1);assert.equal(b.rows.length,1);
  assert.throws(()=>validate(sampleFile("practice-bv.csv"),"scores"),/BetterVoting/);
});
test("ties stop a decision, ranks preserve shared places and modeling is explicit",()=>{
  assert.match(preview(validate("A,B,C\n5,4,4","scores")).stop,/cutoff/);
  assert.match(preview(validate(sampleFile("equal-support.csv"),"scores")).stop,/undefined/);
  assert.match(preview(validate("A,B\n5,0\n0,5","scores")).stop,/Runoff tied/);
  const c=preview(validate("A,B,C\n5,5,0\n4,3,0","scores"));
  assert.equal(rankExport(c).ranks[0].join(","),"1,1,2");
  assert.match(rankExport(c).report,/1 with shared/);
  const model=validate(sampleFile("ann-bob-cal-ranks.csv"),"ranks");
  assert.equal(model.rows[1].join(","),"3,5,0");
  assert.throws(()=>validate(sampleFile("skipped-rank.csv"),"ranks"),/consecutive/);
  const names=Array.from({length:20},(_,i)=>"Choice"+(i+1));
  const many=validate(names.join(",")+"\n"+names.map((_,i)=>i+1).join(","),"ranks");
  assert.match(many.note,/1 of 1 rows merged/);
  assert.equal(new Set(many.rows[0]).size,6);
});
test("accepted rows convert without a winner, invalid source and lossy names are blocked",()=>{
  for (const sample of ["ann-bob-cal.csv","equal-support.csv"]) {
    const checked=validate(sampleFile(sample),"scores");
    for (const type of ["scores","yaml"]) {
      const [file,body]=reporter.convert(checked,type);
      assert.deepEqual(validate(body,type,file).rows,checked.rows);
    }
    const [name,ranked]=reporter.convert(checked,"ranks");
    assert.throws(()=>validate(ranked,"scores",name),/rank export/);
  }
  assert.throws(()=>reporter.convert(validate('"A,B",C\n1,0',"scores"),"yaml"),/names/);
});
for (const [file,type,reason] of [
  ["two-races.csv","bvcsv",/one STAR race/],
  ["invalid-archive.json","bv",/Invalid JSON/],
  ["unknown-candidate.json","bv",/candidate ID/],
  ["incomplete-lab.txt","lab",/stated number/],
  ["totals-only.txt","library",/original YAML/],
]) test("refuse "+file+" before reporting or converting",()=>{
  assert.throws(()=>validate(sampleFile(file),type,file),reason);
});
