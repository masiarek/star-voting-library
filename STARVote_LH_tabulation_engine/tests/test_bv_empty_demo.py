"""A published election can have an ID and a chart link before its first ballot."""
import json
import sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1] / "tools_adam" / "scripts"
sys.path.insert(0, str(SCRIPTS))
import build_bv_registry as registry  # noqa: E402


def test_empty_demo_has_no_winner_or_tabulation(tmp_path, monkeypatch):
    monkeypatch.setattr(registry, "REPO", str(tmp_path))
    cases = tmp_path / "demo" / "cases"
    cases.mkdir(parents=True)
    (cases.parent / "README.md").touch()
    export = cases / "bv123_bakery_bv_export.json"
    export.write_text(json.dumps({
        "Election": {"election_id": "demo42", "races": [
            {"candidates": ["A", "B", "C"], "voting_method": "STAR", "num_winners": 1}
        ]},
        "Ballots": [],
        "Results": [{"elected": [{"name": "C"}]}],
    }))
    row, = registry.collect()
    assert row["TestID"] == "BV123"
    assert row["ResultsURL"] == "https://bettervoting.com/demo42/results"
    assert row["Ballots"] == 0 and row["Candidates"] == 3
    assert row["Expected"] == row["YAML"] == ""
    assert row["MD"] == "demo/README.md"

    # When a countable case exists it is the sole source of the registry row.
    (cases / "bv123_bakery.yaml").write_text("ballots: |-\n  A,B,C\n  5,4,1\n")
    row, = registry.collect()
    assert row["Ballots"] == 1 and row["YAML"].endswith(".yaml")
