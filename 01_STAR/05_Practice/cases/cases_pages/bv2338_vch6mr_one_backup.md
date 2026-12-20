---
search:
  exclude: true
---

# STAR — one Amir voter gives Bess 3 stars

*Generated from [`bv2338_vch6mr_one_backup.yaml`](../bv2338_vch6mr_one_backup.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Bess

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/vch6mr) · **[results ↗](https://bettervoting.com/vch6mr/results)** (election `vch6mr` · test `BV2338`).

## Scenario

One Amir voter adds three stars for Bess to the BV2195 ballot. Bess reaches 16 and replaces Cato in the runoff. The other eight ballots are fixed.
https://masiarek.github.io/star-voting-library/07_Concepts/topics/favorite_betrayal_and_later_no_harm.html
Live results for race 1 of BV2338 at https://bettervoting.com/vch6mr/results

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Amir,Bess,Cato
5,3,0
5,0,0
5,0,0
5,0,0
2,5,0
2,5,0
0,1,5
0,1,5
0,1,5
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Bess
  Choose-One (Plurality) = Amir   (differs from STAR)
  RCV-IRV                = Amir   (differs from STAR)
  Approval               = Amir   (differs from STAR)
  Note: no ballots had tied scores, so RCV-IRV vs STAR here is a genuine
        method difference, not a tie-breaking artifact.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2338_vch6mr_one_backup_RCV-IRV_tabulated.txt

[Runoff Reversal]
 - Score Round Winner(s) = (Amir)
 - Runoff Round Winner   = (Bess)
  Candidate Amir earned the highest total score, but
  Candidate Bess won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 9 ballots.
Count × Amir,Bess,Cato
    3 ×    5,   0,   0
    3 ×    0,   1,   5
    2 ×    2,   5,   0
    1 ×    5,   3,   0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Amir          -- 24 -- First place
   Bess          -- 16 -- Second place
   Cato          -- 15
 Amir and Bess advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Bess          -- 5 -- First place
   Amir          -- 4
   Equal Support -- 0
 Bess wins.
   Runoff math:
     9  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     9  voters with a preference  (majority = 5)
           Bess 5 (56%)  ·  Amir 4 (44%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Bess
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
               |   * Amir   |  * Bess   |    Cato   |
-----------------------------------------------------
      * Amir > |    ---     |4 - 0 - 5  |6 - 0 - 3  |
      * Bess > | 5 - 0 - 4  |   ---     |3 - 3 - 3  |
        Cato > | 3 - 0 - 6  |3 - 3 - 3  |   ---     |

[Condorcet Winner]
  No strict Condorcet winner; weak Condorcet winner: Bess — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; weak Condorcet loser: Cato (never wins a matchup)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Amir       4  0  0  2  0  3  |    24   2.7
Bess       2  0  1  0  3  3  |    16   1.8
Cato       3  0  0  0  0  6  |    15   1.7
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2338_vch6mr_one_backup_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/05_Practice/cases/bv2338_vch6mr_one_backup.yaml
```

## See also

- [Methods disagree on this election](../../../../method_comparisons/divergence_review/cases/CYCLE_OR_THREE_WAY/bv2338_vch6mr_one_backup.md) — its entry in the divergence review ledger
- [Runoff reversal (worked set)](../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2338_vch6mr_bess_first](bv2338_vch6mr_bess_first.md) · [bv2338_vch6mr_cato_only](bv2338_vch6mr_cato_only.md) · [ex01_district_combined](ex01_district_combined.md) · [ex01_district_east](ex01_district_east.md) · [ex01_district_west](ex01_district_west.md) · [ex02_bella_exits](ex02_bella_exits.md) · [ex02_nine_ballots](ex02_nine_ballots.md) · [ex02_tenth_ballot](ex02_tenth_ballot.md) · [ex03_five_verdicts](ex03_five_verdicts.md) · [ex04_olympics_1994](ex04_olympics_1994.md) · [ex05_center_squeeze](ex05_center_squeeze.md) · [ex06_bullet_backfire](ex06_bullet_backfire.md) · [ex06_bullet_honest](ex06_bullet_honest.md) · [ex07_vanishing_votes](ex07_vanishing_votes.md) · [ex08_minimal_reversal_2c](ex08_minimal_reversal_2c.md) · [ex08_minimal_reversal_3c](ex08_minimal_reversal_3c.md) · [ex09_game_night_cycle](ex09_game_night_cycle.md) · [ex10_generous](ex10_generous.md) · [ex10_reticent](ex10_reticent.md) · [ex11_spoiler_added](ex11_spoiler_added.md) · [ex11_two_way_base](ex11_two_way_base.md) · [ex12_bloc_sweep](ex12_bloc_sweep.md) · [ex12_proportional_share](ex12_proportional_share.md) · [ex13_approve3](ex13_approve3.md) · [ex13_approve4](ex13_approve4.md) · [ex13_bullet](ex13_bullet.md) · [ex13_opinions](ex13_opinions.md) · [ex14_two_novels](ex14_two_novels.md) · [ex14_two_novels_fullranks](ex14_two_novels_fullranks.md) · [ex15_approval_pairwise](ex15_approval_pairwise.md) · [ex15_approval_yes_no](ex15_approval_yes_no.md) · [ex15_score_profile](ex15_score_profile.md)
