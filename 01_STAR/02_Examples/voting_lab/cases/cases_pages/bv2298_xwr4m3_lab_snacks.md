---
search:
  exclude: true
---

# BV2298 — STAR Voting Lab 1 of 9 — Snacks · Everyone agrees

*Generated from [`bv2298_xwr4m3_lab_snacks.yaml`](../bv2298_xwr4m3_lab_snacks.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Popcorn

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/xwr4m3) · **[results ↗](https://bettervoting.com/xwr4m3/results)** (election `xwr4m3` · test `BV2298`).

## Scenario

Do different scores always mean disagreement?
Every ballot puts Popcorn above Pretzels, even the one that scores them 2 and 1. Popcorn leads 14–10 on points and wins the runoff 4–0.
Add one ballot giving Pretzels 5 and both other snacks 0. Pretzels now leads 15–14 on points. Why does Popcorn still win 4–1?

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Popcorn,Pretzels,Chips
5,4,1
4,3,0
3,2,2
2,1,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 4 ballots.
Popcorn,Pretzels,Chips
      5,       4,    1
      4,       3,    0
      3,       2,    2
      2,       1,    0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Popcorn       -- 14 -- First place
   Pretzels      -- 10 -- Second place
   Chips         --  3
 Popcorn and Pretzels advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Popcorn       -- 4 -- First place
   Pretzels      -- 0
   Equal Support -- 0
 Popcorn wins.
   Runoff math:
     4  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     4  voters with a preference  (majority = 3)
           Popcorn 4 (100%)  ·  Pretzels 0 (0%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Popcorn
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                 |  * Popcorn   | * Pretzels  |    Chips    |
-------------------------------------------------------------
     * Popcorn > |     ---      | 4 - 0 - 0   | 4 - 0 - 0   |
    * Pretzels > |  0 - 0 - 4   |    ---      | 3 - 1 - 0   |
         Chips > |  0 - 0 - 4   | 0 - 1 - 3   |    ---      |

[Condorcet Winner]
  Condorcet Winner: Popcorn — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Chips — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Popcorn    1  1  1  1  0  0  |    14   3.5
Pretzels   0  1  1  1  1  0  |    10   2.5
Chips      0  0  0  1  1  2  |     3   0.8
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2298_xwr4m3_lab_snacks_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2298_xwr4m3_lab_snacks.yaml
```

## See also

- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
