"""Exercise the same launcher a new reader uses from the terminal."""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]


def launch(*args, cwd=ROOT):
    return subprocess.run([sys.executable, str(ROOT / "star"), *args], cwd=cwd,
                          capture_output=True, text=True)


def test_first_steps():
    for command, text in [([], "./star demo"), (["learn"], "Runoff"),
                          (["examples"], "pets-star"), (["help"], "compare")]:
        result = launch(*command)
        assert result.returncode == 0 and text in result.stdout


def test_pet_demo_and_comparison():
    result = launch("demo")
    assert result.returncode == 0, result.stderr
    assert "Cat wins" in result.stdout and "15 (68%)" in result.stdout
    result = launch("compare")
    assert result.returncode == 0, result.stderr
    for row in ("STAR Cat", "Approval Cat", "RCV_IRV Fish", "Plurality Dog"):
        assert row in " ".join(result.stdout.split())


def test_folder_outside_repo_keeps_sources_intact(tmp_path):
    folder = tmp_path / "user votes"
    folder.mkdir()
    before = {"a vote.yaml": "voting_method: STAR\nballots: |-\n  A,B,C\n  5,2,0\n",
              "z vote.yml": "voting_method: STAR\nballots: |-\n  A,B,C\n  1,4,0\n"}
    for name, text in before.items():
        (folder / name).write_text(text, encoding="utf-8")
    result = launch("run", folder.name, cwd=tmp_path)
    assert result.returncode == 0, result.stderr
    assert "A wins" in result.stdout and "B wins" in result.stdout
    assert {p.name: p.read_text(encoding="utf-8") for p in folder.iterdir()} == before


def test_bad_inputs(tmp_path):
    for args in (["run"], ["run", "missing.yaml"], ["run", str(tmp_path)], ["bad"]):
        result = launch(*args, cwd=tmp_path)
        assert result.returncode != 0
        assert result.stderr and "Traceback" not in result.stderr


def test_malformed_report_sources(tmp_path):
    bad = tmp_path / "unfinished.yaml"
    bad.write_text("ballots: [", encoding="utf-8")
    for command in ("coombs", "compare"):
        result = launch(command, str(bad))
        assert result.returncode != 0
        assert bad.name in result.stderr and "Traceback" not in result.stderr
