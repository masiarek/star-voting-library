"""
The first rung of the Scoring Round tiebreaker, with three or more tied.

The rule, as Equal Vote publishes it: compare the tied candidates head to head,
eliminate whoever LOST the most matchups, repeat as needed. A drawn matchup is a
loss for neither. See 01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md.
"""
import itertools
import random
import sys
from pathlib import Path

ENGINE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ENGINE_DIR))

import starvote  # noqa: E402
from starvote_larry_hastings import LotNumberTiebreaker, resolve_finalists  # noqa: E402


def ballots(names, *rows):
    return [dict(zip(names, map(int, row))) for row in rows]


def finalists(b, lot):
    return set(resolve_finalists(b, {c: i for i, c in enumerate(lot)})[0])


def winner(b, lot, **options):
    result = starvote.election(starvote.star, b, tiebreaker=LotNumberTiebreaker(list(lot), silent=True), **options)
    return result[0] if isinstance(result, list) else result


def test_a_drawn_matchup_is_not_a_loss():
    """B, C and D tie. C beats B and the other two matchups are drawn, so only B lost one.
    Counting matchups WON puts C through and leaves B and D to the lot."""
    b = ballots("ABCD", "0202", "1210", "0012", "1122", "0120")
    for lot in itertools.permutations("ABCD"):
        assert finalists(b, lot) == {"C", "D"}
    assert winner(b, "BDCA") == "D"


def test_the_survivors_are_compared_again():
    """B, C, D and E tie for second. D and E lost two each and are out, then B beats C 3-2.
    Counting once would leave B and C to the five-star rung, which picks C, and A would win."""
    b = ballots("ABCDE", "50202", "03103", "42241", "01535", "34251", "33111")
    for lot in ("ABCDE", "EDCBA"):
        assert finalists(b, lot) == {"A", "B"}
        assert winner(b, lot) == "B"


def test_the_report_says_who_lost_and_who_is_out(capsys):
    b = ballots("ABCDE", "50202", "03103", "42241", "01535", "34251", "33111")
    winner(b, "ABCDE", verbosity=1)
    printed = capsys.readouterr().out
    assert "Whoever lost the most matchups is eliminated." in printed
    assert "D             -- 2 lost -- Eliminated" in printed
    assert "Compare those still tied again." in printed


def by_the_rule(b, lot):
    """The rule written a second time, plainly, as a check on the engine."""
    names = list(b[0])
    total = {c: sum(x[c] for x in b) for c in names}
    cut = sorted(total.values(), reverse=True)[1]
    through = [c for c in names if total[c] > cut]
    tied = [c for c in names if total[c] == cut]
    beats = lambda x, y: sum(r[x] > r[y] for r in b) > sum(r[y] > r[x] for r in b)
    while len(through) + len(tied) > 2:
        lost = {c: sum(beats(d, c) for d in tied) for c in tied}
        better = [c for c in tied if lost[c] < max(lost.values())]
        if not better:
            break
        if len(through) + len(better) >= 2:
            tied = better
        else:
            through += better
            tied = [c for c in tied if c not in better]
    places = 2 - len(through)
    if len(tied) > places:
        tied.sort(key=lambda c: (-sum(r[c] == 5 for r in b), lot.index(c)))
    return set(through + tied[:places])


def test_random_elections_follow_the_rule():
    rng = random.Random(25)
    ties = 0
    for i in range(4000):
        names = "ABCDE"[: 3 + i % 3]
        top = rng.choice([1, 2, 5])
        lot = rng.sample(names, len(names))
        b = [{c: rng.randrange(top + 1) for c in names} for _ in range(rng.randrange(1, 8))]
        pair, tie = resolve_finalists(b, {c: k for k, c in enumerate(lot)})
        assert set(pair) == by_the_rule(b, lot), (b, lot)
        assert winner(b, lot) in pair
        ties += bool(tie) and len(tie["tied"]) > 2
    assert ties > 400
