---
search:
  exclude: true
---

# RCV-IRV — add Purple fourth

*Generated from [`bv2340_373gyv_purple_fourth.yaml`](../bv2340_373gyv_purple_fourth.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [RCV-IRV (Instant Runoff)](../../../../06_Other/RCV_IRV/concepts/README.md) · **1 seat** · **Expected winner:** Purple

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/373gyv) · **[results ↗](https://bettervoting.com/373gyv/results)** (election `373gyv` · test `BV2340`).

## Scenario

All voters may rank a fourth color. One voter adds Purple after Blue, Pink and Gold. The transfer skips Pink and Gold to reach Purple, which wins 10–8.
https://masiarek.github.io/rcv-irv-library/post-it-follow-up.html#change-one-ballot
Live results for race 2 of BV2340 at https://bettervoting.com/373gyv/results

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
Purple>Green>Blue
Purple>Green>Blue
Purple>Green>Blue
Purple>Green>Blue
Purple>Green>Blue
Purple>Green>Blue
Green>Blue>Purple
Green>Blue>Purple
Green>Blue>Purple
Green>Blue>Purple
Green>Blue>Purple
Blue>Purple>Green
Blue>Purple>Green
Blue>Purple>Green
Pink>Green>Purple
Pink>Green>Purple
Gold>Green>Purple
Blue>Pink>Gold>Purple
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- RCV / Instant-Runoff Voting (single winner) ---
  RCV-IRV — add Purple fourth
 Tabulating 18 ballots (ranked ballots).

ROUND 1
Candidate      Votes  Status
-----------  -------  --------
Purple             6  Hopeful
Green              5  Hopeful
Blue               4  Hopeful
Pink               2  Rejected
Gold               1  Rejected

ROUND 2
Candidate      Votes  Status
-----------  -------  --------
Green              8  Hopeful
Purple             6  Hopeful
Blue               4  Rejected
Pink               0  Rejected
Gold               0  Rejected

FINAL RESULT
Candidate      Votes  Status
-----------  -------  --------
Purple            10  Elected
Green              8  Rejected
Blue               0  Rejected
Pink               0  Rejected
Gold               0  Rejected


Winner(s) — RCV / Instant-Runoff Voting (single winner)
  Purple

--- Transfers and inactive ballots (what the round tables leave out) ---
The tables above give each candidate's round total but not where a
transferred vote came FROM, nor how many ballots stopped counting.
Both are recomputed from the ballots, using the eliminations the
count above actually made.

ROUND 1 — 18 of 18 ballots still active; majority = 10
   Gold eliminated with 1:
      → Green                     1
   Pink eliminated with 2:
      → Green                     2

ROUND 2 — 18 of 18 ballots still active; majority = 10
   Blue eliminated with 4:
      → Purple                    4

FINAL ROUND — 18 of 18 ballots still active; majority = 10
   Purple                   10  (55.6% of the still-active)  ← elected
   Green                     8  (44.4% of the still-active)
   Never exhausted, never transferred:
      8 ballots held by Green carried a lower ranking that was never read
      (the count stopped here, so those preferences did nothing).

Inactive ballots at the final round: 0 of 18 (0.0%).
   Purple's 10 is a majority of the 18 still active AND of all 18 cast (55.6%).
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (3 of 5): Purple, Green, Blue
   Outside (2):        Pink, Gold
   More than one member ⇒ NO Condorcet winner: the top of the tournament is a
   group held open by draws, so the strongest "candidate" is a set, not a
   person. Some members DO beat others, but no member beats them all — a draw
   blocks the sweep. No loop closes either, so there is no cycle for Minimax /
   Ranked Pairs / Schulze to resolve: which member wins is left to the
   tiebreak, not to a cycle rule. See
   05_Ranked_Robin/01_Learn/rr_tiebreak_lh_vs_bv.md.
   Note: the Copeland leaders (Purple) are only part of the set — the
   win–loss table's top block understates how wide the contention is.
   RCV-IRV winner Purple is INSIDE the Smith set. ✓
      Not guaranteed — RCV-IRV is not Smith-efficient — but it holds here.
   Fine print: this set contains a pairwise DRAW, and a draw is enough to keep a
   candidate in the Smith set but not in the tighter Schwartz set — so Schwartz
   may be smaller here.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2340_373gyv_purple_fourth_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/postit_rcv_example/cases/bv2340_373gyv_purple_fourth.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2176_p8dp28_irv](bv2176_p8dp28_irv.md) · [bv2176_p8dp28_ranked_robin](bv2176_p8dp28_ranked_robin.md) · [bv2176_p8dp28_star](bv2176_p8dp28_star.md) · [bv2177_v8r66y_approval](bv2177_v8r66y_approval.md) · [bv2177_v8r66y_plurality](bv2177_v8r66y_plurality.md) · [bv2178_8kg698_irv](bv2178_8kg698_irv.md) · [bv2178_8kg698_ranked_robin](bv2178_8kg698_ranked_robin.md) · [bv2178_8kg698_star](bv2178_8kg698_star.md) · [bv2340_373gyv_gold_third](bv2340_373gyv_gold_third.md) · [bv2341_vbqj9g_add_green](bv2341_vbqj9g_add_green.md) · [bv2341_vbqj9g_add_purple](bv2341_vbqj9g_add_purple.md)
