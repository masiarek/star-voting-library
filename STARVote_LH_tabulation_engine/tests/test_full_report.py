"""
The Labs' "Full report" link: 01_STAR/01_Learn/reporting/report_styles.html counts the
ballots in the link by itself, ties included. It must agree with this engine.
"""
import json
import random
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

ENGINE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ENGINE_DIR))
REPORTING = ENGINE_DIR.parent / "01_STAR" / "01_Learn" / "reporting"

import starvote  # noqa: E402
from starvote_larry_hastings import LotNumberTiebreaker, resolve_finalists, resolve_runoff  # noqa: E402

pytestmark = pytest.mark.skipif(shutil.which("node") is None, reason="needs Node")

SCRIPT = """
const {readFileSync} = require('node:fs'), vm = require('node:vm');
const page = {TextEncoder, URLSearchParams, Intl};
page.window = page.self = page.globalThis = page;
vm.createContext(page);
for (const file of ['report-parser.js','report_tools.js']) vm.runInContext(readFileSync(process.argv[1]+'/'+file,'utf8'),page);
vm.runInContext('this.read = link => { try { return ReportTools.fromLab(new URLSearchParams(link)); } catch (e) { return String(e.message); } }',page);
console.log(JSON.stringify(JSON.parse(readFileSync(0,'utf8')).map(page.read)));
"""


def read(links):
    run = subprocess.run(["node", "-e", SCRIPT, str(REPORTING)], input=json.dumps(links), text=True,
                         encoding="utf-8", capture_output=True, timeout=60)
    assert run.returncode == 0, run.stderr
    return json.loads(run.stdout)


def link(names, rows, lot=None, seats=None):
    parts = ["rows=" + ".".join("".join(map(str, row)) for row in rows)] + [f"choice={n}" for n in names]
    if lot:
        parts.append("draw=" + ".".join(str(names.index(n)) for n in lot))
    if seats:
        parts.append(f"seats={seats}")
    return "&".join(parts)


def test_reports_agree_with_the_engine():
    rng = random.Random(12)
    elections = []
    for i in range(1500):
        names = ["Chocolate", "Vanilla", "Mint", "Strawberry", "Coffee"][: 2 + i % 4]
        top = rng.choice([1, 2, 5])
        rows = [[rng.randrange(top + 1) for _ in names] for _ in range(rng.randrange(1, 8))]
        lot = rng.sample(names, len(names)) if rng.random() < 0.7 else None
        seats = rng.randrange(2, len(names)) if len(names) > 2 and rng.random() < 0.4 else None
        elections.append((names, rows, lot, seats))
    rungs = set()
    for (names, rows, lot, seats), reports in zip(elections, read([link(*e) for e in elections])):
        assert isinstance(reports, list), reports
        assert len(reports) == (seats or 1)
        order = lot or names
        ballots = [dict(zip(names, row)) for row in rows]
        method = starvote.bloc if seats else starvote.star
        won = starvote.election(method, ballots, seats=seats or 1,
                                tiebreaker=LotNumberTiebreaker(order, silent=True))
        won = won if isinstance(won, list) else [won]
        assert [r["result"]["result"]["winners"][0] for r in reports] == won, (names, rows, lot)
        for report, winner in zip(reports, won):
            priority = {c: k for k, c in enumerate(order)}
            pair, tie = resolve_finalists(ballots, priority)
            _, runoff = resolve_runoff(ballots, pair, priority)
            assert set(report["result"]["rounds"]["finalists"]) == set(pair)
            steps = {s["stage"]: s for s in report["result"]["tiebreaks"]}
            for stage, engine in (("finalists", tie), ("winner", runoff)):
                assert (stage in steps) == bool(engine), (names, rows, lot, stage)
                if engine:
                    assert steps[stage]["rung"] == engine["rung"], (names, rows, lot, stage)
                    assert set(steps[stage]["advanced"]) == set(engine["advanced"])
                    rungs.add((stage, engine["rung"]))
            for ballot in ballots:
                del ballot[winner]
    assert rungs >= {("finalists", r) for r in ("head-to-head", "five-star", "lot")} | {("winner", r) for r in ("score", "five-star", "lot")}


def test_a_broken_link_says_what_is_wrong():
    good = link(["Chocolate", "Vanilla", "Mint"], [[5, 2, 0], [0, 5, 2]])
    bad = [good.replace("520", "52"), good.replace("520", "526"), good.replace("rows=", "rose="), good + "&draw=0.0.1",
           good + "&draw=0.1.7", good + "&seats=3", good + "&seats=x", good.replace("Vanilla", "Mint"),
           "rows=.&choice=A&choice=B"]
    for text, report in zip(bad, read(bad)):
        assert isinstance(report, str) and report, text
    assert isinstance(read([good])[0], list)
