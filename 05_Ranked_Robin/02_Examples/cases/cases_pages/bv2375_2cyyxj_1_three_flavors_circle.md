---
search:
  exclude: true
---

# BV2375 — Three friends, three flavors — a circle

*Generated from [`bv2375_2cyyxj_1_three_flavors_circle.yaml`](../bv2375_2cyyxj_1_three_flavors_circle.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Ranked Robin (RCV-RR / Copeland)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/2cyyxj) · **[results ↗](https://bettervoting.com/2cyyxj/results)** (election `2cyyxj` · test `BV2375`).

**Official tie-break (lot) order:** Chocolate > Vanilla > Mint — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

Can a group go around in a circle?
Abby, Ben and Cara each rank three flavors. The ballots below are in that order.
Chocolate beats Vanilla 2–1, Vanilla beats Mint 2–1 and Mint beats Chocolate 2–1. Every flavor wins once and loses once, by the same margin, so this is a three-way tie.
Something has to break the tie. BetterVoting drew the order Chocolate, Vanilla, Mint at random, and the lot order below copies it. Do not read anything into who won.
This is race 1 of two. In race 2 Vanilla is off the menu.

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
Chocolate>Vanilla>Mint
Vanilla>Mint>Chocolate
Mint>Chocolate>Vanilla
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- Ranked Robin (RCV-RR / Copeland) Method (single winner) ---
 Tabulating 3 ballots (ranked ballots).

Ballots:
     1 × Chocolate > Vanilla > Mint
     1 × Vanilla > Mint > Chocolate
     1 × Mint > Chocolate > Vanilla

Round-Robin — every pair, head-to-head (For – Against):
   Chocolate  beats Vanilla     2 – 1
   Mint       beats Chocolate   2 – 1
   Vanilla    beats Mint        2 – 1

--- Pairwise (Round-Robin) Matrix ---
Head-to-head / pairwise comparison — the Ranked Robin tally
Legend: For - Equal Support - Against   (row vs column)
              |  Chocolate  |  Vanilla   |   Mint     |
-------------------------------------------------------
  Chocolate > |     ---     | 2 - 0 - 1  | 1 - 0 - 2  |
    Vanilla > |  1 - 0 - 2  |    ---     | 2 - 0 - 1  |
       Mint > |  2 - 0 - 1  | 1 - 0 - 2  |    ---     |

Win–loss record — Copeland score = wins + ½·ties (highest score wins; ties broken by the Ranked Robin degrees, then lot order):
    #  Candidate  W–L–T  Copeland  Margin  vs finalists  Beats
    1  Chocolate  1–1–0         1      +0             0  Vanilla
    2  Vanilla    1–1–0         1      +0             0  Mint
    3  Mint       1–1–0         1      +0             0  Chocolate

Winner — Ranked Robin (RCV-RR): Chocolate
   *** 3 candidates tie for the most wins (Chocolate, Vanilla, Mint) — a Condorcet cycle (no candidate beats all others). Neither the 1st nor the 2nd Degree tiebreaker separates them — resolved by lot order. (This is where Minimax / Ranked Pairs / Schulze differ — see 05_Ranked_Robin/01_Learn/cycle_resolution.md.)
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (3 of 3): Chocolate, Vanilla, Mint
   Outside (0):        —
   More than one member ⇒ NO Condorcet winner: the top of the tournament is a
   cycle, so the strongest "candidate" is a set, not a person. Which member of
   the set should win is exactly what Minimax / Ranked Pairs / Schulze disagree
   about — see 05_Ranked_Robin/01_Learn/cycle_resolution.md.
   Ranked Robin (RCV-RR) winner Chocolate is INSIDE the Smith set. ✓
      Guaranteed: Ranked Robin (Copeland) is Smith-efficient — every member of
      the set outscores every outsider, so the top of the win–loss table is
      always inside the set, however the tie among them is then broken.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2375_2cyyxj_1_three_flavors_circle_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 05_Ranked_Robin/02_Examples/cases/bv2375_2cyyxj_1_three_flavors_circle.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2375_2cyyxj_2_vanilla_off_the_menu](bv2375_2cyyxj_2_vanilla_off_the_menu.md) · [ranked_robin_consensus_center](ranked_robin_consensus_center.md) · [ranked_robin_intro_c3_b7](ranked_robin_intro_c3_b7.md) · [rr_blank_is_last_c4_b3](rr_blank_is_last_c4_b3.md)
