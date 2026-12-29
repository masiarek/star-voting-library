---
search:
  exclude: true
---

# Three flavors tie — which tie rule decides? (BV2382, xx2f34)

*Generated from [`bv2382_xx2f34_three_way_tie_rules.yaml`](../bv2382_xx2f34_three_way_tie_rules.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/xx2f34) · **[results ↗](https://bettervoting.com/xx2f34/results)** (election `xx2f34` · test `BV2382`).

## Scenario

Three voters, three flavors, and all three get 6 stars. Vanilla beats each rival
2-1 head to head but has no five-star rating.
Equal Vote's published rule compares the tied flavors head to head. Chocolate
lost both matchups, so Vanilla and Mint reach the runoff and Vanilla wins 2-1.
BetterVoting skips that comparison when more than two are tied and counts
five-star ratings. Chocolate and Mint have one each, so they reach the runoff
and Mint wins 2-1.
BetterVoting's file says tieBreakType random, but that draw only ordered Chocolate and
Mint, who both advance. It cannot change the winner. The winner below is the
published rule's.
Live results: https://bettervoting.com/xx2f34/results
Lesson: 01_STAR/01_Learn/Tie_Breaking_STAR/three_way_tie_rules.md

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Chocolate | Vanilla | Mint |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/bv2382_xx2f34_three_way_tie_rules_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Abby: Chocolate 0, Vanilla 2, Mint 1."> | 0 | 2 | 1 |
| 2 | <img src="../img/bv2382_xx2f34_three_way_tie_rules_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben: Chocolate 1, Vanilla 2, Mint 5."> | 1 | 2 | 5 |
| 3 | <img src="../img/bv2382_xx2f34_three_way_tie_rules_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Cara: Chocolate 5, Vanilla 2, Mint 0."> | 5 | 2 | 0 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate, Vanilla, Mint
0, 2, 1   # Abby
1, 2, 5   # Ben
5, 2, 0   # Cara
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Vanilla
  Choose-One (Plurality) = Chocolate   (differs from STAR)
  Approval               = Chocolate   (differs from STAR)

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Chocolate,Vanilla,Mint
        0,      2,   1
        1,      2,   5
        5,      2,   0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 6 -- Tied for first place
   Mint          -- 6 -- Tied for first place
   Vanilla       -- 6 -- Tied for first place
 There's a three-way tie for first.

[STAR Voting: Scoring Round: First tiebreaker]
 Compare the tied candidates head to head.
 Whoever lost the most matchups is eliminated.
   Vanilla       -- 0 lost -- First place
   Mint          -- 1 lost -- Second place
   Chocolate     -- 2 lost -- Eliminated
   Equal Support -- 0
 Vanilla and Mint advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 2 -- First place
   Mint          -- 1
   Equal Support -- 0
 Vanilla wins.
   Runoff math:
     3  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           Vanilla 2 (67%)  ·  Mint 1 (33%)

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
        Note: Chocolate, Mint and Vanilla tied at 6 in the Scoring Round, and
              the head-to-head rung advanced Mint and Vanilla. The * marks who
              advanced, not who scored highest.

                  |    Chocolate  |  * Vanilla   |   * Mint     |
-----------------------------------------------------------------
      Chocolate > |      ---      |  1 - 0 - 2   |  1 - 0 - 2   |
      * Vanilla > |   2 - 0 - 1   |     ---      |  2 - 0 - 1   |
         * Mint > |   2 - 0 - 1   |  1 - 0 - 2   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Chocolate — loses every head-to-head matchup — elected by Choose-One (Plurality), Approval!

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  1  0  0  0  1  1  |     6   2.0
Vanilla    0  0  0  3  0  0  |     6   2.0
Mint       1  0  0  0  1  1  |     6   2.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2382_xx2f34_three_way_tie_rules_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_ladder/cases/bv2382_xx2f34_three_way_tie_rules.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/APPROVAL_OR_MINOR/bv2382_xx2f34_three_way_tie_rules.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2180_fp62p2_ice_cream_ladder](bv2180_fp62p2_ice_cream_ladder.md) · [bv2276_qhjyr2_second_finalist_tie](bv2276_qhjyr2_second_finalist_tie.md) · [bv2383_x23x27_ice_cream_one_on_one_second_place](bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [bv2384_qbhqy4_ice_cream_five_star_second_place](bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [bv2385_tjdb3d_ice_cream_draw_second_place](bv2385_tjdb3d_ice_cream_draw_second_place.md) · [bv2386_36k7rd_ice_cream_total_stars_winner](bv2386_36k7rd_ice_cream_total_stars_winner.md) · [bv2387_p679mw_ice_cream_five_star_winner](bv2387_p679mw_ice_cream_five_star_winner.md) · [bv2388_32drvg_ice_cream_draw_winner](bv2388_32drvg_ice_cream_draw_winner.md) · [bv2389_k47mvm_ice_cream_three_winners](bv2389_k47mvm_ice_cream_three_winners.md) · [bv2390_m3y2xp_ice_cream_every_step_ties](bv2390_m3y2xp_ice_cream_every_step_ties.md) · [bv2393_2qtyh3_six_flavors_same_score](bv2393_2qtyh3_six_flavors_same_score.md) · [bv830_vb3xv2_no_condorcet_tie_score](bv830_vb3xv2_no_condorcet_tie_score.md) · [tie_break_ladder_matchups_eliminate_loser](tie_break_ladder_matchups_eliminate_loser.md)
