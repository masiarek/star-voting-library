"""Recount sample elections, check the robustness table and print its summaries.

The counts here are written from the rules and share no code with the Rust program.
"""

import csv
import io
import subprocess
import sys
from fractions import Fraction
from functools import partial
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def star(scores, draw):
    names = range(len(scores[0]))
    total = [sum(b[c] for b in scores) for c in names]
    fives = [sum(b[c] == 5 for b in scores) for c in names]

    def beats(a, b):
        return sum((x[a] > x[b]) - (x[a] < x[b]) for x in scores) > 0

    # Total stars, matchups won inside the tied group, five-star counts, the draw.
    ladder = [
        lambda c, tied: total[c],
        lambda c, tied: sum(beats(c, d) for d in tied if d != c),
        lambda c, tied: fives[c],
        lambda c, tied: -draw.index(c),
    ]

    def advance(tied, seats, step=0):
        if len(tied) <= seats:
            return tied
        value = {c: ladder[step](c, tied) for c in tied}
        chosen = []
        for v in sorted(set(value.values()), reverse=True):
            level = [c for c in tied if value[c] == v]
            if len(level) > seats - len(chosen):
                return chosen + advance(level, seats - len(chosen), step + 1)
            chosen += level
            if len(chosen) == seats:
                return chosen

    pair = a, b = advance(list(names), 2)
    if beats(a, b) or beats(b, a):
        return (a if beats(a, b) else b), set(pair)
    return max(pair, key=lambda c: (total[c], fives[c], -draw.index(c))), set(pair)


def instant_runoff(levels, draw, share):
    """Each ballot is a list of groups. `share` sets what a tied group is worth."""
    left = set(draw)
    while len(left) > 1:
        last_two = set(left)
        votes = dict.fromkeys(left, Fraction(0))
        for ballot in levels:
            top = next(g & left for g in ballot if g & left)
            for c in top:
                votes[c] += share(len(top))
        low = min(votes.values())
        left.remove(max((c for c in left if votes[c] == low), key=draw.index))
    return left.pop(), last_two


def recount(row):
    scores = [[int(x) for x in b] for b in row["scores"].split("/")]
    orders = [[int(x) for x in b] for b in row["rankings"].split("/")]
    draw = [int(x) for x in row["draw"]]
    for marks, order in zip(scores, orders):
        assert sorted(order) == sorted(draw)
        assert all(marks[a] >= marks[b] for a, b in zip(order, order[1:]))
    groups = [
        [{c for c in draw if marks[c] == v} for v in range(5, -1, -1)]
        for marks in scores
    ]
    strict = [[{c} for c in order] for order in orders]
    star_winner, finalists = star(scores, draw)
    irv_winner, last_two = instant_runoff(strict, draw, lambda size: 1)
    if finalists == last_two:
        # Proposition 1 in theory.md. A final margin above the number of voters who
        # scored both finalists equally guarantees one winner.
        a, b = finalists
        equal = sum(marks[a] == marks[b] for marks in scores)
        margin = sum(1 if o.index(a) < o.index(b) else -1 for o in orders)
        assert abs(margin) <= equal or star_winner == irv_winner, row
    return dict(
        star=star_winner,
        irv=irv_winner,
        approval_irv=instant_runoff(groups, draw, lambda size: 1)[0],
        split_irv=instant_runoff(groups, draw, lambda size: Fraction(1, size))[0],
    )


def program(*option):
    command = ["cargo", "run", "--locked", "--release", "--bin", "robustness", "--"]
    return subprocess.run(
        [*command, *option], cwd=ROOT, check=True, capture_output=True, text=True
    ).stdout


def check_sample():
    rows = list(csv.DictReader(io.StringIO(program("sample"))))
    for row in rows:
        ours = {name: str(winner) for name, winner in recount(row).items()}
        assert ours == {name: row[name] for name in ours}, row
    print(f"Python recounted {len(rows):,} elections under four rules. All match.")


MODELS = dict(
    groups="tighter groups",
    overlap="overlapping groups",
    line="one line",
    independent="independent",
)


def load():
    with open(ROOT / "data/robustness.csv") as file:
        for row in csv.DictReader(file):
            key = row.pop("model"), *(
                int(row.pop(name)) for name in ("voters", "k", "top_mark", "stretched")
            )
            yield key, {name: int(value) for name, value in row.items()}


