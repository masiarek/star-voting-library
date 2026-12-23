"""Regenerate the synthetic study and compare to the bundled results. Python 3.9+."""

import csv
import gzip
import hashlib
import math
import statistics
import subprocess
import sys
import tempfile
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
REPS = 32


def save(file, rows):
    with file.open("w", newline="") as f:
        out = csv.DictWriter(f, fieldnames=list(rows[0]), lineterminator="\n")
        out.writeheader()
        out.writerows(rows)


def ci(proportions):
    n = len(proportions)
    avg = statistics.mean(proportions)
    h = 1.96 * statistics.stdev(proportions) / math.sqrt(n)
    return [round(100 * x, 5) for x in (avg, avg - h, avg + h)]


def contrast(label, model, voters, k, before, after):
    delta = [j - i for i, j in zip(before, after)]
    mean, lo, hi = ci(delta)
    return dict(
        comparison=label,
        model=model,
        voters=voters,
        k=k,
        n=len(delta),
        gained_disagreement=delta.count(1),
        lost_disagreement=delta.count(-1),
        delta_pp=mean,
        low_pp=lo,
        high_pp=hi,
    )


def summarize(fields, dest):
    profiles = defaultdict(list)
    bycell = defaultdict(Counter)
    flips = defaultdict(list)
    pair_flips = defaultdict(list)
    with fields.open(newline="") as f:
        rows = csv.reader(f)
        header = next(rows)
        assert header[17] == "r1" and header[-3:] == [
            "positive",
            "star_alt",
            "native_alt",
        ]
        for row in rows:
            model = row[0]
            (
                v,
                id_,
                family,
                k,
                star,
                s_lot,
                f1,
                f2,
                equal,
                raw,
                r_lot,
                first,
                pair,
                common,
                c_lot,
                top,
            ) = map(int, row[1:17])
            positive, star2, raw2 = map(int, row[-3:])
            other = list(map(int, row[17 : 17 + 2 * REPS : 2]))
            alt = list(map(int, row[17 + 2 * REPS : -5]))
            repeated, common_alt = map(int, row[-5:-3])
            assert len(alt) == REPS and all(0 <= a < k for a in alt)
            assert 0 <= top <= repeated <= v and (k < 7 or repeated == v)
            assert len(other) == REPS and all(
                0 <= a < k for a in other + [star, star2, raw, raw2, common]
            )
            assert 0 <= equal <= v and 0 <= top <= v and star in [f1, f2]
            assert not (pair and equal == 0 and star != raw)
            key = (model, v, k)
            t = bycell[key]
            assert id_ == t["n"] + 1
            changed = sum(a != raw for a in other)
            diff = sum(a != star for a in other)
            # Probability of distinct winners if two different draws from the 32 are selected.
            counts = Counter(other)
            pf = 1 - sum(a * (a - 1) for a in counts.values()) / (REPS * (REPS - 1))
            t.update(
                dict(
                    n=1,
                    agree=star == raw,
                    raw_majority=first,
                    majority_agree=first * (star == raw),
                    same_pair=pair,
                    same_pair_strict=pair * (equal == 0),
                    same_pair_agree=pair * (star == raw),
                    equal_ballots=equal,
                    top_ties=top,
                    star_lot=s_lot,
                    irv_lot=r_lot,
                    positive_lot=positive,
                    both_decided=not (s_lot or r_lot),
                    disagree_decided=(star != raw and not (s_lot or r_lot)),
                    star_lot_flip=star != star2,
                    irv_lot_flip=raw != raw2,
                    alt_agree=star2 == raw2,
                    common_agree=star == common,
                    common_flip=common != raw,
                    shuffle_agree=REPS - diff,
                    shuffle_flips=changed,
                    shuffle_gains=(star == raw) * diff,
                    shuffle_losses=(star != raw) * (REPS - diff),
                    multiple_shuffled_winners=len(counts) > 1,
                    any_shuffle_flip=changed > 0,
                    ballots_repeating=repeated,
                    common_alt=common_alt == star2,
                    shuffle_alt_flips=sum(a != raw2 for a in alt),
                    shuffle_alt_agree=sum(a == star2 for a in alt),
                    shuffle_lot_flips=sum(a != b for a, b in zip(other, alt)),
                )
            )
            profiles[key].append(int(star != raw))
            flips[key].append(changed / REPS)
            pair_flips[key].append(pf)
    table = []
    contrasts = []
    for key, t in bycell.items():
        m, v, k = key
        n = t["n"]
        d = n - t["agree"]
        assert (
            t["shuffle_gains"] - t["shuffle_losses"]
            == REPS * n - t["shuffle_agree"] - REPS * d
        )
        assert (
            t["positive_lot"] <= t["irv_lot"] and t["irv_lot_flip"] <= t["positive_lot"]
        )
        p = d / n
        z = 1.96
        center = (p + z * z / (2 * n)) / (1 + z * z / n)
        radius = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
        random_rate, l, h = ci(flips[key])
        pair_rate, pl, ph = ci(pair_flips[key])
        table.append(
            dict(
                model=m,
                voters=v,
                k=k,
                **t,
                disagreement_pct=round(p * 100, 5),
                low_pct=round(100 * (center - radius), 5),
                high_pct=round(100 * (center + radius), 5),
                shuffle_draws=n * REPS,
                shuffle_flip_pct=random_rate,
                shuffle_low=l,
                shuffle_high=h,
                two_shuffle_flip_pct=pair_rate,
                two_shuffle_low=pl,
                two_shuffle_high=ph,
            )
        )
        if k > 2:
            contrasts.append(
                contrast("add_one", m, v, k, profiles[m, v, k - 1], profiles[key])
            )
        if m == "overlap":
            contrasts.append(
                contrast(
                    "widen_groups", m, v, k, profiles["groups", v, k], profiles[key]
                )
            )
    bands, boundary = [], []
    for m, v in sorted({(m, v) for m, v, k in bycell}):
        for lo, hi in [(2, 2), (3, 6), (7, 10), (11, 20)]:
            keys = [(m, v, i) for i in range(lo, hi + 1)]

            def avg_by_family(series):
                return [statistics.mean(a) for a in zip(*(series[key] for key in keys))]

            ds = avg_by_family(profiles)
            rate, low, high = ci(ds)
            bands.append(
                dict(
                    model=m,
                    voters=v,
                    first=lo,
                    last=hi,
                    families=len(ds),
                    agreement_pct=round(100 - rate, 5),
                    disagree_pct=rate,
                    low_pct=low,
                    high_pct=high,
                    shuffle_flip_pct=ci(avg_by_family(flips))[0],
                )
            )
        # Contrast the step from 6 to 7 with the mean of the two adjacent steps.
        for outcome, series in [("disagreement", profiles), ("shuffle_flip", flips)]:
            diff = [
                (c - b) - ((b - a) + (d - c)) / 2
                for a, b, c, d in zip(*(series[m, v, i] for i in [5, 6, 7, 8]))
            ]
            delta, low, high = ci(diff)
            boundary.append(
                dict(
                    model=m,
                    voters=v,
                    outcome=outcome,
                    n=len(diff),
                    excess_pp=delta,
                    low_pp=low,
                    high_pp=high,
                )
            )
    widen = []
    for v in [17, 101]:
        for k in range(2, 21):
            d = [b - a for a, b in zip(flips["groups", v, k], flips["overlap", v, k])]
            x, l, h = ci(d)
            widen.append(
                dict(voters=v, k=k, n=len(d), shuffle_effect_pp=x, low_pp=l, high_pp=h)
            )
    save(dest / "overlap.csv", widen)
    save(dest / "bands.csv", bands)
    save(dest / "boundary.csv", boundary)
    save(dest / "results.csv", table)
    save(dest / "paired.csv", contrasts)
    return table


