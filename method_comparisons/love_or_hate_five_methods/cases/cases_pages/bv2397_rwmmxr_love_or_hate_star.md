---
search:
  exclude: true
---

# BV2397 — Love or hate — the STAR count

*Generated from [`bv2397_rwmmxr_love_or_hate_star.yaml`](../bv2397_rwmmxr_love_or_hate_star.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/rwmmxr) · **[results ↗](https://bettervoting.com/rwmmxr/results)** (election `rwmmxr` · test `BV2397`).

**Official tie-break (lot) order:** Chocolate > Vanilla > Mint — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

Who wins if everyone gives 0 to 5 stars?
Nine friends buy one tub. Abby, Ben, Cara, Dan and Ella love Chocolate. Finn, Gwen, Hugo and Iris can't stand it. The ballots are in that order.
Vanilla gets 40 stars, Mint 29 and Chocolate 25. Chocolate misses the runoff, and Vanilla beats Mint 9–0.
This is one of five races in the same election on BetterVoting. Chocolate wins with Plurality, RCV-IRV and Ranked Robin. Vanilla wins with Approval and STAR.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint
5,4,3
5,4,2
5,4,3
5,4,3
5,4,3
0,5,4
0,5,4
0,5,3
0,5,4
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Vanilla
  Choose-One (Plurality) = Chocolate   (differs from STAR)
  RCV-IRV                = Chocolate   (differs from STAR)
  RCV-RR (Condorcet)     = Chocolate   (differs from STAR)
  Note: no ballots had tied scores, so RCV-IRV vs STAR here is a genuine
        method difference, not a tie-breaking artifact.
  Note: Ranked Robin (RCV-RR) sides with RCV-IRV, so STAR is the outlier
        here — STAR need not elect the Condorcet candidate.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2397_rwmmxr_love_or_hate_star_RCV-IRV_tabulated.txt
  RCV-RR round-robin: cases_tabulated/bv2397_rwmmxr_love_or_hate_star_RCV-RR_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 9 ballots.
Count × Chocolate,Vanilla,Mint
    4 ×         5,      4,   3
    3 ×         0,      5,   4
    1 ×         5,      4,   2
    1 ×         0,      5,   3

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 40 -- First place
   Mint          -- 29 -- Second place
   Chocolate     -- 25
 Vanilla and Mint advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 9 -- First place
   Mint          -- 0
   Equal Support -- 0
 Vanilla wins.
   Runoff math:
     9  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     9  voters with a preference  (majority = 5)
           Vanilla 9 (100%)  ·  Mint 0 (0%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Vanilla
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                  |    Chocolate  |  * Vanilla   |   * Mint     |
-----------------------------------------------------------------
      Chocolate > |      ---      |  5 - 0 - 4   |  5 - 0 - 4   |
      * Vanilla > |   4 - 0 - 5   |     ---      |  9 - 0 - 0   |
         * Mint > |   4 - 0 - 5   |  0 - 0 - 9   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Chocolate — STAR elected Vanilla instead (Chocolate was eliminated in the scoring round)

[Condorcet Loser]
  Condorcet Loser: Mint — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  5  0  0  0  0  4  |    25   2.8
Vanilla    4  5  0  0  0  0  |    40   4.4
Mint       0  3  5  1  0  0  |    29   3.2
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2397_rwmmxr_love_or_hate_star_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/love_or_hate_five_methods/cases/bv2397_rwmmxr_love_or_hate_star.yaml
```

## See also

- [Runoff reversal (worked set)](../../../../01_STAR/02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2397_rwmmxr_love_or_hate_approval](bv2397_rwmmxr_love_or_hate_approval.md) · [bv2397_rwmmxr_love_or_hate_irv](bv2397_rwmmxr_love_or_hate_irv.md) · [bv2397_rwmmxr_love_or_hate_plurality](bv2397_rwmmxr_love_or_hate_plurality.md) · [bv2397_rwmmxr_love_or_hate_ranked_robin](bv2397_rwmmxr_love_or_hate_ranked_robin.md)
