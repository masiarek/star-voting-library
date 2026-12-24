#!/usr/bin/env python3
"""Write the data file behind the STAR report-style gallery.

WHY THIS EXISTS. `01_STAR/01_Learn/reporting/report_styles.html` shows the same
election as several kinds of STAR report (headline, card, picture, teaching
steps, audit, story, text record), so readers and maintainers can compare
them and pick the right one for each situation. Every number on that page must
come from the engine, never from hand-typed figures, so this script runs each
chosen case through the engine's `--json` result contract and stores that
result beside the ballots.

    python3 build_report_gallery.py           # rewrite report_styles_data.js
    python3 build_report_gallery.py --check   # fail if the saved file is stale

The ballots are read with the engine's own `load_election` and
`parse_ballots_from_string`, so weights, markers and comments mean exactly what
they mean to the count. The score distribution (how many 5s, 4s ... each
candidate got) is not in the result contract yet; the gallery derives it from
these ballots and says so. Markers tabulate as 0 but are kept as written so the
audit view can show blanks separately.

One case is derived rather than stored in the repo: the ice-cream election with
Mint removed, to show how the reports collapse when only two candidates run.
It is built in a temporary folder and labelled as derived on the page.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
ENGINE_DIR = HERE.parents[1]
REPO = ENGINE_DIR.parent
sys.path.insert(0, str(ENGINE_DIR))
import starvote_larry_hastings as engine  # noqa: E402

OUT = REPO / "01_STAR/01_Learn/reporting/report_styles_data.js"
SITE = "https://masiarek.github.io/star-voting-library/"

# What each report says about its own status. A count is only final once voting
# has closed, and the ballots here cannot tell you that, so it is stated per case.
#   final    voting has closed on BetterVoting
#   open     a snapshot of a poll that was still taking votes
#   example  a fixed set of ballots, with nothing left to count
FINAL = ("final", "Final · voting closed")
EXAMPLE = ("example", "Example · a fixed set of ballots")


def snapshot(day: str) -> tuple[str, str]:
    return ("open", f"So far · counted {day}, while voting was still open")


# (id, path, short label, why it is here, status). Order = order in the picker.
CASES = [
    ("ice-cream", "01_STAR/02_Examples/voting_lab/cases/bv2299_77qq74_lab_ice_cream.yaml",
     "Ice cream", "The Lab's runoff surprise: the star leader loses the runoff.", FINAL),
    ("lunch", "01_STAR/02_Examples/cases/bv2184_fyy886_lunch_vote.yaml",
     "Team lunch", "The Library's canonical story election.", EXAMPLE),
    ("ann-bob-cal", "01_STAR/02_Examples/cases/bv2187_qrw6wb_ann-bob-cal.yaml",
     "Ann, Bob, Cal", "BV2187 · Follow three ballots from stars to ranks.", EXAMPLE),
    ("six-friends", "01_STAR/02_Examples/voting_lab/cases/bv2371_9wrtc2_lab_your_turn.yaml",
     "Six friends", "BV2371 · See how a shared favorite affects a comparison.", EXAMPLE),
    ("two", None, "Ice cream, final two (derived)",
     "The ice-cream ballots with Mint removed: with two candidates both advance.", EXAMPLE),
    ("tennessee", "01_STAR/02_Examples/cases/09_c4_b100_tennessee-capital.yaml",
     "Tennessee capital", "The textbook four-city profile, 100 voters.", EXAMPLE),
    ("alaska", "method_comparisons/alaska_2022_general/cases/bv2214_m3hb6y_alaska_2022_general.yaml",
     "Alaska 2022 general (model)", "The Library's 200-voter model of a real race.", EXAMPLE),
    ("large-field", "01_STAR/02_Examples/cases/06a_c9_b3_large-field-equal-support.yaml",
     "Nine candidates, three voters", "A large field with Equal Support in the runoff.", EXAMPLE),
    ("florida", "01_STAR/04_Real_Elections/florida_2026_star_poll/cases/bxj8pxc_senate.yaml",
     "Florida 2026 Senate poll", "A real BetterVoting poll: seven candidates, blanks, many equal finalists.", snapshot("22 August 2026")),
    ("pets", "01_STAR/04_Real_Elections/pet_real_bv_election/cases/best_pet_c7_b461.yaml",
     "Best pet (real election)", "A real BetterVoting election: seven pets, 461 ballots.", snapshot("28 June 2026")),
    ("fifteen", "03_STAR_PR/02_Examples/cases/rrv_sample_c15_b13_three-parties.yaml",
     "Fifteen candidates, three parties", "BetterVoting's RRV sample counted as single-winner STAR.", EXAMPLE),
]

WEIGHT = re.compile(r"^\s*(?:count\s*:\s*)?\d+\s*[:×x*]\s*", re.I)


def engine_json(path: Path) -> dict:
    out = subprocess.run([sys.executable, "-B", str(ENGINE_DIR / "starvote_larry_hastings.py"),
                          "--json", str(path)], capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def ballot_groups(path: Path):
    election = engine.load_election(str(path))
    names, ballots, raw = engine.parse_ballots_from_string(election["ballots"])
    rows = []
    for scores, line in zip(ballots, raw):
        cells = [c.strip() for c in WEIGHT.sub("", line).split(",")]
        if len(cells) != len(names):
            cells = [str(scores[n]) for n in names]
        rows.append(tuple(c if not c.isdigit() else str(int(c)) for c in cells))
    groups = Counter(rows)
    ordered = sorted(groups.items(), key=lambda kv: (-kv[1], rows.index(kv[0])))
    return names, [[n, list(cells)] for cells, n in ordered], election


def page_url(path: str) -> str | None:
    p = REPO / path
    page = p.parent / "cases_pages" / (p.stem + ".md")
    if page.exists():
        return SITE + str(page.relative_to(REPO)).replace(".md", ".html")
    return None


def derived_two(tmp: Path) -> Path:
    src = REPO / CASES[0][1]
    names, groups, _ = ballot_groups(src)
    keep = [i for i, n in enumerate(names) if n != "Mint"]
    lines = [",".join(names[i] for i in keep)]
    for count, cells in groups:
        lines += [",".join(cells[i] for i in keep)] * count
    body = "\n".join("  " + line for line in lines)
    path = tmp / "ice_cream_final_two.yaml"
    path.write_text('election_title: "Ice cream, final two (derived from BV2299 without Mint)"\n'
                    "voting_method: STAR\nnum_winners: 1\nballots: |-\n" + body + "\n",
                    encoding="utf-8")
    return path


def build() -> str:
    cases = []
    with tempfile.TemporaryDirectory() as tmp:
        for cid, rel, short, why, (kind, status) in CASES:
            path = derived_two(Path(tmp)) if rel is None else REPO / rel
            names, groups, election = ballot_groups(path)
            result = engine_json(path)
            result["source"].pop("sha256", None) if rel is None else None
            cases.append({
                "id": cid, "short": short, "why": why,
                "status": {"kind": kind, "text": status},
                "title": election.get("title") or result["election"]["title"],
                "source": rel, "derived": rel is None,
                "page": page_url(rel) if rel else None,
                "names": names, "groups": groups, "result": result,
            })
    data = {"note": "Generated by STARVote_LH_tabulation_engine/tools_adam/scripts/"
                    "build_report_gallery.py — do not edit by hand.",
            "cases": cases}
    return "window.STAR_GALLERY = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"


def main() -> int:
    text = build()
    if "--check" in sys.argv:
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != text:
            print(f"{OUT.relative_to(REPO)} is stale: run build_report_gallery.py")
            return 1
        print("report gallery data is current")
        return 0
    OUT.write_text(text, encoding="utf-8")
    print(f"wrote {OUT.relative_to(REPO)} ({len(CASES)} cases)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
