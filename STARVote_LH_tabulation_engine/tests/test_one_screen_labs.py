"""Check the one-screen Labs that share voting_lab/one-screen.mjs: every scenario, every step of its
story, the words and the YAML report, all counted again by the Library's engines."""
import itertools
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
    "robin": ROOT / "05_Ranked_Robin/02_Examples/voting_lab",
    "range": ROOT / "06_Other/Range/voting_lab",
    "plurality": ROOT / "06_Other/Plurality/voting_lab",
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
    import {choiceColor, nextVoter} from 'SHARED/ballots.mjs';
    import {reportParts} from 'SHARED/words.mjs';
    import {stepOf, stories, tables} from 'SHARED/steps.mjs';
    import {ballotsHash, layoutLink, linkedBallots, linkedLayout} from 'SHARED/lab-link.mjs';

    function report(item, rows, given = null) {
      const voters = [];
      rows.forEach((_,i) => voters.push(given ? 'J. Lee: "'+i+'" #1' : nextVoter(voters,item.names)));
      const result = count(item,rows), view = {item,report:result,ballots:rows,voters};
      const link = reportLink({...item,title:item.title,cells:rows,voters}), read = readReport(link.slice(link.indexOf('#')),fits);
      assert.deepEqual([read.names,read.lot ?? null,read.max ?? null,read.cells,read.voters],[item.names,item.lot ?? null,item.max ?? null,rows,voters]);
      assert.equal(link.includes('voter='),!!given);
      // The layout comes back too: what was hidden, and the open ballot by its place.
      for (const hide of [[],['text'],['graph'],['text','graph']]) for (const ballot of [-1,0,6]) for (const noEqual of [false,true])
        assert.deepEqual(linkedLayout('?scenario=x'+layoutLink({contains:name => name === 'equal-out' ? noEqual : hide.includes(name.slice(3))},ballot)),{hide,noEqual,ballot});
      // Copy link brings the same ballots back, and only into the scenario they came from.
      const open = (hash,to = item,most = 100) => linkedBallots(hash,given => readReport(given,fits),to,most), none = {ballots:[],voters:[]};
      const saved = ballotsHash(reportLink({...item,title:item.title,cells:rows,voters,bv:'abc123'}),rows,voters,none), back = open(saved);
      assert.deepEqual([back.cells,back.voters,back.error],[rows,voters,undefined]);
      assert.doesNotMatch(saved,/title=|bv=/);
      assert.equal(ballotsHash(link,rows,voters,{ballots:rows,voters}),'');
      assert.equal(ballotsHash(link,[],[],none),'');
      for (const other of [null,{...item,names:[...item.names].reverse()},{...item,lot:[...item.lot ?? item.names].reverse()},{...item,max:item.max === 9 ? 8 : 9}]) assert.ok(open(saved,other).error);
      assert.ok(open(saved,item,rows.length-1).error && open(saved.replace('rows=','rows=x')).error && open('#rows=').error);
      assert.equal(open('#choice=Tea'),null);
      const text = reportText(view), written = yamlReport(read), said = [headline(result,item),...story(result,item),...rows.map(row => words(result,row,item))];
      assert.equal(parts(written).map(([part]) => part).join(''),written);
      // The page only adds color, and every choice has a row with its own.
      const painted = reportParts(text,item.names,choiceColor), named = painted.filter(([,kind]) => kind && kind !== 'section');
      assert.equal(painted.map(([part]) => part).join(''),text);
      assert.deepEqual([...new Set(named.map(([part]) => part))].sort(),rows.length ? [...item.names].sort() : []);
      assert.ok(named.every(([part,kind]) => kind === choiceColor(item.names,part)));
      assert.doesNotMatch([text,written,...said].join(' '),/undefined|NaN|Infinity|DIFFERENT|\\t|null| \\n/);
      return {rows,said,text,yaml:written,tie:result.tie.length > 0};
    }
    // Every scenario on the menu exists, and links to the earlier scenarios still work. blank took the place of empty.
    // The one with scores up to 10 stayed on the earlier page.
    for (const key of Object.values(menu).flat()) assert.ok(lessons[key]?.shows,key);
    for (const key of Object.keys(earlier)) assert.ok(['empty','sullivan'].includes(key) || lessons[key],key);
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


def half(n):
    return (str(int(n)) if n >= 1 or not n else "")+("½" if n % 1 else "")


