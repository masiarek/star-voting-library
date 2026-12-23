"""Embed the public table and the map data locally. No server or network needed."""

import base64
import csv
import gzip
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent


def table(name):
    path = root / "data" / name
    with gzip.open(path, "rt") if name.endswith(".gz") else path.open() as f:
        return list(csv.DictReader(f))


def render():
    code = (root / "src/main.rs").read_text()
    coords = code.split("let field: [Point; K] = [")[1].split("];")[0]
    xy = re.findall(r"\((-?[\d.]+),\s*(-?[\d.]+)\)", coords)
    assert len(xy) == 20
    maps = {}
    for r in table("map.csv.gz"):
        data = maps.setdefault(r["k"] + "_" + r["sd"], bytearray())
        assert len(data) == (int(r["x"]) + int(r["y"]) * 81) * 5
        bits = sum(
            int(r[a]) << i
            for i, a in enumerate(
                [
                    "star_lot",
                    "native_lot",
                    "shuffle_lot",
                    "native_positive",
                    "shuffle_positive",
                ]
            )
        )
        data.extend(
            [int(r["star"]), int(r["native"]), int(r["shuffle"]), bits, int(r["equal"])]
        )
    assert len(maps) == 10 and all(len(b) == 32805 for b in maps.values())
    template = (root / "viewer.html.in").read_text()
    for k, v in [
        ("DATA", table("results.csv")),
        ("BANDS", table("bands.csv")),
        ("POINTS", xy),
        ("MAP", {key: base64.b64encode(buf).decode() for key, buf in maps.items()}),
    ]:
        template = template.replace(
            "@@" + k + "@@", json.dumps(v, separators=(",", ":"))
        )
    return template


if __name__ == "__main__":
    (root / "explore.html").write_text(render())
