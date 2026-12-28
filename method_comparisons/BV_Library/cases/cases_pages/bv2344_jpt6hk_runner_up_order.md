---
search:
  exclude: true
---

# BV2344 — STAR — Runner-up order after a head-to-head tiebreak (#1776) (BV code test case)

*Generated from [`bv2344_jpt6hk_runner_up_order.yaml`](../bv2344_jpt6hk_runner_up_order.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** Robot

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/jpt6hk) · **[results ↗](https://bettervoting.com/jpt6hk/results)** (election `jpt6hk` · test `BV2344`).

## Scenario

Angel and Blacksmith each score 13 stars. Angel leads their head-to-head count 3–2, with one equal score. Robot defeats Angel 3–2, with one equal score. Angel should appear second.
[BetterVoting test in Star.test.ts](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L24)

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Robot,Blacksmith,Angel
0,1,0
1,5,0
5,0,3
1,3,4
5,2,2
2,2,4
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR     = Robot
  Approval = Angel   (differs from STAR)

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 6 ballots.
Robot,Blacksmith,Angel
    0,         1,    0
    1,         5,    0
    5,         0,    3
    1,         3,    4
    5,         2,    2
    2,         2,    4

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Robot         -- 14 -- First place
   Angel         -- 13 -- Tied for second place
   Blacksmith    -- 13 -- Tied for second place
 Robot advances, but there's a two-way tie for second.

[STAR Voting: Scoring Round: First tiebreaker]
 The candidate preferred in the most head-to-head matchups advances.
   Angel         -- 3 -- Second place
   Blacksmith    -- 2
   Equal Support -- 1
 Robot and Angel advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Robot         -- 3 -- First place
   Angel         -- 2
   Equal Support -- 1
 Robot wins.
   Runoff math:
     6  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Robot 3 (60%)  ·  Angel 2 (40%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Robot
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
        Note: Angel and Blacksmith tied at 13 in the Scoring Round, and the
              head-to-head rung advanced Angel. The * marks who advanced, not
              who scored highest.

                   |    * Robot     |   Blacksmith  |   * Angel     |
---------------------------------------------------------------------
         * Robot > |      ---       |  2 - 1 - 3    |  3 - 1 - 2    |
      Blacksmith > |   3 - 1 - 2    |     ---       |  2 - 1 - 3    |
         * Angel > |   2 - 1 - 3    |  3 - 1 - 2    |     ---       |

[Condorcet Winner]
  No Condorcet winner (majority cycle: Robot > Angel > Blacksmith > Robot)

[Score Distribution] (how many ballots gave each star rating)
                 Score
Candidate   5  4  3  2  1  0  | Total   Avg
Robot       2  0  0  1  2  1  |    14   2.3
Blacksmith  1  0  1  2  1  1  |    13   2.2
Angel       0  2  1  1  0  2  |    13   2.2
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2344_jpt6hk_runner_up_order_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/BV_Library/cases/bv2344_jpt6hk_runner_up_order.yaml
```

## See also

- [Methods disagree on this election](../../../divergence_review/cases/APPROVAL_OR_MINOR/bv2344_jpt6hk_runner_up_order.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [BV_Library_approval_single_winner](BV_Library_approval_single_winner.md) · [BV_Library_plurality_single_winner](BV_Library_plurality_single_winner.md) · [BV_Library_ranked_robin_single_winner](BV_Library_ranked_robin_single_winner.md) · [BV_Library_ranked_robin_ties](BV_Library_ranked_robin_ties.md) · [BV_Library_star_condorcet_winner](BV_Library_star_condorcet_winner.md) · [BV_Library_star_pr_basic_two_seats](BV_Library_star_pr_basic_two_seats.md) · [BV_Library_star_pr_fractional_surplus](BV_Library_star_pr_fractional_surplus.md) · [BV_Library_star_pr_voters_fewer_than_seats](BV_Library_star_pr_voters_fewer_than_seats.md) · [BV_Library_star_runnerup_tie](BV_Library_star_runnerup_tie.md) · [BV_Library_star_runoff](BV_Library_star_runoff.md) · [BV_Library_star_runoff_score_tie_five_star](BV_Library_star_runoff_score_tie_five_star.md) · [BV_Library_star_runoff_tie_score_resolves](BV_Library_star_runoff_tie_score_resolves.md) · [bv2349_vtwhd8_recorded_draw](bv2349_vtwhd8_recorded_draw.md)
