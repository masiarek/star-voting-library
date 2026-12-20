---
search:
  exclude: true
---

# RCV-IRV — one voter lists only Cato

*Generated from [`bv2338_vch6mr_cato_only.yaml`](../bv2338_vch6mr_cato_only.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [RCV-IRV (Instant Runoff)](../../../../06_Other/RCV_IRV/concepts/README.md) · **1 seat** · **Expected winner:** Amir

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/vch6mr) · **[results ↗](https://bettervoting.com/vch6mr/results)** (election `vch6mr` · test `BV2338`).

## Scenario

Start from BV2196. One voter ranks only Cato. Adding Bess second on that ballot leaves the result unchanged because Bess leaves first.
https://masiarek.github.io/star-voting-library/07_Concepts/topics/favorite_betrayal_and_later_no_harm.html
Live results for race 2 of BV2338 at https://bettervoting.com/vch6mr/results

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
Amir>Bess
Amir>Bess
Amir>Bess
Amir>Bess
Bess>Amir
Bess>Amir
Cato>Bess
Cato>Bess
Cato
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- RCV / Instant-Runoff Voting (single winner) ---
  RCV-IRV — one voter lists only Cato
 Tabulating 9 ballots (ranked ballots).

ROUND 1
Candidate      Votes  Status
-----------  -------  --------
Amir               4  Hopeful
Cato               3  Hopeful
Bess               2  Rejected

FINAL RESULT
Candidate      Votes  Status
-----------  -------  --------
Amir               6  Elected
Cato               3  Rejected
Bess               0  Rejected


Winner(s) — RCV / Instant-Runoff Voting (single winner)
  Amir

--- Transfers and inactive ballots (what the round tables leave out) ---
The tables above give each candidate's round total but not where a
transferred vote came FROM, nor how many ballots stopped counting.
Both are recomputed from the ballots, using the eliminations the
count above actually made.

ROUND 1 — 9 of 9 ballots still active; majority = 5
   Bess eliminated with 2:
      → Amir                      2

FINAL ROUND — 9 of 9 ballots still active; majority = 5
   Amir                      6  (66.7% of the still-active)  ← elected
   Cato                      3  (33.3% of the still-active)
   Never exhausted, never transferred:
      2 ballots held by Cato carried a lower ranking that was never read
      (the count stopped here, so those preferences did nothing).

Inactive ballots at the final round: 0 of 9 (0.0%).
   Amir's 6 is a majority of the 9 still active AND of all 9 cast (66.7%).
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (2 of 3): Amir, Bess
   Outside (1):        Cato
   More than one member ⇒ NO Condorcet winner: the top of the tournament is a
   dead heat (its members DRAW each other head-to-head), so the strongest
   "candidate" is a set, not a person. No member beats another, so there is no
   loop for Minimax / Ranked Pairs / Schulze to disagree about — which member
   wins is left to the tiebreak, not to a cycle rule. See
   05_Ranked_Robin/01_Learn/rr_tiebreak_lh_vs_bv.md.
   RCV-IRV winner Amir is INSIDE the Smith set. ✓
      Not guaranteed — RCV-IRV is not Smith-efficient — but it holds here.
   Fine print: this set contains a pairwise DRAW, and a draw is enough to keep a
   candidate in the Smith set but not in the tighter Schwartz set — so Schwartz
   may be smaller here.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2338_vch6mr_cato_only_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/05_Practice/cases/bv2338_vch6mr_cato_only.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2338_vch6mr_bess_first](bv2338_vch6mr_bess_first.md) · [bv2338_vch6mr_one_backup](bv2338_vch6mr_one_backup.md) · [ex01_district_combined](ex01_district_combined.md) · [ex01_district_east](ex01_district_east.md) · [ex01_district_west](ex01_district_west.md) · [ex02_bella_exits](ex02_bella_exits.md) · [ex02_nine_ballots](ex02_nine_ballots.md) · [ex02_tenth_ballot](ex02_tenth_ballot.md) · [ex03_five_verdicts](ex03_five_verdicts.md) · [ex04_olympics_1994](ex04_olympics_1994.md) · [ex05_center_squeeze](ex05_center_squeeze.md) · [ex06_bullet_backfire](ex06_bullet_backfire.md) · [ex06_bullet_honest](ex06_bullet_honest.md) · [ex07_vanishing_votes](ex07_vanishing_votes.md) · [ex08_minimal_reversal_2c](ex08_minimal_reversal_2c.md) · [ex08_minimal_reversal_3c](ex08_minimal_reversal_3c.md) · [ex09_game_night_cycle](ex09_game_night_cycle.md) · [ex10_generous](ex10_generous.md) · [ex10_reticent](ex10_reticent.md) · [ex11_spoiler_added](ex11_spoiler_added.md) · [ex11_two_way_base](ex11_two_way_base.md) · [ex12_bloc_sweep](ex12_bloc_sweep.md) · [ex12_proportional_share](ex12_proportional_share.md) · [ex13_approve3](ex13_approve3.md) · [ex13_approve4](ex13_approve4.md) · [ex13_bullet](ex13_bullet.md) · [ex13_opinions](ex13_opinions.md) · [ex14_two_novels](ex14_two_novels.md) · [ex14_two_novels_fullranks](ex14_two_novels_fullranks.md) · [ex15_approval_pairwise](ex15_approval_pairwise.md) · [ex15_approval_yes_no](ex15_approval_yes_no.md) · [ex15_score_profile](ex15_score_profile.md)
