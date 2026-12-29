---
search:
  exclude: true
---

# Ice cream ties — four ballots, three winners (BV2389, k47mvm)

*Generated from [`bv2389_k47mvm_ice_cream_three_winners.yaml`](../bv2389_k47mvm_ice_cream_three_winners.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/k47mvm) · **[results ↗](https://bettervoting.com/k47mvm/results)** (election `k47mvm` · test `BV2389`).

## Scenario

All three flavors get 10 stars, and three programs elect three different winners.
This Library counts lost matchups. Vanilla has none. Mint beats Chocolate for the
other place, and Vanilla beats Mint 2-1.
BetterVoting counts five-star ratings when more than two are tied. Vanilla has
none, so Chocolate and Mint advance and Mint wins 2-1.
The original starvote adds up preferences. Vanilla gets 4, Chocolate and Mint get
3 each, and Chocolate has more five-star ratings. The runoff between Chocolate and
Vanilla ties 2-2 and 10-10, and Chocolate wins on five-star ratings.
No draw order changes any of the three. The winner below is this Library's.
Live results: https://bettervoting.com/k47mvm/results
Lesson: 01_STAR/01_Learn/Tie_Breaking_STAR/ice_cream_ties.md

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Chocolate | Vanilla | Mint |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/bv2389_k47mvm_ice_cream_three_winners_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Abby: Chocolate 0, Vanilla 1, Mint 1."> | 0 | 1 | 1 |
| 2 | <img src="../img/bv2389_k47mvm_ice_cream_three_winners_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben: Chocolate 0, Vanilla 2, Mint 1."> | 0 | 2 | 1 |
| 3 | <img src="../img/bv2389_k47mvm_ice_cream_three_winners_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Cara: Chocolate 5, Vanilla 4, Mint 3."> | 5 | 4 | 3 |
| 4 | <img src="../img/bv2389_k47mvm_ice_cream_three_winners_ballot_4.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Dan: Chocolate 5, Vanilla 3, Mint 5."> | 5 | 3 | 5 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate, Vanilla, Mint
0, 1, 1   # Abby
0, 2, 1   # Ben
5, 4, 3   # Cara
5, 3, 5   # Dan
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
 Tabulating 4 ballots.
Chocolate,Vanilla,Mint
        0,      1,   1
        0,      2,   1
        5,      4,   3
        5,      3,   5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 10 -- Tied for first place
   Mint          -- 10 -- Tied for first place
   Vanilla       -- 10 -- Tied for first place
 There's a three-way tie for first.

[STAR Voting: Scoring Round: First tiebreaker]
 Compare the tied candidates head to head.
 Whoever lost the most matchups is eliminated.
   Vanilla       -- 0 lost -- First place
   Chocolate     -- 1 lost -- Tied for second place
   Mint          -- 1 lost -- Tied for second place
   Equal Support -- 0
 Vanilla advances, but there's still a two-way tie for second.
 Compare those still tied again.
   Mint          -- 2 -- Second place
   Chocolate     -- 1
   Equal Support -- 1
 Vanilla and Mint advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 2 -- First place
   Mint          -- 1
   Equal Support -- 1
 Vanilla wins.
   Runoff math:
     4  ballots cast
   − 1  Equal Support (no preference between the two finalists)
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
        Note: Chocolate, Mint and Vanilla tied at 10 in the Scoring Round, and
              the head-to-head rung advanced Mint and Vanilla. The * marks who
              advanced, not who scored highest.

                  |    Chocolate  |  * Vanilla   |   * Mint     |
-----------------------------------------------------------------
      Chocolate > |      ---      |  2 - 0 - 2   |  1 - 1 - 2   |
      * Vanilla > |   2 - 0 - 2   |     ---      |  2 - 1 - 1   |
         * Mint > |   2 - 1 - 1   |  1 - 1 - 2   |     ---      |

[Condorcet Winner]
  No strict Condorcet winner; weak Condorcet winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; weak Condorcet loser: Chocolate (never wins a matchup) — elected by Choose-One (Plurality), Approval!

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  2  0  0  0  0  2  |    10   2.5
Vanilla    0  1  1  1  1  0  |    10   2.5
Mint       1  0  1  0  2  0  |    10   2.5
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2389_k47mvm_ice_cream_three_winners_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_ladder/cases/bv2389_k47mvm_ice_cream_three_winners.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/APPROVAL_OR_MINOR/bv2389_k47mvm_ice_cream_three_winners.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2180_fp62p2_ice_cream_ladder](bv2180_fp62p2_ice_cream_ladder.md) · [bv2276_qhjyr2_second_finalist_tie](bv2276_qhjyr2_second_finalist_tie.md) · [bv2382_xx2f34_three_way_tie_rules](bv2382_xx2f34_three_way_tie_rules.md) · [bv2383_x23x27_ice_cream_one_on_one_second_place](bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [bv2384_qbhqy4_ice_cream_five_star_second_place](bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [bv2385_tjdb3d_ice_cream_draw_second_place](bv2385_tjdb3d_ice_cream_draw_second_place.md) · [bv2386_36k7rd_ice_cream_total_stars_winner](bv2386_36k7rd_ice_cream_total_stars_winner.md) · [bv2387_p679mw_ice_cream_five_star_winner](bv2387_p679mw_ice_cream_five_star_winner.md) · [bv2388_32drvg_ice_cream_draw_winner](bv2388_32drvg_ice_cream_draw_winner.md) · [bv2390_m3y2xp_ice_cream_every_step_ties](bv2390_m3y2xp_ice_cream_every_step_ties.md) · [bv2393_2qtyh3_six_flavors_same_score](bv2393_2qtyh3_six_flavors_same_score.md) · [bv830_vb3xv2_no_condorcet_tie_score](bv830_vb3xv2_no_condorcet_tie_score.md) · [tie_break_ladder_matchups_eliminate_loser](tie_break_ladder_matchups_eliminate_loser.md)
