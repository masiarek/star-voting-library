---
search:
  exclude: true
---

# BV2334 · RCV-IRV · distinct scores · Five candidates — D overturns a three-star lead

*Generated from [`bv2334_jrxdwf_irv.yaml`](../bv2334_jrxdwf_irv.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [RCV-IRV (Instant Runoff)](../../../../06_Other/RCV_IRV/concepts/README.md) · **1 seat** · **Expected winner:** C

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/jrxdwf) · **[results ↗](https://bettervoting.com/jrxdwf/results)** (election `jrxdwf` · test `BV2334`).

## Scenario

Race 2 of 2 · Election Search · 11 synthetic voters · distinct scores · seed 42 · trial 11. STAR elects D over C 6–5. RCV-IRV elects C.
RCV-IRV · distinct scores. Winner C.
Live results: https://bettervoting.com/jrxdwf/results
Replay: https://masiarek.github.io/election-search/star-irv.html?candidates=5&voters=11&trial=11#replay

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
1:E>D>C>A>B
1:B>E>D>A>C
1:C>A>B>D>E
1:D>E>C>A>B
1:C>A>E>B>D
1:E>D>C>B>A
1:D>C>E>B>A
1:C>A>D>E>B
1:C>A>D>B>E
1:E>C>D>A>B
1:D>A>C>B>E
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- RCV / Instant-Runoff Voting (single winner) ---
  BV2334 · RCV-IRV · distinct scores · Five candidates — D overturns a three-star lead
 Tabulating 11 ballots (ranked ballots).

ROUND 1
Candidate      Votes  Status
-----------  -------  --------
C                  4  Hopeful
D                  3  Hopeful
E                  3  Hopeful
B                  1  Rejected
A                  0  Rejected

ROUND 2
Candidate      Votes  Status
-----------  -------  --------
C                  4  Hopeful
E                  4  Hopeful
D                  3  Rejected
B                  0  Rejected
A                  0  Rejected

FINAL RESULT
Candidate      Votes  Status
-----------  -------  --------
C                  6  Elected
E                  5  Rejected
D                  0  Rejected
B                  0  Rejected
A                  0  Rejected


Winner(s) — RCV / Instant-Runoff Voting (single winner)
  C

--- Transfers and inactive ballots (what the round tables leave out) ---
The tables above give each candidate's round total but not where a
transferred vote came FROM, nor how many ballots stopped counting.
Both are recomputed from the ballots, using the eliminations the
count above actually made.

ROUND 1 — 11 of 11 ballots still active; majority = 6
   A eliminated with 0:
      → (held no ballots)
   B eliminated with 1:
      → E                         1

ROUND 2 — 11 of 11 ballots still active; majority = 6
   D eliminated with 3:
      → C                         2
      → E                         1

FINAL ROUND — 11 of 11 ballots still active; majority = 6
   C                         6  (54.5% of the still-active)  ← elected
   E                         5  (45.5% of the still-active)
   Never exhausted, never transferred:
      5 ballots held by E carried a lower ranking that was never read
      (the count stopped here, so those preferences did nothing).

Inactive ballots at the final round: 0 of 11 (0.0%).
   C's 6 is a majority of the 11 still active AND of all 11 cast (54.5%).
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (1 of 5): D
   Outside (4):        E, C, A, B
   One member ⇒ D is the Condorcet winner, beating every rival head-to-head.
   RCV-IRV winner C is OUTSIDE the Smith set. ✗
      Every member of the set (D) beats C head-to-head, yet
      RCV-IRV elected C anyway. RCV-IRV is not Smith-efficient (nor
      Condorcet-efficient) — this is the shape a center squeeze leaves behind.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2334_jrxdwf_irv_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/winner_tests/cases/bv2334_jrxdwf_irv.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2318_jkq3r2_irv](bv2318_jkq3r2_irv.md) · [bv2318_jkq3r2_star](bv2318_jkq3r2_star.md) · [bv2319_hmb9bj_irv](bv2319_hmb9bj_irv.md) · [bv2319_hmb9bj_star](bv2319_hmb9bj_star.md) · [bv2320_y8mtpb_irv](bv2320_y8mtpb_irv.md) · [bv2320_y8mtpb_star](bv2320_y8mtpb_star.md) · [bv2321_8w38g2_irv](bv2321_8w38g2_irv.md) · [bv2321_8w38g2_star](bv2321_8w38g2_star.md) · [bv2322_qgbbk3_irv](bv2322_qgbbk3_irv.md) · [bv2322_qgbbk3_irv_left](bv2322_qgbbk3_irv_left.md) · [bv2322_qgbbk3_star](bv2322_qgbbk3_star.md) · [bv2323_txd83f_irv](bv2323_txd83f_irv.md) · [bv2323_txd83f_irv_left](bv2323_txd83f_irv_left.md) · [bv2323_txd83f_star](bv2323_txd83f_star.md) · [bv2324_vbdjwp_irv](bv2324_vbdjwp_irv.md) · [bv2324_vbdjwp_irv_left](bv2324_vbdjwp_irv_left.md) · [bv2324_vbdjwp_star](bv2324_vbdjwp_star.md) · [bv2325_kw384x_irv](bv2325_kw384x_irv.md) · [bv2325_kw384x_star](bv2325_kw384x_star.md) · [bv2326_vtbtpv_irv](bv2326_vtbtpv_irv.md) · [bv2326_vtbtpv_star](bv2326_vtbtpv_star.md) · [bv2327_89ycdc_irv](bv2327_89ycdc_irv.md) · [bv2327_89ycdc_star](bv2327_89ycdc_star.md) · [bv2328_t3md6d_irv](bv2328_t3md6d_irv.md) · [bv2328_t3md6d_star](bv2328_t3md6d_star.md) · [bv2329_mfrmc9_irv](bv2329_mfrmc9_irv.md) · [bv2329_mfrmc9_star](bv2329_mfrmc9_star.md) · [bv2330_dbtr8y_irv](bv2330_dbtr8y_irv.md) · [bv2330_dbtr8y_star](bv2330_dbtr8y_star.md) · [bv2331_qb6m82_irv](bv2331_qb6m82_irv.md) · [bv2331_qb6m82_star](bv2331_qb6m82_star.md) · [bv2332_g6hjr9_irv](bv2332_g6hjr9_irv.md) · [bv2332_g6hjr9_star](bv2332_g6hjr9_star.md) · [bv2333_9pbccx_irv](bv2333_9pbccx_irv.md) · [bv2333_9pbccx_star](bv2333_9pbccx_star.md) · [bv2334_jrxdwf_star](bv2334_jrxdwf_star.md) · [bv2335_chx6wp_irv](bv2335_chx6wp_irv.md) · [bv2335_chx6wp_irv_left](bv2335_chx6wp_irv_left.md) · [bv2335_chx6wp_star](bv2335_chx6wp_star.md) · [bv2336_f9gtmw_irv](bv2336_f9gtmw_irv.md) · [bv2336_f9gtmw_irv_seeded](bv2336_f9gtmw_irv_seeded.md) · [bv2336_f9gtmw_star](bv2336_f9gtmw_star.md)
