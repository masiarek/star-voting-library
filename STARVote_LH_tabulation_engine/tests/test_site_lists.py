"""
test_site_lists.py
==================
A list written straight under a paragraph line must be a list on the website.

WHY. GitHub starts a list there; Python-Markdown (the site) needs a blank line
and otherwise runs every item together in one paragraph. The pages look right on
GitHub, so nobody saw it until 42 published pages had the fault (2026-12-31).
`mkdocs_hooks.separate_lists` adds the blank line at build time.
"""
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent.parent))

import mkdocs_hooks as hooks  # noqa: E402


@pytest.mark.parametrize("before, after", [
    ("**Limits**\n- one\n- two", "**Limits**\n\n- one\n- two"),
    ("Steps:\n1. one\n2. two", "Steps:\n\n1. one\n2. two"),
    ("# Title\nIntro:\n* one", "# Title\nIntro:\n\n* one"),
    ("> Intro:\n> - one\n> - two", "> Intro:\n>\n> - one\n> - two"),
    ("Bugs:\n1. #1052 is open", "Bugs:\n\n1. \\#1052 is open"),  # not a heading
])
def test_a_list_under_a_paragraph_gets_its_blank_line(before, after):
    assert hooks.separate_lists(before) == after
    assert hooks.separate_lists(after) == after, "a second pass must change nothing"


@pytest.mark.parametrize("text", [
    "- one\n- two\n  more of two\n- three",         # already a list
    "- one\nlazy continuation\n- two",               # still the same list
    "1. one\n    - nested\n2. two",                  # nested list
    "Born in\n1984. A year",                         # a sentence, not item 1
    "Score\n-5 or less",                             # a minus sign
    "Title\n---\nText",                              # an underlined heading
    "```text\nScores:\n- one\n```",                  # code
    "```text\n- #1052\n```",                         # code
    "# Title\n\n- see #1052",                        # a number later in the item
    "````md\n```\nx\n```\nScores:\n- one\n````",     # code that shows code
    "| a |\n|---|\n| b |",                           # a table
    "<div>\ntext\n- one\n</div>",                    # raw HTML
])
def test_everything_else_is_left_alone(text):
    assert hooks.separate_lists(text) == text


def test_the_page_hook_applies_it():
    class File:
        src_uri = "some/page.md"

    class Page:
        file, meta = File, {}

    assert hooks.on_page_markdown("Intro:\n- one", Page, None, None) == "Intro:\n\n- one"
