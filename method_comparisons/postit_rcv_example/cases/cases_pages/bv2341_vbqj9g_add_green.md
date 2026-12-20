---
search:
  exclude: true
---

# RCV-IRV — three more rank Green next

*Generated from [`bv2341_vbqj9g_add_green.yaml`](../bv2341_vbqj9g_add_green.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [RCV-IRV (Instant Runoff)](../../../../06_Other/RCV_IRV/concepts/README.md) · **1 seat** · **Expected winner:** Green

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/vbqj9g) · **[results ↗](https://bettervoting.com/vbqj9g/results)** (election `vbqj9g` · test `BV2341`).

## Scenario

A hypothetical replay with 20 ballots. Every voter fills all three spaces. Both Blue then Pink voters and the Pink-only voter add Green next. All 20 ballots stay active.
https://masiarek.github.io/rcv-irv-library/post-its.html#fill-every-space
Live results for race 2 of BV2341 at https://bettervoting.com/vbqj9g/results

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
Purple>Green>Blue
Purple>Green>Blue
Purple>Green>Blue
Purple>Green>Blue
Purple>Green>Blue
Purple>Green>Blue
Purple>Green>Blue
Green>Blue>Pink
Green>Blue>Pink
Green>Blue>Pink
Green>Blue>Pink
Green>Blue>Pink
Blue>Green>Purple
Blue>Green>Purple
Blue>Purple>Green
Pink>Green>Purple
Pink>Purple>Green
Pink>Green>Purple
Blue>Pink>Green
Blue>Pink>Green
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- RCV / Instant-Runoff Voting (single winner) ---
  RCV-IRV — three more rank Green next
 Tabulating 20 ballots (ranked ballots).

ROUND 1
Candidate      Votes  Status
-----------  -------  --------
Purple             7  Hopeful
Green              5  Hopeful
Blue               5  Hopeful
Pink               3  Rejected

ROUND 2
Candidate      Votes  Status
-----------  -------  --------
Purple             8  Hopeful
Green              7  Hopeful
Blue               5  Rejected
Pink               0  Rejected

FINAL RESULT
Candidate      Votes  Status
-----------  -------  --------
Green             11  Elected
Purple             9  Rejected
Blue               0  Rejected
Pink               0  Rejected


Winner(s) — RCV / Instant-Runoff Voting (single winner)
  Green

--- Transfers and inactive ballots (what the round tables leave out) ---
The tables above give each candidate's round total but not where a
transferred vote came FROM, nor how many ballots stopped counting.
Both are recomputed from the ballots, using the eliminations the
count above actually made.

ROUND 1 — 20 of 20 ballots still active; majority = 11
   Pink eliminated with 3:
      → Green                     2
      → Purple                    1

ROUND 2 — 20 of 20 ballots still active; majority = 11
   Blue eliminated with 5:
      → Green                     4
      → Purple                    1

FINAL ROUND — 20 of 20 ballots still active; majority = 11
   Green                    11  (55.0% of the still-active)  ← elected
   Purple                    9  (45.0% of the still-active)
   Never exhausted, never transferred:
      9 ballots held by Purple carried a lower ranking that was never read
      (the count stopped here, so those preferences did nothing).

Inactive ballots at the final round: 0 of 20 (0.0%).
   Green's 11 is a majority of the 20 still active AND of all 20 cast (55.0%).
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (1 of 4): Green
   Outside (3):        Purple, Blue, Pink
   One member ⇒ Green is the Condorcet winner, beating every rival head-to-head.
   RCV-IRV winner Green is INSIDE the Smith set. ✓
      Not guaranteed — RCV-IRV is not Smith-efficient — but it holds here.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2341_vbqj9g_add_green_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/postit_rcv_example/cases/bv2341_vbqj9g_add_green.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2176_p8dp28_irv](bv2176_p8dp28_irv.md) · [bv2176_p8dp28_ranked_robin](bv2176_p8dp28_ranked_robin.md) · [bv2176_p8dp28_star](bv2176_p8dp28_star.md) · [bv2177_v8r66y_approval](bv2177_v8r66y_approval.md) · [bv2177_v8r66y_plurality](bv2177_v8r66y_plurality.md) · [bv2178_8kg698_irv](bv2178_8kg698_irv.md) · [bv2178_8kg698_ranked_robin](bv2178_8kg698_ranked_robin.md) · [bv2178_8kg698_star](bv2178_8kg698_star.md) · [bv2340_373gyv_gold_third](bv2340_373gyv_gold_third.md) · [bv2340_373gyv_purple_fourth](bv2340_373gyv_purple_fourth.md) · [bv2341_vbqj9g_add_purple](bv2341_vbqj9g_add_purple.md)
