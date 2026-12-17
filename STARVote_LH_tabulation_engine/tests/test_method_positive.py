"""
test_method_positive.py
=======================
Discovery test for the NON-(single-winner-STAR) teaching cases — the coverage
gap left by test_single_winner_positive.py (which asserts only single-winner
STAR files in its fixed folder list).

Every *.yaml under the teaching roots (01_STAR through 05_Ranked_Robin,
method_comparisons, 06_Other — recursively, skipping *_tabulated
mirrors) that declares a
top-level `expected_winners:` list is run through the real CLI. The run must
exit 0 and elect exactly the declared winners — RCV-IRV, Ranked Robin,
Approval, STV, and the multi-winner STAR family (bloc / sss / rrv / allocated)
included.

Winner extraction is text-light but format-aware:
  - Ranked Robin prints  "Winner — Ranked Robin (RCV-RR): <name>"
  - every other method prints a "Winner(s) — …" / "Winners — …" header line
    followed by one indented winner name per line.

Single-winner STAR files in the folders test_single_winner_positive.py already
covers are skipped here so each case runs once per suite.
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

import pytest
import yaml

ENGINE_DIR = Path(__file__).resolve().parent.parent
REPO_ROOT = ENGINE_DIR.parent
WRAPPER = ENGINE_DIR / "starvote_larry_hastings.py"

TEACHING_ROOTS = [
    REPO_ROOT / "01_STAR",
    REPO_ROOT / "02_STAR_Bloc",
    REPO_ROOT / "03_STAR_PR",
    REPO_ROOT / "04_Approval",
    REPO_ROOT / "05_Ranked_Robin",
    REPO_ROOT / "method_comparisons",
    REPO_ROOT / "06_Other",
]

# Folders whose single-winner STAR files test_single_winner_positive.py already
# runs (keep in sync with SINGLE_WINNER_DIRS there).
STAR_COVERED = {
    REPO_ROOT / "01_STAR" / "02_Examples",
    REPO_ROOT / "01_STAR" / "02_Examples" / "runoff_overturns_leader",
    REPO_ROOT / "method_comparisons" / "summability_demo",
    REPO_ROOT / "method_comparisons" / "BV_Library",
    REPO_ROOT / "method_comparisons" / "split_voting" / "_main",
    REPO_ROOT / "YAML_library" / "1_positive",
}

ANSI = re.compile(r"\x1b\[[0-9;]*m")


def _find_method(node):
    """Recursively find the first voting_method in a (possibly nested) file."""
    if isinstance(node, dict):
        if "voting_method" in node:
            return str(node["voting_method"])
        for v in node.values():
            m = _find_method(v)
            if m is not None:
                return m
    elif isinstance(node, list):
        for v in node:
            m = _find_method(v)
            if m is not None:
                return m
    return None


def _cases():
    cases = []
    for root in TEACHING_ROOTS:
        if not root.is_dir():
            continue
        for p in sorted(root.rglob("*.yaml")):
            if any(part.endswith(("_tabulated", "_tabulation_engine")) for part in p.parts):
                continue
            try:
                data = yaml.safe_load(p.read_text(encoding="utf-8"))
            except Exception:
                continue
            if not isinstance(data, dict):
                continue
            expected = data.get("expected_winners")
            if not isinstance(expected, list) or not expected:
                continue
            # A grade-ballot file (`grades:` instead of `ballots:`) is not an LH
            # election at all — its grades are words or a 1-10 scale, and no
            # `voting_method:` key means _find_method() would default it to STAR
            # and hand the engine a file it cannot read. Its answer key is checked
            # by test_grade_methods.py, against the tool that actually counts it.
            if data.get("grades") is not None and data.get("ballots") is None:
                continue
            method = (_find_method(data) or "STAR").strip().lower()
            seats = data.get("num_winners", 1)
            # Range / Score is tabulated by the separate range engine
            # (test_range_tabulation.py, pref_voting), not the LH engine — skip.
            if method in ("range", "score"):
                continue
            # 3-2-1 is tabulated by its own clean-room tool
            # (06_Other/three_two_one/three_two_one_tabulation.py), not the LH
            # engine — skip here; its own tool asserts expected_winners.
            if method in ("3-2-1", "321"):
                continue
            # Combined Approval Voting likewise has its own clean-room tool
            # (06_Other/Combined_Approval/cav_tabulation.py) — the LH engine has
            # no CAV path, and CAV's three-level scale means a blank would be
            # read as a vote Against. Covered by test_cav_tabulation.py.
            if method in ("cav", "combined approval", "combined_approval"):
                continue
            # Leave plain single-winner STAR files in the covered folders to
            # test_single_winner_positive.py.
            if method == "star" and seats in (1, None) and p.parent in STAR_COVERED:
                continue
            cases.append((p, [str(w) for w in expected]))
    return cases


CASES = _cases()
IDS = [str(p.relative_to(REPO_ROOT)) for p, _ in CASES]


def test_discovery_not_vacuous():
    """The scan must find a healthy number of non-STAR cases (RCV-IRV, Ranked
    Robin, multi-winner…). If this drops to a trickle, discovery is broken."""
    assert len(CASES) >= 10, f"only {len(CASES)} cases discovered: {IDS}"


def _elected(stdout):
    """Extract the elected names from a CLI run's output."""
    out = ANSI.sub("", stdout)
    m = None
    for m in re.finditer(r"Winner — Ranked Robin \(RCV-RR\): (.+)", out):
        pass
    if m:
        return [m.group(1).strip()]
    lines = out.splitlines()
    hdr = None
    for i, ln in enumerate(lines):
        if re.match(r"\s*Winner(\(s\))?s? —", ln):
            hdr = i
    assert hdr is not None, f"no Winner header found in output:\n{out[-800:]}"
    names = []
    for ln in lines[hdr + 1:]:
        if not ln.strip():
            break
        if not ln.startswith((" ", "\t")):
            break
        # SNTV / Bloc RR append a "*** the last seat tied … lot order." note
        # after the seats list — commentary, not a winner.
        if ln.lstrip().startswith("*"):
            continue
        # SNTV / Bloc RR print a seats list: "1. Priya   (4 votes)" — strip
        # the trailing tally (may itself contain commas) BEFORE splitting.
        # Only a parenthetical WITH a digit is a tally; "(Democrat)" is part
        # of the candidate's name and must survive.
        ln = re.sub(r"\s*\([^)]*\d[^)]*\)\s*$", "", ln)
        # Multi-winner Approval prints its winners on ONE line ("Amy, Ben").
        # Candidate names come from CSV headers, so they can never contain a
        # comma — splitting here is always safe.
        for part in ln.split(","):
            part = re.sub(r"^\d+\.\s*", "", part.strip()).strip()
            if part:
                names.append(part)
    return names


@pytest.mark.parametrize("path,expected", CASES, ids=IDS)
def test_method_case_elects_expected(path, expected, tmp_path):
    # The CLI writes reports next to its input. Exercise the full CLI without
    # overwriting the published reports before the page-freshness tests read them.
    work = tmp_path / path.name
    shutil.copyfile(path, work)
    r = subprocess.run([sys.executable, str(WRAPPER), str(work)],
                       capture_output=True, text=True, cwd=str(ENGINE_DIR))
    assert r.returncode == 0, f"{path.name} exited {r.returncode}:\n{r.stderr or r.stdout}"
    elected = _elected(r.stdout)
    assert sorted(elected) == sorted(expected), (
        f"{path.name}: elected {elected}, expected {expected}")
