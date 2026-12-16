"""Check synthetic Approval Lab examples against their sources and the Library counter."""

import itertools
import json
from pathlib import Path
import shutil
import subprocess

import pytest
import yaml

from starvote_larry_hastings import approval_tally

LAB = Path(__file__).resolve().parents[2] / "04_Approval/02_Examples/voting_lab"
pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="Lab checks need Node.js")


def javascript(script):
    result = subprocess.run(
        ["node", "--input-type=module", "-e", "import {lessons} from './scenarios.mjs';" + script],
        cwd=LAB, capture_output=True, text=True, check=True,
    )
    return json.loads(result.stdout)


@pytest.fixture(scope="module")
def lessons():
    return javascript("console.log(JSON.stringify(lessons))")


def test_lesson_sources(lessons):
    for lesson in lessons.values():
        if not lesson["rows"]:
            assert "source" not in lesson and "lot" not in lesson
            continue
        stem = LAB.parent / lesson["source"]
        case = yaml.safe_load(stem.with_suffix(".yaml").read_text(encoding="utf8"))
        assert case["voting_method"] == "Approval" and case["num_winners"] == 1
        header, *lines = case["ballots"].splitlines()
        assert header.split(",") == lesson["names"]
        rows = []
        for line in lines:
            n, _, marks = line.split("#")[0].strip().rpartition(":")
            rows.extend([list(map(int, marks.split(",")))] * int(n or 1))
        assert rows == lesson["rows"]
        assert case["bv_election_id"] == lesson["bv"]
        index = lesson.get("race", 1) - 1
        # Several of the examples share a single multi-race export.
        files = list(stem.parent.glob("*" + lesson["bv"] + "*_bv_export.json"))
        if not files:
            files = [stem.parent / ("ex13_draw_the_line_bv_export.json"
                                    if stem.name.startswith("ex13_") else stem.name + "_bv_export.json")]
        assert len(files) == 1
        export = json.loads(files[0].read_text(encoding="utf8"))
        race = export["Election"]["races"][index]
        assert race["voting_method"] == "Approval"
        names = {c["candidate_id"]: c["candidate_name"] for c in race["candidates"]}
        assert lesson["lot"] == [names[k] for k in export["Results"][index]["perm"]]
        ballots = [dict(zip(lesson["names"], row)) for row in rows]
        assert approval_tally(lesson["names"], ballots, priority=lesson["lot"])["winners"] == case["expected_winners"]


def test_counts(lessons):
    answers = javascript("""
      import {count,transcript} from './count.mjs';
      import assert from 'node:assert/strict';
      const answers = {};
      for (const [key,item] of Object.entries(lessons)) {
        const all = Array.from({length:8},(_,i)=>[i>>2,(i>>1)&1,i&1]);
        const rows = [item.rows,[],...all.map(row=>[row]),...all.flatMap(a=>all.flatMap(b=>all.map(c=>[a,b,c])))];
        assert.throws(()=>count(item,[[0,5,0]]),RangeError);
        assert.throws(()=>count(item,[[1,0]]),RangeError);
        answers[key] = rows.map(ballots=>{
          const result = count(item,ballots);
          const text = transcript(item.title,item.names,ballots,result,true);
          assert.ok(text.includes(result.result));
          assert.doesNotMatch(text,/NaN|undefined|Infinity/);
          if (!ballots.length) assert.ok(text.includes('Unavailable') && !result.winner);
          return result;
        });
      }
      console.log(JSON.stringify(answers));
    """)
    all_marks = list(itertools.product(range(2), repeat=3))
    for key, item in lessons.items():
        names = item["names"]
        inputs = [item["rows"], [], *[[a] for a in all_marks], *itertools.product(all_marks, repeat=3)]
        assert len(inputs) == len(answers[key])
        for rows, report in zip(inputs, answers[key]):
            ballots = [dict(zip(names, row)) for row in rows]
            tally = approval_tally(names, ballots, priority=item.get("lot"))
            assert report["totals"] == [tally["counts"][name] for name in names]
            assert report["marks"] == sum(map(sum, rows))
            assert report["blank"] == tally["abstentions"]
            if rows:
                assert report["winner"] == tally["winners"][0]
                assert bool(report["tie"]) == (report["totals"].count(max(report["totals"])) > 1)


def test_panel_lessons_use_the_same_nine_opinions(lessons):
    source = LAB.parents[2] / "01_STAR/05_Practice/cases/ex13_opinions.yaml"
    lines = yaml.safe_load(source.read_text(encoding="utf8"))["ballots"].splitlines()
    assert lines[0] == "Ash,Beck,Cora"
    for lesson, threshold in (("broad", 3), ("strict", 4), ("favorites", 5)):
        assert lessons[lesson]["rows"] == [
            [int(int(value) >= threshold) for value in line.split("#")[0].split(",")]
            for line in lines[1:]
        ]
