---
search:
  exclude: true
---

# Ice cream ties — a draw picks second place (BV2385, tjdb3d)

*Generated from [`bv2385_tjdb3d_ice_cream_draw_second_place.yaml`](../bv2385_tjdb3d_ice_cream_draw_second_place.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/tjdb3d) · **[results ↗](https://bettervoting.com/tjdb3d/results)** (election `tjdb3d` · test `BV2385`).

## Scenario

Chocolate leads with 10 stars. Vanilla and Mint tie for second with 4 each.
Abby prefers Vanilla, Ben prefers Mint and neither flavor has a five-star rating.
Only a draw can choose. Chocolate wins 2-0 against either flavor, so the draw
cannot change the winner. The lot_numbers below repeat BetterVoting's saved order.
Live results: https://bettervoting.com/tjdb3d/results
Lesson: 01_STAR/01_Learn/Tie_Breaking_STAR/ice_cream_ties.md

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Chocolate | Vanilla | Mint |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/bv2385_tjdb3d_ice_cream_draw_second_place_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Abby: Chocolate 5, Vanilla 3, Mint 1."> | 5 | 3 | 1 |
| 2 | <img src="../img/bv2385_tjdb3d_ice_cream_draw_second_place_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben: Chocolate 5, Vanilla 1, Mint 3."> | 5 | 1 | 3 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate, Vanilla, Mint
5, 3, 1   # Abby
5, 1, 3   # Ben
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 2 ballots.
Chocolate,Vanilla,Mint
        5,      3,   1
        5,      1,   3

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 10 -- First place
   Mint          --  4 -- Tied for second place
   Vanilla       --  4 -- Tied for second place
 Chocolate advances, but there's a two-way tie for second.

[STAR Voting: Scoring Round: First tiebreaker]
 The candidate preferred in the most head-to-head matchups advances.
   Mint          -- 1 -- Tied for second place
   Vanilla       -- 1 -- Tied for second place
   Equal Support -- 0
 There's still a two-way tie for second.

[STAR Voting: Scoring Round: Second tiebreaker]
 The candidate with the most votes of score 5 advances.
   Mint          -- 0 -- Tied for second place
   Vanilla       -- 0 -- Tied for second place
 There's still a two-way tie for second.

*(Ties are resolved by choosing the tied candidate with the highest-priority official lot number.)*
    Lot-number priority order: ['Chocolate', 'Mint', 'Vanilla']

[Tiebreaker: Lot Number Priority]
  Tie among: ['Mint', 'Vanilla']
  Resolved: ['Mint'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Chocolate     -- 2 -- First place
   Mint          -- 0
   Equal Support -- 0
 Chocolate wins.
   Runoff math:
     2  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     2  voters with a preference  (majority = 2)
           Chocolate 2 (100%)  ·  Mint 0 (0%)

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
        Note: Mint and Vanilla tied at 4 in the Scoring Round, and the lot
              rung (the ballots could not separate them) advanced Mint. The *
              marks who advanced, not who scored highest.

                  |  * Chocolate  |    Vanilla   |   * Mint     |
-----------------------------------------------------------------
    * Chocolate > |      ---      |  2 - 0 - 0   |  2 - 0 - 0   |
        Vanilla > |   0 - 0 - 2   |     ---      |  1 - 0 - 1   |
         * Mint > |   0 - 0 - 2   |  1 - 0 - 1   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Chocolate — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; jointly weak Condorcet losers: Vanilla, Mint (winless — pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  2  0  0  0  0  0  |    10   5.0
Vanilla    0  0  1  0  1  0  |     4   2.0
Mint       0  0  1  0  1  0  |     4   2.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2385_tjdb3d_ice_cream_draw_second_place_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_ladder/cases/bv2385_tjdb3d_ice_cream_draw_second_place.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2180_fp62p2_ice_cream_ladder](bv2180_fp62p2_ice_cream_ladder.md) · [bv2276_qhjyr2_second_finalist_tie](bv2276_qhjyr2_second_finalist_tie.md) · [bv2382_xx2f34_three_way_tie_rules](bv2382_xx2f34_three_way_tie_rules.md) · [bv2383_x23x27_ice_cream_one_on_one_second_place](bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [bv2384_qbhqy4_ice_cream_five_star_second_place](bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [bv2386_36k7rd_ice_cream_total_stars_winner](bv2386_36k7rd_ice_cream_total_stars_winner.md) · [bv2387_p679mw_ice_cream_five_star_winner](bv2387_p679mw_ice_cream_five_star_winner.md) · [bv2388_32drvg_ice_cream_draw_winner](bv2388_32drvg_ice_cream_draw_winner.md) · [bv2389_k47mvm_ice_cream_three_winners](bv2389_k47mvm_ice_cream_three_winners.md) · [bv2390_m3y2xp_ice_cream_every_step_ties](bv2390_m3y2xp_ice_cream_every_step_ties.md) · [bv2393_2qtyh3_six_flavors_same_score](bv2393_2qtyh3_six_flavors_same_score.md) · [bv830_vb3xv2_no_condorcet_tie_score](bv830_vb3xv2_no_condorcet_tie_score.md) · [tie_break_ladder_matchups_eliminate_loser](tie_break_ladder_matchups_eliminate_loser.md)
