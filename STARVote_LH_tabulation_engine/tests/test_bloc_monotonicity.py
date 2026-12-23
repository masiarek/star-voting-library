"""Bloc STAR: the N+1 shortlist and monotonicity (02_STAR_Bloc/03_Criteria/monotonicity).

Both are proved on that page. These small searches guard the statement and the search
tool against a careless edit.
"""
import random
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools_adam"))
import find_bloc_criteria_profiles as bloc  # noqa: E402


@pytest.mark.parametrize("ncand,seats", [(3, 1), (4, 2), (5, 3), (6, 4)])
def test_no_counterexample(ncand, seats):
    rng = random.Random(2026)
    assert next(bloc.search_shortlist(1500, ncand, 7, seats, rng), None) is None
    assert next(bloc.search_monotonicity(150, ncand, 7, seats, rng, 2), None) is None


def test_worked_example():
    """The page's table: Dev, then Anika, with Bo left waiting and Cora never in."""
    cands = ["Anika", "Bo", "Cora", "Dev"]
    rows = [(4, 2, 3, 2), (1, 5, 5, 5), (4, 3, 0, 3), (5, 4, 0, 3), (4, 2, 2, 3),
            (1, 1, 4, 3), (2, 5, 1, 5)]
    ballots = [dict(zip(cands, r)) for r in rows]
    assert bloc.scores(ballots, cands) == {"Anika": 21, "Bo": 22, "Cora": 15, "Dev": 24}
    assert bloc.prefer(ballots, "Dev", "Bo")[:2] == (2, 1)
    assert bloc.prefer(ballots, "Anika", "Bo")[:2] == (4, 2)
    assert bloc.bloc_star(ballots, cands, 2) == ["Dev", "Anika"]
