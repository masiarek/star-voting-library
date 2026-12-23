"""Offer a reproducible copy of the study in the Library's MkDocs build."""

from io import BytesIO
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

STUDY = Path(__file__).resolve().parent
# Only include the public replication files, even when building in a working tree.
FILES = (
    "LICENSE",
    "README.md",
    "methods.md",
    "robustness.md",
    "theory.md",
    "explore.html",
    "viewer.html.in",
    "Cargo.toml",
    "Cargo.lock",
    "src/main.rs",
    "src/bin/robustness.rs",
    "check_all.py",
    "build_view.py",
    "reproduce.py",
    "controls.py",
    "entry.py",
    "welfare.py",
    "robustness.py",
    "data/bands.csv",
    "data/boundary.csv",
    "data/entry.csv",
    "data/map.csv.gz",
    "data/net.csv",
    "data/overlap.csv",
    "data/paired.csv",
    "data/results.csv",
    "data/robustness.csv",
    "data/tiebreaks.csv",
    "data/trials.csv.gz",
    "data/welfare.csv",
)


def on_files(files, config):
    from mkdocs.structure.files import File

    folder = STUDY.relative_to(Path(config["docs_dir"]).resolve())
    buf = BytesIO()
    with ZipFile(buf, "w") as archive:
        for filename in FILES:
            # A fixed timestamp keeps local file times out of the download.
            item = ZipInfo(f"{STUDY.name}/{filename}")
            item.external_attr = 0o100644 << 16
            archive.writestr(item, (STUDY / filename).read_bytes(), ZIP_DEFLATED)
    path = (folder / "study.zip").as_posix()
    files.append(File.generated(config, path, content=buf.getvalue()))
    return files
