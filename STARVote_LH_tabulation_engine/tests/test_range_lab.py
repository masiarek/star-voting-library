"""Recount the Range Lab examples, including edits, on their own scales."""
import json
from pathlib import Path
import shutil
import subprocess
import sys

import pytest
import yaml

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / '06_Other/Range/voting_lab'
sys.path.insert(0, str(LAB.parent / 'Range_tabulation_engine'))
import range_tabulation as engine  # noqa: E402

pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="Lab checks need Node.js")


def test_range_lessons():
    script = """
      import {lessons} from './scenarios.mjs';
      import {count,transcript} from './count.mjs';
      import assert from 'node:assert/strict';
      const data = {};
      for (const [key,item] of Object.entries(lessons)) {
        const changed = structuredClone(item.replace ?? item.rows);
        if (item.append) changed.push(item.append);
        for (const [i,j,v] of item.change ?? []) changed[i][j] = v;
        const invalid = item.names.map(()=>0);
        assert.throws(()=>count(item,[invalid.slice(1)]),RangeError);
        for (const v of [-1,1.5,item.max+1]) {
          invalid[0] = v;
          assert.throws(()=>count(item,[invalid]),RangeError);
        }
        const results = [item.rows,changed,[item.names.map(()=>0)]].map(rows=>{
          const r = count(item,rows);
          const text = transcript(item.title,item,rows,r,true);
          assert.doesNotMatch(text,/Infinity|NaN|undefined/);
          assert.ok(text.includes('0 to '+item.max) && text.includes(rows.length?r.result:r.note));
          return {rows,r};
        });
        data[key] = {item,results};
      }
      console.log(JSON.stringify(data));
    """
    result = subprocess.run(["node", "--input-type=module", "-e", script], cwd=LAB,
                            capture_output=True, text=True, check=True)
    lessons = json.loads(result.stdout)
    pair = {"lunch": "bv2300_qdpg77_lab_lunch", "dessert": "bv2301_w4jf67_lab_dessert"}
    for key, case in lessons.items():
        item = case["item"]
        names = item["names"]
        if key != "empty":
            stem = (ROOT / "01_STAR/02_Examples/voting_lab/cases" / pair[key] if key in pair
                    else LAB.parent / item["source"])
            source = yaml.safe_load(stem.with_suffix(".yaml").read_text(encoding="utf8"))
            labels, weighted = engine.parse_score_ballots(source["ballots"])
            assert labels == names
            assert [[marks[n] for n in names] for weight, marks in weighted for _ in range(weight)] == item["rows"]
            assert max(map(max, item["rows"])) == item["max"]
            if key not in pair:
                assert [names[case["results"][0]["r"]["winner"]]] == source["expected_winners"]
        for result in case["results"]:
            r = result["r"]
            if not result["rows"]:
                assert "winner" not in r
                continue
            ballots = [(1, dict(zip(names,row))) for row in result["rows"]]
            winner, totals, _, pv = engine.tabulate(names, ballots)
            assert r["totals"] == [totals[n] for n in names]
            assert names[r["winner"]] == winner
            if engine._PV:
                assert pv == winner
    assert lessons["lunch"]["results"][0]["r"]["totals"] == lessons["dessert"]["results"][0]["r"]["totals"] == [10,11,0]
    assert lessons["sullivan"]["results"][0]["r"]["totals"] == [61,47,70,58]
    assert lessons["trees"]["results"][1]["r"]["totals"] == [19,26,25]