def check(lab, facts, engine, others):
    played = play(lab, list(others))
    assert set(facts) == set(played["told"])
    for key, scenario in played["told"].items():
        assert len(facts[key]) == len(scenario["steps"]), key
        for (winner, numbers), step in zip(facts[key], scenario["steps"]):
            won, totals = engine(step, scenario["item"])
            assert won == winner, (key, step["story"])
            for name, n in numbers.items():
                said = n if isinstance(n, str) else half(n)
                assert totals[name] == n and re.search(rf"(?<![\d–]){said}(?![\d–½])", step["story"][1]), (key, name, n, totals, step["story"])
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


def check_robin(result, item):
    names, rows = item["names"], result["rows"]
    n = len(names)
    ballots = [{c: n+1-rank if rank else 0 for c, rank in zip(names, row)} for row in rows]
    winner = lh.copeland_winner(names, ballots, item.get("lot"))
    matrix = lh.calculate_preference_matrix(names, ballots)
    beats = {(a, b): matrix[a][b][0]-matrix[a][b][1] for a in names for b in names if a != b}
    record = {a: [sum(beats[a, b] > 0 for b in names if b != a), sum(beats[a, b] == 0 for b in names if b != a), sum(beats[a, b] < 0 for b in names if b != a)] for a in names}
    score = {a: w+d/2 for a, (w, d, _) in record.items()}
    first = [a for a in names if score[a] == max(score.values())]
    assert result["said"][0].startswith(winner+" wins") and (result["said"][0] == winner+" wins") == (len(first) == 1)
    assert result["tie"] == (len(first) > 1) == ("[Tiebreak]" in result["text"])
    assert ("Condorcet winner" in result["text"]) == (record[winner][0] == n-1)
    for a in names:
        assert re.search(rf"{re.escape(a)}  —  +{half(score[a])}  —  ", result["text"])

    case, grid, code = case_of(result, item)
    assert case["voting_method"] == "RankedRobin" and [code[c] for c in case["expected_winners"]] == [winner]
    back = {name: c for c, name in code.items()}
    for line, row in zip(grid, rows, strict=True):
        levels = [[c for c in level.split("=") if c] for level in line.split(">")]
        assert [next((i for i, level in enumerate(levels, 1) if back[c] in level), 0) for c in names] == row

    report = case["lab_report"]
    assert report["winner"] == winner and (report["decided_by"] == "wins") == (len(first) == 1)
    for a, line in report["standings"]["choices"].items():
        assert [line[k] for k in ("wins", "draws", "losses")] == record[a] and line["score"] == score[a]
        assert int(line["margin"]) == sum(v for (x, _), v in beats.items() if x == a)
    pairs = report["matchups"]["pairs"]
    assert len(pairs) == n*(n-1)//2
    for pair in pairs:
        (a, x), (b, y), (_, equal) = pair["votes"].items()
        assert (x, y) == tuple(matrix[a][b][:2]) and x+y+equal == len(rows)
        assert pair.get("winner") == (a if x > y else None) and [len(v) for v in pair["voters"].values()] == [x, y, equal]
    assert report["matchups"]["beats_every_other"] == (winner if record[winner][0] == n-1 else "nobody")

    # Another method is there only when it elects somebody else.
    others = report.get("other_methods", {"note": ""})
    assert len(others) != 1 or "other_methods" not in report
    left = rcv_irv(names, rows)
    assert others.get("RCV-IRV", {}).get("winner") == (left if left not in (None, "not decided", winner) else None)
    assert ("[RCV-IRV on the same ballots]" in result["text"]) == ("RCV-IRV" in others)
    top = [min((r for r in row if r)) for row in rows]
    firsts = {c: sum(row[i] == t and row.count(t) == 1 for row, t in zip(rows, top)) for i, c in enumerate(names)}
    favorite = [c for c in names if firsts[c] == max(firsts.values()) > 0]
    assert others.get("Plurality", {}).get("winner") == (favorite[0] if len(favorite) == 1 and favorite != [winner] else None)
    # Schulze's strongest paths, with the votes of a won matchup as its strength.
    path = {(a, b): matrix[a][b][0] if beats[a, b] > 0 else 0 for a, b in beats}
    for via in names:
        for a, b in path:
            if via not in (a, b):
                path[a, b] = max(path[a, b], min(path[a, via], path[via, b]))
    best = [a for a in names if all(path[a, b] >= path[b, a] for b in names if b != a)]
    assert ("Schulze" in others) == (winner not in best)
    if schulze := others.get("Schulze"):
        assert schulze["tied" if len(best) > 1 else "winner"] == best
        assert {(a, b): v for a, row in schulze["strongest_paths"].items() for b, v in row.items()} == path
    return winner, {f"{a} {b}": f"{matrix[a][b][0]}–{matrix[b][a][0]}" for a, b in beats} | {a: v for a, v in score.items()}


