---
search:
  exclude: true
---

# Exercise 11 — Recruit a spoiler: the two-way base race

*Generated from [`ex11_two_way_base.yaml`](../ex11_two_way_base.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Alba

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/ggg7hd) · **[results ↗](https://bettervoting.com/ggg7hd/results)** (election `ggg7hd` · test `BV2197`).

## Scenario

The base case: a straight two-way race, nine voters. Alba's camp is
five strong, Brett's is four — Alba wins under Choose-One (5-4), Score
(25-20), and STAR (runoff 5-4). Every method agrees when there are only
two names. The companion file ex11_spoiler_added.yaml adds Axl — a
near-clone of Alba recruited by Brett's campaign — and asks which
methods flip. (Two candidates: the finalist matrix is trivial, so
show_matrix is off per house style.) Exercise: ex11_recruit_a_spoiler.md.
Ballots and cast are this repo's own.
Live on BetterVoting (Test ID BV2197): https://bettervoting.com/ggg7hd/results
— with a Choose-One race (also Alba: two names, one verdict).

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Alba,Brett
5,0 # 5 voters: Alba's camp
5,0
5,0
5,0
5,0
0,5 # 4 voters: Brett's camp
0,5
0,5
0,5
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 9 ballots.
Count × Alba,Brett
    5 ×    5,    0
    4 ×    0,    5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Alba          -- 25 -- First place
   Brett         -- 20 -- Second place
 Alba and Brett advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Alba          -- 5 -- First place
   Brett         -- 4
   Equal Support -- 0
 Alba wins.
   Runoff math:
     9  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     9  voters with a preference  (majority = 5)
           Alba 5 (56%)  ·  Brett 4 (44%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Alba
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
               |   * Alba   | * Brett   |
-----------------------------------------
      * Alba > |    ---     |5 - 0 - 4  |
     * Brett > | 4 - 0 - 5  |   ---     |

[Condorcet Winner]
  Condorcet Winner: Alba — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Brett — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Alba       5  0  0  0  0  4  |    25   2.8
Brett      4  0  0  0  0  5  |    20   2.2
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/ex11_two_way_base_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/05_Practice/cases/ex11_two_way_base.yaml
```

## See also

- [Vote splitting (worked set)](../../../../method_comparisons/split_voting/README.md)
- [Runoff reversal (worked set)](../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2338_vch6mr_bess_first](bv2338_vch6mr_bess_first.md) · [bv2338_vch6mr_cato_only](bv2338_vch6mr_cato_only.md) · [bv2338_vch6mr_one_backup](bv2338_vch6mr_one_backup.md) · [ex01_district_combined](ex01_district_combined.md) · [ex01_district_east](ex01_district_east.md) · [ex01_district_west](ex01_district_west.md) · [ex02_bella_exits](ex02_bella_exits.md) · [ex02_nine_ballots](ex02_nine_ballots.md) · [ex02_tenth_ballot](ex02_tenth_ballot.md) · [ex03_five_verdicts](ex03_five_verdicts.md) · [ex04_olympics_1994](ex04_olympics_1994.md) · [ex05_center_squeeze](ex05_center_squeeze.md) · [ex06_bullet_backfire](ex06_bullet_backfire.md) · [ex06_bullet_honest](ex06_bullet_honest.md) · [ex07_vanishing_votes](ex07_vanishing_votes.md) · [ex08_minimal_reversal_2c](ex08_minimal_reversal_2c.md) · [ex08_minimal_reversal_3c](ex08_minimal_reversal_3c.md) · [ex09_game_night_cycle](ex09_game_night_cycle.md) · [ex10_generous](ex10_generous.md) · [ex10_reticent](ex10_reticent.md) · [ex11_spoiler_added](ex11_spoiler_added.md) · [ex12_bloc_sweep](ex12_bloc_sweep.md) · [ex12_proportional_share](ex12_proportional_share.md) · [ex13_approve3](ex13_approve3.md) · [ex13_approve4](ex13_approve4.md) · [ex13_bullet](ex13_bullet.md) · [ex13_opinions](ex13_opinions.md) · [ex14_two_novels](ex14_two_novels.md) · [ex14_two_novels_fullranks](ex14_two_novels_fullranks.md) · [ex15_approval_pairwise](ex15_approval_pairwise.md) · [ex15_approval_yes_no](ex15_approval_yes_no.md) · [ex15_score_profile](ex15_score_profile.md)
