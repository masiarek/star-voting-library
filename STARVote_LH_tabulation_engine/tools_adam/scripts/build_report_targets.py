"""Refresh the two reporting examples. Run with --check to detect drift.

The engine owns the results. The places and modes below are an invented
partition of the two teaching cases, never election data. The viewer only
adds up the contributions of those groups for a *fixed* pair of finalists.
"""
from __future__ import annotations

import json
import re
import sys
from collections import Counter
from pathlib import Path

from build_report_gallery import OUT, REPO, ballot_groups, engine_json

REPORTS = OUT.parent
EXAMPLES = REPORTS / "report_examples"
STAR = REPO / "01_STAR/03_Criteria/tie_break_ladder/cases/bv2393_2qtyh3_six_flavors_same_score.yaml"
BLOC = REPO / "02_STAR_Bloc/02_Examples/bloc_shapes/cases/bloc_equal_support_seat.yaml"

# Columns after the mode give the number of ballots of each pattern, in
# ballot_groups order. A mail ballot has a district but no voting room.
PLACES = {
    "star": [
        ("North", "School A", "Early in person", 1, 0, 0, 0, 0, 0),
        ("North", "School B", "Election day", 0, 0, 0, 1, 0, 0),
        ("North", None, "Mail", 0, 0, 0, 0, 0, 1),
        ("South", "Hall A", "Early in person", 0, 1, 0, 0, 0, 0),
        ("South", "Hall B", "Election day", 0, 0, 1, 0, 0, 0),
        ("South", None, "Mail", 0, 0, 0, 0, 1, 0),
    ],
    "bloc": [
        ("North", "School A", "Early in person", 3, 0, 0),
        ("North", "School A", "Election day", 3, 1, 0),
        ("North", "School B", "Early in person", 1, 0, 1),
        ("North", "School B", "Election day", 1, 0, 1),
        ("North", None, "Mail", 2, 0, 1),
        ("South", "Hall A", "Early in person", 1, 1, 0),
        ("South", "Hall A", "Election day", 3, 1, 0),
        ("South", "Hall B", "Early in person", 2, 1, 0),
        ("South", "Hall B", "Election day", 2, 1, 2),
        ("South", None, "Mail", 2, 1, 0),
    ],
}


def table(head, rows, numeric=()):
    def line(row):
        return "| " + " | ".join(map(str, row)) + " |"
    return "\n".join([line(head), line(["---:" if i in numeric else "---" for i in range(len(head))]),
                      *map(line, rows)])


