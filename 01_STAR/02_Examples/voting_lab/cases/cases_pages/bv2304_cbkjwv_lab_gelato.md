---
search:
  exclude: true
---

# BV2304 — STAR Voting Lab 7 of 9 — Gelato · Runoff tie

*Generated from [`bv2304_cbkjwv_lab_gelato.yaml`](../bv2304_cbkjwv_lab_gelato.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Coffee

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/cbkjwv) · **[results ↗](https://bettervoting.com/cbkjwv/results)** (election `cbkjwv` · test `BV2304`).

## Scenario

Can a runoff tie when the star totals differ?
Coffee and Pistachio each win two ballots. The Lab breaks the 2–2 tie using total stars, just as BetterVoting did in the original count. Coffee wins with 15 stars to Pistachio’s 12.
Add the suggested ballot. Coffee still leads 19–17 on stars, but Pistachio wins the runoff 3–2.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Coffee,Pistachio,Lemon
5,1,0
5,2,1
3,4,2
2,5,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 4 ballots.
Coffee,Pistachio,Lemon
     5,        1,    0
     5,        2,    1
     3,        4,    2
     2,        5,    0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Coffee        -- 15 -- First place
   Pistachio     -- 12 -- Second place
   Lemon         --  3
 Coffee and Pistachio advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Coffee        -- 2 -- Tied for first place
   Pistachio     -- 2 -- Tied for first place
   Equal Support -- 0
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   Coffee        -- 15 -- First place
   Pistachio     -- 12
 Coffee wins.

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Coffee
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                  |   * Coffee    | * Pistachio  |     Lemon    |
-----------------------------------------------------------------
       * Coffee > |      ---      |  2 - 0 - 2   |  4 - 0 - 0   |
    * Pistachio > |   2 - 0 - 2   |     ---      |  4 - 0 - 0   |
          Lemon > |   0 - 0 - 4   |  0 - 0 - 4   |     ---      |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: Coffee, Pistachio (pairwise ties)

[Condorcet Loser]
  Condorcet Loser: Lemon — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Coffee     2  0  1  1  0  0  |    15   3.8
Pistachio  1  1  0  1  1  0  |    12   3.0
Lemon      0  0  0  1  1  2  |     3   0.8
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2304_cbkjwv_lab_gelato_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2304_cbkjwv_lab_gelato.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