def rcv_irv(names, rows):
    """The RCV-IRV winner, "not decided" for a tie, or None where a ballot has equal ranks."""
    if any(len({r for r in row if r}) < sum(map(bool, row)) for row in rows):
        return None
    left = set(names)
    while True:
        firsts = [min((r, c) for c, r in zip(names, row) if r and c in left)[1] for row in rows if any(r and c in left for c, r in zip(names, row))]
        votes = {c: firsts.count(c) for c in left}
        top = max(votes, key=votes.get)
        if votes[top]*2 > len(firsts):
            return top
        low = [c for c in left if votes[c] == min(votes.values())]
        if len(low) > 1:
            return "not decided"
        left.remove(low[0])


def ranked(rng, item):
    n = len(item["names"])
    row = rng.sample(range(1, n+1), n) if rng.random() < .5 else [rng.randrange(n+1) for _ in range(n)]
    return row if any(row) else [1]*n


ROBIN = {
    "friends": [("Vanilla", {"Vanilla Chocolate": "3–2", "Vanilla Mint": "3–2"}),
                ("Chocolate", {"Vanilla Chocolate": "3–3", "Chocolate Mint": "5–0", "Chocolate": 1.5, "Vanilla": 1}),
                ("Chocolate", {"Chocolate Vanilla": "4–3", "Chocolate Mint": "6–0"})],
    "chocolate": [("Milk", {"Milk Vanilla": "4–3", "Milk Dark": "5–2"}), ("Vanilla", {"Vanilla Milk": "5–2"})],
    "nine": [("Beth", {"Beth Andy": "6–3", "Beth Carl": "5–4"}), ("Beth", {"Beth Andy": "6–5", "Beth Carl": "7–4"})],
    "schulze": [("Adèle", {"Camille Adèle": "65–35", "Adèle Sophie": "75–25", "Sophie Camille": "60–40"}), ("Adèle", {"Adèle Camille": "60–40", "Adèle Sophie": "75–25"})],
    "circle": [("Chocolate", {"Mint Chocolate": "2–1"}), ("Mint", {"Mint Chocolate": "3–1", "Mint Vanilla": "2–2", "Mint": 1.5, "Chocolate": 1, "Vanilla": .5})],
    "trees": [("Alder", {"Alder Birch": "5–4"}), ("Birch", {"Birch Alder": "5–4"})],
    "fruit": [("Banana", {"Banana Orange": "2–1", "Banana Apple": "2–1"}), ("Orange", {"Orange Banana": "1–1", "Orange": 1.5, "Banana": 1.5})],
    "eleven": [("Beth", {"Beth Andy": "6–5", "Beth Carl": "7–4"})],
    "colors": [("Green", {"Green Blue": "7–4"}), ("Green", {"Green Blue": "7–5"})],
    "draws": [("Anika", {"Anika Beto": "3–3"})],
    "cycle": [("Anika", {"Anika Beto": "4–2"}), ("Cleo", {})],
    "pets": [("Cat", {"Cat Dog": "13–9", "Cat Fish": "15–7"}), ("Cat", {"Cat Dog": "13–9", "Cat Fish": "15–7"})],
    "blank": [],
}


