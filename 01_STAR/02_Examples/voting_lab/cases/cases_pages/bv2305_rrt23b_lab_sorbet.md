---
search:
  exclude: true
---

# BV2305 — STAR Voting Lab 8 of 9 — Sorbet · Four flavors

*Generated from [`bv2305_rrt23b_lab_sorbet.yaml`](../bv2305_rrt23b_lab_sorbet.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Berry

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/rrt23b) · **[results ↗](https://bettervoting.com/rrt23b/results)** (election `rrt23b` · test `BV2305`).

## Scenario

When must you compare a different pair?
Berry leads with 17 stars. Lime has 12, while Peach and Coconut have 11 each. Berry beats Lime 3–2.
Add a ballot with 5 for Peach and zeros elsewhere. Peach reaches 16 and replaces Lime. Compare Berry and Peach on every ballot. The runoff ties 3–3, so Berry wins on total stars, 17–16.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Peach,Berry,Lime,Coconut
5,4,0,2
5,4,0,1
0,3,5,2
0,3,5,1
1,3,2,5
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Berry
  Choose-One (Plurality) = Peach   (differs from STAR)
  RCV-IRV                = Lime   (differs from STAR)
  Note: no ballots had tied scores, so RCV-IRV vs STAR here is a genuine
        method difference, not a tie-breaking artifact.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2305_rrt23b_lab_sorbet_RCV-IRV_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 5 ballots.
Peach,Berry,Lime,Coconut
    5,    4,   0,      2
    5,    4,   0,      1
    0,    3,   5,      2
    0,    3,   5,      1
    1,    3,   2,      5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Berry         -- 17 -- First place
   Lime          -- 12 -- Second place
   Coconut       -- 11
   Peach         -- 11
 Berry and Lime advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Berry         -- 3 -- First place
   Lime          -- 2
   Equal Support -- 0
 Berry wins.
   Runoff math:
     5  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Berry 3 (60%)  ·  Lime 2 (40%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Berry
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                |     Peach   |  * Berry   |  * Lime    |   Coconut  |
----------------------------------------------------------------------
        Peach > |     ---     | 2 - 0 - 3  | 2 - 0 - 3  | 2 - 0 - 3  |
      * Berry > |  3 - 0 - 2  |    ---     | 3 - 0 - 2  | 4 - 0 - 1  |
       * Lime > |  3 - 0 - 2  | 2 - 0 - 3  |    ---     | 2 - 0 - 3  |
      Coconut > |  3 - 0 - 2  | 1 - 0 - 4  | 3 - 0 - 2  |    ---     |

[Condorcet Winner]
  Condorcet Winner: Berry — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Peach — loses every head-to-head matchup — elected by Choose-One (Plurality)!

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Peach      2  0  0  0  1  2  |    11   2.2
Berry      0  2  3  0  0  0  |    17   3.4
Lime       2  0  0  1  0  2  |    12   2.4
Coconut    1  0  0  2  2  0  |    11   2.2
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2305_rrt23b_lab_sorbet_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2305_rrt23b_lab_sorbet.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/IRV_OUTLIER_RR_WITH_STAR/bv2305_rrt23b_lab_sorbet.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
