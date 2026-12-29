"""
test_lab_ballot_images.py
=========================
Guards the voters' ballots on the STAR Lab's practice-scenario page, drawn by
`tools_adam/scripts/build_lab_ballot_images.py`. A picture must match its case
YAML, appear on the page with the same words for people who can't see it, and
use the Labs' flavor colors.
"""
import importlib.util
import re
from html import unescape
from pathlib import Path

ENGINE_DIR = Path(__file__).resolve().parent.parent
ROOT = ENGINE_DIR.parent
spec = importlib.util.spec_from_file_location("lab_ballots", ENGINE_DIR / "tools_adam" / "scripts" / "build_lab_ballot_images.py")
art = importlib.util.module_from_spec(spec)
spec.loader.exec_module(art)

PAGE = (art.LAB / "README.md").read_text(encoding="utf-8")


def test_every_picture_is_current_and_on_the_page():
    drawn = {path.stem for path in art.IMG.glob("*_ballot.svg")}
    assert drawn == set(art.BALLOTS) == {path.stem for path in art.IMG.glob("*_ballot.png")}
    shown = {name: unescape(alt) for name, alt in re.findall(r'<img src="img/(\w+_ballot)\.png" width="\d+" alt="([^"]+)">', PAGE)}
    assert set(shown) == drawn
    for name in drawn:
        svg, size, words = art.draw(name)
        assert (art.IMG / f"{name}.svg").read_text(encoding="utf-8") == svg, f"run build_lab_ballot_images.py: {name}"
        assert shown[name] == words
        png = (art.IMG / f"{name}.png").read_bytes()
        assert [int.from_bytes(png[i:i+4], "big") for i in (16, 20)] == [2*side for side in size]


def test_flavors_have_the_colors_of_the_labs():
    css = (ROOT / "voting_lab" / "board.css").read_text(encoding="utf-8")
    for n, color in enumerate(art.COLORS):
        assert f".choice-{n}{{color:{color}" in css
    rule = (ROOT / "voting_lab" / "colors.mjs").read_text(encoding="utf-8")
    for name, n in art.FLAVORS.items():
        assert re.search(rf"[{{,]{name}:{n},", rule), name