def test_robin():
    told = check("robin", ROBIN, check_robin, made_up(ranked, 22))
    # The friends are the voters of the STAR Lab's first ice cream story, with stars turned into ranks.
    case = yaml.safe_load((ROOT / "01_STAR/02_Examples/voting_lab/cases/bv2299_77qq74_lab_ice_cream.yaml").read_text(encoding="utf8"))
    header, *rows = case["ballots"].splitlines()
    stars = [list(map(int, r.split(","))) for r in rows]
    friends = told["friends"]["item"]
    assert header.split(",") == friends["names"] and [[1+sum(x > v for x in row) for v in row] for row in stars] == friends["rows"]
    # Margins in the stories, and the RCV-IRV and Schulze winners they name.
    margin = lambda key, step, name: yaml.safe_load(told[key]["steps"][step]["yaml"])["lab_report"]["standings"]["choices"][name]["margin"]
    assert [margin("chocolate", 1, "Vanilla"), margin("schulze", 0, "Adèle"), margin("cycle", 1, "Cleo"), margin("cycle", 1, "Beto")] == [2, 20, 2, -2]
    assert [margin("fruit", 1, "Orange"), margin("fruit", 1, "Banana")] == [3, 1]
    other = lambda key, step, method: yaml.safe_load(told[key]["steps"][step]["yaml"])["lab_report"].get("other_methods", {}).get(method, {}).get("winner")
    assert [other("nine", s, "RCV-IRV") for s in (0, 1)] == [None, "Carl"] and [other("pets", s, "RCV-IRV") for s in (0, 1)] == ["Fish", "Dog"]
    assert [other("schulze", s, "Schulze") for s in (0, 1)] == [["Camille"], None]
    circle = yaml.safe_load(next((LABS["robin"].parent / "cases").glob("bv2375_2cyyxj_1_*.yaml")).read_text(encoding="utf8"))
    assert circle["lot_numbers"] == told["circle"]["item"]["lot"]


def check_range(result, item):
    names, rows = item["names"], result["rows"]
    totals = {c: sum(row[i] for row in rows) for i, c in enumerate(names)}
    first = [c for c in item.get("lot") or names if totals[c] == max(totals.values())]
    winner = first[0]
    assert result["said"][0] == winner+" wins"+((" by lot" if item.get("lot") else " by column order") if len(first) > 1 else "")
    assert result["tie"] == (len(first) > 1) == ("[Tiebreak]" in result["text"])
    for c, n in totals.items():
        assert re.search(rf"{re.escape(c)}  —  +{n}  —  average {n/len(rows):.2f}\n", result["text"])
    case, (header, *grid), code = case_of(result, item)
    assert case["voting_method"] == "Range" and [code[c] for c in header.split(",")] == names
    assert [[int(v) for v in row.split(",")] for row in grid] == rows
    assert [code[c] for c in case["expected_winners"]] == [winner]

    report, ballots = case["lab_report"], [dict(zip(names, row)) for row in rows]
    assert report["winner"] == winner and (report["decided_by"] == "points") == (len(first) == 1) == ("tiebreak" not in report)
    assert report["scale"]["highest"] == item["max"]
    for c, n in totals.items():
        line, spread = report["count"]["totals"][c], report["scores"][c]
        assert line["points"] == spread["points"] == n
        assert float(line["of_the_most_possible"].strip("%")) == pytest.approx(100*n/len(rows)/item["max"], abs=.0501)
        assert [spread[v] for v in range(item["max"]+1)] == [sum(b[c] == v for b in ballots) for v in range(item["max"]+1)]
    check_pairs(report, ballots, names, lambda b, x, y: (b[x] > b[y])-(b[x] < b[y]))

    # STAR is there only when it elects somebody else, and never while a tie in it needs a draw order.
    star, screen = report.get("other_methods", {}).get("STAR"), "[STAR on the same ballots]" in result["text"]
    if item["max"] != 5 or len(names) < 3:
        assert star is None and not screen
    else:
        won = {star_winner(ballots, order) for order in ([item["lot"]] if item.get("lot") else map(list, itertools.permutations(names)))}
        assert star["winner"] != winner and won == {star["winner"]} if star else winner in won or len(won) > 1
        assert star or not screen
    return winner, totals


def star_winner(ballots, order):
    priority = {name: i for i, name in enumerate(order)}
    finalists, _ = lh.resolve_finalists(ballots, priority)
    return lh.resolve_runoff(ballots, finalists, priority)[0]


def points(rng, item):
    return [rng.choice([0, item["max"], rng.randrange(item["max"]+1)]) for _ in item["names"]]


RANGE = {
    "friends": [("Chocolate", {"Chocolate": 18, "Vanilla": 15}), ("Vanilla", {"Chocolate": 10, "Vanilla": 15})],
    "trees": [("Birch", {"Birch": 39}), ("Birch", {"Birch": 26, "Cedar": 25})],
    "lunch": [("Tacos", {"Tacos": 11, "Pizza": 10}), ("Pizza", {"Pizza": 10, "Tacos": 9})],
    "dessert": [("Pie", {"Pie": 11, "Cake": 10}), ("Cake", {"Cake": 10, "Pie": 10})],
    "club": [("Beth", {"Beth": 21, "Cole": 15}), ("Beth", {"Beth": 16, "Cole": 15})],
    "blank": [],
}


