---
search:
  exclude: true
---

# BV2375 — Three friends, two flavors — Vanilla is off the menu

*Generated from [`bv2375_2cyyxj_2_vanilla_off_the_menu.yaml`](../bv2375_2cyyxj_2_vanilla_off_the_menu.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Ranked Robin (RCV-RR / Copeland)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Mint

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/2cyyxj) · **[results ↗](https://bettervoting.com/2cyyxj/results)** (election `2cyyxj` · test `BV2375`).

## Scenario

What happens to the winner when a flavor that lost goes away?
Abby, Ben and Cara keep the same tastes as in race 1. Only Vanilla is gone.
Abby prefers Chocolate. Ben and Cara prefer Mint. Mint wins 2–1.
If race 1 had picked Chocolate, taking away a flavor that lost would have changed the winner.

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
Chocolate>Mint
Mint>Chocolate
Mint>Chocolate
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- Ranked Robin (RCV-RR / Copeland) Method (single winner) ---
 Tabulating 3 ballots (ranked ballots).

Ballots:
     1 × Chocolate > Mint
     2 × Mint > Chocolate

Round-Robin — every pair, head-to-head (For – Against):
   Mint       beats Chocolate   2 – 1

--- Pairwise (Round-Robin) Matrix ---
Head-to-head / pairwise comparison — the Ranked Robin tally
Legend: For - Equal Support - Against   (row vs column)
              |  Chocolate  |   Mint     |
------------------------------------------
  Chocolate > |     ---     | 1 - 0 - 2  |
       Mint > |  2 - 0 - 1  |    ---     |

Win–loss record — Copeland score = wins + ½·ties (highest score wins; ties broken by the Ranked Robin degrees, then lot order):
    #  Candidate  W–L–T  Copeland  Margin  Beats
    1  Mint       1–0–0         1      +1  Chocolate
    2  Chocolate  0–1–0         0      -1  —

Winner — Ranked Robin (RCV-RR): Mint
   beats every opponent head-to-head — the Condorcet winner.
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (1 of 2): Mint
   Outside (1):        Chocolate
   One member ⇒ Mint is the Condorcet winner, beating every rival head-to-head.
   Ranked Robin (RCV-RR) winner Mint is INSIDE the Smith set. ✓
      Guaranteed: Ranked Robin (Copeland) is Smith-efficient — every member of
      the set outscores every outsider, so the top of the win–loss table is
      always inside the set, however the tie among them is then broken.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2375_2cyyxj_2_vanilla_off_the_menu_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 05_Ranked_Robin/02_Examples/cases/bv2375_2cyyxj_2_vanilla_off_the_menu.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2375_2cyyxj_1_three_flavors_circle](bv2375_2cyyxj_1_three_flavors_circle.md) · [ranked_robin_consensus_center](ranked_robin_consensus_center.md) · [ranked_robin_intro_c3_b7](ranked_robin_intro_c3_b7.md) · [rr_blank_is_last_c4_b3](rr_blank_is_last_c4_b3.md)
