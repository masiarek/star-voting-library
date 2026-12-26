"""Check the one-screen Labs that share voting_lab/one-screen.mjs: every scenario, every step of its
story, the words and the YAML report, all counted again by the Library's engines."""
import json
import random
import re
import shutil
import subprocess
from pathlib import Path

import pytest
import yaml

import starvote_larry_hastings as lh

ROOT = Path(__file__).resolve().parents[2]
LABS = {
    "approval": ROOT / "04_Approval/02_Examples/voting_lab",
}
pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="Lab checks need Node.js")

SCRIPT = """
    import assert from 'node:assert/strict';
    import {readFileSync} from 'node:fs';
    import {lessons, menu} from './lessons.mjs';
    import {lessons as earlier} from './scenarios.mjs';
    import {count} from './count.mjs';
    import {headline, reportText, story, words} from './report.mjs';
    import {fits, yamlReport} from './full-report.mjs';
    import {readReport, reportLink} from 'SHARED/report-link.mjs';
    import {parts} from 'SHARED/yaml.mjs';
    import {nextVoter} from 'SHARED/ballots.mjs';
    import {stepOf, stories, tables} from 'SHARED/steps.mjs';

    function report(item, rows, given = null) {
      const voters = [];
      rows.forEach((_,i) => voters.push(given ? 'J. Lee: "'+i+'" #1' : nextVoter(voters,item.names)));
      const result = count(item,rows), view = {item,report:result,ballots:rows,voters};
      const link = reportLink({...item,title:item.title,cells:rows,voters}), read = readReport(link.slice(link.indexOf('#')),fits);
      assert.deepEqual([read.names,read.lot ?? null,read.max ?? null,read.cells,read.voters],[item.names,item.lot ?? null,item.max ?? null,rows,voters]);
      assert.equal(link.includes('voter='),!!given);
      const text = reportText(view), written = yamlReport(read), said = [headline(result,item),...story(result,item),...rows.map(row => words(result,row,item))];
      assert.equal(parts(written).map(([part]) => part).join(''),written);
      assert.doesNotMatch([text,written,...said].join(' '),/undefined|NaN|Infinity|DIFFERENT|\\t|null| \\n/);
      return {rows,said,text,yaml:written,tie:result.tie.length > 0};
    }
    // Every scenario on the menu exists, and links to the earlier scenarios still work. blank took the place of empty.
    for (const key of Object.values(menu).flat()) assert.ok(lessons[key]?.shows,key);
    for (const key of Object.keys(earlier)) assert.ok(key === 'empty' || lessons[key],key);
    const told = {};
    for (const [key,item] of Object.entries(lessons)) {
      const all = tables(item), says = stories(item);
      assert.equal(all.length,says.length);
      told[key] = {item,steps:!item.rows.length ? [] : all.map((rows,i) => {
        assert.equal(stepOf(item,rows),i,key+' '+i);
        return {...report(item,rows),story:says[i]};
      })};
      if (item.rows.length) assert.equal(stepOf(item,item.rows.slice(1)),-1);
      assert.match(reportText({item,report:count(item,[]),ballots:[],voters:[]}),/^No ballots yet/);
    }
    const others = JSON.parse(readFileSync(0,'utf8')).map(({item,rows,voters}) => ({item,...report(item,rows,voters)}));
    console.log(JSON.stringify({told,others}));
"""


def play(lab, others):
    shared = "../" * len(LABS[lab].relative_to(ROOT).parts) + "voting_lab"
    run = subprocess.run(["node", "--input-type=module", "-e", SCRIPT.replace("SHARED", shared)],
                         input=json.dumps(others), cwd=LABS[lab], capture_output=True, text=True)
    assert not run.returncode, run.stderr[-3000:]
    return json.loads(run.stdout)


POOL = ["Chocolate", "Vanilla", "Mint", "No", "on", "2 scoops", "A, B", "x: y", "Côte d’Or", "a>b=c"]


def made_up(ballot, seed, **more):
    """Random elections, with awkward names, few and many ballots, and sometimes a draw order."""
    rng = random.Random(seed)
    for i in range(150):
        names = rng.sample(POOL, rng.randrange(2, 7))
        item = {"title": f"Random: {i}", "names": names, **{k: v(rng) for k, v in more.items()}}
        if i % 4:
            item["lot"] = rng.sample(names, len(names))
        rows = [ballot(rng, item) for _ in range(rng.choice([1, 2, 3, 4, 6, 20]))]
        yield {"item": item, "rows": rows, "voters": i % 5 == 0}


def case_of(result, item):
    """The YAML file, with its codes turned back into names."""
    case = yaml.safe_load(result["yaml"])
    listed, names = case["candidates"], item["names"]
    coded = isinstance(listed[0], dict)
    assert [c["name"] for c in listed] == names if coded else listed == names
    code = {c["code"]: c["name"] for c in listed} if coded else {n: n for n in names}
    assert (case["num_winners"], case["format_version"], case["election_title"]) == (1, 1, item["title"])
    assert case.get("lot_numbers") == ([{v: k for k, v in code.items()}[n] for n in item["lot"]] if item.get("lot") else None)
    lines = [line.split("   #")[0].strip() for line in case["ballots"].splitlines()]
    return case, lines, code


def check_pairs(report, ballots, names, better):
    pairs = report["head_to_head"]["pairs"]
    assert len(pairs) == len(names)*(len(names)-1)//2
    for pair in pairs:
        (a, x), (b, y), (_, equal) = pair.items()
        votes = [better(z, a, b) for z in ballots]
        assert (x, y, equal) == (votes.count(1), votes.count(-1), votes.count(0))