def test_range():
    told = check("range", RANGE, check_range, made_up(points, 23, max=lambda rng: rng.choice([5, 5, 9])))
    # Three of the scenarios have the ballots of the STAR Lab, and the STAR winner is another one in the first two.
    cases = ROOT / "01_STAR/02_Examples/voting_lab/cases"
    for key, stem, winner in (("friends", "bv2299_77qq74_lab_ice_cream", "Vanilla"), ("lunch", "bv2300_qdpg77_lab_lunch", "Pizza"), ("dessert", "bv2301_w4jf67_lab_dessert", "Pie")):
        case = yaml.safe_load((cases / (stem+".yaml")).read_text(encoding="utf8"))
        header, *rows = [line.split("#")[0].strip() for line in case["ballots"].splitlines()]
        assert header.split(",") == told[key]["item"]["names"] and [list(map(int, r.split(","))) for r in rows] == told[key]["item"]["rows"]
        told_star = told[key]["steps"][0]["text"].partition("[STAR on the same ballots]")[2]
        assert case["expected_winners"] == [winner] and (winner+" wins" in told_star if key != "dessert" else not told_star)


def check_plurality(result, item):
    names, rows = item["names"], result["rows"]
    grid = "\n".join([",".join(f"C{i}" for i in range(len(names))), *(",".join(map(str, row)) for row in rows)])
    code = {f"C{i}": c for i, c in enumerate(names)}
    tally = lh.plurality_single_tally(grid, [f"C{names.index(c)}" for c in item.get("lot") or names])
    winner, totals = code[tally["winner"]], {c: sum(row[i] for row in rows) for i, c in enumerate(names)}
    most, need = max(totals.values()), len(rows)//2+1
    tied = list(totals.values()).count(most) > 1
    assert result["said"][0] == winner+" wins"+((" by lot" if item.get("lot") else " by column order") if tied else "")
    assert result["tie"] == tied == ("[Tiebreak]" in result["text"])
    assert (winner+" has a majority." in result["text"]) == (most >= need) != ("Nobody has a majority." in result["text"])
    for c, n in totals.items():
        share = float(re.search(rf"{re.escape(c)}  —  +{n}  —  +([\d.]+)%\n", result["text"])[1])
        assert share == pytest.approx(100*n/len(rows), abs=.0501)

    case, (header, *lines), code = case_of(result, item)
    assert case["voting_method"] == "Plurality" and [code[c] for c in header.split(",")] == names
    assert [[int(v) for v in row.split(",")] for row in lines] == rows
    assert [code[c] for c in case["expected_winners"]] == [winner]
    report = case["lab_report"]
    assert report["winner"] == winner and (report["decided_by"] == "votes") == (not tied) == ("tiebreak" not in report)
    assert {c: v["votes"] for c, v in report["count"]["votes"].items()} == totals == {c: len(v) for c, v in report["count"]["voters"].items()}
    assert "other_methods" not in report
    assert report["majority"] == {"votes_needed": need, "reached_by": winner if most >= need else "nobody", "voted_for_someone_else": len(rows)-most}
    return winner, totals


def one_vote(rng, item):
    vote = rng.randrange(len(item["names"]))
    return [int(i == vote) for i in range(len(item["names"]))]


PLURALITY = {
    "friends": [("Vanilla", {"Vanilla": 3}), ("Vanilla", {"Vanilla": 3, "Chocolate": 3}), ("Chocolate", {"Chocolate": 4, "Vanilla": 3})],
    "chocolate": [("Vanilla", {"Vanilla": 3, "Milk": 2, "Dark": 2}), ("Milk", {"Milk": 4, "Vanilla": 3})],
    "rest": [("Chocolate", {"Chocolate": 3}), ("Vanilla", {"Vanilla": 4, "Chocolate": 3})],
    "lunch": [("Sushi", {"Sushi": 2, "Tacos": 2}), ("Tacos", {"Tacos": 3})],
    "pets": [("Dog", {"Dog": 9}), ("Fish", {"Fish": 9, "Dog": 7})],
    "blank": [],
}


