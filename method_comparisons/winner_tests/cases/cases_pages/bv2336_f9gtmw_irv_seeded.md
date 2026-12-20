---
search:
  exclude: true
---

# BV2336 · RCV-IRV · seeded order within ties · Nine candidates — A or F depending on the order within ties

*Generated from [`bv2336_f9gtmw_irv_seeded.yaml`](../bv2336_f9gtmw_irv_seeded.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [RCV-IRV (Instant Runoff)](../../../../06_Other/RCV_IRV/concepts/README.md) · **1 seat** · **Expected winner:** F

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/f9gtmw) · **[results ↗](https://bettervoting.com/f9gtmw/results)** (election `f9gtmw` · test `BV2336`).

## Scenario

Race 3 of 3 · Election Search · 5 synthetic voters · left to right within ties · seed 42 · trial 1695. STAR elects F over A 2–1 with 2 equal. RCV-IRV elects A. Only the ranked ballot uses an assumed order for equal scores. With seeded ordering, RCV-IRV elects F.
RCV-IRV · seeded order within ties. RCV-IRV uses seeded order within ties. The rankings include all candidates, including those with zero stars. Winner F.
Live results: https://bettervoting.com/f9gtmw/results
Replay: https://masiarek.github.io/election-search/star-irv.html?candidates=9&voters=5&model=left-to-right&trial=1695#replay

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
1:F>A>I>G>E>B>D>C>H
1:A>C>G>E>B>H>D>I>F
1:F>B>E>H>G>A>C>I>D
1:F>D>I>A>C>B>H>G>E
1:B>G>H>F>C>I>A>D>E
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- RCV / Instant-Runoff Voting (single winner) ---
  BV2336 · RCV-IRV · seeded order within ties · Nine candidates — A or F depending on the order within ties
 Tabulating 5 ballots (ranked ballots).

FINAL RESULT
Candidate      Votes  Status
-----------  -------  --------
F                  3  Elected
A                  1  Rejected
B                  1  Rejected
G                  0  Rejected
C                  0  Rejected
D                  0  Rejected
I                  0  Rejected
E                  0  Rejected
H                  0  Rejected


Winner(s) — RCV / Instant-Runoff Voting (single winner)
  F
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (1 of 9): F
   Outside (8):        A, I, G, E, B, D, C, H
   One member ⇒ F is the Condorcet winner, beating every rival head-to-head.
   RCV-IRV winner F is INSIDE the Smith set. ✓
      Not guaranteed — RCV-IRV is not Smith-efficient — but it holds here.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2336_f9gtmw_irv_seeded_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/winner_tests/cases/bv2336_f9gtmw_irv_seeded.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2318_jkq3r2_irv](bv2318_jkq3r2_irv.md) · [bv2318_jkq3r2_star](bv2318_jkq3r2_star.md) · [bv2319_hmb9bj_irv](bv2319_hmb9bj_irv.md) · [bv2319_hmb9bj_star](bv2319_hmb9bj_star.md) · [bv2320_y8mtpb_irv](bv2320_y8mtpb_irv.md) · [bv2320_y8mtpb_star](bv2320_y8mtpb_star.md) · [bv2321_8w38g2_irv](bv2321_8w38g2_irv.md) · [bv2321_8w38g2_star](bv2321_8w38g2_star.md) · [bv2322_qgbbk3_irv](bv2322_qgbbk3_irv.md) · [bv2322_qgbbk3_irv_left](bv2322_qgbbk3_irv_left.md) · [bv2322_qgbbk3_star](bv2322_qgbbk3_star.md) · [bv2323_txd83f_irv](bv2323_txd83f_irv.md) · [bv2323_txd83f_irv_left](bv2323_txd83f_irv_left.md) · [bv2323_txd83f_star](bv2323_txd83f_star.md) · [bv2324_vbdjwp_irv](bv2324_vbdjwp_irv.md) · [bv2324_vbdjwp_irv_left](bv2324_vbdjwp_irv_left.md) · [bv2324_vbdjwp_star](bv2324_vbdjwp_star.md) · [bv2325_kw384x_irv](bv2325_kw384x_irv.md) · [bv2325_kw384x_star](bv2325_kw384x_star.md) · [bv2326_vtbtpv_irv](bv2326_vtbtpv_irv.md) · [bv2326_vtbtpv_star](bv2326_vtbtpv_star.md) · [bv2327_89ycdc_irv](bv2327_89ycdc_irv.md) · [bv2327_89ycdc_star](bv2327_89ycdc_star.md) · [bv2328_t3md6d_irv](bv2328_t3md6d_irv.md) · [bv2328_t3md6d_star](bv2328_t3md6d_star.md) · [bv2329_mfrmc9_irv](bv2329_mfrmc9_irv.md) · [bv2329_mfrmc9_star](bv2329_mfrmc9_star.md) · [bv2330_dbtr8y_irv](bv2330_dbtr8y_irv.md) · [bv2330_dbtr8y_star](bv2330_dbtr8y_star.md) · [bv2331_qb6m82_irv](bv2331_qb6m82_irv.md) · [bv2331_qb6m82_star](bv2331_qb6m82_star.md) · [bv2332_g6hjr9_irv](bv2332_g6hjr9_irv.md) · [bv2332_g6hjr9_star](bv2332_g6hjr9_star.md) · [bv2333_9pbccx_irv](bv2333_9pbccx_irv.md) · [bv2333_9pbccx_star](bv2333_9pbccx_star.md) · [bv2334_jrxdwf_irv](bv2334_jrxdwf_irv.md) · [bv2334_jrxdwf_star](bv2334_jrxdwf_star.md) · [bv2335_chx6wp_irv](bv2335_chx6wp_irv.md) · [bv2335_chx6wp_irv_left](bv2335_chx6wp_irv_left.md) · [bv2335_chx6wp_star](bv2335_chx6wp_star.md) · [bv2336_f9gtmw_irv](bv2336_f9gtmw_irv.md) · [bv2336_f9gtmw_star](bv2336_f9gtmw_star.md)
