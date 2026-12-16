"""Cross-check the browser's editable practice counts on synthetic examples."""
import itertools
import json
from pathlib import Path
import shutil
import subprocess
import sys

import pytest
import yaml

import starvote_larry_hastings as lh

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / '05_Ranked_Robin/02_Examples/voting_lab'
sys.path.insert(0, str(ROOT / 'STARVote_LH_tabulation_engine/tools_adam/pref_voting_tabulation_engine'))
from pref_voting_tabulation import parse_election, ranked_profile  # noqa: E402

pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="Lab checks need Node.js")


def javascript(script):
    code = """
      import {lessons} from './scenarios.mjs';
      import {count,transcript,instantRunoff,comparison} from './count.mjs';
      import assert from 'node:assert/strict';
    """ + script
    result = subprocess.run(["node", "--input-type=module", "-e", code], cwd=LAB,
                            capture_output=True, text=True, check=True)
    return json.loads(result.stdout)


@pytest.fixture(scope="module")
def lessons():
    return javascript("""
      const data = {};
      for (const [key,item] of Object.entries(lessons)) {
        const trial = structuredClone(item.replace ?? item.rows);
        if (item.append) trial.push(item.append);
        for (const [i,j,v] of item.change ?? []) trial[i][j] = v;
        const results = [item.rows,trial].map(rows=>{
          const r = count(item,rows);
          const irv = instantRunoff(item.names,rows);
          const text = transcript(item.title,item,rows,r,true);
          assert.ok(text.includes(rows.length?r.result:r.note));
          assert.doesNotMatch(text,/undefined|Infinity|NaN/);
          return {rows,r,irv,lines:comparison(item.names,r,irv)};
        });
        data[key] = {item,results};
      }
      console.log(JSON.stringify(data));
    """)


def short(name):
    return name.removesuffix(" Chocolate")


def test_source_ballots_lh_and_bettervoting(lessons):
    for key, case in lessons.items():
        item = case["item"]
        start, trial = case["results"]
        names = item["names"]
        for result in (start, trial):
            ballots = [dict(zip(names, [len(names)+1-v if v else 0 for v in row])) for row in result["rows"]]
            winner = lh.copeland_winner(names, ballots, item.get("lot"))
            if not ballots:
                assert winner is None and "winner" not in result["r"]
                continue
            r = result["r"]
            assert names[r["winner"]] == winner
            matrix = lh.calculate_preference_matrix(names, ballots)
            for p in r["pairs"]:
                assert matrix[names[p["a"]]][names[p["b"]]] == (p["left"], p["right"], p["equal"])
        if key == "empty":
            continue
        stem = LAB.parent / item["source"]
        path = stem.with_suffix(".yaml")
        source = yaml.safe_load(path.read_text(encoding="utf8"))
        assert source["bv_election_id"] == item["bv"]
        _, _, ranks, _, _, method = parse_election(str(path))
        assert method == "RankedRobin"
        assert item["rows"] == [[next((i for i, level in enumerate(row, 1)
                                      if name in map(short, level)), 0) for name in names] for row in ranks]
        assert item.get("lot") == source.get("lot_numbers")
        frozen, = stem.parent.glob("*" + item["bv"] + "*_bv_export.json")
        data = json.loads(frozen.read_text(encoding="utf8"))
        race = data["Results"][item["race"]-1]
        assert race["votingMethod"] == "RankedRobin"
        r = start["r"]
        assert names[r["winner"]] == short(source["expected_winners"][0]) == short(race["elected"][0]["name"])
        candidates = race["summaryData"]["candidates"]
        ids = {short(c["name"]): c["id"] for c in candidates}
        for c in candidates:
            i = names.index(short(c["name"]))
            assert r["scores"][i] == c["copelandScore"]
            assert r["matrix"][i] == [c["votesPreferredOver"][ids[name]] for name in names]
        if key in ("nine", "eleven"):
            irv = stem.with_name(stem.name.replace("ranked_robin", "irv")+".yaml")
            assert parse_election(str(irv))[2] == ranks
            first = data["Results"][0]
            assert first["votingMethod"] == "IRV"
            assert names[start["irv"]["winner"]] == first["elected"][0]["name"]
            assert first["elected"][0]["name"] == yaml.safe_load(irv.read_text(encoding="utf8"))["expected_winners"][0]


def test_pref_voting_leader_sets(lessons):
    pytest.importorskip("pref_voting")
    from pref_voting.c1_methods import copeland
    for key, case in lessons.items():
        if key == "empty":
            continue
        item = case["item"]
        path = (LAB.parent / item["source"]).with_suffix(".yaml")
        candidates, ballots, *_ = parse_election(str(path))
        profile, keep = ranked_profile(candidates, ballots)
        assert {item["names"][i] for i in case["results"][0]["r"]["leaders"]} == {
            short(keep[i]) for i in copeland(profile)}


def test_rank_ties_draws_cycles_and_transfers(lessons):
    nine, eleven = (lessons[key]["results"] for key in ("nine", "eleven"))
    assert nine[0] == eleven[1] and nine[1] == eleven[0]
    assert [r["votes"] for r in nine[0]["irv"]["rounds"]] == [[2, 3, 4], [0, 5, 4]]
    assert [r["votes"] for r in eleven[0]["irv"]["rounds"]] == [[4, 3, 4], [4, 0, 7]]
    assert "Beth wins on" not in nine[0]["r"]["result"]
    assert lessons["fruit"]["results"][1]["r"]["result"] == "Orange wins on overall margins"
    assert "cycle" not in lessons["draws"]["results"][0]["r"]
    cycle, changed = lessons["cycle"]["results"]
    assert cycle["r"]["cycle"] and cycle["r"]["order"] == [0, 2, 1]
    assert changed["r"]["among"] == [0, -2, 2]
    assert javascript("""
      const item = lessons.fruit;
      for (const row of [[1,2], [1,2,-1], [0,2,4], [1,2,1.5]]) assert.throws(()=>count(item,[row]),RangeError);
      const irv = rows=>instantRunoff(item.names,rows);
      assert.match(irv([[1,1,2]]).note,/equal rank/);
      assert.match(irv([[1,0,0],[0,1,0]]).note,/Final tie/);
      assert.match(irv([[0,0,0]]).note,/No ballot/);
      const exhausted = irv([[1,0,0],[1,0,0],[1,0,0],[0,1,0],[0,1,0],[0,0,3]]);
      assert.equal(exhausted.rounds[1].exhausted,1);
      assert.equal(exhausted.winner,0);
      console.log(true);
    """)


def test_equal_and_omitted_rank_combinations():
    # Every two-ballot profile over three columns, including skipped ranks.
    data = javascript("""
      const item = lessons.fruit;
      const rows = Array.from({length:64},(_,i)=>[i>>4,(i>>2)&3,i&3]);
      console.log(JSON.stringify(rows.flatMap(a=>rows.map(b=>count(item,[a,b]).winner))));
    """)
    ballots = [dict(enumerate(4-v if v else 0 for v in ranks)) for ranks in itertools.product(range(4), repeat=3)]
    assert data == [lh.copeland_winner([0, 1, 2], [a, b], None) for a in ballots for b in ballots]
