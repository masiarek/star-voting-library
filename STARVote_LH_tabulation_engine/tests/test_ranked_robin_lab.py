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
        if key == "pets":
            # Read the STAR source, since there is no additional ranked race.
            raw = ROOT / "method_comparisons/pet_poll_four_methods/cases/bv2132_ykjjhy_pet_star.yaml"
            header, *groups = yaml.safe_load(raw.read_text())["ballots"].splitlines()
            assert names == header.split(",")
            orders = []
            for group in groups:
                number, values = group.split(":")
                scores = list(map(int, values.split(",")))
                orders.extend([[sorted(scores, reverse=True).index(v)+1 for v in scores]] * int(number))
            assert item["rows"] == orders
            assert start["r"]["matrix"] == [[0, 9, 9], [13, 0, 15], [13, 7, 0]]
            assert start["r"]["schulze"]["paths"] == [[0, 0, 0], [13, 0, 15], [13, 0, 0]]
            assert [x["r"]["winner"] for x in (start, trial)] == [1, 1]
            assert [x["irv"]["winner"] for x in (start, trial)] == [2, 0]
            continue
        if key in ("empty", "schulze"):  # Local exercises with no BetterVoting export.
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
    from pref_voting.margin_based_methods import beat_path
    from pref_voting.profiles import Profile
    for key, case in lessons.items():
        if key == "empty":
            continue
        item = case["item"]
        if key in ("schulze", "pets"):
            for result in case["results"]:
                # Strict complete rankings make margins and winning votes order
                # victories identically, so pref_voting is an independent check.
                orders = [sorted(range(3), key=row.__getitem__) for row in result["rows"]]
                profile = Profile(orders)
                assert copeland(profile) == result["r"]["leaders"]
                assert beat_path(profile) == result["r"]["schulze"]["winners"]
            continue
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


def test_copeland_and_schulze(lessons):
    cycle, resolved = lessons["schulze"]["results"]
    r = cycle["r"]
    assert r["matrix"] == [[0, 35, 75], [65, 0, 40], [25, 60, 0]]
    assert r["copeland"] == [0, 0, 0] and r["scores"] == [1, 1, 1]
    assert r["among"] == [20, 10, -30] and r["winner"] == 0
    assert r["schulze"]["paths"] == [[0, 60, 75], [65, 0, 65], [60, 60, 0]]
    assert r["schulze"]["winners"] == [1] and r["schulze"]["different"]
    assert resolved["r"]["schulze"]["same"] and resolved["r"]["winner"] == 0
    assert resolved["r"]["matrix"] == [[0, 60, 75], [40, 0, 40], [25, 60, 0]]
    assert "schulze" not in lessons["empty"]["results"][0]["r"]
    for case in lessons.values():
        for result in case["results"]:
            r = result["r"]
            if not result["rows"]:
                continue
            matrix = r["matrix"]
            # Independently sum signs and enumerate simple paths, including ties.
            field = set(range(len(matrix)))
            for i, row in enumerate(matrix):
                assert r["copeland"][i] == sum((v > matrix[j][i]) - (v < matrix[j][i])
                                                for j, v in enumerate(row))
                for j in field - {i}:
                    other = field - {i, j}
                    strength = 0
                    for length in range(len(other)+1):
                        for mid in itertools.permutations(other, length):
                            chain = (i, *mid, j)
                            strength = max(strength, min(matrix[a][b] if matrix[a][b] > matrix[b][a] else 0
                                                         for a, b in zip(chain, chain[1:])))
                    assert r["schulze"]["paths"][i][j] == strength
    assert javascript("""
      const item = lessons.schulze;
      assert.match(transcript(item.title,item,item.rows,count(item,item.rows)), /Different winners/);
      const tied = count(item,[[0,0,0]]).schulze;
      assert.deepEqual(tied.winners,[0,1,2]);
      assert.ok(!tied.same && !tied.different);
      // A draw on a ballot reduces the pair's denominator. Using margins here elects Sophie.
      const rows = [[1,2,1],[1,2,1],[1,2,1],[1,2,1],[1,2,1],[1,2,3],[1,2,3],
                    [3,1,2],[3,1,2],[3,1,2],[3,1,2],[2,1,1]];
      const r = count(item,rows);
      assert.deepEqual(r.matrix,[[0,7,2],[5,0,6],[5,5,0]]);
      assert.deepEqual(r.schulze.winners,[0]);
      console.log(true);
    """)


def test_each_criterion_links_to_a_specific_library_guide():
    # MkDocs cannot check links created by JavaScript in the standalone table.
    titles, guides = javascript("""
      import {criteria, guides} from '../../../method_comparisons/robin_star/criteria.mjs';
      console.log(JSON.stringify([criteria.map(row => row[0]), guides]));
    """)
    assert set(guides) == set(titles)
    assert len(set(guides.values())) == len(titles)
    markdown = pytest.importorskip("markdown", reason="Guide anchors need the docs dependency group")
    for title, href in guides.items():
        page, _, fragment = href.partition('#')
        target = (ROOT / 'method_comparisons/robin_star' / page).resolve()
        assert target.is_relative_to(ROOT) and target.suffix == '.html', title
        source = target.with_name('README.md') if target.name == 'index.html' else target.with_suffix('.md')
        assert source.is_file(), (title, href)
        text = source.read_text(encoding='utf-8')
        row_id = title.lower().replace(' ', '-')
        assert f'compare.html#{row_id})' in text, (title, 'missing link back to row')
        if fragment:
            html = markdown.markdown(text, extensions=['toc', 'attr_list'])
            assert f'id="{fragment}"' in html, (title, href)


def test_criteria_examples_have_unambiguous_results():
    criteria = javascript("""
      import {criteria} from '../../../method_comparisons/robin_star/criteria.mjs';
      console.log(JSON.stringify(criteria));
    """)
    assert len({row[0] for row in criteria}) == len(criteria) == 15
    for title, _, marks, _, *trials in criteria:
        assert len(marks) == 3 and not set(marks) - set('ynx')
        for method, _, lists, expected, *labels in trials[0] if trials else []:
            assert len(lists) == len(expected)
            for i, (text, outcome) in enumerate(zip(lists, expected)):
                ballots = [list(map(int, row)) for row in text.split()]
                names = list(labels[0][i] if labels else 'ABCDE'[:len(ballots[0])])
                assert all(len(row) == len(names) and max(row) <= 5 for row in ballots)
                scores = [dict(zip(names, row)) for row in ballots]
                if method == 'Ranked':
                    matrix = lh.calculate_preference_matrix(names, scores)
                    points = [sum((x > y) - (x < y) for b in names if a != b
                                  for x, y, _ in [matrix[a][b]]) for a in names]
                    assert points.count(max(points)) == 1, title
                    assert names[points.index(max(points))] == lh.copeland_winner(names, scores, None) == outcome
                else:
                    totals = {a: sum(row[a] for row in scores) for a in names}
                    a, b, c, *_ = sorted(names, key=totals.get, reverse=True)
                    assert totals[b] > totals[c], title
                    margin = sum((row[a] > row[b]) - (row[b] > row[a]) for row in scores)
                    assert margin and (a if margin > 0 else b) == outcome, title
