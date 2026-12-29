"""Invalid lines (`!`), spoiled ballots (`?`, `%`) and the page about them.

`!` says that one candidate's marks can't be read as one score, such as 1 and 4
both filled. It adds 0 stars like a blank, but the voter did try to score that
candidate, so no report may call it an abstention. The same goes for a whole
ballot nobody can read (`?`) and for one that was replaced (`%`).
"""

import contextlib
import importlib.util
import io
import sys
from pathlib import Path

import pytest

ENGINE_DIR = Path(__file__).resolve().parent.parent
REPO_ROOT = ENGINE_DIR.parent
SCRIPTS = ENGINE_DIR / "tools_adam" / "scripts"
CASE = REPO_ROOT / "01_STAR/02_Examples/cases/bv2394_6pd6rk_one_unclear_line.yaml"
PAGE = REPO_ROOT / "01_STAR/01_Learn/hands_on/star_ballots_with_mistakes.md"

if str(ENGINE_DIR) not in sys.path:
    sys.path.insert(0, str(ENGINE_DIR))

import election_json  # noqa: E402
import result_json  # noqa: E402
import starvote_larry_hastings as engine  # noqa: E402


def _load(name):
    spec = importlib.util.spec_from_file_location(name, SCRIPTS / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


art = _load("build_style_ballot_images")
MISTAKES = sorted(art.MISTAKES)


def _count(rows):
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        engine.run_election("Chocolate,Vanilla,Mint\n" + rows, None, show_score_counts=True)
    return out.getvalue()


def _distribution(report):
    lines = report[report.index("[Score Distribution]"):].splitlines()
    head = next(ln for ln in lines if ln.startswith("Candidate"))
    mint = next(ln for ln in lines if ln.startswith("Mint"))
    names = head.replace("|", " ").replace("Avg all", "Avg_all").replace("Avg rated", "Avg_rated")
    return dict(zip(names.split(), mint.replace("|", " ").split()))


def test_an_invalid_line_counts_as_zero_and_is_not_an_abstention():
    report = _count("0,5,1\n0,1,5\n5,2,!\n")
    mint = _distribution(report)
    assert mint["Total"] == "6" and mint["Inv"] == "1"
    assert "Abs" not in mint
    assert "not an abstention" in report


def test_a_blank_and_an_invalid_line_stay_apart():
    mint = _distribution(_count("0,5,1\n0,1,5\n5,2,!\n5,2,-\n"))
    assert (mint["Abs"], mint["Inv"], mint["Total"]) == ("1", "1", "6")
    assert mint["Avg_rated"] == "3.0"  # 6 stars from the two ballots that scored Mint


def test_a_ballot_of_invalid_lines_is_not_reported_as_an_abstention():
    assert "marked as an abstention" not in _count("0,5,1\n0,1,5\n!,!,!\n")
    assert "1 of 3 ballots is marked as an abstention" in _count("0,5,1\n0,1,5\n-,-,-\n")


@pytest.mark.parametrize("rows, note", [
    ("?,?,?\n", "Note: 1 of 3 ballots is spoiled."),
    ("%,%,%\n", "Note: 1 of 3 ballots is spoiled."),
    ("!,!,!\n", "Note: 1 of 3 ballots is spoiled."),
    ("!,-,-\n", "Note: 1 of 3 ballots is spoiled."),
    ("?,?,?\n%,%,%\n", "Note: 2 of 4 ballots are spoiled."),
    ("~,~,~\n?,?,?\n", "Note: 1 of 4 ballots is marked as an abstention, and 1 is spoiled."),
    ("~,~,~\n-,-,-\n?,?,?\n%,%,%\n",
     "Note: 2 of 6 ballots are marked as abstentions, and 2 are spoiled."),
    ("-,-,-\n", "Note: 1 of 3 ballots is marked as an abstention."),
])
def test_spoiled_ballots_are_counted_apart_from_abstentions(rows, note):
    report = _count("0,5,1\n0,1,5\n" + rows)
    assert f"Tabulating {2 + rows.count(chr(10))} ballots. {note}\n" in report


def test_the_score_table_keeps_spoiled_ballots_out_of_the_abstentions():
    mint = _distribution(_count("0,5,1\n0,1,5\n?,?,?\n%,%,%\n~,~,~\n"))
    assert (mint["Abs"], mint["Inv"], mint["Total"]) == ("1", "2", "6")


@pytest.mark.parametrize("method, seats, counted", [
    ("Approval", 1, "abstentions"), ("Plurality", 1, "blanks"), ("Plurality", 2, "abstentions")])
def test_approval_and_choose_one_count_them_apart_too(tmp_path, method, seats, counted):
    path = tmp_path / "spoiled.yaml"
    path.write_text(f"voting_method: {method}\nnum_winners: {seats}\nballots: |-\n"
                    "  A,B,C\n  1,0,0\n  1,0,0\n  0,1,0\n  0,0,0\n  -,-,-\n  ?,?,?\n")
    rounds = result_json.build(path)["rounds"]
    assert (rounds[counted], rounds["spoiled"]) == (2, 1)

    text = "A,B,C\n1,0,0\n1,0,0\n0,1,0\n0,0,0\n-,-,-\n?,?,?\n"
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        if method == "Approval":
            engine.tabulate_approval(text)
        elif seats == 1:
            engine.run_plurality_single(text)
        else:
            engine.run_plurality_multi(text, num_winners=2)
    expected = {("Approval", 1): ("Abstentions: 2 of 6", "Spoiled: 1 of 6"),
                ("Plurality", 1): ("(2 ballot(s) marked nobody.)", "(1 ballot(s) spoiled"),
                ("Plurality", 2): ("2 abstained; 1 spoiled",)}[method, seats]
    for phrase in expected:
        assert phrase in out.getvalue()


def test_reports_without_an_invalid_line_do_not_change():
    report = _count("0,5,1\n0,1,5\n5,2,-\n")
    assert "Inv" not in report and "(Abs excluded)" in report
    assert "poiled" not in report


@pytest.mark.parametrize("mint, winner", [("!", "Vanilla"), ("0", "Vanilla"), ("1", "Vanilla"),
                                          ("-", "Vanilla"), ("4", "Mint")])
def test_the_page_is_right_about_who_wins(mint, winner):
    assert f"{winner} wins." in _count(f"0,5,1\n0,1,5\n5,2,{mint}\n")


def test_the_json_names_it():
    cells = [c for row in election_json.build(CASE)["ballots"] for c in row["scores"]]
    assert cells.count("invalid_line") == 1


def test_a_file_with_an_invalid_line_is_not_drawn():
    """An unmarked row would show a blank the voter didn't leave."""
    with pytest.raises(art.CaseBallotError):
        art.parse_ballot_block("Chocolate,Vanilla,Mint\n5,2,!\n")


def test_the_legend_names_it_only_when_it_is_used():
    pages = _load("build_yaml_pages")
    assert "invalid line" in pages.marker_legend("A,B\n5,!\n")
    assert "invalid line" in pages.marker_legend("A,B\n9:!,5   # why\n")
    assert pages.marker_legend("A,B\n5,2   # hello, !, there\n") == ""
    assert "invalid line" not in pages.marker_legend("A,B\n5,-   # look!\n")


@pytest.mark.parametrize("slug", MISTAKES)
def test_the_page_shows_each_ballot_as_drawn(slug):
    ballot = art.BALLOTS[slug]
    page = PAGE.read_text(encoding="utf-8")
    assert f'src="img/{slug}.png"' in page
    assert f'alt="{art.alt_text(ballot)}"' in page
    assert (ballot.out_dir / f"{slug}.png").exists()
    assert (ballot.out_dir / f"{slug}.svg").read_text() == art.render_svg(ballot)
