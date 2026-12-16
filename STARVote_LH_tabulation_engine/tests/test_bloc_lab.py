"""Compare the interactive Bloc STAR lessons with their sources and Python counts."""
import json
import random
import shutil
import subprocess
from pathlib import Path

import pytest
import yaml

import starvote
from starvote_larry_hastings import LotNumberTiebreaker, resolve_finalists, resolve_runoff

LAB = Path(__file__).resolve().parents[2] / "02_STAR_Bloc/02_Examples/voting_lab"
pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="Lab checks need Node.js")


def javascript(script, data=None):
    run = subprocess.run(
        ["node", "--input-type=module", "-e", script],
        input=json.dumps(data), cwd=LAB, capture_output=True, text=True, check=True,
    )
    return json.loads(run.stdout)


@pytest.fixture(scope="module")
def lessons():
    return javascript("import {lessons} from './scenarios.mjs'; console.log(JSON.stringify(lessons))")


def test_lesson_sources(lessons):
    assert next(iter(lessons.values()))["seats"] == 2
    for lesson in lessons.values():
        if not lesson["rows"]:
            assert "source" not in lesson
            continue
        stem = LAB.parent / lesson["source"]
        case = yaml.safe_load(stem.with_suffix(".yaml").read_text(encoding="utf8"))
        header, *rows = [line.split("#")[0].strip().split(",") for line in case["ballots"].splitlines()]
        assert header == lesson["names"]
        assert [list(map(int, row)) for row in rows] == lesson["rows"]
        assert case["num_winners"] == lesson["seats"]
        assert case.get("bv_election_id") == lesson.get("bv")
        if lesson.get("bv"):
            export = json.loads(Path(str(stem)+"_bv_export.json").read_text(encoding="utf8"))
            candidates = export["Election"]["races"][0]["candidates"]
            names = {c["candidate_id"]: c["candidate_name"] for c in candidates}
            assert lesson["lot"] == [names[k] for k in export["Results"][0]["perm"]]


def test_bloc_counts(lessons):
    rng = random.Random(37)
    inputs = []
    for key, lesson in lessons.items():
        n = len(lesson["names"])
        for seats in range(2, n):
            for rows in (lesson["rows"], [], [[0]*n], [[5]*n]*2,
                         *[[[rng.randrange(6) for _ in range(n)] for _ in range(rng.randrange(1,9))]
                           for _ in range(12)]):
                inputs.append([key, rows, seats])

    results = javascript("""
        import {lessons} from './scenarios.mjs';
        import {count, transcript} from './count.mjs';
        import {readFileSync} from 'node:fs';
        import assert from 'node:assert/strict';
        const inputs = JSON.parse(readFileSync(0,'utf8'));
        const answers = inputs.map(([key, rows, seats]) => {
          const item = lessons[key];
          const report = count(item,rows,seats);
          const text = transcript(item.title,rows,report);
          assert.equal(text.split('Bloc STAR Voting').length-1,1);
          assert.doesNotMatch(text,/undefined|NaN|Infinity/);
          for (const r of report.rounds) assert.ok(text.includes(r.result));
          return report.rounds;
        });
        assert.throws(()=>count(lessons.committee,[],1),RangeError);
        assert.throws(()=>count(lessons.committee,[],4),RangeError);
        console.log(JSON.stringify(answers));
    """, inputs)
    assert len(inputs) == len(results)
    for (key, rows, seats), rounds in zip(inputs, results):
        if not rows:
            assert rounds == []
            continue
        lesson = lessons[key]
        names = lesson["names"]
        lot = lesson.get("lot", names)
        priority = {name: i for i, name in enumerate(lot)}
        ballots = [dict(zip(names, row)) for row in rows]
        winners = starvote.election(starvote.bloc, ballots, seats=seats,
                                    tiebreaker=LotNumberTiebreaker(lot, silent=True))
        assert [names[r["winner"]] for r in rounds] == winners
        if lesson.get("source") and rows == lesson["rows"] and seats == lesson["seats"]:
            case = LAB.parent / (lesson["source"] + ".yaml")
            assert winners == yaml.safe_load(case.read_text(encoding="utf8"))["expected_winners"]
        for r in rounds:
            pair, _ = resolve_finalists(ballots, priority)
            winner, _ = resolve_runoff(ballots, pair, priority)
            a, b = [names[i] for i in r["pair"]]
            assert set(pair) == {a, b}
            assert names[r["winner"]] == winner
            assert set(names[i] for i in r["remaining"]) == set(ballots[0])
            assert r["votes"] == [sum(row[a] > row[b] for row in ballots),
                                  sum(row[b] > row[a] for row in ballots)]
            assert sum(r["votes"]) + r["equal"] == len(rows)
            for row in ballots:
                del row[winner]
