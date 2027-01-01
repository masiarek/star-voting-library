---
search:
  exclude: true
---

# BV2397 — Love or hate — the Ranked Robin count

*Generated from [`bv2397_rwmmxr_love_or_hate_ranked_robin.yaml`](../bv2397_rwmmxr_love_or_hate_ranked_robin.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Ranked Robin (RCV-RR / Copeland)](../../../../05_Ranked_Robin/01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/rwmmxr) · **[results ↗](https://bettervoting.com/rwmmxr/results)** (election `rwmmxr` · test `BV2397`).

**Official tie-break (lot) order:** Mint > Chocolate > Vanilla — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

Which flavor wins the most one-on-one comparisons?
Nine friends buy one tub. Abby, Ben, Cara, Dan and Ella love Chocolate. Finn, Gwen, Hugo and Iris can't stand it. The ballots are in that order.
Chocolate beats Vanilla 5–4 and Mint 5–4. Vanilla beats Mint 9–0. Chocolate wins both of its comparisons, so Ranked Robin elects it.
This is one of five races in the same election on BetterVoting. Chocolate wins with Plurality, RCV-IRV and Ranked Robin. Vanilla wins with Approval and STAR.

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
Chocolate>Vanilla>Mint
Chocolate>Vanilla>Mint
Chocolate>Vanilla>Mint
Chocolate>Vanilla>Mint
Chocolate>Vanilla>Mint
Vanilla>Mint>Chocolate
Vanilla>Mint>Chocolate
Vanilla>Mint>Chocolate
Vanilla>Mint>Chocolate
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- Ranked Robin (RCV-RR / Copeland) Method (single winner) ---
 Tabulating 9 ballots (ranked ballots).

Ballots:
     5 × Chocolate > Vanilla > Mint
     4 × Vanilla > Mint > Chocolate

Round-Robin — every pair, head-to-head (For – Against):
   Chocolate  beats Vanilla     5 – 4
   Chocolate  beats Mint        5 – 4
   Vanilla    beats Mint        9 – 0

--- Pairwise (Round-Robin) Matrix ---
Head-to-head / pairwise comparison — the Ranked Robin tally
Legend: For - Equal Support - Against   (row vs column)
              |  Chocolate  |  Vanilla   |   Mint     |
-------------------------------------------------------
  Chocolate > |     ---     | 5 - 0 - 4  | 5 - 0 - 4  |
    Vanilla > |  4 - 0 - 5  |    ---     | 9 - 0 - 0  |
       Mint > |  4 - 0 - 5  | 0 - 0 - 9  |    ---     |

Win–loss record — Copeland score = wins + ½·ties (highest score wins; ties broken by the Ranked Robin degrees, then lot order):
    #  Candidate  W–L–T  Copeland  Margin  Beats
    1  Chocolate  2–0–0         2      +2  Vanilla, Mint
    2  Vanilla    1–1–0         1      +8  Mint
    3  Mint       0–2–0         0     -10  —

Winner — Ranked Robin (RCV-RR): Chocolate
   beats every opponent head-to-head — the Condorcet winner.
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (1 of 3): Chocolate
   Outside (2):        Vanilla, Mint
   One member ⇒ Chocolate is the Condorcet winner, beating every rival head-to-head.
   Ranked Robin (RCV-RR) winner Chocolate is INSIDE the Smith set. ✓
      Guaranteed: Ranked Robin (Copeland) is Smith-efficient — every member of
      the set outscores every outsider, so the top of the win–loss table is
      always inside the set, however the tie among them is then broken.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2397_rwmmxr_love_or_hate_ranked_robin_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/love_or_hate_five_methods/cases/bv2397_rwmmxr_love_or_hate_ranked_robin.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2397_rwmmxr_love_or_hate_approval](bv2397_rwmmxr_love_or_hate_approval.md) · [bv2397_rwmmxr_love_or_hate_irv](bv2397_rwmmxr_love_or_hate_irv.md) · [bv2397_rwmmxr_love_or_hate_plurality](bv2397_rwmmxr_love_or_hate_plurality.md) · [bv2397_rwmmxr_love_or_hate_star](bv2397_rwmmxr_love_or_hate_star.md)
