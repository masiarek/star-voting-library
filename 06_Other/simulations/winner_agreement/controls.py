"""Two-candidate calculation independent of the simulator. Use exact fractions."""

import csv
import gzip
from collections import defaultdict
from fractions import Fraction as Q
from math import comb, factorial

from reproduce import DATA, ci, save


def two_candidates(n):
    assert n % 2 == 1
    # Uniform utilities rounded to six scores yield bin widths 1,2,2,2,2,1 tenths.
    p = sum(Q(a, 10) ** 2 for a in (1, 2, 2, 2, 2, 1))
    assert p == Q(9, 50)
    d = flip = Q(0)
    for t in range(n + 1):
        pt = comb(n, t) * p**t * (1 - p) ** (n - t)
        for x in range(n - t + 1):
            weight = pt * Q(comb(n - t, x), 2 ** (n - t))
            # t tied, x voters strictly score A higher. Conditional probability
            # that a completed majority ranks A first.
            q = Q(sum(comb(t, j) for j in range(t + 1) if x + j > n // 2), 2**t)
            if 2 * x == n - t:
                # Whichever STAR tie decision is made, the ranked vote is fair.
                assert q == Q(1, 2)
            d += weight * (1 - q if 2 * x > n - t else q)
            flip += weight * 2 * q * (1 - q)
    return float(d) * 100, float(flip) * 100


def main():
    assert 1 - factorial(6) * Q(1, 10) ** 2 * Q(2, 10) ** 4 == Q(98848, 100000)
    for n in (17, 101):
        d, f = two_candidates(n)
        print(
            n,
            "voters. Expected two-candidate disagreement and flip percentages",
            round(d, 5),
            round(f, 5),
        )
    net = defaultdict(list)
    with gzip.open(DATA / "trials.csv.gz", "rt") as file:
        for r in csv.DictReader(file):
            p = sum(r["star"] == r["r" + str(i)] for i in range(1, 33)) / 32
            net[r["model"], r["voters"], r["k"]].append(p - (r["star"] == r["native"]))
    for line in csv.DictReader((DATA / "results.csv").read_text().splitlines()):
        k = (line["model"], line["voters"], line["k"])
        values = ci(net[k])
        assert (
            abs(
                values[0]
                - 100 * (int(line["shuffle_agree"]) / 32000 - int(line["agree"]) / 1000)
            )
            < 0.000006
        )
        if k == ("independent", "101", "7"):
            print(
                "Independent, 101 voters, 7 candidates. Agreement change (pp)", values
            )
    return [
        dict(model=m, voters=n, k=k, net_pp=avg, low_pp=l, high_pp=h)
        for (m, n, k), items in net.items()
        for avg, l, h in [ci(items)]
    ]


if __name__ == "__main__":
    from pathlib import Path
    from tempfile import TemporaryDirectory

    with TemporaryDirectory() as d:
        path = Path(d) / "net.csv"
        save(path, main())
        assert path.read_bytes() == (DATA / "net.csv").read_bytes()
        print("All paired agreement changes match.")
