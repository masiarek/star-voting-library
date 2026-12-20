---
search:
  exclude: true
---

# BV2333 · RCV-IRV · distinct scores · Six candidates — B beats every rival and leaves first in RCV-IRV

*Generated from [`bv2333_9pbccx_irv.yaml`](../bv2333_9pbccx_irv.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [RCV-IRV (Instant Runoff)](../../../../06_Other/RCV_IRV/concepts/README.md) · **1 seat** · **Expected winner:** F

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/9pbccx) · **[results ↗](https://bettervoting.com/9pbccx/results)** (election `9pbccx` · test `BV2333`).

## Scenario

Race 2 of 2 · Election Search · 17 synthetic voters · distinct scores · seed 42 · trial 1517. STAR elects B over F 9–8. RCV-IRV elects F.
RCV-IRV · distinct scores. Winner F.
Live results: https://bettervoting.com/9pbccx/results
Replay: https://masiarek.github.io/election-search/star-irv.html?candidates=6&voters=17&trial=1517#replay

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
1:A>E>B>D>C>F
1:F>D>B>C>A>E
1:C>F>A>B>D>E
1:E>B>D>A>F>C
1:B>C>F>E>A>D
1:F>B>D>C>E>A
1:D>A>B>F>E>C
1:D>C>B>F>E>A
1:F>D>E>C>B>A
1:F>D>E>C>A>B
1:E>F>B>A>D>C
1:A>C>B>D>F>E
1:A>F>B>C>D>E
1:C>B>D>E>A>F
1:F>C>D>A>B>E
1:A>E>B>D>F>C
1:E>B>C>A>F>D
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- RCV / Instant-Runoff Voting (single winner) ---
  BV2333 · RCV-IRV · distinct scores · Six candidates — B beats every rival and leaves first in RCV-IRV
 Tabulating 17 ballots (ranked ballots).

ROUND 1
Candidate      Votes  Status
-----------  -------  --------
F                  5  Hopeful
A                  4  Hopeful
E                  3  Hopeful
C                  2  Hopeful
D                  2  Hopeful
B                  1  Rejected

ROUND 2
Candidate      Votes  Status
-----------  -------  --------
F                  5  Hopeful
A                  4  Hopeful
C                  3  Hopeful
E                  3  Hopeful
D                  2  Rejected
B                  0  Rejected

ROUND 3
Candidate      Votes  Status
-----------  -------  --------
F                  5  Hopeful
A                  5  Hopeful
C                  4  Hopeful
E                  3  Rejected
D                  0  Rejected
B                  0  Rejected

ROUND 4
Candidate      Votes  Status
-----------  -------  --------
F                  6  Hopeful
A                  6  Hopeful
C                  5  Rejected
E                  0  Rejected
D                  0  Rejected
B                  0  Rejected

FINAL RESULT
Candidate      Votes  Status
-----------  -------  --------
F                  9  Elected
A                  8  Rejected
C                  0  Rejected
E                  0  Rejected
D                  0  Rejected
B                  0  Rejected


Winner(s) — RCV / Instant-Runoff Voting (single winner)
  F

--- Transfers and inactive ballots (what the round tables leave out) ---
The tables above give each candidate's round total but not where a
transferred vote came FROM, nor how many ballots stopped counting.
Both are recomputed from the ballots, using the eliminations the
count above actually made.

ROUND 1 — 17 of 17 ballots still active; majority = 9
   B eliminated with 1:
      → C                         1

ROUND 2 — 17 of 17 ballots still active; majority = 9
   D eliminated with 2:
      → A                         1
      → C                         1

ROUND 3 — 17 of 17 ballots still active; majority = 9
   E eliminated with 3:
      → A                         1
      → C                         1
      → F                         1

ROUND 4 — 17 of 17 ballots still active; majority = 9
   C eliminated with 5:
      → F                         3
      → A                         2

FINAL ROUND — 17 of 17 ballots still active; majority = 9
   F                         9  (52.9% of the still-active)  ← elected
   A                         8  (47.1% of the still-active)
   Never exhausted, never transferred:
      8 ballots held by A carried a lower ranking that was never read
      (the count stopped here, so those preferences did nothing).

Inactive ballots at the final round: 0 of 17 (0.0%).
   F's 9 is a majority of the 17 still active AND of all 17 cast (52.9%).
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (1 of 6): B
   Outside (5):        A, E, D, C, F
   One member ⇒ B is the Condorcet winner, beating every rival head-to-head.
   RCV-IRV winner F is OUTSIDE the Smith set. ✗
      Every member of the set (B) beats F head-to-head, yet
      RCV-IRV elected F anyway. RCV-IRV is not Smith-efficient (nor
      Condorcet-efficient) — this is the shape a center squeeze leaves behind.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2333_9pbccx_irv_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/winner_tests/cases/bv2333_9pbccx_irv.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2318_jkq3r2_irv](bv2318_jkq3r2_irv.md) · [bv2318_jkq3r2_star](bv2318_jkq3r2_star.md) · [bv2319_hmb9bj_irv](bv2319_hmb9bj_irv.md) · [bv2319_hmb9bj_star](bv2319_hmb9bj_star.md) · [bv2320_y8mtpb_irv](bv2320_y8mtpb_irv.md) · [bv2320_y8mtpb_star](bv2320_y8mtpb_star.md) · [bv2321_8w38g2_irv](bv2321_8w38g2_irv.md) · [bv2321_8w38g2_star](bv2321_8w38g2_star.md) · [bv2322_qgbbk3_irv](bv2322_qgbbk3_irv.md) · [bv2322_qgbbk3_irv_left](bv2322_qgbbk3_irv_left.md) · [bv2322_qgbbk3_star](bv2322_qgbbk3_star.md) · [bv2323_txd83f_irv](bv2323_txd83f_irv.md) · [bv2323_txd83f_irv_left](bv2323_txd83f_irv_left.md) · [bv2323_txd83f_star](bv2323_txd83f_star.md) · [bv2324_vbdjwp_irv](bv2324_vbdjwp_irv.md) · [bv2324_vbdjwp_irv_left](bv2324_vbdjwp_irv_left.md) · [bv2324_vbdjwp_star](bv2324_vbdjwp_star.md) · [bv2325_kw384x_irv](bv2325_kw384x_irv.md) · [bv2325_kw384x_star](bv2325_kw384x_star.md) · [bv2326_vtbtpv_irv](bv2326_vtbtpv_irv.md) · [bv2326_vtbtpv_star](bv2326_vtbtpv_star.md) · [bv2327_89ycdc_irv](bv2327_89ycdc_irv.md) · [bv2327_89ycdc_star](bv2327_89ycdc_star.md) · [bv2328_t3md6d_irv](bv2328_t3md6d_irv.md) · [bv2328_t3md6d_star](bv2328_t3md6d_star.md) · [bv2329_mfrmc9_irv](bv2329_mfrmc9_irv.md) · [bv2329_mfrmc9_star](bv2329_mfrmc9_star.md) · [bv2330_dbtr8y_irv](bv2330_dbtr8y_irv.md) · [bv2330_dbtr8y_star](bv2330_dbtr8y_star.md) · [bv2331_qb6m82_irv](bv2331_qb6m82_irv.md) · [bv2331_qb6m82_star](bv2331_qb6m82_star.md) · [bv2332_g6hjr9_irv](bv2332_g6hjr9_irv.md) · [bv2332_g6hjr9_star](bv2332_g6hjr9_star.md) · [bv2333_9pbccx_star](bv2333_9pbccx_star.md) · [bv2334_jrxdwf_irv](bv2334_jrxdwf_irv.md) · [bv2334_jrxdwf_star](bv2334_jrxdwf_star.md) · [bv2335_chx6wp_irv](bv2335_chx6wp_irv.md) · [bv2335_chx6wp_irv_left](bv2335_chx6wp_irv_left.md) · [bv2335_chx6wp_star](bv2335_chx6wp_star.md) · [bv2336_f9gtmw_irv](bv2336_f9gtmw_irv.md) · [bv2336_f9gtmw_irv_seeded](bv2336_f9gtmw_irv_seeded.md) · [bv2336_f9gtmw_star](bv2336_f9gtmw_star.md)
