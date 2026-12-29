---
search:
  exclude: true
---

# BV2380 — Love it or hate it — does the majority's favorite win?

*Generated from [`bv2380_2gv4by_lab_love_or_hate.yaml`](../bv2380_2gv4by_lab_love_or_hate.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/2gv4by) · **[results ↗](https://bettervoting.com/2gv4by/results)** (election `2gv4by` · test `BV2380`).

## Scenario

Can STAR miss the majority's favorite?
Abby, Ben, Cara, Dan, Ella, Finn, Gwen, Hugo and Iris share one tub of ice cream. The ballots below are in that order. Five friends love Chocolate and four give it 0. Everyone gives Vanilla 4 or 5 stars.
Chocolate beats Vanilla and Mint 5–4 one on one. RCV-IRV and choose-one voting elect it. In STAR, Vanilla gets 40 stars, Mint 29 and Chocolate 25, so Chocolate misses the runoff and Vanilla beats Mint 9–0.
The Chocolate fans' stars for Mint made the difference. STAR doesn't have later-no-harm, and RCV-IRV does.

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
  RCV-IRV rounds: cases_tabulated/bv2380_2gv4by_lab_love_or_hate_RCV-IRV_tabulated.txt
  RCV-RR round-robin: cases_tabulated/bv2380_2gv4by_lab_love_or_hate_RCV-RR_tabulated.txt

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

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2380_2gv4by_lab_love_or_hate_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2380_2gv4by_lab_love_or_hate.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/STAR_OUTLIER_RR_WITH_IRV/bv2380_2gv4by_lab_love_or_hate.md) — its entry in the divergence review ledger
- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
