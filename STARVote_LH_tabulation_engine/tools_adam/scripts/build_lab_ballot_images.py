#!/usr/bin/env python3
"""Draw the voters' ballots on the STAR Lab's practice-scenario page.

    python3 build_lab_ballot_images.py            # write SVG + PNG
    python3 build_lab_ballot_images.py --svg-only # no Chrome needed

The page (01_STAR/02_Examples/voting_lab/README.md) shows a ballot where its
text is about one voter's ballot, such as Dan's in Five friends. The pictures
look like the ballot that opens in the Lab when you click a voter's name, with
the Lab's flavor colors. The scores come from the case YAML, so a picture can't
drift from its election.

`build_style_ballot_images.py` draws the plain paper ballot for case pages. This
one draws the Lab's. The PNG is what the page embeds, and the SVG stays beside
it so the art can be edited. The PNG needs Google Chrome.
"""

from __future__ import annotations

import argparse
import math
import shutil
import subprocess
import sys
import tempfile
from html import escape
from pathlib import Path

import yaml

REPO_ROOT = Path(__file__).resolve().parents[3]
LAB = REPO_ROOT / "01_STAR" / "02_Examples" / "voting_lab"
IMG = LAB / "img"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# Same text colors as the STAR Lab: flavors keep theirs in every Lab (voting_lab/board.css), other choices go by column.
FLAVORS = {"Chocolate": "#5c2f17", "Vanilla": "#b3205a", "Mint": "#0b7a57", "Strawberry": "#1f66cc"}
COLUMNS = ["#08776b", "#534cba", "#336000", "#a03269", "#384f85", "#c2410c"]
INK, FILLED, SOFT = "#132f39", "#103c3c", "#50616b"

# picture: (case YAML, ballot row, voter, line under the ballot).
# No line may answer a question that the page asks about that ballot.
BALLOTS = {
    "start_here_abby_ballot": ("bv2370_37w3yf_lab_first_count", 1, "Abby", "In the runoff, this ballot is one vote for Chocolate."),
    "five_friends_dan_ballot": ("bv2370_37w3yf_lab_first_count", 4, "Dan", ""),
    "ice_cream_ben_ballot": ("bv2299_77qq74_lab_ice_cream", 2, "Ben", "Cara’s ballot is the same."),
    "nine_friends_ella_ballot": ("../../../../method_comparisons/center_squeeze/cases/bv2337_7223mh_center_squeeze_ice_cream", 5, "Ella", "Finn’s and Gwen’s ballots are the same."),
    "lunch_abby_ballot": ("bv2300_qdpg77_lab_lunch", 1, "Abby", "Ben’s ballot is the same."),
    "lunch_cara_ballot": ("bv2300_qdpg77_lab_lunch", 3, "Cara", ""),
    "dessert_abby_ballot": ("bv2301_w4jf67_lab_dessert", 1, "Abby", "Ben’s ballot is the same."),
    "dessert_cara_ballot": ("bv2301_w4jf67_lab_dessert", 3, "Cara", ""),
    "snacks_abby_ballot": ("bv2298_xwr4m3_lab_snacks", 1, "Abby", ""),
    "snacks_dan_ballot": ("bv2298_xwr4m3_lab_snacks", 4, "Dan", ""),
}
# Two ballots side by side fill the page's column, so these are drawn narrower, and their numbers stay readable.
PAIRS = [("lunch_abby_ballot", "lunch_cara_ballot"), ("dessert_abby_ballot", "dessert_cara_ballot"), ("snacks_abby_ballot", "snacks_dan_ballot")]


def scores(case: str, row: int) -> list[tuple[str, int]]:
    """The choices and scores on one ballot. A row "4:0,3,5" stands for four voters."""
    text = yaml.safe_load((LAB / "cases" / f"{case}.yaml").read_text(encoding="utf-8"))["ballots"]
    lines = [line.split("#")[0].strip() for line in text.splitlines() if line.split("#")[0].strip()]
    names = [name.strip() for name in lines[0].split(":")[-1].split(",")]
    voters = []
    for line in lines[1:]:
        weight, _, marks = line.rpartition(":")
        voters += [[int(mark) for mark in marks.split(",")]] * int(weight or 1)
    return list(zip(names, voters[row - 1]))


