---
search:
  exclude: true
---

# Six flavors, Same Score for All (BV2393, 2qtyh3)

*Generated from [`bv2393_2qtyh3_six_flavors_same_score.yaml`](../bv2393_2qtyh3_six_flavors_same_score.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/2qtyh3) · **[results ↗](https://bettervoting.com/2qtyh3/results)** (election `2qtyh3` · test `BV2393`).

## Scenario

A check for counting software. Each of six friends gives all six flavors the same
score: 5, 4, 3, 2, 1 and 0. A correct report shows six ballots, 15 stars and one
five-star rating for every flavor, and 0-0 with 6 Equal Support in the runoff. Only
the draw can pick the finalists and the winner.
Don't read anything into who won. The lot_numbers below repeat BetterVoting's saved
order, and another order can elect any of the six flavors.
On 29 December 2026 BetterVoting counted all six ballots as abstentions and its
results page said "No votes have been cast". Its open pull request 1820 changes that.
Live results: https://bettervoting.com/2qtyh3/results
Lesson: 01_STAR/01_Learn/voting_styles/same_score_for_all.md

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Dark, Rocky, Fudge, Vanilla, Mint, Strawberry
5, 5, 5, 5, 5, 5   # Abby
4, 4, 4, 4, 4, 4   # Ben
3, 3, 3, 3, 3, 3   # Cara
2, 2, 2, 2, 2, 2   # Dan
1, 1, 1, 1, 1, 1   # Ella
0, 0, 0, 0, 0, 0   # Finn
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 6 ballots.
Dark,Rocky,Fudge,Vanilla,Mint,Strawberry
   5,    5,    5,      5,   5,         5
   4,    4,    4,      4,   4,         4
   3,    3,    3,      3,   3,         3
   2,    2,    2,      2,   2,         2
   1,    1,    1,      1,   1,         1
   0,    0,    0,      0,   0,         0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Dark          -- 15 -- Tied for first place
   Fudge         -- 15 -- Tied for first place
   Mint          -- 15 -- Tied for first place
   Rocky         -- 15 -- Tied for first place
   Strawberry    -- 15 -- Tied for first place
   Vanilla       -- 15 -- Tied for first place
 There's a six-way tie for first.

[STAR Voting: Scoring Round: First tiebreaker]
 Compare the tied candidates head to head.
 Whoever lost the most matchups is eliminated.
   Dark          -- 0 lost -- Tied for first place
   Fudge         -- 0 lost -- Tied for first place
   Mint          -- 0 lost -- Tied for first place
   Rocky         -- 0 lost -- Tied for first place
   Strawberry    -- 0 lost -- Tied for first place
   Vanilla       -- 0 lost -- Tied for first place
   Equal Support -- 6
 There's still a six-way tie for first.
 Every head-to-head among the tied candidates is a draw, so none of them lost a matchup.

[STAR Voting: Scoring Round: Second tiebreaker]
 The two candidates with the most votes of score 5 advance.
   Dark          -- 1 -- Tied for first place
   Fudge         -- 1 -- Tied for first place
   Mint          -- 1 -- Tied for first place
   Rocky         -- 1 -- Tied for first place
   Strawberry    -- 1 -- Tied for first place
   Vanilla       -- 1 -- Tied for first place
 There's still a six-way tie for first.

*(Ties are resolved by choosing the tied candidate with the highest-priority official lot number.)*
    Lot-number priority order: ['Vanilla', 'Fudge', 'Dark', 'Rocky', 'Strawberry', 'Mint']

[Tiebreaker: Lot Number Priority]
  Tie among: ['Dark', 'Fudge', 'Mint', 'Rocky', 'Strawberry', 'Vanilla']
  Resolved: ['Vanilla', 'Fudge'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Fudge         -- 0 -- Tied for first place
   Vanilla       -- 0 -- Tied for first place
   Equal Support -- 6
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   Fudge         -- 15 -- Tied for first place
   Vanilla       -- 15 -- Tied for first place
 There's still a two-way tie for first.

[STAR Voting: Automatic Runoff Round: Second tiebreaker]
 The candidate with the most votes of score 5 wins.
   Fudge         -- 1 -- Tied for first place
   Vanilla       -- 1 -- Tied for first place
 There's still a two-way tie for first.

[Tiebreaker: Lot Number Priority]
  Tie among: ['Fudge', 'Vanilla']
  Resolved: ['Vanilla'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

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
        Note: Dark, Fudge, Mint, Rocky, Strawberry and Vanilla tied at 15 in
              the Scoring Round, and the lot rung (the ballots could not
              separate them) advanced Fudge and Vanilla. The * marks who
              advanced, not who scored highest.

                   |       Dark     |     Rocky     |   * Fudge     |  * Vanilla    |      Mint     |   Strawberry  |
---------------------------------------------------------------------------------------------------------------------
            Dark > |      ---       |  0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |
           Rocky > |   0 - 6 - 0    |     ---       |  0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |
         * Fudge > |   0 - 6 - 0    |  0 - 6 - 0    |     ---       |  0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |
       * Vanilla > |   0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |     ---       |  0 - 6 - 0    |  0 - 6 - 0    |
            Mint > |   0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |     ---       |  0 - 6 - 0    |
      Strawberry > |   0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |  0 - 6 - 0    |     ---       |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: Dark, Rocky, Fudge, Vanilla, Mint, Strawberry (pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                 Score
Candidate   5  4  3  2  1  0  | Total   Avg
Dark        1  1  1  1  1  1  |    15   2.5
Rocky       1  1  1  1  1  1  |    15   2.5
Fudge       1  1  1  1  1  1  |    15   2.5
Vanilla     1  1  1  1  1  1  |    15   2.5
Mint        1  1  1  1  1  1  |    15   2.5
Strawberry  1  1  1  1  1  1  |    15   2.5
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2393_2qtyh3_six_flavors_same_score_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_ladder/cases/bv2393_2qtyh3_six_flavors_same_score.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Ballot & terminology basics](../../../../../07_Concepts/topics/ballot_and_terminology_basics.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2180_fp62p2_ice_cream_ladder](bv2180_fp62p2_ice_cream_ladder.md) · [bv2276_qhjyr2_second_finalist_tie](bv2276_qhjyr2_second_finalist_tie.md) · [bv2382_xx2f34_three_way_tie_rules](bv2382_xx2f34_three_way_tie_rules.md) · [bv2383_x23x27_ice_cream_one_on_one_second_place](bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [bv2384_qbhqy4_ice_cream_five_star_second_place](bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [bv2385_tjdb3d_ice_cream_draw_second_place](bv2385_tjdb3d_ice_cream_draw_second_place.md) · [bv2386_36k7rd_ice_cream_total_stars_winner](bv2386_36k7rd_ice_cream_total_stars_winner.md) · [bv2387_p679mw_ice_cream_five_star_winner](bv2387_p679mw_ice_cream_five_star_winner.md) · [bv2388_32drvg_ice_cream_draw_winner](bv2388_32drvg_ice_cream_draw_winner.md) · [bv2389_k47mvm_ice_cream_three_winners](bv2389_k47mvm_ice_cream_three_winners.md) · [bv2390_m3y2xp_ice_cream_every_step_ties](bv2390_m3y2xp_ice_cream_every_step_ties.md) · [bv830_vb3xv2_no_condorcet_tie_score](bv830_vb3xv2_no_condorcet_tie_score.md) · [tie_break_ladder_matchups_eliminate_loser](tie_break_ladder_matchups_eliminate_loser.md)
