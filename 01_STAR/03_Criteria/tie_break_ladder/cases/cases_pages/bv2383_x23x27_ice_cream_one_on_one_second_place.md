---
search:
  exclude: true
---

# Ice cream ties — one on one picks second place (BV2383, x23x27)

*Generated from [`bv2383_x23x27_ice_cream_one_on_one_second_place.yaml`](../bv2383_x23x27_ice_cream_one_on_one_second_place.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/x23x27) · **[results ↗](https://bettervoting.com/x23x27/results)** (election `x23x27` · test `BV2383`).

## Scenario

Chocolate leads with 9 stars. Vanilla and Mint tie for second with 6 each.
Ben and Cara prefer Vanilla to Mint, and Abby prefers Mint, so Vanilla advances 2-1.
In the runoff Vanilla beats Chocolate 2-1. BetterVoting, this Library and the
original starvote all use the same step here.
Live results: https://bettervoting.com/x23x27/results
Lesson: 01_STAR/01_Learn/Tie_Breaking_STAR/ice_cream_ties.md

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Chocolate | Vanilla | Mint |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/bv2383_x23x27_ice_cream_one_on_one_second_place_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Abby: Chocolate 5, Vanilla 0, Mint 2."> | 5 | 0 | 2 |
| 2 | <img src="../img/bv2383_x23x27_ice_cream_one_on_one_second_place_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben: Chocolate 2, Vanilla 3, Mint 2."> | 2 | 3 | 2 |
| 3 | <img src="../img/bv2383_x23x27_ice_cream_one_on_one_second_place_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Cara: Chocolate 2, Vanilla 3, Mint 2."> | 2 | 3 | 2 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate, Vanilla, Mint
5, 0, 2   # Abby
2, 3, 2   # Ben
2, 3, 2   # Cara
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Runoff Reversal]
 - Score Round Winner(s) = (Chocolate)
 - Runoff Round Winner   = (Vanilla)
  Candidate Chocolate earned the highest total score, but
  Candidate Vanilla won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Count × Chocolate,Vanilla,Mint
    2 ×         2,      3,   2
    1 ×         5,      0,   2

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 9 -- First place
   Mint          -- 6 -- Tied for second place
   Vanilla       -- 6 -- Tied for second place
 Chocolate advances, but there's a two-way tie for second.

[STAR Voting: Scoring Round: First tiebreaker]
 The candidate preferred in the most head-to-head matchups advances.
   Vanilla       -- 2 -- Second place
   Mint          -- 1
   Equal Support -- 0
 Chocolate and Vanilla advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 2 -- First place
   Chocolate     -- 1
   Equal Support -- 0
 Vanilla wins.
   Runoff math:
     3  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           Vanilla 2 (67%)  ·  Chocolate 1 (33%)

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
        Note: Mint and Vanilla tied at 6 in the Scoring Round, and the
              head-to-head rung advanced Vanilla. The * marks who advanced,
              not who scored highest.

                  |  * Chocolate  |  * Vanilla   |     Mint     |
-----------------------------------------------------------------
    * Chocolate > |      ---      |  1 - 0 - 2   |  1 - 2 - 0   |
      * Vanilla > |   2 - 0 - 1   |     ---      |  2 - 0 - 1   |
           Mint > |   0 - 2 - 1   |  1 - 0 - 2   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Mint — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  1  0  0  2  0  0  |     9   3.0
Vanilla    0  0  2  0  0  1  |     6   2.0
Mint       0  0  0  3  0  0  |     6   2.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2383_x23x27_ice_cream_one_on_one_second_place_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_ladder/cases/bv2383_x23x27_ice_cream_one_on_one_second_place.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2180_fp62p2_ice_cream_ladder](bv2180_fp62p2_ice_cream_ladder.md) · [bv2276_qhjyr2_second_finalist_tie](bv2276_qhjyr2_second_finalist_tie.md) · [bv2382_xx2f34_three_way_tie_rules](bv2382_xx2f34_three_way_tie_rules.md) · [bv2384_qbhqy4_ice_cream_five_star_second_place](bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [bv2385_tjdb3d_ice_cream_draw_second_place](bv2385_tjdb3d_ice_cream_draw_second_place.md) · [bv2386_36k7rd_ice_cream_total_stars_winner](bv2386_36k7rd_ice_cream_total_stars_winner.md) · [bv2387_p679mw_ice_cream_five_star_winner](bv2387_p679mw_ice_cream_five_star_winner.md) · [bv2388_32drvg_ice_cream_draw_winner](bv2388_32drvg_ice_cream_draw_winner.md) · [bv2389_k47mvm_ice_cream_three_winners](bv2389_k47mvm_ice_cream_three_winners.md) · [bv2390_m3y2xp_ice_cream_every_step_ties](bv2390_m3y2xp_ice_cream_every_step_ties.md) · [bv2393_2qtyh3_six_flavors_same_score](bv2393_2qtyh3_six_flavors_same_score.md) · [bv830_vb3xv2_no_condorcet_tie_score](bv830_vb3xv2_no_condorcet_tie_score.md) · [tie_break_ladder_matchups_eliminate_loser](tie_break_ladder_matchups_eliminate_loser.md)
