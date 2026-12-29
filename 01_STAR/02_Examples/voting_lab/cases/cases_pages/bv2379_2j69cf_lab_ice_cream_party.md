---
search:
  exclude: true
---

# BV2379 — Ice cream party — vote splitting with seven flavors

*Generated from [`bv2379_2j69cf_lab_ice_cream_party.yaml`](../bv2379_2j69cf_lab_ice_cream_party.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate Chip

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/2j69cf) · **[results ↗](https://bettervoting.com/2j69cf/results)** (election `2j69cf` · test `BV2379`).

## Scenario

What happens when many choices are alike?
Abby, Ben, Cara, Dan, Ella, Finn, Gwen and Hugo share one tub of ice cream. The ballots below are in that order. The first five want chocolate, but they split between four favorites, so Vanilla has the most first choices, 3 of 8.
Chocolate Chip is nobody's favorite and everyone's second choice. It gets 31 stars, Dark Chocolate 20, Vanilla 18, Chocolate Fudge 14, Milk Chocolate 13, Chocolate Mint 12 and Strawberry 9. Chocolate Chip and Dark Chocolate go to the runoff, and Chocolate Chip wins 6–2.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Milk Chocolate,Dark Chocolate,Chocolate Fudge,Chocolate Mint,Chocolate Chip,Vanilla,Strawberry
5,3,2,1,4,0,0
2,5,3,1,4,0,1
1,3,5,2,4,1,0
3,5,2,0,4,1,0
0,3,2,5,4,1,0
1,0,0,1,3,5,2
0,1,0,0,4,5,3
1,0,0,2,4,5,3
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Chocolate Chip
  Choose-One (Plurality) = Vanilla   (differs from STAR)
  RCV-IRV                = Dark Chocolate   (differs from STAR)
  Note: 3 of 8 ballots (38%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2379_2j69cf_lab_ice_cream_party_RCV-IRV_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 8 ballots.
Milk Chocolate,Dark Chocolate,Chocolate Fudge,Chocolate Mint,Chocolate Chip,Vanilla,Strawberry
             5,             3,              2,             1,             4,      0,         0
             2,             5,              3,             1,             4,      0,         1
             1,             3,              5,             2,             4,      1,         0
             3,             5,              2,             0,             4,      1,         0
             0,             3,              2,             5,             4,      1,         0
             1,             0,              0,             1,             3,      5,         2
             0,             1,              0,             0,             4,      5,         3
             1,             0,              0,             2,             4,      5,         3

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate Chip  -- 31 -- First place
   Dark Chocolate  -- 20 -- Second place
   Vanilla         -- 18
   Chocolate Fudge -- 14
   Milk Chocolate  -- 13
   Chocolate Mint  -- 12
   Strawberry      --  9
 Chocolate Chip and Dark Chocolate advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Chocolate Chip  -- 6 -- First place
   Dark Chocolate  -- 2
   Equal Support   -- 0
 Chocolate Chip wins.
   Runoff math:
     8  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     8  voters with a preference  (majority = 5)
           Chocolate Chip 6 (75%)  ·  Dark Chocolate 2 (25%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Chocolate Chip
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                        |    Milk Chocolate   | * Dark Chocolate   |   Chocolate Fudge  |   Chocolate Mint   | * Chocolate Chip   |       Vanilla      |     Strawberry     |
-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
       Milk Chocolate > |         ---         |     3 - 0 - 5      |     4 - 1 - 3      |     3 - 2 - 3      |     1 - 0 - 7      |     3 - 1 - 4      |     4 - 1 - 3      |
     * Dark Chocolate > |      5 - 0 - 3      |        ---         |     5 - 2 - 1      |     5 - 0 - 3      |     2 - 0 - 6      |     5 - 0 - 3      |     5 - 0 - 3      |
      Chocolate Fudge > |      3 - 1 - 4      |     1 - 2 - 5      |        ---         |     4 - 1 - 3      |     1 - 0 - 7      |     5 - 0 - 3      |     5 - 0 - 3      |
       Chocolate Mint > |      3 - 2 - 3      |     3 - 0 - 5      |     3 - 1 - 4      |        ---         |     1 - 0 - 7      |     4 - 0 - 4      |     3 - 2 - 3      |
     * Chocolate Chip > |      7 - 0 - 1      |     6 - 0 - 2      |     7 - 0 - 1      |     7 - 0 - 1      |        ---         |     5 - 0 - 3      |     8 - 0 - 0      |
              Vanilla > |      4 - 1 - 3      |     3 - 0 - 5      |     3 - 0 - 5      |     4 - 0 - 4      |     3 - 0 - 5      |        ---         |     6 - 1 - 1      |
           Strawberry > |      3 - 1 - 4      |     3 - 0 - 5      |     3 - 0 - 5      |     3 - 2 - 3      |     0 - 0 - 8      |     1 - 1 - 6      |        ---         |

[Condorcet Winner]
  Condorcet Winner: Chocolate Chip — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; jointly weak Condorcet losers: Chocolate Mint, Strawberry (winless — pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                      Score
Candidate        5  4  3  2  1  0  | Total   Avg
Milk Chocolate   1  0  1  1  3  2  |    13   1.6
Dark Chocolate   2  0  3  0  1  2  |    20   2.5
Chocolate Fudge  1  0  1  3  0  3  |    14   1.8
Chocolate Mint   1  0  0  2  3  2  |    12   1.5
Chocolate Chip   0  7  1  0  0  0  |    31   3.9
Vanilla          3  0  0  0  3  2  |    18   2.3
Strawberry       0  0  2  1  1  4  |     9   1.1
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2379_2j69cf_lab_ice_cream_party_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2379_2j69cf_lab_ice_cream_party.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/IRV_OUTLIER_RR_WITH_STAR/bv2379_2j69cf_lab_ice_cream_party.md) — its entry in the divergence review ledger
- [Vote splitting (worked set)](../../../../../method_comparisons/split_voting/README.md)
- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
