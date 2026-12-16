"""The choose-one Lab uses the Library's synthetic one-mark ballots."""

import itertools
import json
from pathlib import Path
import shutil
import subprocess

import pytest
import yaml

from starvote_larry_hastings import plurality_single_tally

LAB = Path(__file__).resolve().parents[2] / "06_Other/Plurality/voting_lab"
pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="Lab checks need Node.js")


def javascript(script):
    result = subprocess.run(
        ["node", "--input-type=module", "-e", "import {lessons} from './scenarios.mjs';" + script],
        cwd=LAB, capture_output=True, text=True, check=True,
    )
    return json.loads(result.stdout)


def unpack(case):
    header, *lines = case["ballots"].splitlines()
    rows = []
    for line in lines:
        n, _, marks = line.split("#")[0].strip().rpartition(":")
        rows.extend([list(map(int, marks.split(",")))] * int(n or 1))
    return [name.removesuffix(" Chocolate") for name in header.split(",")], rows


def test_lesson_sources_and_first_choices():
    for key, lesson in javascript("console.log(JSON.stringify(lessons))").items():
        if not lesson["rows"]:
            assert key == "empty" and "source" not in lesson
            continue
        stem = LAB.parent / lesson["source"]
        case = yaml.safe_load(stem.with_suffix(".yaml").read_text(encoding="utf8"))
        assert case["voting_method"] == "Plurality" and case["num_winners"] == 1
        assert unpack(case) == (lesson["names"], lesson["rows"])
        assert case["bv_election_id"] == lesson["bv"]
        assert plurality_single_tally(case["ballots"], case.get("lot_numbers"))["winner"] == case["expected_winners"][0]
        if "pair" not in lesson:
            assert lesson["lot"] == case["lot_numbers"]
            continue
        # For the two comparisons, verify the separate ratings have those
        # same unique favorites. A choose-one ballot cannot supply the scores.
        other = stem.name.replace("08a_", "08b_").replace("plurality", "star")
        star = yaml.safe_load(stem.with_name(other + ".yaml").read_text(encoding="utf8"))
        names, ratings = unpack(star)
        assert names == lesson["names"] and star["bv_election_id"] == lesson["bv"]
        assert [[int(n == max(row)) for n in row] for row in ratings] == lesson["rows"]
        export, = stem.parent.glob("*" + lesson["bv"] + "*_bv_export.json")
        data = json.loads(export.read_text(encoding="utf8"))
        i = lesson["race"] - 1
        race = data["Election"]["races"][i]
        assert race["voting_method"] == "Plurality"
        labels = {c["candidate_id"]: c["candidate_name"].removesuffix(" Chocolate") for c in race["candidates"]}
        assert [labels[k] for k in data["Results"][i]["perm"]] == lesson["lot"]


def test_counts_and_experiments():
    data = javascript("""
      import {count,transcript} from './count.mjs';
      import assert from 'node:assert/strict';
      const data = {};
      for (const [key,item] of Object.entries(lessons)) {
        const all = Array.from({length:8},(_,i)=>[i>>2,(i>>1)&1,i&1]);
        assert.throws(()=>count(item,[[0,2,0]]),RangeError);
        assert.throws(()=>count(item,[[1,0]]),RangeError);
        const changed = structuredClone(item.append ?? item.rows);
        for (const [i,j] of item.changes ?? []) changed[i] = item.names.map((_,k)=>Number(k===j));
        const tables = [item.rows,changed,[],...all.flatMap(a=>all.flatMap(b=>all.map(c=>[a,b,c])))];
        const results = tables.map(rows=>{
          const r = count(item,rows);
          const text = transcript(item.title,item.names,rows,r,true);
          assert.ok(text.includes(r.result));
          assert.doesNotMatch(text,/NaN|undefined|Infinity/);
          if (!rows.length) assert.ok(!r.winner && !r.tie.length);
          return r;
        });
        data[key] = {item,changed,results};
      }
      console.log(JSON.stringify(data));
    """)
    all_marks = list(itertools.product(range(2), repeat=3))
    expected = {"chocolate": [4, 0, 3], "pets": [7, 6, 9], "lunch": [2, 3, 0], "empty": [2, 1, 1]}
    for key, entry in data.items():
        item = entry["item"]
        names = item["names"]
        assert entry["results"][1]["totals"] == expected[key]
        tables = [item["rows"], entry["changed"], [], *itertools.product(all_marks, repeat=3)]
        assert len(tables) == len(entry["results"])
        for rows, report in zip(tables, entry["results"]):
            if not rows:
                assert report["marks"] == 0
                continue
            csv = "\n".join([",".join(names), *[",".join(map(str, row)) for row in rows]])
            tally = plurality_single_tally(csv, item.get("lot"))
            assert report["totals"] == [tally["votes"][name] for name in names]
            assert report["blank"] == len(tally["blanks"])
            assert report["over"] == len(tally["overvotes"])
            assert report["marks"] == len(rows) - report["blank"] - report["over"]
            assert report["winner"] == tally["winner"]
            assert bool(report["tie"]) == (len(tally["tied_at_top"]) > 1)
