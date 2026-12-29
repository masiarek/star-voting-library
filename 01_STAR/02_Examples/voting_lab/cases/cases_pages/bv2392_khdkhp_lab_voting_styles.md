---
search:
  exclude: true
---

# BV2392 — Voting styles — eight friends, eight ways to fill out a ballot

*Generated from [`bv2392_khdkhp_lab_voting_styles.yaml`](../bv2392_khdkhp_lab_voting_styles.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/khdkhp) · **[results ↗](https://bettervoting.com/khdkhp/results)** (election `khdkhp` · test `BV2392`).

## Scenario

What can one ballot say?
Eight friends score the same five flavors, each in a different way. All eight ballots are allowed. The ballots are Abby (Nuanced), Ben (Decent Backup), Cara (Not Much of a Backup), Dan (Anyone But…), Ella (Traditional), Finn (Ranked), Gwen (Compressed Middle) and Hugo (Same Score for All), in that order.
Vanilla gets 25 stars and Chocolate 22. Vanilla wins the runoff 4–1, and three ballots show Equal Support.
BetterVoting counts Hugo's ballot, with 3 stars for every flavor, as an abstention and leaves it out. Its totals are 3 stars lower for each flavor, Vanilla 22 and Chocolate 19. The winner is the same.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint,Strawberry,Coffee
5,4,0,4,1
4,5,0,0,0
0,1,5,0,0
5,5,0,5,5
0,0,0,5,0
3,4,1,2,5
2,3,3,2,3
3,3,3,3,3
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
 Tabulating 8 ballots.
Chocolate,Vanilla,Mint,Strawberry,Coffee
        5,      4,   0,         4,     1
        4,      5,   0,         0,     0
        0,      1,   5,         0,     0
        5,      5,   0,         5,     5
        0,      0,   0,         5,     0
        3,      4,   1,         2,     5
        2,      3,   3,         2,     3
        3,      3,   3,         3,     3

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 25 -- First place
   Chocolate     -- 22 -- Second place
   Strawberry    -- 21
   Coffee        -- 17
   Mint          -- 12
 Vanilla and Chocolate advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 4 -- First place
   Chocolate     -- 1
   Equal Support -- 3
 Vanilla wins.
   Runoff math:
     8  ballots cast
   − 3  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Vanilla 4 (80%)  ·  Chocolate 1 (20%)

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
                   |  * Chocolate   |  * Vanilla    |      Mint     |   Strawberry  |     Coffee    |
-----------------------------------------------------------------------------------------------------
     * Chocolate > |      ---       |  1 - 3 - 4    |  4 - 2 - 2    |  3 - 4 - 1    |  2 - 4 - 2    |
       * Vanilla > |   4 - 3 - 1    |     ---       |  4 - 3 - 1    |  4 - 3 - 1    |  3 - 4 - 1    |
            Mint > |   2 - 2 - 4    |  1 - 3 - 4    |     ---       |  2 - 2 - 4    |  1 - 4 - 3    |
      Strawberry > |   1 - 4 - 3    |  1 - 3 - 4    |  4 - 2 - 2    |     ---       |  2 - 4 - 2    |
          Coffee > |   2 - 4 - 2    |  1 - 4 - 3    |  3 - 4 - 1    |  2 - 4 - 2    |     ---       |

[Condorcet Winner]
  Condorcet Winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Mint — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                 Score
Candidate   5  4  3  2  1  0  | Total   Avg
Chocolate   2  1  2  1  0  2  |    22   2.8
Vanilla     2  2  2  0  1  1  |    25   3.1
Mint        1  0  2  0  1  4  |    12   1.5
Strawberry  2  1  1  2  0  2  |    21   2.6
Coffee      2  0  2  0  1  3  |    17   2.1
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2392_khdkhp_lab_voting_styles_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2392_khdkhp_lab_voting_styles.yaml
```

## See also

- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Ballot & terminology basics](../../../../../07_Concepts/topics/ballot_and_terminology_basics.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md)
