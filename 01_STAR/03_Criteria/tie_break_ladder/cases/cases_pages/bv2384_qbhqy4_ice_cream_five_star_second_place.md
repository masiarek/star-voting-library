---
search:
  exclude: true
---

# Ice cream ties — five-star ratings pick second place (BV2384, qbhqy4)

*Generated from [`bv2384_qbhqy4_ice_cream_five_star_second_place.yaml`](../bv2384_qbhqy4_ice_cream_five_star_second_place.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/qbhqy4) · **[results ↗](https://bettervoting.com/qbhqy4/results)** (election `qbhqy4` · test `BV2384`).

## Scenario

Chocolate leads with 10 stars. Vanilla and Mint tie for second with 5 each.
Abby prefers Vanilla and Ben prefers Mint, so one on one is a tie. Vanilla has one
five-star rating and Mint has none, so Vanilla advances. In the runoff Ben prefers
Chocolate and Abby scored both the same, so Chocolate wins 1-0.
Live results: https://bettervoting.com/qbhqy4/results
Lesson: 01_STAR/01_Learn/Tie_Breaking_STAR/ice_cream_ties.md

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Chocolate | Vanilla | Mint |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/bv2384_qbhqy4_ice_cream_five_star_second_place_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Abby: Chocolate 5, Vanilla 5, Mint 1."> | 5 | 5 | 1 |
| 2 | <img src="../img/bv2384_qbhqy4_ice_cream_five_star_second_place_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben: Chocolate 5, Vanilla 0, Mint 4."> | 5 | 0 | 4 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate, Vanilla, Mint
5, 5, 1   # Abby
5, 0, 4   # Ben
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 2 ballots.
Chocolate,Vanilla,Mint
        5,      5,   1
        5,      0,   4

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 10 -- First place
   Mint          --  5 -- Tied for second place
   Vanilla       --  5 -- Tied for second place
 Chocolate advances, but there's a two-way tie for second.

[STAR Voting: Scoring Round: First tiebreaker]
 The candidate preferred in the most head-to-head matchups advances.
   Mint          -- 1 -- Tied for second place
   Vanilla       -- 1 -- Tied for second place
   Equal Support -- 0
 There's still a two-way tie for second.

[STAR Voting: Scoring Round: Second tiebreaker]
 The candidate with the most votes of score 5 advances.
   Vanilla       -- 1 -- Second place
   Mint          -- 0
 Chocolate and Vanilla advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Chocolate     -- 1 -- First place
   Vanilla       -- 0
   Equal Support -- 1
 Chocolate wins.
   Runoff math:
     2  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     1  voters with a preference  (majority = 1)
           Chocolate 1 (100%)  ·  Vanilla 0 (0%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Chocolate
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
        Note: Mint and Vanilla tied at 5 in the Scoring Round, and the
              five-star rung advanced Vanilla. The * marks who advanced, not
              who scored highest.

                  |  * Chocolate  |  * Vanilla   |     Mint     |
-----------------------------------------------------------------
    * Chocolate > |      ---      |  1 - 1 - 0   |  2 - 0 - 0   |
      * Vanilla > |   0 - 1 - 1   |     ---      |  1 - 0 - 1   |
           Mint > |   0 - 0 - 2   |  1 - 0 - 1   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Chocolate — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; jointly weak Condorcet losers: Vanilla, Mint (winless — pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  2  0  0  0  0  0  |    10   5.0
Vanilla    1  0  0  0  0  1  |     5   2.5
Mint       0  1  0  0  1  0  |     5   2.5
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2384_qbhqy4_ice_cream_five_star_second_place_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_ladder/cases/bv2384_qbhqy4_ice_cream_five_star_second_place.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2180_fp62p2_ice_cream_ladder](bv2180_fp62p2_ice_cream_ladder.md) · [bv2276_qhjyr2_second_finalist_tie](bv2276_qhjyr2_second_finalist_tie.md) · [bv2382_xx2f34_three_way_tie_rules](bv2382_xx2f34_three_way_tie_rules.md) · [bv2383_x23x27_ice_cream_one_on_one_second_place](bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [bv2385_tjdb3d_ice_cream_draw_second_place](bv2385_tjdb3d_ice_cream_draw_second_place.md) · [bv2386_36k7rd_ice_cream_total_stars_winner](bv2386_36k7rd_ice_cream_total_stars_winner.md) · [bv2387_p679mw_ice_cream_five_star_winner](bv2387_p679mw_ice_cream_five_star_winner.md) · [bv2388_32drvg_ice_cream_draw_winner](bv2388_32drvg_ice_cream_draw_winner.md) · [bv2389_k47mvm_ice_cream_three_winners](bv2389_k47mvm_ice_cream_three_winners.md) · [bv2390_m3y2xp_ice_cream_every_step_ties](bv2390_m3y2xp_ice_cream_every_step_ties.md) · [bv2393_2qtyh3_six_flavors_same_score](bv2393_2qtyh3_six_flavors_same_score.md) · [bv830_vb3xv2_no_condorcet_tie_score](bv830_vb3xv2_no_condorcet_tie_score.md) · [tie_break_ladder_matchups_eliminate_loser](tie_break_ladder_matchups_eliminate_loser.md)