def run(work, size):
    exports = [("trials.csv", str(size)), ("map.csv", "maps")]
    if size == 1000:
        exports.append(("tiebreaks.csv", "tiebreaks"))
    for name, option in exports:
        with (work / name).open("wb") as out:
            subprocess.run(
                ["cargo", "run", "--locked", "--release", "--", option],
                cwd=ROOT,
                stdout=out,
                check=True,
            )
    table = summarize(work / "trials.csv", work)
    assert len(table) == 152 and all(t["n"] == size for t in table)
    print("Checked", size * len(table), "fields in", len(table), "settings.")
    print("Exact comparisons use decompressed bytes.")
    for name in (
        "trials.csv",
        "results.csv",
        "paired.csv",
        "bands.csv",
        "boundary.csv",
        "overlap.csv",
        "map.csv",
        "tiebreaks.csv",
    ):
        if size != 1000 and name not in ("trials.csv", "map.csv"):
            continue
        x = (work / name).read_bytes()
        ref = DATA / name
        if name in ("trials.csv", "map.csv"):
            y = gzip.decompress(ref.with_suffix(".csv.gz").read_bytes())
            if size != 1000 and name == "trials.csv":
                y = b"".join(
                    l
                    for i, l in enumerate(y.splitlines(keepends=True))
                    if i == 0 or int(l.split(b",", 3)[2]) <= size
                )
        else:
            y = ref.read_bytes()
        if x != y:
            raise ValueError(f"{name} differs from the reference file")
        print(hashlib.sha256(x).hexdigest(), name)
    print("All requested comparisons match.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable checks")
    if sys.argv[1:] not in ([], ["--quick"]):
        raise SystemExit("Usage: python3 reproduce.py [--quick]")
    assert math.prod(math.factorial(g) for g in (4, 4, 3, 3, 3, 3)) == 746496
    subprocess.run([sys.executable, "-B", "controls.py"], cwd=ROOT, check=True)
    subprocess.run(["cargo", "test", "--locked", "--release"], cwd=ROOT, check=True)
    with tempfile.TemporaryDirectory() as path:
        run(Path(path), 5 if "--quick" in sys.argv else 1000)
