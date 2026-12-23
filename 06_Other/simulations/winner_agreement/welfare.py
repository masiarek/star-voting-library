"""Descriptive, optional utility outcomes. Never pool utility scales across models."""

import csv
import statistics
import subprocess
import tempfile
from collections import defaultdict
from pathlib import Path

from reproduce import DATA, ROOT, save


def paired(a, b):
    diffs = [x - y for x, y in zip(a, b)]
    mean = statistics.mean(diffs)
    width = 1.96 * statistics.stdev(diffs) / (len(diffs) ** 0.5)
    return [
        round(x, 7)
        for x in [
            statistics.mean(a),
            statistics.mean(b),
            mean,
            mean - width,
            mean + width,
        ]
    ]


def run(tmp):
    raw = tmp / "welfare_raw.csv"
    with raw.open("wb") as f:
        subprocess.run(
            ["cargo", "run", "--locked", "--release", "--", "welfare"],
            stdout=f,
            cwd=ROOT,
            check=True,
        )
    table = defaultdict(list)
    with raw.open() as f:
        for r in csv.DictReader(f):
            v = int(r["voters"])
            k = (r["model"], v, int(r["k"]))
            data = [
                float(r[x]) for x in ("mean_star", "mean_irv", "tail_star", "tail_irv")
            ]
            a, b = int(r["prefer_star"]), int(r["prefer_irv"])
            assert data[2] >= data[0] >= 0 and data[3] >= data[1] >= 0
            if r["diff"] == "0":
                assert data[0] == data[1] and data[2] == data[3] and a + b == 0
            else:
                assert a + b <= v and a + b > 0
            table[k].append((int(r["diff"]), *data, a, b))
    result = []
    with (DATA / "results.csv").open() as f:
        for r in csv.DictReader(f):
            key = r["model"], int(r["voters"]), int(r["k"])
            rows = table[key]
            assert len(rows) == 1000 and sum(x[0] for x in rows) == 1000 - int(
                r["agree"]
            )
            for mode in ["all", "different"]:
                diff, am, bm, at, bt, a, b = zip(
                    *(t for t in rows if mode == "all" or t[0])
                )
                summary = dict(
                    model=key[0], voters=key[1], k=key[2], subset=mode, n=len(diff)
                )
                for name, left, right in [("mean", am, bm), ("tail", at, bt)]:
                    for suffix, x in zip(
                        ["star", "irv", "delta", "low", "high"], paired(left, right)
                    ):
                        summary[name + "_" + suffix] = x
                summary.update(
                    prefer_star=sum(a),
                    prefer_irv=sum(b),
                    no_preference=len(diff) * key[1] - sum(a) - sum(b),
                )
                result.append(summary)
    save(tmp / "welfare.csv", result)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as d:
        run(Path(d))
        assert (Path(d) / "welfare.csv").read_bytes() == (
            DATA / "welfare.csv"
        ).read_bytes()
        print("All 304 secondary rows match, including counts for different winners.")
