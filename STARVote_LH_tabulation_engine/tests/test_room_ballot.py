"""Classroom handouts use fictional STAR-SETUP data and never read votes."""

import json
import sys

import pytest

from tools_adam import bv_ballot_sheet as printer
from tools_adam import room_ballot


def sample():
    return {
        "format": "STAR-SETUP", "version": "0.1", "question": "Film & food?",
        "setup": {
            "practice": "room-DEMQ2222", "source": "ROOM", "method": "STAR", "seats": 1,
            "candidates": {"C": "Plum", "B": "Fish & chips", "A": "Crème brûlée"},
            "rules": "blank-zero-1", "draw": ["C", "A", "B"]
        },
        "ballots": ["ignored private fields"], "control": "ignored private fields",
    }


def write(tmp_path, data):
    path = tmp_path / "room.json"
    path.write_text(json.dumps(data), encoding="utf-8")
    return path


def test_web_references_stay_off_student_handouts():
    html = room_ballot.render("", "", [""] * 5, web=True)
    assert 'href="https://github.com/Equal-Vote/bettervoting-typst"' in html
    assert 'tools_adam/room_ballot.py"' in html
    assert 'bv11_6xhfp8_full_equal_support.html"' in html
    assert html.count('rel="noreferrer"') == 3
    assert html.index('<footer class="help">') > html.index("</main>")
    assert 'nav, .help { display: none }' in html.split("@media print")[1]


def test_order_and_escape(tmp_path):
    setup = room_ballot.read_setup(write(tmp_path, sample()))
    html = room_ballot.render(**setup, copies=2)
    assert html.count("Equal scores count as equal support.") == 2
    assert "each gets 5 stars" in html
    assert html.count("<article>") == 2
    assert html.count("<td>") == 36
    assert html.index("Crème brûlée") < html.index("Fish &amp; chips") < html.index("Plum")
    assert "Film &amp; food?" in html and "DEMQ2222" in html
    for token in ("<script", "ignored private", "http:", "https:", "Abstain"):
        assert token not in html


@pytest.mark.parametrize("race,candidate", [
    (True, "off"), (False, "skip"), (False, "zero"), (True, "skip"), (True, "zero"),
])
def test_practice_options_are_exactly_the_ones_enabled(tmp_path, race, candidate):
    data = sample()
    data["setup"].update(rules="practice-abstain-1", abstentions=dict(race=race, candidate=candidate))
    html = room_ballot.render(**room_ballot.read_setup(write(tmp_path, data)))
    assert ("Abstain from this race" in html) == race
    assert ("Abstain on a choice" in html) == (candidate != "off")
    assert ("Skip comparisons" in html) == (candidate == "skip")
    assert ("Treat it as zero" in html) == (candidate == "zero")
    assert html.count('<td class="candidate">') == (3 if candidate != "off" else 0)


@pytest.mark.parametrize("changes", [
    {"practice": "room-12345"}, {"method": "IRV"}, {"source": "OTHER"}, {"seats": True},
    {"candidates": {"B": "Pear", "C": "Plum"}}, {"candidates": {"A": "Mint", "B": "mint"}},
    {"rules": "practice-abstain-1"}, {"rules": "unrecognized"},
    {"rules": "practice-abstain-1", "abstentions": {"race": True, "candidate": "unknown"}},
    {"abstentions": {"race": True, "candidate": "off"}},
])
def test_invalid_or_inconsistent_setup(tmp_path, changes):
    data = sample()
    data["setup"].update(changes)
    with pytest.raises(SystemExit, match="STAR-SETUP"):
        room_ballot.read_setup(write(tmp_path, data))


def test_cli_uses_room_settings_and_rejects_mixed_routes(tmp_path, monkeypatch):
    data = sample()
    data["setup"]["rules"] = "explicit-1"
    path = write(tmp_path, data)
    args = ["bv_ballot_sheet.py", "--room-setup", str(path), "--no-open"]
    outputs = []
    monkeypatch.setattr(printer, "html_to_pdf", lambda sheet, out: outputs.append(sheet) or True)
    monkeypatch.setattr(printer, "pdf_page_count", lambda _: None)
    monkeypatch.setattr(sys, "argv", args)
    printer.main()
    assert len(outputs) == 1 and outputs[0].count("<article>") == 1
    assert "Mark one number in every row" in outputs[0]
    for extra in (["--bv-export", str(path)], ["--spec"], ["--copies", "0"], ["--title", "Override"]):
        monkeypatch.setattr(sys, "argv", args + extra)
        with pytest.raises(SystemExit):
            printer.main()
    assert len(outputs) == 1