def star(cx: float, cy: float, r: float) -> str:
    points = ((r if k % 2 == 0 else r * 0.45, math.pi * k / 5) for k in range(10))
    return " ".join(f"{cx + d * math.sin(a):.1f},{cy - d * math.cos(a):.1f}" for d, a in points)


def draw(picture: str) -> tuple[str, tuple[int, int], str]:
    """The SVG, its width and height, and the words for people who can't see it."""
    case, row, voter, line = BALLOTS[picture]
    marks = scores(case, row)
    bottom = 138 + 44 * len(marks)
    pair = next((pair for pair in PAIRS if picture in pair), ())
    width, left, step, rx = (556, 178, 64, 26) if pair else (760, 255, 88, 33)
    # Both ballots of a pair have the same height.
    height = bottom + (48 if line or any(BALLOTS[other][3] for other in pair) else 24)
    words = f"{voter}’s ballot. " + ", ".join(f"{name} {score}" for name, score in marks) + "." + (f" {line}" if line else "")

    def x(score: int) -> int:
        return left + score * step

    out = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img"'
        ' aria-labelledby="t" font-family="system-ui,-apple-system,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif">',
        f'<title id="t">{escape(words)}</title>',
        f'<rect x="2" y="2" width="{width - 4}" height="{height - 4}" rx="18" fill="#fff" stroke="#dc8615" stroke-width="3"/>',
        f'<text x="26" y="44" font-size="25" font-weight="700" fill="{INK}">{voter}’s ballot</text>',
        '<g font-weight="700" text-anchor="middle">',
        f'<g font-size="18" fill="#3d4f59"><text x="{x(0)}" y="76">Worst</text><text x="{x(5)}" y="76">Best</text></g>',
    ]
    out += [f'<polygon points="{star(x(i), 110, 20)}" fill="#ffca47" stroke="{FILLED}" stroke-width="2" stroke-linejoin="round"/>' for i in range(1, 6)]
    out.append(f'<g font-size="18" fill="{INK}">' + "".join(f'<text x="{x(i)}" y="116.5">{i}</text>' for i in range(6)) + "</g>")
    for n, (name, score) in enumerate(marks):
        y = 138 + 44 * n
        if n % 2 == 0:
            out.append(f'<rect x="26" y="{y}" width="{width - 52}" height="44" fill="#e0eef1"/>')
        out.append(f'<text x="38" y="{y + 30}" font-size="24" text-anchor="start" fill="{FLAVORS.get(name, COLUMNS[n])}">{escape(name)}</text>')
        for i in range(6):
            fill, ink = (FILLED, "#fff") if i == score else ("#fff", INK)
            out.append(f'<ellipse cx="{x(i)}" cy="{y + 22}" rx="{rx}" ry="17.5" fill="{fill}" stroke="{FILLED}" stroke-width="2.6"/>'
                       f'<text x="{x(i)}" y="{y + 29.5}" font-size="21" fill="{ink}">{i}</text>')
    out.append("</g>")
    if line:
        out.append(f'<text x="26" y="{bottom + 27}" font-size="19" fill="{SOFT}">{escape(line)}</text>')
    return "\n".join([*out, "</svg>", ""]), (width, height), words


def photograph(svg: Path, width: int, height: int) -> None:
    """Save the SVG as a PNG at twice its size, with clear corners."""
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "page.html"
        page.write_text(f'<!doctype html><style>body{{margin:0}}img{{display:block}}</style><img src="{svg.as_uri()}">', encoding="utf-8")
        subprocess.run([CHROME, "--headless=new", f"--user-data-dir={tmp}/profile", "--no-first-run", "--hide-scrollbars",
                        "--force-device-scale-factor=2", "--default-background-color=00000000", f"--window-size={width},{height}",
                        f"--screenshot={svg.with_suffix('.png')}", page.as_uri()], check=True, capture_output=True, timeout=60)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--svg-only", action="store_true")
    svg_only = parser.parse_args().svg_only
    if not svg_only and not shutil.which(CHROME):
        print("Google Chrome is not here, so only the SVG files are written.", file=sys.stderr)
        svg_only = True
    IMG.mkdir(exist_ok=True)
    for picture in BALLOTS:
        svg, size, words = draw(picture)
        path = IMG / f"{picture}.svg"
        path.write_text(svg, encoding="utf-8")
        if not svg_only:
            photograph(path, *size)
        print(f"{path.relative_to(REPO_ROOT)}  {words}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
