---
search:
  exclude: true
---

# Ice cream ties — every step ties (BV2390, m3y2xp)

*Generated from [`bv2390_m3y2xp_ice_cream_every_step_ties.yaml`](../bv2390_m3y2xp_ice_cream_every_step_ties.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/m3y2xp) · **[results ↗](https://bettervoting.com/m3y2xp/results)** (election `m3y2xp` · test `BV2390`).

## Scenario

The worst case for a tie rule. Abby, Ben and Cara each give one flavor 5 stars and
the others 0. All three flavors have 5 stars, tie one on one and have one five-star
rating, so the draw picks both finalists. The runoff ties at every step too, and the
draw picks the winner.
Don't read anything into who won. The lot_numbers below repeat BetterVoting's saved
order, and another order can elect any of the three flavors.
Live results: https://bettervoting.com/m3y2xp/results
Lesson: 01_STAR/01_Learn/Tie_Breaking_STAR/ice_cream_ties.md

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Chocolate | Vanilla | Mint |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/bv2390_m3y2xp_ice_cream_every_step_ties_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Abby: Chocolate 5, Vanilla 0, Mint 0."> | 5 | 0 | 0 |
| 2 | <img src="../img/bv2390_m3y2xp_ice_cream_every_step_ties_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben: Chocolate 0, Vanilla 5, Mint 0."> | 0 | 5 | 0 |
| 3 | <img src="../img/bv2390_m3y2xp_ice_cream_every_step_ties_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Cara: Chocolate 0, Vanilla 0, Mint 5."> | 0 | 0 | 5 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate, Vanilla, Mint
5, 0, 0   # Abby
0, 5, 0   # Ben
0, 0, 5   # Cara
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR    = Chocolate
  RCV-IRV = Vanilla   (differs from STAR)
  Note: no ballots had tied scores, so RCV-IRV vs STAR here is a genuine
        method difference, not a tie-breaking artifact.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2390_m3y2xp_ice_cream_every_step_ties_RCV-IRV_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Chocolate,Vanilla,Mint
        5,      0,   0
        0,      5,   0
        0,      0,   5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 5 -- Tied for first place
   Mint          -- 5 -- Tied for first place
   Vanilla       -- 5 -- Tied for first place
 There's a three-way tie for first.

[STAR Voting: Scoring Round: First tiebreaker]
 Compare the tied candidates head to head.
 Whoever lost the most matchups is eliminated.
   Chocolate     -- 0 lost -- Tied for first place
   Mint          -- 0 lost -- Tied for first place
   Vanilla       -- 0 lost -- Tied for first place
   Equal Support -- 0
 There's still a three-way tie for first.
 Every head-to-head among the tied candidates is a draw, so none of them lost a matchup.

[STAR Voting: Scoring Round: Second tiebreaker]
 The two candidates with the most votes of score 5 advance.
   Chocolate     -- 1 -- Tied for first place
   Mint          -- 1 -- Tied for first place
   Vanilla       -- 1 -- Tied for first place
 There's still a three-way tie for first.

*(Ties are resolved by choosing the tied candidate with the highest-priority official lot number.)*
    Lot-number priority order: ['Chocolate', 'Vanilla', 'Mint']

[Tiebreaker: Lot Number Priority]
  Tie among: ['Chocolate', 'Mint', 'Vanilla']
  Resolved: ['Chocolate', 'Vanilla'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Chocolate     -- 1 -- Tied for first place
   Vanilla       -- 1 -- Tied for first place
   Equal Support -- 1
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   Chocolate     -- 5 -- Tied for first place
   Vanilla       -- 5 -- Tied for first place
 There's still a two-way tie for first.

[STAR Voting: Automatic Runoff Round: Second tiebreaker]
 The candidate with the most votes of score 5 wins.
   Chocolate     -- 1 -- Tied for first place
   Vanilla       -- 1 -- Tied for first place
 There's still a two-way tie for first.

[Tiebreaker: Lot Number Priority]
  Tie among: ['Chocolate', 'Vanilla']
  Resolved: ['Chocolate'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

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
        Note: Chocolate, Mint and Vanilla tied at 5 in the Scoring Round, and
              the lot rung (the ballots could not separate them) advanced
              Chocolate and Vanilla. The * marks who advanced, not who scored
              highest.

                  |  * Chocolate  |  * Vanilla   |     Mint     |
-----------------------------------------------------------------
    * Chocolate > |      ---      |  1 - 1 - 1   |  1 - 1 - 1   |
      * Vanilla > |   1 - 1 - 1   |     ---      |  1 - 1 - 1   |
           Mint > |   1 - 1 - 1   |  1 - 1 - 1   |     ---      |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: Chocolate, Vanilla, Mint (pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  1  0  0  0  0  2  |     5   1.7
Vanilla    1  0  0  0  0  2  |     5   1.7
Mint       1  0  0  0  0  2  |     5   1.7
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2390_m3y2xp_ice_cream_every_step_ties_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_ladder/cases/bv2390_m3y2xp_ice_cream_every_step_ties.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/CYCLE_OR_THREE_WAY/bv2390_m3y2xp_ice_cream_every_step_ties.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2180_fp62p2_ice_cream_ladder](bv2180_fp62p2_ice_cream_ladder.md) · [bv2276_qhjyr2_second_finalist_tie](bv2276_qhjyr2_second_finalist_tie.md) · [bv2382_xx2f34_three_way_tie_rules](bv2382_xx2f34_three_way_tie_rules.md) · [bv2383_x23x27_ice_cream_one_on_one_second_place](bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [bv2384_qbhqy4_ice_cream_five_star_second_place](bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [bv2385_tjdb3d_ice_cream_draw_second_place](bv2385_tjdb3d_ice_cream_draw_second_place.md) · [bv2386_36k7rd_ice_cream_total_stars_winner](bv2386_36k7rd_ice_cream_total_stars_winner.md) · [bv2387_p679mw_ice_cream_five_star_winner](bv2387_p679mw_ice_cream_five_star_winner.md) · [bv2388_32drvg_ice_cream_draw_winner](bv2388_32drvg_ice_cream_draw_winner.md) · [bv2389_k47mvm_ice_cream_three_winners](bv2389_k47mvm_ice_cream_three_winners.md) · [bv2393_2qtyh3_six_flavors_same_score](bv2393_2qtyh3_six_flavors_same_score.md) · [bv830_vb3xv2_no_condorcet_tie_score](bv830_vb3xv2_no_condorcet_tie_score.md) · [tie_break_ladder_matchups_eliminate_loser](tie_break_ladder_matchups_eliminate_loser.md)
