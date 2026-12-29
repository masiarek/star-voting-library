---
search:
  exclude: true
---

# Ice cream ties — five-star ratings pick the winner (BV2387, p679mw)

*Generated from [`bv2387_p679mw_ice_cream_five_star_winner.yaml`](../bv2387_p679mw_ice_cream_five_star_winner.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/p679mw) · **[results ↗](https://bettervoting.com/p679mw/results)** (election `p679mw` · test `BV2387`).

## Scenario

Chocolate and Vanilla reach the runoff. Abby prefers Chocolate, Ben prefers
Vanilla and both flavors have 6 stars. Chocolate has one five-star rating and
Vanilla has none, so Chocolate wins.
Live results: https://bettervoting.com/p679mw/results
Lesson: 01_STAR/01_Learn/Tie_Breaking_STAR/ice_cream_ties.md

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Chocolate | Vanilla | Mint |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/bv2387_p679mw_ice_cream_five_star_winner_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Abby: Chocolate 5, Vanilla 4, Mint 0."> | 5 | 4 | 0 |
| 2 | <img src="../img/bv2387_p679mw_ice_cream_five_star_winner_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben: Chocolate 1, Vanilla 2, Mint 1."> | 1 | 2 | 1 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate, Vanilla, Mint
5, 4, 0   # Abby
1, 2, 1   # Ben
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR   = Chocolate
  RCV-RR = Vanilla   (differs from STAR)
  Full round-by-round reports (generated for review):
  RCV-RR round-robin: cases_tabulated/bv2387_p679mw_ice_cream_five_star_winner_RCV-RR_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 2 ballots.
Chocolate,Vanilla,Mint
        5,      4,   0
        1,      2,   1

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 6 -- First place
   Vanilla       -- 6 -- Second place
   Mint          -- 1
 Chocolate and Vanilla advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Chocolate     -- 1 -- Tied for first place
   Vanilla       -- 1 -- Tied for first place
   Equal Support -- 0
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   Chocolate     -- 6 -- Tied for first place
   Vanilla       -- 6 -- Tied for first place
 There's still a two-way tie for first.

[STAR Voting: Automatic Runoff Round: Second tiebreaker]
 The candidate with the most votes of score 5 wins.
   Chocolate     -- 1 -- First place
   Vanilla       -- 0
 Chocolate wins.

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
                  |  * Chocolate  |  * Vanilla   |     Mint     |
-----------------------------------------------------------------
    * Chocolate > |      ---      |  1 - 0 - 1   |  1 - 1 - 0   |
      * Vanilla > |   1 - 0 - 1   |     ---      |  2 - 0 - 0   |
           Mint > |   0 - 1 - 1   |  0 - 0 - 2   |     ---      |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: Chocolate, Vanilla (pairwise ties)

[Condorcet Loser]
  Condorcet Loser: Mint — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  1  0  0  0  1  0  |     6   3.0
Vanilla    0  1  0  1  0  0  |     6   3.0
Mint       0  0  0  0  1  1  |     1   0.5
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2387_p679mw_ice_cream_five_star_winner_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_ladder/cases/bv2387_p679mw_ice_cream_five_star_winner.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/CYCLE_OR_THREE_WAY/bv2387_p679mw_ice_cream_five_star_winner.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2180_fp62p2_ice_cream_ladder](bv2180_fp62p2_ice_cream_ladder.md) · [bv2276_qhjyr2_second_finalist_tie](bv2276_qhjyr2_second_finalist_tie.md) · [bv2382_xx2f34_three_way_tie_rules](bv2382_xx2f34_three_way_tie_rules.md) · [bv2383_x23x27_ice_cream_one_on_one_second_place](bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [bv2384_qbhqy4_ice_cream_five_star_second_place](bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [bv2385_tjdb3d_ice_cream_draw_second_place](bv2385_tjdb3d_ice_cream_draw_second_place.md) · [bv2386_36k7rd_ice_cream_total_stars_winner](bv2386_36k7rd_ice_cream_total_stars_winner.md) · [bv2388_32drvg_ice_cream_draw_winner](bv2388_32drvg_ice_cream_draw_winner.md) · [bv2389_k47mvm_ice_cream_three_winners](bv2389_k47mvm_ice_cream_three_winners.md) · [bv2390_m3y2xp_ice_cream_every_step_ties](bv2390_m3y2xp_ice_cream_every_step_ties.md) · [bv2393_2qtyh3_six_flavors_same_score](bv2393_2qtyh3_six_flavors_same_score.md) · [bv830_vb3xv2_no_condorcet_tie_score](bv830_vb3xv2_no_condorcet_tie_score.md) · [tie_break_ladder_matchups_eliminate_loser](tie_break_ladder_matchups_eliminate_loser.md)
