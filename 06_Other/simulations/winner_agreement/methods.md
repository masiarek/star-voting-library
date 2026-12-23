# How to reproduce the winner comparison

The [study guide](README.md) explains [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html) and [RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html), the instant runoff form of ranked choice voting. The [interactive charts](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/explore.html) let you choose a model, electorate size and candidate count. All preferences in this study are synthetic.

## Run the checks

[Download and extract the study](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/study.zip) or open the study folder in a checkout of the Library. Run these commands there with Python 3.10 or newer and a Rust toolchain supporting the 2024 edition. Keep Python assertions enabled. Cargo downloads the dependencies listed in [Cargo.lock](Cargo.lock) on the first build. The Python scripts use the standard library.

```sh
python3 reproduce.py --quick
python3 check_all.py
```

The [quick check](reproduce.py) runs the mathematical control, Rust tests, the first five trials per setting and every map. The [complete check](check_all.py) regenerates all 152,000 field counts, checks the multiway tiebreak comparison, compares the saved tables, reruns the [preference gap](welfare.py), [candidate entry](entry.py) and [robustness](robustness.py) analyses and verifies that [the viewer](explore.html) matches its [template](viewer.html.in) and data. It uses temporary files, leaving the reference tables intact. Run `python3 build_view.py` to [rebuild the viewer](build_view.py) after an edit.

For separate raw exports, use the following commands. The preference gap and candidate entry analyses produce one row per observation before the Python scripts aggregate them.

```sh
cargo run --release --locked -- 1000 > fresh-trials.csv
cargo run --release --locked -- tiebreaks > fresh-tiebreaks.csv
cargo run --release --locked -- maps > fresh-map.csv
cargo run --release --locked -- entry > fresh-entry.csv
cargo run --release --locked -- welfare > fresh-welfare.csv
cargo run --release --locked --bin robustness > fresh-robustness.csv
```

The comparison uses uncompressed bytes for the trial and map files. The generator uses double-precision logarithms and trigonometric functions. If results differ on another platform, compare the first differing trial and record the operating system and compiler version.

## What stays fixed

One **family** holds an electorate and an ordered draw of 20 candidates. The [simulation](src/main.rs) takes the first two candidates, then the first three, and so on. The two group models share the underlying draws so we can compare the same voters at two levels of dispersion. There are 6,000 distinct family identifiers across the eight model and electorate size combinations.

The family identifier is the model code times a billion, plus the voter count times a million, plus the trial number. The codes are 0 for independent preferences, 1 for positions on a line and 2 for both group models. ChaCha12 uses seed 20261222. Each stream number is 16 times the family identifier plus a channel.

| Channel | Draw |
|---|---|
| 0, 1 | Candidate and voter preferences or positions |
| 2, 5 | Original and alternate priority for tied counts |
| 3 | One common order for resolving equal scores on all ballots |
| 4 | 32 independent sets of voter-specific orders within equal scores |
| 6 | Voter offsets for the diagrams |