def test_plurality():
    told = check("plurality", PLURALITY, check_plurality, made_up(one_vote, 24))

    def same_as(key, case, export):
        item = told[key]["item"]
        header, *rows = [line.split("#")[0].strip() for line in yaml.safe_load((ROOT / case).read_text(encoding="utf8"))["ballots"].splitlines()]
        assert header.split(",") == item["names"] and [list(map(int, r.split(","))) for r in rows] == item["rows"]
        saved = json.loads((ROOT / export).read_text(encoding="utf8"))
        race = saved["Election"]["races"][item["race"]-1]
        labels = {c["candidate_id"]: c["candidate_name"] for c in race["candidates"]}
        assert race["voting_method"] == "Plurality" and item["lot"] == [labels[k] for k in saved["Results"][item["race"]-1]["perm"]]
        return item

    same_as("friends", "method_comparisons/ice_cream/cases/bv2307_qfd68v_ice_cream_plurality.yaml", "method_comparisons/ice_cream/cases/bv2307_qfd68v_bv_export.json")
    stars = "01_STAR/02_Examples/voting_lab/cases/"
    rest = same_as("rest", "06_Other/Plurality/cases/bv2391_r4pryf_lab_chocolate_rest_plurality.yaml", stars+"bv2391_r4pryf_bv_export.json")
    # Each vote is the flavor with 5 stars on the same friend's STAR ballot.
    header, *rows = yaml.safe_load((ROOT / stars / "bv2391_r4pryf_lab_chocolate_rest_star.yaml").read_text(encoding="utf8"))["ballots"].splitlines()
    assert header.split(",") == rest["names"] and [[int(n == "5") for n in r.split(",")] for r in rows] == rest["rows"]


def test_one_vote_has_radio_buttons():
    """Approval has square check boxes. Plurality takes one choice, so its ballots have radio buttons."""
    grid, ballot, kinds = [(ROOT / "voting_lab" / name).read_text(encoding="utf8") for name in ("score-grid.mjs", "board.mjs", "ballot-kinds.mjs")]
    assert "kind.one ? 'radio' : 'checkbox'" in grid
    assert "kind.one ? {role:'radio'" in ballot
    assert "one ? 'Choose one for each voter.' : 'Check every choice you like." in kinds
    assert "marks(true)" in (ROOT / "06_Other/Plurality/voting_lab/play.mjs").read_text(encoding="utf8")
    assert "marks()" in (ROOT / "04_Approval/02_Examples/voting_lab/play.mjs").read_text(encoding="utf8")


def test_paste():
    """Rows come from a spreadsheet, from the keyboard or from a report, where a dash is a blank."""
    script = r"""
        import assert from 'node:assert/strict';
        import {readPaste} from './ballots.mjs';
        import {marks, ranks, scores} from './ballot-kinds.mjs';
        const names = ['Chocolate','Vanilla','Mint'];
        const read = (text,kind,at) => { const {rows,error} = readPaste(text,names,at,kind); return error ?? rows.map(({voter,scores}) => (voter ? voter+' ' : '')+scores.map(n => n ?? '-').join('')); };
        for (const [text,wanted,kind] of [
          ['5\t4\t1\r\n3\t\t0\r\n',['541','3-0']],['5,4,1\n3,,0',['541','3-0']],['5 4 1\n3 2 0',['541','320']],
          [' 1      1      -',['11-']],['5\t-\t1',['5-1']],['  –  4  1\n  3  -  —',['-41','3--']],
          [' Chocolate  Vanilla  Mint\n         5        -     1',['5-1']],['Maria  0  5  2\nJo Lee  1  -  3',['Maria 052','Jo Lee 1-3']],
          ['Voter  Chocolate  Vanilla  Mint  Runoff vote\nMaria  0  5  -  Vanilla\nTotal  0  5  0',['Maria 05-']],
          ['Maria\t0\t5\t-\tVanilla',['Maria 05-']],
          ['1 2 -',['12-'],ranks(3)],['1\t\t1\n-\t1\t-',['1-1','-1-'],marks()],['Ann\tx\t\tx',['Ann 1-1'],marks()],['- 1 -',['-1-'],marks(true)],
          ['- - -','There is nothing to paste.'],['5 -1 2','Row 1, Vanilla is “-1”. Use 0 to 5, or leave it blank. Nothing was pasted.'],
          ['1 2 3 4 5','That is 5 columns, but only 3 fit here. Nothing was pasted.'],
          ['1 1 -','Row 1 has more than one vote. Nothing was pasted.',marks(true)]
        ]) assert.deepEqual(read(text,kind),wanted,text);
        assert.deepEqual(read('4 -',scores(),1),['4-']);
    """
    run = subprocess.run(["node", "--input-type=module", "-e", script], cwd=ROOT / "voting_lab", capture_output=True, text=True)
    assert not run.returncode, run.stderr[-3000:]


