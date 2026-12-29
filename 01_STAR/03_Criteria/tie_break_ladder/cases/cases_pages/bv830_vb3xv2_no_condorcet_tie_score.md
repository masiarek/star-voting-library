---
search:
  exclude: true
---

# No Condorcet winner (top-two tie) — STAR breaks it by score (BV830, vb3xv2)

*Generated from [`bv830_vb3xv2_no_condorcet_tie_score.yaml`](../bv830_vb3xv2_no_condorcet_tie_score.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** B

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/vb3xv2) · **[results ↗](https://bettervoting.com/vb3xv2/results)** (election `vb3xv2` · test `BV830`).

## Scenario

A STAR edge case where the head-to-head standard runs out of data and the
score rung finishes the job. Three voters score three candidates A, B, C:
(0,0,1), (0,2,2), (0,5,0). Scoring round: B totals 7 and C totals 3, so B and
C advance (A gets 0). Automatic runoff: the two finalists tie 1-1-1 head-to-head
— voter 1 prefers C, voter 3 prefers B, voter 2 scores them equally — so neither
beats the other and there is NO strict Condorcet winner. This is a top-two
pairwise tie, not a rock-paper-scissors cycle (the fork says so: "unbeaten
candidates: B, C (pairwise ties)"). STAR breaks the deadlock at the FIRST runoff
rung, the score total: B (7) outscores C (3), so B wins. Lot never reached —
LH and BetterVoting agree deterministically. The lesson: within a Condorcet tie
the ordinal (head-to-head) method is silent, and STAR's score intensity is the
stronger tiebreak. Live results: https://bettervoting.com/vb3xv2/results
Lesson: bv830_vb3xv2_no_condorcet_tie_score.md

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | A | B | C |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/bv830_vb3xv2_no_condorcet_tie_score_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 1: A 0, B 0, C 1."> | 0 | 0 | 1 |
| 2 | <img src="../img/bv830_vb3xv2_no_condorcet_tie_score_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 2: A 0, B 2, C 2."> | 0 | 2 | 2 |
| 3 | <img src="../img/bv830_vb3xv2_no_condorcet_tie_score_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 3: A 0, B 5, C 0."> | 0 | 5 | 0 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
A, B, C
0, 0, 1
0, 2, 2
0, 5, 0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
A,B,C
0,0,1
0,2,2
0,5,0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   B             -- 7 -- First place
   C             -- 3 -- Second place
   A             -- 0
 B and C advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   B             -- 1 -- Tied for first place
   C             -- 1 -- Tied for first place
   Equal Support -- 1
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   B             -- 7 -- First place
   C             -- 3
 B wins.

[STAR Voting: Winner — STAR Voting Method (single winner)]
 B
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
               |      A     |   * B     |   * C     |
-----------------------------------------------------
           A > |    ---     |0 - 1 - 2  |0 - 1 - 2  |
         * B > | 2 - 1 - 0  |   ---     |1 - 1 - 1  |
         * C > | 2 - 1 - 0  |1 - 1 - 1  |   ---     |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: B, C (pairwise ties)

[Condorcet Loser]
  Condorcet Loser: A — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
A          0  0  0  0  0  3  |     0   0.0
B          1  0  0  1  0  1  |     7   2.3
C          0  0  0  1  1  1  |     3   1.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv830_vb3xv2_no_condorcet_tie_score_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_ladder/cases/bv830_vb3xv2_no_condorcet_tie_score.yaml
```

## See also

- [Condorcet efficiency (topic hub)](../../../../../07_Concepts/topics/condorcet/README.md)
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2180_fp62p2_ice_cream_ladder](bv2180_fp62p2_ice_cream_ladder.md) · [bv2276_qhjyr2_second_finalist_tie](bv2276_qhjyr2_second_finalist_tie.md) · [bv2382_xx2f34_three_way_tie_rules](bv2382_xx2f34_three_way_tie_rules.md) · [bv2383_x23x27_ice_cream_one_on_one_second_place](bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [bv2384_qbhqy4_ice_cream_five_star_second_place](bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [bv2385_tjdb3d_ice_cream_draw_second_place](bv2385_tjdb3d_ice_cream_draw_second_place.md) · [bv2386_36k7rd_ice_cream_total_stars_winner](bv2386_36k7rd_ice_cream_total_stars_winner.md) · [bv2387_p679mw_ice_cream_five_star_winner](bv2387_p679mw_ice_cream_five_star_winner.md) · [bv2388_32drvg_ice_cream_draw_winner](bv2388_32drvg_ice_cream_draw_winner.md) · [bv2389_k47mvm_ice_cream_three_winners](bv2389_k47mvm_ice_cream_three_winners.md) · [bv2390_m3y2xp_ice_cream_every_step_ties](bv2390_m3y2xp_ice_cream_every_step_ties.md) · [bv2393_2qtyh3_six_flavors_same_score](bv2393_2qtyh3_six_flavors_same_score.md) · [tie_break_ladder_matchups_eliminate_loser](tie_break_ladder_matchups_eliminate_loser.md)