STAR uses the [pinned tabulator](https://github.com/masiarek/star-tabulation/tree/40ef9c387138b923dd7a38f0b6a46416f75f9077). A flat ballot adds the same score to every candidate and gives neither finalist a runoff vote. The ranked count checks for a majority before each elimination. Both methods favor earlier names in the same randomized priority if a count needs a draw.

For the first five trials in each setting, a second ranked count scans the ballots afresh each round and stops at a tie for elimination. It checks the original, shared and first shuffled rankings. The [two-candidate calculation](controls.py) makes an independent prediction from the binomial distribution of equal scores in the independent model.

## When the STAR tiebreak changes the winner

An equal score on **one ballot** is different from a tie in **total stars across ballots**. Our ranking shuffles address the first question. This check changes only the rule for the second.

When at least three candidates tie on total stars across the cutoff for the two finalist spots, the [Library’s STAR tabulator](https://github.com/masiarek/star-tabulation/blob/40ef9c387138b923dd7a38f0b6a46416f75f9077/src/star.rs#L19-L39) compares each pair in that group and counts matchups won. If a place is still open, it compares five-star ratings among the candidates still tied. [BetterVoting](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.ts#L97-L160) skips the group comparison and goes directly to five-star ratings. With exactly two candidates tied for the last spot, both rules compare them head to head first.

Both use total stars, then five-star ratings to resolve a tied runoff. If a draw is still needed, [BetterVoting generates a seeded order](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/shuffleCandidatesForRandomTiebreak.ts). The [Library uses an explicit order](../../../07_Concepts/tabulation_engines/tiebreak_ladders.md#star-two-rounds-two-ladders). In this check we use the same order for both counts to isolate the effect of skipping the group comparison.

### Three voters, three candidates

Read the star scores in A, B, C order. The three ballots are **(1, 0, 5)**, **(2, 1, 0)** and **(3, 5, 1)**. Each candidate has six stars.

- **Library rule.** A beats B and C by 2–1 each. B beats C by 2–1. A has two matchup wins and B has one, so A and B advance. **A wins** the runoff 2–1.
- **BetterVoting rule.** B and C each have one five-star rating. A has none. B and C advance and **B wins** 2–1.

The example gives the same two outcomes under all six possible priority orders. The [Rust tests](src/main.rs) check each order.

### Effect in the pilot

We kept the original rankings, star scores, runoff rule and first priority draw fixed. For every field with a qualifying tie, we reran finalist selection using five-star ratings first. Each row below pools all four models and all 19 candidate counts.

| Voters | Fields counted | Three or more tied at cutoff | Finalist pair changed | STAR winner changed |
|---|---:|---:|---:|---:|
| 17 | 76,000 | 7,715 | 1,625 | 566 |
| 101 | 76,000 | 1,004 | 246 | 108 |
| **All** | **152,000** | **8,719** | **1,871** | **674** |

Among the 674 changed winners, 138 changes created agreement with RCV-IRV and 119 removed it. In the remaining 417, neither STAR winner matched the ranked winner. Overall agreement moved from 67,428 to 67,447 of 152,000 counts, a difference of **+0.0125 percentage points**. These repeated counts share voters and candidates. The rates describe this simulation and cannot tell us how often real BetterVoting elections would change.

The [sensitivity table](data/tiebreaks.csv) lists every qualifying field. The alternative count models one rule change and does not recreate BetterVoting’s draw or ballot processing. As a separate check we ran the linked BetterVoting tabulator locally on the same synthetic scores and supplied the same priority order. All 8,719 finalist pairs and winners matched the alternative count. The replication package runs the rule comparison in Rust. To verify a row, use the model, electorate size, trial number and candidate count to find the same field in the main trial table.

## Reading the tables

| File in data | Interpretation |
|---|---|
| [trials.csv.gz](data/trials.csv.gz) | All 152,000 rows in family order. Candidate identifiers start at zero. `f1` and `f2` are the finalists in ID order. `native` uses the unrounded ranking. `common` uses one common order within equal scores. `r1` to `r32` are winners after independent within-ballot shuffles. `alt1` to `alt32` count those same rankings with the second priority. A lot flag means a tie used the count order. `positive` flags an RCV-IRV elimination tie above zero. `repeated` and `tied_top` count ballots. |
| [results.csv](data/results.csv) | Counts per model, voter count and field size. `agree` uses native rankings. `both_decided` excludes any STAR draw or RCV-IRV last tie. `shuffle_flips` counts RCV-IRV winner changes out of 32,000. `shuffle_gains` and `shuffle_losses` refer to disagreement. `shuffle_lot_flips` counts changes when only count priority varies. `common_alt` counts agreement. The two-shuffle estimate uses all distinct pairs of completions per election. |
| [tiebreaks.csv](data/tiebreaks.csv) | Fields with at least three candidates tied across the finalist cutoff. `alt_f1`, `alt_f2` and `alt_star` skip the multiway head-to-head step while holding priority fixed. In the main trial file, `star_alt` instead changes only priority. |
| [net.csv](data/net.csv) | Agreement after shuffling minus original agreement in percentage points. The interval uses one paired average per family. |
| [paired.csv](data/paired.csv) | Disagreement changes from k−1 to k, and from tighter to wider voter groups. Gains and losses are counts. |
| [bands.csv](data/bands.csv) | Average over equally weighted candidate counts inside each family. Intervals apply to disagreement. |
| [boundary.csv](data/boundary.csv) | The change from 6 to 7 minus the mean change from 5 to 6 and 7 to 8. Intervals are pointwise and exploratory across 16 contrasts. |
| [overlap.csv](data/overlap.csv) | Change in sensitivity to completing equal scores in the wider groups minus the tighter groups. |
| [map.csv.gz](data/map.csv.gz) | Five candidate counts, two spreads and 81 × 81 translated voter centers. Grid indices i and j map to (i/40−1, 1−j/40). One centered Gaussian sample of 101 voters, one fixed layout, one shuffle. |
| [welfare.csv](data/welfare.csv) | Optional raw preference gaps by method, for all elections and when the two winners differ. Deltas are STAR minus RCV-IRV. Low and high columns use paired gaps. Average the worst 10% separately per winner, weighting the last observation fractionally. |
| [entry.csv](data/entry.csv) | Separate screen for a newcomer in the previous winner’s group who splits first choices. The outcome of interest is a different group winning after entry. Eligible denominator is `split`. The final three columns require the same prior winner across both draws, then count outsider wins under both. Group identity comes from the generating center. |
| [robustness.csv](data/robustness.csv) | Output of the [second program](src/bin/robustness.rs), with its own seed. `top_mark` is the highest score and `stretched` marks ballots that use both ends of the scale. Columns named `a_vs_b` count different winners. Those naming `shuffled` count out of 32 per election. `shuffle_pairs_same` counts matching ordered pairs out of 992 per election. `best_guess_seen` and `best_guess_held_out` count how often the most common shuffled winner wins again, out of all 32 shuffles and out of the 16 held back. `star_winner_preferred` counts disagreements where more voters rank STAR’s winner above RCV-IRV’s. |

## What the intervals mean

Each setting has 1,000 trials. For a shuffle rate, first average the 32 outcomes within each trial. For a paired comparison, take each trial’s difference before averaging. For a band of field sizes, average over those sizes within a family first. The 32 shuffles share the same electorate.

The proportion intervals in the main results use the Wilson formula. For a mean or a paired change the interval extends 1.96 sample standard errors on each side. These are pointwise simulation intervals. They describe variation from drawing new trials under the specified model. They do not cover uncertainty about the model itself or adjust for looking at many comparisons.
