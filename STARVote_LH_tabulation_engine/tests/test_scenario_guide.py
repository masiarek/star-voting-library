"""Check the page behind "About this scenario" in the STAR Voting Lab: every scenario needs a part for
students, then a folded part for teachers, which has the answers. The Lab links to these headings, so a new title there needs one here."""
import re
from pathlib import Path

README = Path(__file__).resolve().parents[2] / "01_STAR/02_Examples/voting_lab/README.md"


def test_every_scenario_has_a_student_part_and_a_teacher_part():
    sections = re.split(r"(?m)^## ", README.read_text(encoding="utf8"))[1:]
    assert sections.pop().startswith("About these scenarios\n")
    assert len(sections) == 30
    for section in sections:
        name = section.split("\n", 1)[0]
        _, students, teachers = re.split(r"(?m)^(?:\*\*For students\*\*|<summary><strong>For teachers</strong>.*</summary>)$", section)
        assert section.index("**For students**") < section.index("<strong>For teachers</strong>"), name
        assert teachers.rstrip().endswith("</details>"), name
        assert "**Look for.**" in students or "**Try it.**" in students or "**Your turn.**" in students, name
        assert "**Why this example.**" in teachers, name
        assert re.search(r"\*\*(Ask|If they get stuck)\.\*\*", teachers), name
