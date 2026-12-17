"""Exercise the actual MkDocs navigation and files used by the Library."""

from pathlib import Path
import sys

from mkdocs.config.defaults import MkDocsConfig
from mkdocs.structure.files import File, Files
from mkdocs.structure.nav import get_navigation

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

import mkdocs_hooks as hooks  # noqa: E402


def site_files(tmp_path, paths):
    config = MkDocsConfig()
    config.docs_dir = str(ROOT)
    config.site_dir = str(tmp_path)
    config.use_directory_urls = False
    return config, Files([File(path, str(ROOT), str(tmp_path), False) for path in paths])


def test_reader_routes_share_one_page_and_keep_their_original_urls(tmp_path):
    paths = [
        "index.md", "tags.md", "voting_lab/README.md",
        "07_Concepts/README.md", "07_Concepts/00_START_HERE.md", "07_Concepts/GLOSSARY.md",
        "method_comparisons/README.md", "method_comparisons/ice_cream/README.md",
    ]
    config, files = site_files(tmp_path, paths)
    nav = get_navigation(files, config)
    original = {p.file.src_uri: p for p in nav.pages}
    hooks.on_nav(nav, config, files)

    home, start, labs, compare, glossary, tags, concepts = nav.items
    assert home is nav.homepage
    assert start is original["07_Concepts/00_START_HERE.md"]
    assert start.url == "07_Concepts/00_START_HERE.html"
    assert glossary is original["07_Concepts/GLOSSARY.md"]
    assert labs.url == "voting_lab/index.html"
    assert start.parent is labs.parent is glossary.parent is None
    assert concepts is original["07_Concepts/README.md"]
    assert compare.children[0] is original["method_comparisons/README.md"]
    assert tags.url == "tags.html"
    assert sorted(page.file.src_uri for page in nav.pages) == sorted(paths)
    assert home.next_page is start and start.next_page is labs and labs.previous_page is start


def test_filename_markers_keep_their_fragment_without_becoming_headings(tmp_path):
    config, files = site_files(tmp_path, ["01_STAR/README.md", "readme.md"])
    page, duplicate = get_navigation(files, config).pages
    if page.file.src_uri == "readme.md":
        page, duplicate = duplicate, page
    page.meta, duplicate.meta = {}, {}
    intro = "# STAR\n\nOne ballot.\n"
    marked = intro + "\n# file: README.md\n"
    result = hooks.on_page_markdown(marked, page, config, files)
    assert result.startswith(intro) and "# file:" not in result
    assert 'id="file-readmemd"' in result
    assert hooks.on_page_markdown(marked + "\nMore text", page, config, files) == marked + "\nMore text"
    assert hooks.on_page_markdown(intro, duplicate, config, files) == intro
    assert duplicate.meta["search"]["exclude"] is True and not page.meta


def test_saved_article_points_to_its_origin_without_a_visitor_counter(tmp_path):
    config, files = site_files(tmp_path, [hooks.RRV_ARTICLE])
    raw = (ROOT / hooks.RRV_ARTICLE).read_bytes()
    hooks.on_files(files, config)
    article = files.get_file_from_path(hooks.RRV_ARTICLE)
    article.copy_file()
    published = (tmp_path / hooks.RRV_ARTICLE).read_text()
    assert "statcounter" not in published.lower()
    assert 'href="#inittot"' in published
    for name in ("PropRep", "RRV", "RangeVoting"):
        assert f'href="https://rangevoting.org/{name}.html"' in published
    assert (ROOT / hooks.RRV_ARTICLE).read_bytes() == raw
