---
search:
  exclude: true
---

# BV2391 — Chocolate against the rest — the STAR count

*Generated from [`bv2391_r4pryf_lab_chocolate_rest_star.yaml`](../bv2391_r4pryf_lab_chocolate_rest_star.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/r4pryf) · **[results ↗](https://bettervoting.com/r4pryf/results)** (election `r4pryf` · test `BV2391`).

## Scenario

Can the biggest group win against a majority?
Three friends love Chocolate. The other four each love a different flavor. The ballots are Abby, Ben, Cara, Dan, Ella, Finn and Gwen, in that order. With one vote each, Chocolate wins 3–1–1–1–1.
Here they give each flavor 0 to 5 stars. Vanilla gets 20 stars, Chocolate 16, Mint 14, Strawberry 13 and Coffee 10. All four who do not love Chocolate scored Vanilla above it, so Vanilla wins the runoff 4–3.
This is race 2 of the election on BetterVoting. Race 1 is the same seven voters with Plurality.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint,Strawberry,Coffee
5,1,0,2,0
5,2,1,0,0
5,0,1,0,2
0,5,4,3,1
0,4,5,1,2
1,4,2,5,0
0,4,1,2,5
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
Chocolate,Vanilla,Mint,Strawberry,Coffee
        5,      1,   0,         2,     0
        5,      2,   1,         0,     0
        5,      0,   1,         0,     2
        0,      5,   4,         3,     1
        0,      4,   5,         1,     2
        1,      4,   2,         5,     0
        0,      4,   1,         2,     5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 20 -- First place
   Chocolate     -- 16 -- Second place
   Mint          -- 14
   Strawberry    -- 13
   Coffee        -- 10
 Vanilla and Chocolate advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 4 -- First place
   Chocolate     -- 3
   Equal Support -- 0
 Vanilla wins.
   Runoff math:
     7  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     7  voters with a preference  (majority = 4)
           Vanilla 4 (57%)  ·  Chocolate 3 (43%)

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
     * Chocolate > |      ---       |  3 - 0 - 4    |  3 - 0 - 4    |  3 - 0 - 4    |  4 - 0 - 3    |
       * Vanilla > |   4 - 0 - 3    |     ---       |  5 - 0 - 2    |  4 - 1 - 2    |  5 - 0 - 2    |
            Mint > |   4 - 0 - 3    |  2 - 0 - 5    |     ---       |  4 - 0 - 3    |  4 - 1 - 2    |
      Strawberry > |   4 - 0 - 3    |  2 - 1 - 4    |  3 - 0 - 4    |     ---       |  3 - 1 - 3    |
          Coffee > |   3 - 0 - 4    |  2 - 0 - 5    |  2 - 1 - 4    |  3 - 1 - 3    |     ---       |

[Condorcet Winner]
  Condorcet Winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; weak Condorcet loser: Coffee (never wins a matchup)

[Score Distribution] (how many ballots gave each star rating)
                 Score
Candidate   5  4  3  2  1  0  | Total   Avg
Chocolate   3  0  0  0  1  3  |    16   2.3
Vanilla     1  3  0  1  1  1  |    20   2.9
Mint        1  1  0  1  3  1  |    14   2.0
Strawberry  1  0  1  2  1  2  |    13   1.9
Coffee      1  0  0  2  1  3  |    10   1.4
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2391_r4pryf_lab_chocolate_rest_star_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2391_r4pryf_lab_chocolate_rest_star.yaml
```

## See also

- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
