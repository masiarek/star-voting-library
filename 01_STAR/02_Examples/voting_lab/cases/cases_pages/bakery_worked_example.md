---
search:
  exclude: true
---

# STAR Voting Lab 9 of 9 — Bakery · Worked example with three practice ballots

*Generated from [`bakery_worked_example.yaml`](../bakery_worked_example.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Bagel

## Scenario

Can Bagel win with fewer points than Muffin?
Bakery starts empty. This worked solution uses the three invented ballots in the Lab guide. They were never submitted to the public Bakery election.
Muffin leads 11–10 on points. Two ballots prefer Bagel by two stars each. One ballot prefers Muffin by five. Each ballot gives one runoff vote to its preferred finalist, so Bagel wins 2–1.
Try giving Muffin 5, 5 and 1 instead. Who wins with the same totals?

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Bagel,Muffin,Donut
5,3,0
5,3,0
0,5,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR     = Bagel
  Approval = Muffin   (differs from STAR)

[Runoff Reversal]
 - Score Round Winner(s) = (Muffin)
 - Runoff Round Winner   = (Bagel)
  Candidate Muffin earned the highest total score, but
  Candidate Bagel won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Count × Bagel,Muffin,Donut
    2 ×     5,     3,    0
    1 ×     0,     5,    0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Muffin        -- 11 -- First place
   Bagel         -- 10 -- Second place
   Donut         --  0
 Muffin and Bagel advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Bagel         -- 2 -- First place
   Muffin        -- 1
   Equal Support -- 0
 Bagel wins.
   Runoff math:
     3  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           Bagel 2 (67%)  ·  Muffin 1 (33%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Bagel
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
               |  * Bagel   | * Muffin  |   Donut   |
-----------------------------------------------------
     * Bagel > |    ---     |2 - 0 - 1  |2 - 1 - 0  |
    * Muffin > | 1 - 0 - 2  |   ---     |3 - 0 - 0  |
       Donut > | 0 - 1 - 2  |0 - 0 - 3  |   ---     |

[Condorcet Winner]
  Condorcet Winner: Bagel — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Donut — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Bagel      2  0  0  0  0  1  |    10   3.3
Muffin     1  0  2  0  0  0  |    11   3.7
Donut      0  0  0  0  0  3  |     0   0.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bakery_worked_example_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bakery_worked_example.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/APPROVAL_OR_MINOR/bakery_worked_example.md) — its entry in the divergence review ledger
- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md)