def example(method: str, path: Path, blocks: dict):
    names, groups, source = ballot_groups(path)
    result = engine_json(path)
    order = result["election"]["lot_order"]
    totals = {row["candidate"]: row["value"] for row in result["rounds"]["scoring"]}
    winners = result["result"]["winners"]
    pairwise = result["pairwise"]["prefer"]
    cast = result["election"]["ballots_cast"]
    patterns = [(count, list(map(int, scores))) for count, scores in groups]
    # Reconcile the synthetic assignments with the actual ballot multiset.
    if [sum(col) for col in zip(*(r[3:] for r in PLACES[method]), strict=True)] != [n for n, _ in patterns]:
        raise ValueError(f"Check {method} group assignments against {path.name}")

    def pair(a, b):
        p = pairwise[a][b]
        return p["for"], p["equal_support"], p["against"]

    def show(key, *args):
        blocks[method + "-" + key] = table(*args)

    counts = {name: Counter() for name in names}
    for count, scores in patterns:
        for name, score in zip(names, scores, strict=True):
            counts[name][score] += count
    show("distribution", ["Choice", 5, 4, 3, 2, 1, 0, "Stars", "Mean"],
         [[n, *[counts[n][k] for k in range(5, -1, -1)], totals[n], f"{totals[n]/cast:.2f}"] for n in totals],
         range(1, 9))
    show("matrix", ["Row vs column", *names],
         [[n, *["—" if n == m else "–".join(map(str, pair(n, m))) for m in names]] for n in names])

    if method == "star":
        voters = [line.split("#")[1].strip() for line in source["ballots"].splitlines()[1:]]
        show("ballots", ["Voter", *names],
             [[v, *row] for v, (_, row) in zip(voters, patterns, strict=True)], range(1, 7))
        first, second = result["rounds"]["finalists"]
        pairs = [(first, second)]
        show("draw", ["Flavor", "Stars", "S1 · Losses", "S2 · Fives", "S3 · Draw position", "Outcome"],
             [[n, totals[n], sum(p["against"] > p["for"] for p in pairwise[n].values()),
               counts[n][5], i, "Advances" if n in pairs[0] else "Out"] for i, n in enumerate(order, 1)],
             [1, 2, 3, 4])
        a, _, b = pair(first, second)
        show("finish", ["Check", first, second, "Outcome"],
             [["Runoff votes", a, b, "Tie"], ["R1 · Total stars", totals[first], totals[second], "Tie"],
              ["R2 · Five-star ratings", counts[first][5], counts[second][5], "Tie"],
              ["R3 · A draw", order.index(first)+1, order.index(second)+1, winners[0] + " wins"]], [1, 2])
    else:
        # The JSON has no per-seat runoff array. The pairs here are from
        # the published text report. Only use its rows for this one case.
        pairs = [("Croissant", "Almond"), ("Almond", "Brioche"), ("Brioche", "Danish")]
        show("ballots", ["Ballots", *names], [[n, *row] for n, row in patterns], range(6))
        seats, checks = [], []
        for seat, ((first, second), winner) in enumerate(zip(pairs, winners, strict=True), 1):
            a, equal, b = pair(first, second)
            seats.append([seat, f"{first} {a}", f"{second} {b}", equal, winner])
            checks.append([seat, f"{first} {totals[first]}", f"{second} {totals[second]}",
                           f"{a} + {b} + {equal} = {a+b+equal}", winner])
        show("seats", ["Seat", "Votes for first", "Votes for second", "Equal Support", "Winner"], seats, [3])
        show("checks", ["Seat", "First · stars", "Second · stars", "Votes + votes + equal", "Remove"], checks)

    # Only publish the small synthetic examples and the aggregate counts needed by the viewer.
    rows = []
    for district, room, mode, *weights in PLACES[method]:
        marks = [dict(zip(names, scores)) for k, (_, scores) in zip(weights, patterns) for _ in range(k)]
        rows.append(dict(district=district, room=room, mode=mode, ballots=len(marks),
                         stars=[sum(row[n] for row in marks) for n in names],
                         votes=[[sum(row[a] > row[b] for row in marks), sum(row[a] < row[b] for row in marks),
                                 sum(row[a] == row[b] for row in marks)] for a, b in pairs]))
    return result, dict(names=names, rows=rows, totals=[totals[n] for n in names], cast=cast,
                        seats=[dict(pair=[a, b], winner=w, votes=[pair(a, b)[i] for i in (0, 2, 1)])
                               for (a, b), w in zip(pairs, winners, strict=True)])


def outputs():
    blocks, viewer = {}, {}
    for method, path in [("star", STAR), ("bloc", BLOC)]:
        result, viewer[method] = example(method, path, blocks)
        yield EXAMPLES / (method + ".json"), json.dumps(result, ensure_ascii=False, indent=2) + "\n"
    yield EXAMPLES / "groups.js", ("// Generated by build_report_targets.py. Fictional groups.\n"
                                   "const elections = " + json.dumps(viewer, ensure_ascii=False) + ";\n")
    page = REPORTS / "draw_and_close_seat.md"
    text = page.read_text(encoding="utf-8")
    for key, content in blocks.items():
        begin, end = "<!-- sample:" + key + " -->", "<!-- /sample -->"
        if text.count(begin) != 1 or end not in text.split(begin)[1]:
            raise ValueError(f"Missing or duplicate block {key}")
        text = re.sub(begin + ".*?" + end, lambda _: f"{begin}\n\n{content}\n\n{end}", text, flags=re.S)
    yield page, text


if __name__ == "__main__":
    for file, content in outputs():
        if "--check" in sys.argv:
            if not file.exists() or file.read_text(encoding="utf-8") != content:
                sys.exit(f"{file.name} is stale. Run {Path(__file__).name}")
        else:
            file.parent.mkdir(exist_ok=True)
            file.write_text(content, encoding="utf-8")
