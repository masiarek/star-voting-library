"""Post hoc entry diagnostic using identical opportunities for both methods."""

import csv
import gzip
import subprocess
import tempfile
from collections import Counter, defaultdict
from pathlib import Path

from reproduce import DATA, ROOT, save


def main(out):
    with gzip.open(DATA / "trials.csv.gz", "rt") as f:
        cases = {
            (r["model"], int(r["voters"]), int(r["trial"]), int(r["k"])): tuple(
                map(int, [r["star"], r["native"], r["star_alt"], r["native_alt"]])
            )
            for r in csv.DictReader(f)
            if r["model"] in ("groups", "overlap")
        }
    print("Using the same previously agreed winner for both methods.")
    with tempfile.TemporaryFile(mode="w+") as f:
        subprocess.run(
            ["cargo", "run", "--locked", "--release", "--", "entry"],
            stdout=f,
            cwd=ROOT,
            check=True,
        )
        f.seek(0)
        rows = csv.reader(f)
        next(rows)
        results = defaultdict(Counter)
        from itertools import groupby

        for (m, n, j, k), rs in groupby(rows, key=lambda r: (r[0], *map(int, r[1:4]))):
            block = [tuple(map(int, r[5:])) for r in rs]
            assert [r[0] for r in block] == list(range(k - 1))
            assert sum(row[1] + row[2] for row in block) == n
            a, b, c, d = cases[m, n, j, k - 1]
            wa, wb, wc, wd = cases[m, n, j, k]
            t = results[m, n, k]
            t["trials"] += 1
            if a != b:
                continue
            t["agreed"] += 1
            if not block[a][3]:
                continue
            t["same_group"] += 1
            if min(block[a][1:3]) == 0:
                continue
            t["split"] += 1
            t["star_outside"] += int(wa < k - 1 and not block[wa][3])
            t["irv_outside"] += int(wb < k - 1 and not block[wb][3])
            if c == d == a:
                t["both_draws_eligible"] += 1
                t["star_outside_both"] += int(
                    wa < k - 1 and not block[wa][3] and wc < k - 1 and not block[wc][3]
                )
                t["irv_outside_both"] += int(
                    wb < k - 1 and not block[wb][3] and wd < k - 1 and not block[wd][3]
                )
    fields = "trials agreed same_group split star_outside irv_outside both_draws_eligible star_outside_both irv_outside_both".split()
    lines = []
    for m, n, k in results:
        for label in [k, "3-20"] if k == 20 else [k]:
            counts = (
                results[m, n, k]
                if label == k
                else sum((results[m, n, i] for i in range(3, 21)), Counter())
            )
            lines.append(
                dict(
                    model=m,
                    voters=n,
                    after_k=label,
                    **{name: counts[name] for name in fields},
                )
            )
    save(out, lines)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as d:
        target = Path(d) / "entry.csv"
        main(target)
        assert target.read_bytes() == (DATA / "entry.csv").read_bytes()
        print("All grouped entry counts match.")
