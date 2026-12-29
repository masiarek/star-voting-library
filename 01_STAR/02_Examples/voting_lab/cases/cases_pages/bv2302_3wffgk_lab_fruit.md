---
search:
  exclude: true
---

# BV2302 — STAR Voting Lab 5 of 9 — Fruit · Tied leaders

*Generated from [`bv2302_3wffgk_lab_fruit.yaml`](../bv2302_3wffgk_lab_fruit.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Apple

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/3wffgk) · **[results ↗](https://bettervoting.com/3wffgk/results)** (election `3wffgk` · test `BV2302`).

## Scenario

Do tied leaders prevent a runoff?
Apple and Mango each have 10 points. There are two places for the two leaders, so both advance. Apple wins 2–1.
Add a ballot giving both finalists 5 and Pear 0. Which totals change? Why does the margin stay the same?

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Apple,Mango,Pear
5,4,1
5,4,2
0,2,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Apple,Mango,Pear
    5,    4,   1
    5,    4,   2
    0,    2,   0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Apple         -- 10 -- First place
   Mango         -- 10 -- Second place
   Pear          --  3
 Apple and Mango advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Apple         -- 2 -- First place
   Mango         -- 1
   Equal Support -- 0
 Apple wins.
   Runoff math:
     3  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           Apple 2 (67%)  ·  Mango 1 (33%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Apple
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
               |  * Apple   | * Mango   |    Pear   |
-----------------------------------------------------
     * Apple > |    ---     |2 - 0 - 1  |2 - 1 - 0  |
     * Mango > | 1 - 0 - 2  |   ---     |3 - 0 - 0  |
        Pear > | 0 - 1 - 2  |0 - 0 - 3  |   ---     |

[Condorcet Winner]
  Condorcet Winner: Apple — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Pear — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Apple      2  0  0  0  0  1  |    10   3.3
Mango      0  2  0  1  0  0  |    10   3.3
Pear       0  0  0  1  1  1  |     3   1.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2302_3wffgk_lab_fruit_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2302_3wffgk_lab_fruit.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
