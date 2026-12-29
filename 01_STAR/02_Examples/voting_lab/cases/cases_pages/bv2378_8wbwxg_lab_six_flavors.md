---
search:
  exclude: true
---

# BV2378 — Six flavors, seven friends — whose favorite is out?

*Generated from [`bv2378_8wbwxg_lab_six_flavors.yaml`](../bv2378_8wbwxg_lab_six_flavors.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/8wbwxg) · **[results ↗](https://bettervoting.com/8wbwxg/results)** (election `8wbwxg` · test `BV2378`).

## Scenario

Does a ballot still count when its favorite is out?
Abby, Ben, Cara, Dan, Ella, Finn and Gwen give six flavors 0 to 5 stars. The ballots below are in that order. Vanilla gets 24 stars, Chocolate 19, Strawberry 14, Coffee 12, Mint 11 and Peach 10, so Vanilla and Chocolate go to the runoff.
Ben, Cara, Dan and Ella each love a flavor that is out. Ben, Dan and Ella scored Vanilla higher than Chocolate, so Vanilla gets their votes. Cara gave both 3 stars, which shows equal support. Vanilla wins 4–2.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint,Strawberry,Coffee,Peach
5,2,0,1,3,0
1,4,5,0,2,3
3,3,0,5,1,2
2,3,0,1,5,0
1,4,2,3,0,5
5,3,1,4,0,0
2,5,3,0,1,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Vanilla
  Choose-One (Plurality) = Chocolate   (differs from STAR)

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 7 ballots.
Chocolate,Vanilla,Mint,Strawberry,Coffee,Peach
        5,      2,   0,         1,     3,    0
        1,      4,   5,         0,     2,    3
        3,      3,   0,         5,     1,    2
        2,      3,   0,         1,     5,    0
        1,      4,   2,         3,     0,    5
        5,      3,   1,         4,     0,    0
        2,      5,   3,         0,     1,    0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 24 -- First place
   Chocolate     -- 19 -- Second place
   Strawberry    -- 14
   Coffee        -- 12
   Mint          -- 11
   Peach         -- 10
 Vanilla and Chocolate advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 4 -- First place
   Chocolate     -- 2
   Equal Support -- 1
 Vanilla wins.
   Runoff math:
     7  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     6  voters with a preference  (majority = 4)
           Vanilla 4 (67%)  ·  Chocolate 2 (33%)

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
                   |  * Chocolate   |  * Vanilla    |      Mint     |   Strawberry  |     Coffee    |     Peach     |
---------------------------------------------------------------------------------------------------------------------
     * Chocolate > |      ---       |  2 - 1 - 4    |  4 - 0 - 3    |  5 - 0 - 2    |  5 - 0 - 2    |  5 - 0 - 2    |
       * Vanilla > |   4 - 1 - 2    |     ---       |  6 - 0 - 1    |  5 - 0 - 2    |  5 - 0 - 2    |  6 - 0 - 1    |
            Mint > |   3 - 0 - 4    |  1 - 0 - 6    |     ---       |  2 - 0 - 5    |  4 - 0 - 3    |  3 - 2 - 2    |
      Strawberry > |   2 - 0 - 5    |  2 - 0 - 5    |  5 - 0 - 2    |     ---       |  3 - 0 - 4    |  4 - 1 - 2    |
          Coffee > |   2 - 0 - 5    |  2 - 0 - 5    |  3 - 0 - 4    |  4 - 0 - 3    |     ---       |  3 - 1 - 3    |
           Peach > |   2 - 0 - 5    |  1 - 0 - 6    |  2 - 2 - 3    |  2 - 1 - 4    |  3 - 1 - 3    |     ---       |

[Condorcet Winner]
  Condorcet Winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; weak Condorcet loser: Peach (never wins a matchup)

[Score Distribution] (how many ballots gave each star rating)
                 Score
Candidate   5  4  3  2  1  0  | Total   Avg
Chocolate   2  0  1  2  2  0  |    19   2.7
Vanilla     1  2  3  1  0  0  |    24   3.4
Mint        1  0  1  1  1  3  |    11   1.6
Strawberry  1  1  1  0  2  2  |    14   2.0
Coffee      1  0  1  1  2  2  |    12   1.7
Peach       1  0  1  1  0  4  |    10   1.4
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2378_8wbwxg_lab_six_flavors_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2378_8wbwxg_lab_six_flavors.yaml
```

## See also

- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