def check_approval(result, item):
    names, rows = item["names"], result["rows"]
    ballots = [dict(zip(names, row)) for row in rows]
    tally = lh.approval_tally(names, ballots, priority=item.get("lot"))
    winner, votes = tally["winners"][0], tally["counts"]
    tied = list(votes.values()).count(max(votes.values())) > 1
    assert result["said"][0] == winner+" wins"+((" by lot" if item.get("lot") else " by column order") if tied else "")
    assert result["tie"] == tied == ("[Tiebreak]" in result["text"])
    for name, n in votes.items():
        assert re.search(rf"{re.escape(name)}  —  +{n} of {len(rows)} ballot", result["text"])
    case, (header, *grid), code = case_of(result, item)
    assert case["voting_method"] == "Approval"
    assert [code[c] for c in header.split(",")] == names
    assert [[int(v) for v in row.split(",")] for row in grid] == rows
    assert [code[c] for c in case["expected_winners"]] == [winner]
    report = case["lab_report"]
    assert report["winner"] == winner and (report["decided_by"] == "check marks") == (not tied) == ("tiebreak" not in report)
    assert report["ballots"]["check_marks"] == sum(votes.values())
    for name, n in votes.items():
        line = report["count"]["check_marks"][name]
        assert line["votes"] == n == len(report["count"]["voters"][name])
        assert float(line["of_all_ballots"].strip("%")) == pytest.approx(100*n/len(rows), abs=.0501)
        assert report["checked_together"][name] == {o: sum(b[name] and b[o] for b in ballots) for o in names if o != name}
    boxes = [sum(row) for row in rows]
    assert report["check_marks_per_ballot"] == {n: boxes.count(n) for n in set(boxes)}
    check_pairs(report, ballots, names, lambda b, x, y: b[x]-b[y])
    return winner, votes


def marks(rng, item):
    row = [int(rng.random() < .5) for _ in item["names"]]
    return row if any(row) else [1, *row[1:]]


# What each story says, step by step: the winner, and the numbers that must be in the text.
APPROVAL = {
    "friends": [("Chocolate", {"Chocolate": 4}), ("Vanilla", {"Vanilla": 3, "Chocolate": 2}), ("Vanilla", {"Vanilla": 3, "Chocolate": 3})],
    "fruit": [("Orange", {}), ("Orange", {"Orange": 4, "Banana": 3})],
    "broad": [("Ash", {"Ash": 7}), ("Beck", {"Beck": 5, "Ash": 3, "Cora": 4}), ("Cora", {"Cora": 4, "Ash": 3, "Beck": 2})],
    "strict": [("Beck", {"Beck": 5})],
    "favorites": [("Cora", {"Cora": 4, "Ash": 3, "Beck": 2})],
    "club": [("Bob", {"Bob": 4, "Ann": 3}), ("Bob", {"Bob": 4, "Ann": 4}), ("Ann", {"Ann": 5, "Bob": 4})],
    "pets": [("Cat", {"Cat": 22, "Dog": 9, "Fish": 13})],
    "blank": [],
}


def check(lab, facts, engine, others):
    played = play(lab, list(others))
    assert set(facts) == set(played["told"])
    for key, scenario in played["told"].items():
        assert len(facts[key]) == len(scenario["steps"]), key
        for (winner, numbers), step in zip(facts[key], scenario["steps"]):
            won, totals = engine(step, scenario["item"])
            assert won == winner, (key, step["story"])
            for name, n in numbers.items():
                assert totals[name] == n and re.search(rf"\b{n}\b", step["story"][1]), (key, name, n, totals, step["story"])
    for result in played["others"]:
        engine(result, result["item"])
    return played["told"]


def test_approval():
    told = check("approval", APPROVAL, check_approval, made_up(marks, 21))
    case = yaml.safe_load((ROOT / "method_comparisons/ice_cream/cases/bv2307_qfd68v_ice_cream_approval.yaml").read_text(encoding="utf8"))
    header, *rows = case["ballots"].splitlines()
    friends = told["friends"]["item"]
    assert header.split(",") == friends["names"] and [list(map(int, r.split(","))) for r in rows] == friends["rows"]
    export = json.loads((ROOT / "method_comparisons/ice_cream/cases/bv2307_qfd68v_bv_export.json").read_text(encoding="utf8"))
    race = export["Election"]["races"][friends["race"]-1]
    labels = {c["candidate_id"]: c["candidate_name"] for c in race["candidates"]}
    assert race["voting_method"] == "Approval" and friends["lot"] == [labels[k] for k in export["Results"][friends["race"]-1]["perm"]]
    # The steps of the panel are the nine ratings with a higher line each time.
    strict, favorites = (told[k]["item"]["rows"] for k in ("strict", "favorites"))
    assert [step["rows"] for step in told["broad"]["steps"]][1:] == [strict, favorites]


def test_linked_pages_exist():
    """The stories and the menu link to Library pages, and MkDocs can't check links made by JavaScript."""
    for lab in LABS.values():
        text = "".join((lab / name).read_text(encoding="utf8") for name in ("lessons.mjs", "play.html"))
        links = json.loads(subprocess.run(
            ["node", "--input-type=module", "-e", "import {lessons} from './lessons.mjs'; console.log(JSON.stringify(Object.values(lessons).flatMap(({page,more}) => [page,more?.[1]]).filter(Boolean)))"],
            cwd=lab, capture_output=True, text=True, check=True).stdout)
        links += re.findall(r'href="(\.\./[^"#?]+\.html)', text)
        assert links
        for link in links:
            target = (lab / link.partition("#")[0]).resolve()
            assert any(page.is_file() for page in (target, target.with_suffix(".md"), target.with_name("README.md") if target.name == "index.html" else target)), (lab.parent.name, link)
