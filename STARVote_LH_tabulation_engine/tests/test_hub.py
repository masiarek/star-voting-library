"""The STAR Voting Hub (hub/index.html) is plain HTML, so `mkdocs build --strict` never checks it.

These checks read the committed files. They need no network and no browser.
"""
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urldefrag, urljoin, urlsplit

import pytest

ROOT = Path(__file__).resolve().parents[2]
HUB = ROOT / "hub"
SITE = "https://masiarek.github.io/star-voting-library/"


class _Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.ids, self.cards, self.filters, self.meta = [], [], [], [], {}

    def handle_starttag(self, tag, attributes):
        a = dict(attributes)
        self.links += [a[key] for key in ("href", "src") if a.get(key)]
        if "id" in a:
            self.ids.append(a["id"])
        if tag == "article":
            self.cards.append(a["data-category"].split())
        if tag == "button" and "data-category" in a:
            self.filters.append(a["data-category"])
        if tag == "meta" and "property" in a:
            self.meta[a["property"]] = a["content"]


@pytest.fixture(scope="module")
def page():
    parsed = _Page()
    parsed.feed((HUB / "index.html").read_text(encoding="utf-8"))
    return parsed


def _source_exists(url):
    """Does this address on our own site come from a file in the repo?"""
    path = urlsplit(url).path.removeprefix(urlsplit(SITE).path)
    target = ROOT / path
    if path == "" or path.endswith("/"):
        names = ("index.html", "README.md", "readme.md", "index.md")
        return any((target / name).is_file() for name in names)
    if target.name == "index.html" and (target.parent / "README.md").is_file():
        return True
    return target.is_file() or (target.suffix == ".html" and target.with_suffix(".md").is_file())


def test_links_to_our_own_site_have_a_source_file(page):
    urls = {urldefrag(urljoin(SITE + "hub/", link)).url for link in page.links}
    ours = sorted(url for url in urls if url.startswith(SITE))
    assert len(ours) > 10
    assert [url for url in ours if not _source_exists(url)] == []


def test_a_missing_page_is_caught():
    assert not _source_exists(SITE + "01_STAR/01_Learn/no_such_page.html")


def test_icons_and_page_anchors_exist(page):
    symbols = set(re.findall(r'<symbol id="([^"]+)"', (HUB / "icons.svg").read_text(encoding="utf-8")))
    used = {link.split("#")[1] for link in page.links if link.startswith("icons.svg#")}
    assert used and used <= symbols
    assert {link[1:] for link in page.links if link.startswith("#")} <= set(page.ids)
    assert [name for name, times in Counter(page.ids).items() if times > 1] == []


def test_every_card_has_a_filter_and_every_filter_has_a_card(page):
    used = {category for card in page.cards for category in card}
    assert all(page.cards)
    assert used == set(page.filters) - {"all"}


def test_shared_links_have_a_preview(page):
    assert {"og:title", "og:description", "og:url", "og:image"} <= set(page.meta)
    assert _source_exists(page.meta["og:image"])


def test_the_ballot_can_be_clicked_and_opens_with_the_scores_in_the_picture():
    html = (HUB / "index.html").read_text(encoding="utf-8")
    boxes = re.findall(r'<input type="radio" name="(\w+)" value="(\d)" aria-label="(\d) stars?"( checked)?>', html)
    assert [(name, value) for name, value, _, _ in boxes] == [
        (name, str(score)) for name in ("chocolate", "vanilla", "mint") for score in range(6)
    ]
    assert all(value == label for _, value, label, _ in boxes)
    picture = (HUB / "ballot.svg").read_text(encoding="utf-8")
    filled = re.findall(r'fill="#fff">(\d)</text>', picture)
    assert [value for _, value, _, checked in boxes if checked] == filled == ["5", "2", "0"]