def test_shortcut_letters():
    """The ballots pass on only the letters they know, so every key of the page has to be on their list."""
    screen = (ROOT / "voting_lab/one-screen.mjs").read_text(encoding="utf8")
    bloc = (ROOT / "02_STAR_Bloc/02_Examples/voting_lab/play.mjs").read_text(encoding="utf8")
    grid = (ROOT / "voting_lab/score-grid.mjs").read_text(encoding="utf8")
    for page, keys, listed in ((screen, r"const letters = \{(.*?)\n", r"letters:'([^']+)'"), (bloc, r"const press = \{(.*?)\};\n", None)):
        used = set(re.findall(r"(?:^|,)'?([a-z?])'?:", re.search(keys, page)[1]))
        passed = re.search(listed, page)[1] if listed else re.search(r"letters = '([^']+)'", grid)[1]
        assert {"l", "c", "?"} <= used and used == set(passed)


def test_keys_in_the_list_are_buttons():
    """How to play lists every key, and a click there does what the key does. A key with nothing to do says why."""
    screen = (ROOT / "voting_lab/one-screen.mjs").read_text(encoding="utf8")
    folder = ROOT / "02_STAR_Bloc/02_Examples/voting_lab"
    bloc, page = (folder / "play.mjs").read_text(encoding="utf8"), (folder / "play.html").read_text(encoding="utf8")
    assert "keyButtons(el('how'),{...letters," in screen and "keyButtons(el('how'),{...press," in bloc
    letters = set(re.findall(r"(?:^|,)'?([a-z?])'?:", re.search(r"const press = \{(.*?)\};\n", bloc)[1])) - {"h"}
    assert letters == {name.lower() for name in re.findall(r"<tr><th>([A-Z?])</th>", page)}
    for code in (screen, bloc):
        assert all(f"nothing('{key}'," in code for key in "CFS↑↓"), "a silent key looks broken"
        assert re.search(r"'Escape'\) \{[^}]*message\?\.(box|why)\) \{[^}]*showNote\(\)", code), "Esc clears the notice"
    assert bloc.count("return nothing('E',") == 2


def test_report_names_keep_to_columns():
    """Only a name in a row with columns gets a color, never a part of another name or word."""
    script = """
        import {reportParts} from './words.mjs';
        const text = '[Count the wins]\\nMint wins.\\n      Mint  —  2\\n  Mint tea  —  1\\n       A+B  —  0\\nPeppermint  —  1\\n';
        const parts = reportParts(text,['Mint','Mint tea','A+B'],(names,name) => 'c'+names.indexOf(name));
        console.log(JSON.stringify([parts.map(([part]) => part).join('') === text,parts.filter(([,kind]) => kind)]));
    """
    done = subprocess.run(["node", "--input-type=module", "-e", script], cwd=ROOT / "voting_lab", capture_output=True, text=True, check=True)
    assert json.loads(done.stdout) == [True, [["[Count the wins]", "section"], ["Mint", "c0"], ["Mint tea", "c1"], ["A+B", "c2"]]]


def test_graphs_give_the_rule():
    """Without the text report the graphs give the rule themselves, in the words of that report."""
    for lab in [*LABS.values(), ROOT / "02_STAR_Bloc/02_Examples/voting_lab"]:
        rules = re.findall(r"\brule\((.+?)\),", (lab / "play.mjs").read_text(encoding="utf8"))
        # Bloc STAR has its words in count-text.mjs, which the STAR Voting Lab uses too.
        report = (lab / "report.mjs").read_text(encoding="utf8") + (ROOT / "voting_lab/count-text.mjs").read_text(encoding="utf8")
        assert rules, lab
        assert any(said in report for rule in rules for said in re.findall(r"[A-Z][^'.]+\.", rule)), (lab, rules)