def summaries(data):
    """Markdown tables for robustness.md. Each has a row per field size and model."""

    def percent(row, column, base="elections"):
        return f"{100 * row[column] / row[base]:.1f}%"

    def methods(model, k, voters=101, top=5, stretched=0, rule="irv"):
        return percent(data[model, voters, k, top, stretched], f"star_vs_{rule}")

    def shuffles(model, k, voters=101, top=5):
        # 32 shuffles make 32 * 31 = 992 ordered pairs per election.
        row = data[model, voters, k, top, 0]
        return f"{100 - 100 * row['shuffle_pairs_same'] / row['elections'] / 992:.1f}%"

    def table(title, columns):
        rows = [
            [f"{k} candidates, {name}"] + [cell(model, k) for cell in columns.values()]
            for k in (3, 7)
            for model, name in MODELS.items()
        ]
        head, *body = [f"| {' | '.join(r)} |" for r in [[title, *columns], *rows]]
        return [head, "|---|" + "---:|" * len(columns), *body]

    def pilot_scale(column, base="elections"):
        return lambda m, k: percent(data[m, 101, k, 5, 0], column, base)

    yield table(
        "STAR’s winner differs from",
        {
            "RCV-IRV": methods,
            "Split-IRV": partial(methods, rule="split_irv"),
            "Approval-IRV": partial(methods, rule="approval_irv"),
        },
    )
    yield table(
        "Methods disagree",
        {"Fixed scale": methods, "Stretched ballots": partial(methods, stretched=1)},
    )
    for title, cell in (
        ("Methods disagree", methods),
        ("Two shuffles disagree", shuffles),
        ("STAR and Approval-IRV disagree", partial(methods, rule="approval_irv")),
    ):
        yield table(
            title,
            {f"0 to {t}": partial(cell, top=t) for t in (2, 5, 10, 100)},
        )
    for title, cell in ("Methods disagree", methods), ("Two shuffles disagree", shuffles):
        yield table(
            title,
            {f"{n:,} voters": partial(cell, voters=n) for n in (17, 101, 1001, 10001)},
        )
    yield table(
        "101 voters",
        {
            "Majority prefers STAR’s winner": pilot_scale("star_winner_preferred", "star_vs_irv"),
            "Condorcet winner exists": pilot_scale("condorcet"),
            "STAR elects them": pilot_scale("condorcet_star", "condorcet"),
            "RCV-IRV elects them": pilot_scale("condorcet_irv", "condorcet"),
        },
    )


def check_table(data):
    """Compare with the first simulator, then confirm the published summaries."""
    with open(ROOT / "data/results.csv") as file:
        pilot = {(r["model"], int(r["voters"]), int(r["k"])): r for r in csv.DictReader(file)}
    outside = shared = 0
    for (model, voters, k, top, stretched), row in data.items():
        old = pilot.get((model, voters, k))
        if old and (top, stretched) == (5, 0):
            ours, n = row["star_vs_irv"], row["elections"]
            m = int(old["n"])
            theirs = m - int(old["agree"])
            p = (ours + theirs) / (n + m)
            z = (ours / n - theirs / m) / (p * (1 - p) * (1 / n + 1 / m)) ** 0.5
            assert abs(z) < 4, (model, voters, k, z)
            shared, outside = shared + 1, outside + (abs(z) > 1.96)
    print(f"{shared} settings shared with the pilot. {outside} differ at the 95% level.")
    # In every model and on every scale, a larger field means more disagreement.
    fields = 3, 5, 7, 10, 20
    for model in MODELS:
        for top in (2, 5, 10, 100):
            rates = [data[model, 101, k, top, 0]["star_vs_irv"] for k in fields]
            assert rates == sorted(rates), (model, top, rates)
    page = (ROOT / "robustness.md").read_text()
    for lines in summaries(data):
        assert "\n".join(lines) in page, "robustness.md needs this table\n" + "\n".join(lines)
    print("The tables in robustness.md match the data.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable checks")
    option = sys.argv[1:]
    if option not in ([], ["--quick"], ["--tables"]):
        raise SystemExit("Usage: python3 robustness.py [--quick | --tables]")
    data = dict(load())
    if option == ["--tables"]:
        raise SystemExit("\n\n".join("\n".join(lines) for lines in summaries(data)))
    check_sample()
    check_table(data)
    # The rows with 17 voters take seconds. The whole table takes several minutes.
    saved = (ROOT / "data/robustness.csv").read_text().splitlines()
    fresh = program(*(["17"] if option else [])).splitlines()
    if option:
        saved = [line for i, line in enumerate(saved) if i == 0 or line.split(",")[1] == "17"]
    assert fresh == saved, "robustness.csv differs from the reference file"
    print(f"Regenerated {len(fresh) - 1} rows of the robustness table. All match.")
