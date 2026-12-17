---
search:
  exclude: true
---

# BV2307 — Ice cream by STAR Voting

*Generated from [`bv2307_qfd68v_ice_cream_star.yaml`](../bv2307_qfd68v_ice_cream_star.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/qfd68v) · **[results ↗](https://bettervoting.com/qfd68v/results)** (election `qfd68v` · test `BV2307`).

## Scenario

Chocolate earns 18 stars, Vanilla 15 and Mint 6. Three voters prefer Vanilla to Chocolate, so Vanilla wins the runoff 3–2.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Vanilla,Chocolate,Mint
5,0,0
5,4,1
5,4,1
0,5,2
0,5,2
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR     = Vanilla
  Approval = Chocolate   (differs from STAR)

[Runoff Reversal]
 - Score Round Winner(s) = (Chocolate)
 - Runoff Round Winner   = (Vanilla)
  Candidate Chocolate earned the highest total score, but
  Candidate Vanilla won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 5 ballots.
Count × Vanilla,Chocolate,Mint
    2 ×       5,        4,   1
    2 ×       0,        5,   2
    1 ×       5,        0,   0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 18 -- First place
   Vanilla       -- 15 -- Second place
   Mint          --  6
 Chocolate and Vanilla advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 3 -- First place
   Chocolate     -- 2
   Equal Support -- 0
 Vanilla wins.
   Runoff math:
     5  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Vanilla 3 (60%)  ·  Chocolate 2 (40%)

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
                  |   * Vanilla   | * Chocolate  |     Mint     |
-----------------------------------------------------------------
      * Vanilla > |      ---      |  3 - 0 - 2   |  3 - 0 - 2   |
    * Chocolate > |   2 - 0 - 3   |     ---      |  4 - 1 - 0   |
           Mint > |   2 - 0 - 3   |  0 - 1 - 4   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Mint — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Vanilla    3  0  0  0  0  2  |    15   3.0
Chocolate  2  2  0  0  0  1  |    18   3.6
Mint       0  0  0  2  2  1  |     6   1.2
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2307_qfd68v_ice_cream_star_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/ice_cream/cases/bv2307_qfd68v_ice_cream_star.yaml
```

## See also

- [Runoff reversal (worked set)](../../../../01_STAR/02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2307_qfd68v_ice_cream_approval](bv2307_qfd68v_ice_cream_approval.md) · [bv2307_qfd68v_ice_cream_plurality](bv2307_qfd68v_ice_cream_plurality.md)
