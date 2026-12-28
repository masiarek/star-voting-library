---
search:
  exclude: true
---

# BV2143 — Ranked Robin clone independence (2/2): the clones change the outcome, and hand it to C

*Generated from [`bv2143_9pr3wr_teaming_fails.yaml`](../bv2143_9pr3wr_teaming_fails.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Ranked Robin (RCV-RR / Copeland)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** C

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/9pr3wr) · **[results ↗](https://bettervoting.com/9pr3wr/results)** (election `9pr3wr` · test `BV2143`).

**Official tie-break (lot) order:** A1 > A2 > B > C > D > E > F — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

The electowiki clone-independence example, part 2 (teaming), BV-backed. Same election as BV2142 but the A-faction runs clones A1, A2. A1 and C tie at 5 wins, and Ranked Robin's 1st Degree tiebreaker compares the finalists with each other: C beats A1 21-12, so C is elected — on BetterVoting (tieBreakType "none", log "C preferred over A1 in runoff") and, since 2026-08-19, on this engine too. The clones still CHANGED THE OUTCOME (before cloning the count ends in a lot between A and B), so clone independence still fails by crowding; what fails with it is the attack, because the win goes to C rather than to the cloning faction. Until 2026-08-19 this engine broke the tie on total margin over the whole field — A1 +134 beats C +104 — and elected A1, which made the teaming attack look successful and made the two engines look like they disagreed about the method. They did not: total margin is Ranked Robin's 2nd Degree, and it is reached only when the finalists are level against each other. See 05_Ranked_Robin/03_Criteria/rr_tiebreaks/degrees_of_ties.md. LH-only clean pair: clone_teaming_02_post.yaml. Lesson: 05_Ranked_Robin/01_Learn/rr_clone_independence.md Live results: https://bettervoting.com/9pr3wr/results

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
12:A1>A2>B>C>D>E>F
11:B>C>A1>A2>D>E>F
10:C>A1>A2>B>D>E>F
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- Ranked Robin (RCV-RR / Copeland) Method (single winner) ---
 Tabulating 33 ballots (ranked ballots).

Ballots:
    12 × A1 > A2 > B > C > D > E > F
    11 × B > C > A1 > A2 > D > E > F
    10 × C > A1 > A2 > B > D > E > F

Round-Robin — every pair, head-to-head (For – Against):
   A1  beats A2   33 –  0
   A1  beats B    22 – 11
   C   beats A1   21 – 12
   A1  beats D    33 –  0
   A1  beats E    33 –  0
   A1  beats F    33 –  0
   A2  beats B    22 – 11
   C   beats A2   21 – 12
   A2  beats D    33 –  0
   A2  beats E    33 –  0
   A2  beats F    33 –  0
   B   beats C    23 – 10
   B   beats D    33 –  0
   B   beats E    33 –  0
   B   beats F    33 –  0
   C   beats D    33 –  0
   C   beats E    33 –  0
   C   beats F    33 –  0
   D   beats E    33 –  0
   D   beats F    33 –  0
   E   beats F    33 –  0

--- Pairwise (Round-Robin) Matrix ---
Head-to-head / pairwise comparison — the Ranked Robin tally
Legend: For - Equal Support - Against   (row vs column)
       |      A1      |     A2      |     B       |     C       |     D       |     E       |     F       |
-----------------------------------------------------------------------------------------------------------
  A1 > |     ---      |33 -  0 -  0 |22 -  0 - 11 |12 -  0 - 21 |33 -  0 -  0 |33 -  0 -  0 |33 -  0 -  0 |
  A2 > |  0 -  0 - 33 |    ---      |22 -  0 - 11 |12 -  0 - 21 |33 -  0 -  0 |33 -  0 -  0 |33 -  0 -  0 |
   B > | 11 -  0 - 22 |11 -  0 - 22 |    ---      |23 -  0 - 10 |33 -  0 -  0 |33 -  0 -  0 |33 -  0 -  0 |
   C > | 21 -  0 - 12 |21 -  0 - 12 |10 -  0 - 23 |    ---      |33 -  0 -  0 |33 -  0 -  0 |33 -  0 -  0 |
   D > |  0 -  0 - 33 | 0 -  0 - 33 | 0 -  0 - 33 | 0 -  0 - 33 |    ---      |33 -  0 -  0 |33 -  0 -  0 |
   E > |  0 -  0 - 33 | 0 -  0 - 33 | 0 -  0 - 33 | 0 -  0 - 33 | 0 -  0 - 33 |    ---      |33 -  0 -  0 |
   F > |  0 -  0 - 33 | 0 -  0 - 33 | 0 -  0 - 33 | 0 -  0 - 33 | 0 -  0 - 33 | 0 -  0 - 33 |    ---      |

Win–loss record — Copeland score = wins + ½·ties (highest score wins; ties broken by the Ranked Robin degrees, then lot order):
    #  Candidate  W–L–T  Copeland  Margin  vs finalists  Beats
    1  C          5–1–0         5    +104            +9  A1, A2, D, E, F
    2  A1         5–1–0         5    +134            -9  A2, B, D, E, F
    3  A2         4–2–0         4     +68             —  B, D, E, F
    4  B          4–2–0         4     +90             —  C, D, E, F
    5  D          2–4–0         2     -66             —  E, F
    6  E          1–5–0         1    -132             —  F
    7  F          0–6–0         0    -198             —  —

Winner — Ranked Robin (RCV-RR): C
   *** 2 candidates tie for the most wins (A1, C) — tied on the tally, not a cycle (some of them beat others head-to-head, but no loop closes). Resolved by the 1st Degree tiebreaker: C has the greatest sum of win margins over the other finalists (+9).
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (4 of 7): A1, C, A2, B
   Outside (3):        D, E, F
   More than one member ⇒ NO Condorcet winner: the top of the tournament is a
   cycle, so the strongest "candidate" is a set, not a person. Which member of
   the set should win is exactly what Minimax / Ranked Pairs / Schulze disagree
   about — see 05_Ranked_Robin/01_Learn/cycle_resolution.md.
   Note: the Copeland leaders (A1, C) are only part of the set — the
   win–loss table's top block understates how wide the contention is.
   Ranked Robin (RCV-RR) winner C is INSIDE the Smith set. ✓
      Guaranteed: Ranked Robin (Copeland) is Smith-efficient — every member of
      the set outscores every outsider, so the top of the win–loss table is
      always inside the set, however the tie among them is then broken.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2143_9pr3wr_teaming_fails_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 05_Ranked_Robin/03_Criteria/clone_independence/cases/bv2143_9pr3wr_teaming_fails.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../../01_STAR/02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2142_4gfwdq_clone_cycle_pre](bv2142_4gfwdq_clone_cycle_pre.md) · [clone_teaming_01_pre](clone_teaming_01_pre.md) · [clone_teaming_02_post](clone_teaming_02_post.md)
