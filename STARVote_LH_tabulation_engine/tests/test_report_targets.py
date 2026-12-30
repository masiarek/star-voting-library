"""Keep the proposed report tables, machine downloads and group examples in agreement."""
import itertools
import json
import shutil
import subprocess
import sys
from pathlib import Path

import jsonschema
import pytest

ENGINE = Path(__file__).resolve().parents[1]
REPORTS = ENGINE.parent / "01_STAR/01_Learn/reporting"
EXAMPLES = REPORTS / "report_examples"


def test_report_targets_current():
    subprocess.run([sys.executable, str(ENGINE / "tools_adam/scripts/build_report_targets.py"),
                    "--check"], check=True)


def test_published_examples():
    schema = json.loads((ENGINE / "star_result.schema.json").read_text(encoding="utf-8"))
    for method in ("star", "bloc"):
        result = json.loads((EXAMPLES / (method + ".json")).read_text(encoding="utf-8"))
        jsonschema.validate(result, schema)
        assert result["result"]["matches_expected"]
        if method == "star":
            assert result["result"]["winners"] == ["Vanilla"]
            assert result["election"]["lot_order"] == ["Vanilla", "Fudge", "Dark", "Rocky", "Strawberry", "Mint"]
            assert [(event["stage"], event["rung"]) for event in result["tiebreaks"]] == [
                ("finalists", "lot"), ("winner", "lot")]
            assert result["rounds"]["runoff"]["decided_voters"] == 0
            assert all(cell == {"for": 0, "equal_support": 6, "against": 0}
                       for row in result["pairwise"]["prefer"].values() for cell in row.values())
        else:
            assert result["result"]["winners"] == ["Croissant", "Almond", "Brioche"]
            assert result["tiebreaks"] == []


@pytest.mark.skipif(shutil.which("node") is None, reason="needs Node")
def test_grouping_keeps_the_same_finalists_and_counts():
    # Run the very function that builds the displayed rows, without a browser.
    script = r"""
const fs = require("fs"), vm = require("vm");
const read = file => fs.readFileSync(process.argv[1] + "/" + file, "utf8");
const data = read("report_examples/groups.js");
const view = read("report_breakdowns.js");
const tests = JSON.parse(process.argv[2]);
const context = {tests,window:{addEventListener(){}}};
console.log(JSON.stringify(vm.runInNewContext(data + "\n" + view +
    `
tests.map(([k,s,v]) => {
        const data = elections[k], seat = data.seats[s], rows = group(data,s,v);
        const colors = data.names.map(name => palette[name]);
        if (!colors.every(Boolean) || new Set(colors).size !== colors.length) throw Error("color mapping");
        if (!reconciles(data,seat.votes,rows)) throw Error("totals");
        const result = [seat, rows];
        rows[0].votes[0]++;
        if (reconciles(data,seat.votes,rows)) throw Error("inconsistent votes accepted");
        rows[0].votes[0]--;
        return result;
    })`,context)));
"""
    cases = [
        ("star", 0, ["Vanilla", "Fudge"], [0, 0, 6], [15]*6),
        ("bloc", 0, ["Croissant", "Almond"], [25, 6, 0], [120, 117, 133, 20, 11]),
        ("bloc", 1, ["Almond", "Brioche"], [6, 5, 20], [120, 117, 133, 20, 11]),
        ("bloc", 2, ["Brioche", "Danish"], [31, 0, 0], [120, 117, 133, 20, 11]),
    ]
    views = list(itertools.product(cases, ("district", "room", "mode", "all")))
    queries = [[case[0], case[1], view] for case, view in views]
    result = subprocess.check_output(["node", "-e", script, str(REPORTS), json.dumps(queries)], text=True)
    for ((case, view), (seat, rows)) in zip(views, json.loads(result), strict=True):
        method, number, finalists, votes, stars = case
        assert seat == dict(pair=finalists, votes=votes, winner=finalists[0])
        for key, expected in [("votes", votes), ("stars", stars)]:
            assert [sum(col) for col in zip(*(r[key] for r in rows), strict=True)] == expected
        assert all(sum(row["votes"]) == row["ballots"] for row in rows)
        if view == "room":
            assert sum(r["ballots"] for r in rows if r["label"] == "No room · mail") == (2 if method == "star" else 6)
        if number == 1 and view == "district":
            assert [(r["label"], r["votes"]) for r in rows] == [("North", [1, 3, 10]), ("South", [5, 2, 10])]
