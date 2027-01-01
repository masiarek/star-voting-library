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
        import {glance, headline, countView, reportText, seatVote, story} from './report.mjs';
        import {choiceColor} from '../../../voting_lab/ballots.mjs';
        import {reportParts} from '../../../voting_lab/words.mjs';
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
          const report = count(item,item.rows,seats), {text,marks} = countView(report), lines = text.split('\\n');
          assert.doesNotMatch(text,/undefined|NaN|Infinity/);
          assert.ok(text.startsWith(item.rows.length ? '[Seat 1 · Scoring round]' : 'No ballots yet'));
          // Shares of the stars possible don't add up to 100, so only the runoffs have percentages.
          for (const block of text.split('\\n\\n')) assert.ok(!block.includes('%') || block.includes('Automatic runoff]'),block);
          const view = glance(report,item.rows.length);
          if (!item.rows.length) { assert.equal(view,null); continue; }
          // The page only adds color, and every choice and every winner has a row with its own.
          const painted = reportParts(text,item.names,choiceColor), named = painted.filter(([,kind]) => kind && kind !== 'section' && !kind.startsWith('draw'));
          assert.equal(painted.map(([part]) => part).join(''),text);
          assert.deepEqual([...new Set(named.map(([part]) => part))].sort(),[...item.names].sort());
          assert.deepEqual(named.slice(-report.rounds.length).map(([part]) => part),report.rounds.map(({winner}) => item.names[winner]));
          assert.equal(view.seats.length,seats);
          for (const [i,round] of report.rounds.entries()) {
            const other = round.pair.find(c => c !== round.winner);
            assert.equal(story(report)[i].endsWith(item.names[other]+' has more stars.'),report.scores[other] > report.scores[round.winner]);
            // Each round that ties has its steps on the screen. The matchups, one by one, are in the Full report only.
            assert.match(text,new RegExp('^'+item.names[round.winner]+' wins seat '+round.seat+'( by lot| by column order)?[.]$','m'));
            // Gold is the seat's winner and purple the other finalist, on every line with a badge.
            const from = lines.indexOf('[Seat '+round.seat+' · Scoring round]'), to = i+1 < report.rounds.length ? lines.indexOf('[Seat '+(round.seat+1)+' · Scoring round]') : lines.indexOf('[Winners]');
            const own = marks.filter(({at,badge}) => badge && at > from && at < to);
            for (const {at,role} of own) assert.equal(lines[at].trim().split(/ +— /)[0],item.names[role === 'winner' ? round.winner : other]);
            assert.equal(own.filter(({badge}) => badge === 'Winner').length,round.runoffSteps.some(({told}) => !told) ? 0 : 1);
            const steps = text.split('\\n\\n').filter(block => block.startsWith('[Seat '+round.seat+' ·') && /(tiebreaker|The draw|Column order)[\\]]/.test(block.split('\\n')[0])).join('\\n');
            assert.equal(steps.includes('· Scoring round · '),round.scoring.length > 0);
            assert.equal(steps.includes('· Automatic runoff · '),round.runoff.length > 0);
            assert.ok(!/ vs /.test(steps),steps);
            const votes = item.rows.map(row => seatVote(report,round,row));
            round.pair.forEach((c,k) => assert.equal(votes.filter(vote => vote === item.names[c]).length,round.votes[k]));
            assert.equal(votes.filter(vote => vote === 'Equal').length,round.equal);
            assert.equal(view.seats[i].votes[0].name,item.names[round.winner]);
            // With Equal Support as a bar, the bars hold every ballot.
            const {votes:bars,equal} = view.seats[i];
            assert.ok(Math.abs(bars[0].all.size+bars[1].all.size+(equal?.size ?? 0)-1) < 1e-9);
            for (const {n,all} of bars) assert.equal(all.size,n/item.rows.length);
          }
          for (const line of view.totals) assert.equal(line.n,report.scores[item.names.indexOf(line.name)]);
        }
        // A tie on the screen has the steps of the STAR Lab: a heading and a rule, a row for each choice, and where it stands.
        const ties = (names,rows,lot) => reportText(count({names,lot},rows,2)).split('\\n\\n').filter(block => block.startsWith('[Seat 1 · Scoring round · ')).map(block => block.split('\\n'));
        assert.deepEqual(ties(['Dark','Rocky','Fudge','Vanilla','Mint','Berry'],[[3,3,3,3,3,0]],['Fudge','Mint','Berry','Rocky','Dark','Vanilla']).at(-1),
          ['[Seat 1 · Scoring round · The draw]','The ballots don’t break this tie, so the order drawn in advance decides.','Draw · Fudge, Mint, Berry, Rocky, Dark, Vanilla.','Still tied · Dark, Rocky, Fudge, Vanilla, and Mint.','Fudge and Mint advance by lot.']);
        // The draw is set before the ballots, so its line has a band, and each name has its color.
        assert.deepEqual(reportParts('Draw · Fudge, Mint.',['Fudge','Mint'],choiceColor).map(([,kind]) => kind.split(' ')[0]),['draw','draw','draw','draw','draw']);
        // Four draws in this count. The order and the tie rule are printed once.
        const same = {names:['Dark','Rocky','Fudge','Vanilla','Mint','Berry'],lot:['Fudge','Mint','Berry','Rocky','Dark','Vanilla']}, all = reportText(count(same,[[3,3,3,3,3,0]],2));
        assert.deepEqual(['The draw]','Draw ·','in advance decides','same draw decides','Tie rule ·'].map(words => all.split(words).length-1),[4,1,1,3,1]);
        assert.deepEqual(ties(['Chocolate','Vanilla','Mint'],[[0,1,1],[0,2,1],[5,4,3],[5,3,5]],['Chocolate','Vanilla','Mint']),
          [['[Seat 1 · Scoring round · First tiebreaker]','Tie rule · the STAR Voting Library’s.','Compare the tied choices one on one.','The choice with the fewest matchups lost comes first.',
            '   Vanilla        —  0 lost  —  1st','   Chocolate      —  1 lost  —  Tied for 2nd','   Mint           —  1 lost  —  Tied for 2nd','Vanilla advances, but there’s still a two-way tie for second.',
            'Now compare only Chocolate and Mint, on the same ballots.','   Mint           —    2  —  2nd','   Chocolate      —    1  —  Out','   Equal Support  —    1','Vanilla and Mint advance.']]);
        console.log('true');
    """)


def test_stories_follow_the_ballots():
    """Each ballot the button adds has a story, and every number in it matches the count."""
    javascript("""
        import {lessons, storyOf} from './scenarios.mjs';
        import {count} from './count.mjs';
        import {story} from './report.mjs';
        import assert from 'node:assert/strict';
        const told = [
          ['first',1,'Mint is close',['Vanilla 15','Mint 13'],[['Chocolate','Vanilla',4,2],['Vanilla','Mint',4,2]]],
          ['first',2,'Mint wins seat 1, not seat 2',['Mint 18','Vanilla 15'],[['Mint','Chocolate',4,3],['Chocolate','Vanilla',5,2]]],
          ['chocolate',1,'Each group gets a seat',['Milk 21','Vanilla 20','Dark 18'],[['Milk','Vanilla',4,4],['Vanilla','Dark',4,4]]],
          ['chocolate',2,'Vanilla wins seat 1',[],[['Vanilla','Milk',5,4],['Milk','Dark',6,2]]]
        ];
        for (const [key,n,title,stars,seats] of told) {
          const item = lessons[key], ballots = [...item.rows,...Array(n).fill(item.add)], report = count(item,ballots,item.seats);
          const [tip,text] = storyOf(item,ballots,item.seats);
          assert.equal(tip,title);
          for (const line of stars) {
            const [name,total] = line.split(' ');
            assert.equal(report.scores[item.names.indexOf(name)],Number(total),line);
            assert.ok(text.includes(total),line);
          }
          report.rounds.forEach(({pair,votes,winner},i) => {
            const [won,lost,x,y] = seats[i], at = pair.indexOf(winner);
            assert.deepEqual([item.names[winner],item.names[pair[1-at]],votes[at],votes[1-at]],[won,lost,x,y],title);
            assert.ok(text.includes(x+'–'+y),title+' '+x+'–'+y);
          });
        }
        for (const [key,item] of Object.entries(lessons)) {
          assert.equal((item.then ?? []).length,told.filter(([name]) => name === key).length,key);
          assert.equal(!!item.then,!!item.add,key);
          assert.equal(!!item.tried,!!item.try,key);
          assert.deepEqual(storyOf(item,item.rows,item.seats),[item.question,item.lesson],key);
          if (!item.rows.length) continue;
          // No story fits another ballot, a ballot too many or another number of winners.
          assert.equal(storyOf(item,item.rows.slice(1),item.seats),null,key);
          if (item.add) assert.equal(storyOf(item,[...item.rows,...Array(item.then.length+1).fill(item.add)],item.seats),null,key);
          if (item.tried) assert.deepEqual(storyOf(item,item.rows,item.try),item.tried,key);
        }
        const third = key => story(count(lessons[key],lessons[key].rows,3))[2], {scores} = count(lessons.council,lessons.council.rows,3);
        assert.equal(third('committee'),'Seat 3 · Ann and Bob tie 1 to 1. Ann wins by column order.');
        assert.equal(third('council'),'Seat 3 · Bex beats Dov 3 to 2. Dov has more stars.');
        assert.deepEqual([scores[3],scores[1]],[10,9]);
        console.log('true');
    """)


def test_full_report(lessons):
    """The Full report is valid YAML, and every number in it matches the ballots and the engine."""
    rng = random.Random(11)
    pool = ["Chocolate", "Vanilla", "Mint", "No", "on", "2 scoops", "A, B", "x: y", "Côte d’Or"]
    inputs = [{"title": item["title"], "names": item["names"], "lot": item.get("lot"), "seats": seats, "cells": item["rows"], "bv": item.get("bv")}
              for item in lessons.values() if item["rows"] for seats in range(2, len(item["names"]))]
    for i in range(150):
        names = rng.sample(pool, rng.randrange(3, 8))
        rows = [[rng.choice([None, *range(6 if i % 3 else 3)]) for _ in names] for _ in range(rng.randrange(1, 12))]
        inputs.append({"title": f"Random: {i}", "names": names, "lot": rng.sample(names, len(names)) if i % 4 else None,
                       "seats": rng.randrange(2, len(names)), "cells": [row for row in rows if any(v is not None for v in row)] or [[1]*len(names)],
                       "voters": i % 5 == 0})
    texts = javascript("""
        import {readReport, reportLink, yamlReport} from './full-report.mjs';
        import {parts} from '../../../voting_lab/yaml.mjs';
        import {nextVoter} from '../../../voting_lab/ballots.mjs';
        import {ballotsHash, linkedBallots} from '../../../voting_lab/lab-link.mjs';
        import {readFileSync} from 'node:fs';
        import assert from 'node:assert/strict';
        const texts = JSON.parse(readFileSync(0,'utf8')).map(item => {
          const voters = [];
          item.cells.forEach((_,i) => voters.push(item.voters ? 'J. Lee: "'+i+'" #1' : nextVoter(voters,item.names)));
          const link = reportLink({...item,voters}), given = readReport(link.slice(link.indexOf('#')));
          assert.deepEqual([given.names,given.lot ?? null,given.seats,given.cells,given.voters,given.bv],[item.names,item.lot ?? null,item.seats,item.cells,voters,item.bv ?? null]);
          assert.equal(link.includes('voter='),!!item.voters);
          // Copy link brings the same ballots and seats back, and only into the scenario they came from.
          const saved = ballotsHash(link,item.cells,voters,{ballots:[],voters:[]}), back = linkedBallots(saved,readReport,item,100);
          assert.deepEqual([back.cells,back.voters,back.seats,back.error],[item.cells,voters,item.seats,undefined]);
          assert.doesNotMatch(saved,/title=|bv=/);
          assert.equal(ballotsHash(link,item.cells,voters,{ballots:item.cells,voters}),'');
          for (const other of [undefined,{...item,names:[...item.names].reverse()},{...item,lot:[...item.lot ?? item.names].reverse()}]) assert.ok(linkedBallots(saved,readReport,other,100).error);
          const text = yamlReport(given);
          assert.equal(parts(text).map(([part]) => part).join(''),text);
          assert.doesNotMatch(text,/undefined|NaN|DIFFERENT|\\t| \\n/);
          return text;
        });
        const good = '#seats=2&rows=5-0&choice=A&choice=B&choice=C';
        assert.deepEqual(readReport(good).cells,[[5,null,0]]);
        for (const bad of ['','#seats=3&rows=500&choice=A&choice=B&choice=C','#seats=2&rows=506&choice=A&choice=B&choice=C','#seats=2&rows=---&choice=A&choice=B&choice=C',
          '#seats=2&rows=500&choice=A&choice=B&choice=B','#seats=2&rows=50&choice=A&choice=B&choice=C',good+'&draw=0.1.1']) assert.equal(readReport(bad),null,bad);
        console.log(JSON.stringify(texts));
    """, inputs)
    for item, text in zip(inputs, texts, strict=True):
        names, rows = item["names"], [[v or 0 for v in row] for row in item["cells"]]
        ballots = [dict(zip(names, row)) for row in rows]
        case = yaml.safe_load(text)
        listed = case["candidates"]
        coded = isinstance(listed[0], dict)
        assert [c["name"] for c in listed] == names if coded else listed == names
        code = dict(zip(names, [c["code"] for c in listed] if coded else names))
        header, *grid = [line.split("#")[0].strip().split(",") for line in case["ballots"].splitlines()]
        assert header == list(code.values())
        assert [[None if v == "-" else int(v) for v in row] for row in grid] == item["cells"]
        assert (case["voting_method"], case["num_winners"], case["format_version"]) == ("Bloc STAR", item["seats"], 1)
        assert case.get("lot_numbers") == ([code[n] for n in item["lot"]] if item["lot"] else None)
        winners = starvote.election(starvote.bloc, [dict(b) for b in ballots], seats=item["seats"],
                                    tiebreaker=LotNumberTiebreaker(item["lot"] or names, silent=True))
        assert case["expected_winners"] == [code[n] for n in winners]

        report = case["lab_report"]
        totals = {n: sum(b[n] for b in ballots) for n in names}
        priority = {n: i for i, n in enumerate(item["lot"] or names)}
        left = [dict(b) for b in ballots]
        for seat, winner in enumerate(winners, 1):
            scoring, runoff = report[f"seat_{seat}"]["scoring_round"], report[f"seat_{seat}"]["automatic_runoff"]
            assert scoring["stars"] == {n: totals[n] for n in left[0]}
            assert set(scoring["finalists"]) == set(resolve_finalists(left, priority)[0])
            assert runoff["winner"] == winner
            a, b = scoring["finalists"]
            votes = {a: sum(x[a] > x[b] for x in ballots), b: sum(x[b] > x[a] for x in ballots)}
            votes["Equal Support"] = len(ballots) - sum(votes.values())
            expressed = votes[a] + votes[b]
            assert {n: v["votes"] for n, v in runoff["votes"].items()} == votes
            assert {n: len(v) for n, v in runoff["voters"].items()} == votes
            for n, line in runoff["votes"].items():
                assert float(line["of_all_ballots"].strip("%")) == pytest.approx(100*votes[n]/len(ballots), abs=.0501)
                if n != "Equal Support" and expressed:
                    assert float(line["of_ballots_with_a_preference"].strip("%")) == pytest.approx(100*votes[n]/expressed, abs=.0501)
            assert (runoff["decided_by"] == "runoff votes") == (votes[a] != votes[b])
            for row in left:
                del row[winner]
        for i, n in enumerate(names):
            line, given = report["scores"][n], [row[i] for row in item["cells"]]
            assert [line[k] for k in range(6)] + [line["blank"]] == [given.count(k) for k in range(6)] + [given.count(None)]
            assert line["stars"] == totals[n]
        pairs = report["head_to_head"]["pairs"]
        assert len(pairs) == len(names)*(len(names)-1)//2
        for pair in pairs:
            (a, x), (b, y), (_, equal) = pair.items()
            assert (x, y, equal) == (sum(z[a] > z[b] for z in ballots), sum(z[b] > z[a] for z in ballots), sum(z[a] == z[b] for z in ballots))
        assert report["checks"] == {"stars": "same", "runoff_votes": "same"}
        # Another method is there only when it clearly elects somebody else.
        counts = {"Score Voting": totals} | {f"Approval Voting if {label} mean yes": {n: sum(b[n] >= least for b in ballots) for n in names}
                                             for least, label in ((3, "3 or more stars"), (4, "4 or 5 stars"), (5, "5 stars"))}
        elsewhere = {}
        for method, votes in counts.items():
            place = sorted(votes.values(), reverse=True)
            top = [n for n in sorted(names, key=lambda n: -votes[n]) if votes[n] >= place[item["seats"]-1]]
            if len(top) == item["seats"] and set(top) != set(winners):
                elsewhere[method] = " and ".join(top) if len(top) == 2 else ", ".join(top[:-1])+", and "+top[-1]
        others = report.get("other_methods", {})
        assert {m: v["winners"] for m, v in others.items() if m != "note"} == elsewhere
        assert ("other_methods" in report) == bool(elsewhere)
