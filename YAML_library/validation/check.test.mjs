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
  for (const file of fixtures(folder)) test("admit Lab example "+file,()=>{
    const source=read(folder+"/"+file);
    const data=parse(source,file,"lab");
    assert.ok(data.rows.length);
    assert.deepEqual(bundled(source,file,"lab"),data);
    if (data.draw) assert.throws(()=>parse(source,file,"room"),/draw/);
    else assert.deepEqual(parse(source,file,"room"),data);
  });
}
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