def test_small_screens_get_a_line():
    """A phone goes to the earlier page, which says so. A large screen never shows that line."""
    css = (ROOT / "voting_lab/lab.css").read_text(encoding="utf8")
    assert "#small-screen{display:none" in css
    assert "@media(max-width:700px){#small-screen{display:block}}" in css
    for lab in [*LABS.values(), ROOT / "02_STAR_Bloc/02_Examples/voting_lab"]:
        earlier = (lab / "play-classic.html").read_text(encoding="utf8")
        assert len(re.findall(r'<p id="small-screen">[^<]*On a computer[^<]*</p>', earlier)) == 1, lab
        assert "small-screen" not in (lab / "play.html").read_text(encoding="utf8"), lab


def test_colors_read_on_the_reports():
    """The names have the same colors on white and on the light background of the text report."""
    def light(color):
        parts = [int(color[i:i+2], 16)/255 for i in (1, 3, 5)]
        return sum(share*(v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4) for share, v in zip((.2126, .7152, .0722), parts))
    board, page = ((ROOT / "voting_lab" / name).read_text(encoding="utf8") for name in ("board.css", "yaml.css"))
    back = re.search(r"#report\{background:(#\w{6})", board)[1]
    assert f"background:{back}}}" in page
    colors = re.findall(r"\.((?:choice|flavor)-\w+)\{color:(#\w{6})", board)
    assert len(colors) > 9
    for name, color in colors:
        assert (light(back)+.05)/(light(color)+.05) >= 4.5, name


def test_every_choice_has_its_own_color():
    """New and earlier Labs share one set of colors. A flavor keeps its color, and no two choices get the same one."""
    sheets = [(ROOT / "voting_lab" / name).read_text(encoding="utf8") for name in ("board.css", "lab.css")]
    board, earlier = (dict(re.findall(r"\.(choice-\w+)\{([^}]+)\}", sheet)) for sheet in sheets)
    assert board == earlier
    assert {f"choice-{n}" for n in range(10)} | {"choice-milk", "choice-dark"} == set(board)
    code = """
      import {choiceColor} from './colors.mjs';
      import {readFileSync} from 'node:fs';
      const sets = JSON.parse(readFileSync(0,'utf8'));
      console.log(JSON.stringify(sets.map(names => names.map(name => choiceColor(names,name)))));
    """
    sets = [["Chocolate", "Vanilla", "Mint", "Strawberry"], ["Vanilla", "Chocolate", "Mint"], ["Dog", "Cat", "Fish"],
            ["Coffee", "Pistachio", "Lemon"], ["Peach", "Berry", "Lime", "Coconut"], ["Mint", "Tea", "Lime"],
            [f"Choice {n}" for n in range(10)]]
    run = subprocess.run([shutil.which("node") or "node", "--input-type=module", "-e", code], input=json.dumps(sets),
                         cwd=ROOT / "voting_lab", capture_output=True, text=True)
    assert run.returncode == 0, run.stderr
    colors = json.loads(run.stdout)
    assert colors[0] == ["choice-0", "choice-1", "choice-2", "choice-3"]
    assert colors[1] == ["choice-1", "choice-0", "choice-2"]
    assert colors[2] == ["choice-0", "choice-1", "choice-2"]
    assert all(len(set(found)) == len(found) and set(found) <= set(board) for found in colors), colors


def test_linked_pages_exist():
    """The stories and the menu link to Library pages, and MkDocs can't check links made by JavaScript."""
    for lab in LABS.values():
        text = "".join((lab / name).read_text(encoding="utf8") for name in ("lessons.mjs", "play.html"))
        links = json.loads(subprocess.run(
            ["node", "--input-type=module", "-e", "import {lessons} from './lessons.mjs'; console.log(JSON.stringify(Object.values(lessons).flatMap(({page,more}) => [page,more?.[1]]).filter(Boolean)))"],
            cwd=lab, capture_output=True, text=True, check=True).stdout)
        links += re.findall(r'href="(\.\./[^"#?]+\.html)', text)
        assert links
        # The same voters in the STAR Lab are on another site.
        for link in [link for link in links if not link.startswith("https://masiarek.github.io/star-secure-spec/")]:
            target = (lab / link.partition("#")[0]).resolve()
            assert any(page.is_file() for page in (target, target.with_suffix(".md"), target.with_name("README.md") if target.name == "index.html" else target)), (lab.parent.name, link)
