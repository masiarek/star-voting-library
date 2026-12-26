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


def test_finalist_tie_explanations():
    javascript("""
        import {lessons} from './scenarios.mjs';
        import {count, finalistTie, transcript} from './count.mjs';
        import assert from 'node:assert/strict';
        const item = lessons.committee;
        const report = count(item,item.rows,2);
        const [first,second] = report.rounds;
        assert.equal(first.scoringSteps.length,0);
        assert.equal(second.runoff.length,0);
        assert.deepEqual(second.pair,[2,0]);
        const explanation = finalistTie(report,second);
        assert.equal(explanation.title,'Why did Ann advance?');
        assert.match(explanation.lines.join(' '),/Ann 0, Bob 0.*column order.*Ann → Bob.*Cal wins the runoff 2–0.*if Bob/);

        // Change only the recorded order. Cal still wins against Bob.
        const drawn = {...item,lot:['Don','Bob','Ann','Cal']};
        const replay = count(drawn,item.rows,2);
        assert.deepEqual(replay.rounds[1].pair,[2,1]);
        assert.equal(replay.rounds[1].winner,2);
        assert.match(finalistTie(replay,replay.rounds[1]).lines.join(' '),/recorded draw.*Bob → Ann/);

        // Stop at the first decisive test, even with a recorded order.
        for (const [rows,n] of [
          [[[3,2,5,0],[3,2,5,0],[0,2,5,0]],1],
          [[[5,4,5,0],[1,2,5,0]],2]
        ]) {
          const run = count(drawn,rows,2);
          const seat = run.rounds[0];
          assert.equal(seat.scoringSteps.length,n);
          assert.deepEqual(seat.pair,[2,0]);
          assert.doesNotMatch(finalistTie(run,seat).lines.join(' '),/recorded draw/);
        }
        const rows = [[0,0,0,0]];
        const tied = count(item,rows,2);
        assert.equal(finalistTie(tied,tied.rounds[0]).title,'Why did Ann and Bob advance?');
        assert.match(transcript(item.title,rows,tied),/Ann wins seat 1 by column order/);
        assert.doesNotMatch(transcript(item.title,rows,tied),/by lot/);
        console.log('true');
    """)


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


def test_one_screen_report(lessons):
    """The new page prints the same count as the engine: headline, seat lines, text and bars."""
    javascript("""
        import {lessons, menu} from './scenarios.mjs';
        import {count} from './count.mjs';
        import {glance, headline, reportText, seatVote, story} from './report.mjs';
        import assert from 'node:assert/strict';
        const of = (key,seats = lessons[key].seats,extra = []) => count(lessons[key],[...lessons[key].rows,...extra],seats);

        // Every scenario on the menu exists. blank is the page's own empty grid.
        for (const key of Object.values(menu).flat()) assert.ok(key === 'blank' || lessons[key],key);

        const first = of('first');
        assert.equal(headline(first),'Chocolate and Vanilla win');
        assert.deepEqual(story(first),['Seat 1 · Chocolate beats Vanilla 3 to 2.','Seat 2 · Vanilla beats Mint 4 to 1.']);
        // The lesson adds one Mint fan, then another. Mint wins the first seat, not the second.
        const {add} = lessons.first;
        assert.match(story(of('first',2,[add])).join(' '),/Seat 1 · Chocolate beats Vanilla 4 to 2. Seat 2 · Vanilla beats Mint 4 to 2/);
        assert.equal(story(of('first',2,[add,add]))[0],'Seat 1 · Mint beats Chocolate 4 to 3. Chocolate has more stars.');

        assert.deepEqual(story(of('chocolate')),['Seat 1 · Milk beats Dark 4 to 2.','Seat 2 · Dark beats Vanilla 4 to 3.']);
        assert.equal(headline(of('chocolate',2,[lessons.chocolate.add])),'Milk and Vanilla win');
        assert.equal(story(of('draw'))[0],'Seat 1 · Dan and Ada tie 1 to 1. Dan wins by lot.');

        // Each flavor beats one and loses to one, so the draw picks the finalists of seat 1.
        const cycle = [[5,2,0],[0,5,2],[2,0,5]], flavors = {names:['Chocolate','Vanilla','Mint'],lot:['Mint','Vanilla','Chocolate']};
        assert.equal(story(count(flavors,cycle,2))[0],'Seat 1 · Mint and Vanilla reached the runoff by lot. Vanilla beats Mint 2 to 1.');
        assert.equal(story(count({names:flavors.names},cycle,2))[0],'Seat 1 · Chocolate and Vanilla reached the runoff by column order. Chocolate beats Vanilla 2 to 1.');
        assert.equal(story(of('committee'))[1],'Seat 2 · Ann reached the runoff by column order. Cal beats Ann 2 to 0.');

        for (const [key,item] of Object.entries(lessons)) for (let seats=2; seats<item.names.length; seats++) {
          const report = count(item,item.rows,seats), text = reportText(item.title,item.rows,report,true);
          assert.equal(text.split('Bloc STAR Voting').length-1,1);
          assert.doesNotMatch(text,/undefined|NaN|Infinity/);
          // The screen starts with the count. The saved file also says what was counted.
          assert.ok(text.startsWith('[Bloc STAR Voting · '+seats+' winners]\\n'+item.title+' · Practice\\n\\n'));
          const shown = reportText(item.title,item.rows,report);
          assert.ok(shown.startsWith(item.rows.length ? '[Seat 1 · Scoring round]' : 'No ballots yet'));
          assert.ok(text.endsWith(shown));
          // Shares of the stars possible don't add up to 100, so only the runoffs have percentages.
          for (const block of shown.split('\\n\\n')) assert.ok(!block.includes('%') || block.includes('Automatic runoff]'),block);
          const view = glance(report,item.rows.length);
          if (!item.rows.length) { assert.equal(view,null); continue; }
          assert.equal(view.seats.length,seats);
          for (const [i,round] of report.rounds.entries()) {
            const other = round.pair.find(c => c !== round.winner);
            assert.equal(story(report)[i].endsWith(item.names[other]+' has more stars.'),report.scores[other] > report.scores[round.winner]);
            assert.ok(text.includes(round.result));
            for (const line of [...round.scoring,...round.runoff]) assert.ok(text.includes(line));
            const votes = item.rows.map(row => seatVote(report,round,row));
            round.pair.forEach((c,k) => assert.equal(votes.filter(vote => vote === item.names[c]).length,round.votes[k]));
            assert.equal(votes.filter(vote => vote === 'Equal').length,round.equal);
            assert.equal(view.seats[i].votes[0].name,item.names[round.winner]);
          }
          for (const line of view.totals) assert.equal(line.n,report.scores[item.names.indexOf(line.name)]);
        }
        console.log('true');
    """)
