---
search:
  exclude: true
---

# BV2331 · RCV-IRV · left to right within ties · Reading a large field from A to Z

*Generated from [`bv2331_qb6m82_irv.yaml`](../bv2331_qb6m82_irv.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [RCV-IRV (Instant Runoff)](../../../../06_Other/RCV_IRV/concepts/README.md) · **1 seat** · **Expected winner:** A

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/qb6m82) · **[results ↗](https://bettervoting.com/qb6m82/results)** (election `qb6m82` · test `BV2331`).

## Scenario

Race 2 of 2 · Election Search · 5 synthetic voters · left to right within ties · seed 42 · trial 127. STAR elects T over A 2–1 with 2 equal. RCV-IRV elects A. Only the ranked ballot uses an assumed order for equal scores.
RCV-IRV · left to right within ties. RCV-IRV uses left to right within ties. The rankings include all candidates, including those with zero stars. Winner A.
Live results: https://bettervoting.com/qb6m82/results
Replay: https://masiarek.github.io/election-search/reporting.html#large-fields

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
1:N>P>S>U>Y>K>O>T>V>A>D>F>H>X>I>L>R>W>B>C>J>M>E>G>Q>Z
1:A>B>K>N>X>I>J>S>Z>L>P>R>T>Y>C>D>E>H>V>F>M>Q>G>O>U>W
1:H>M>Y>D>I>J>K>Q>T>E>U>A>C>L>P>R>W>Z>F>S>V>X>B>G>N>O
1:A>E>J>P>Q>R>T>W>F>S>L>V>C>K>Y>H>I>Z>B>D>G>M>N>O>U>X
1:A>H>S>T>G>J>K>N>V>Z>O>R>U>F>L>W>E>M>P>Q>X>B>C>D>I>Y
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- RCV / Instant-Runoff Voting (single winner) ---
  BV2331 · RCV-IRV · left to right within ties · Reading a large field from A to Z
 Tabulating 5 ballots (ranked ballots).

FINAL RESULT
Candidate      Votes  Status
-----------  -------  --------
A                  3  Elected
H                  1  Rejected
N                  1  Rejected
P                  0  Rejected
E                  0  Rejected
M                  0  Rejected
B                  0  Rejected
S                  0  Rejected
Y                  0  Rejected
J                  0  Rejected
K                  0  Rejected
T                  0  Rejected
U                  0  Rejected
D                  0  Rejected
I                  0  Rejected
Q                  0  Rejected
X                  0  Rejected
G                  0  Rejected
R                  0  Rejected
O                  0  Rejected
W                  0  Rejected
V                  0  Rejected
Z                  0  Rejected
F                  0  Rejected
L                  0  Rejected
C                  0  Rejected


Winner(s) — RCV / Instant-Runoff Voting (single winner)
  A
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (1 of 26): A
   Outside (25):       N, P, S, U, Y, K, O, T, V, D, F, H, X, I, L, R, W, B, C, J, M, E, G, Q, Z
   One member ⇒ A is the Condorcet winner, beating every rival head-to-head.
   RCV-IRV winner A is INSIDE the Smith set. ✓
      Not guaranteed — RCV-IRV is not Smith-efficient — but it holds here.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2331_qb6m82_irv_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/winner_tests/cases/bv2331_qb6m82_irv.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2318_jkq3r2_irv](bv2318_jkq3r2_irv.md) · [bv2318_jkq3r2_star](bv2318_jkq3r2_star.md) · [bv2319_hmb9bj_irv](bv2319_hmb9bj_irv.md) · [bv2319_hmb9bj_star](bv2319_hmb9bj_star.md) · [bv2320_y8mtpb_irv](bv2320_y8mtpb_irv.md) · [bv2320_y8mtpb_star](bv2320_y8mtpb_star.md) · [bv2321_8w38g2_irv](bv2321_8w38g2_irv.md) · [bv2321_8w38g2_star](bv2321_8w38g2_star.md) · [bv2322_qgbbk3_irv](bv2322_qgbbk3_irv.md) · [bv2322_qgbbk3_irv_left](bv2322_qgbbk3_irv_left.md) · [bv2322_qgbbk3_star](bv2322_qgbbk3_star.md) · [bv2323_txd83f_irv](bv2323_txd83f_irv.md) · [bv2323_txd83f_irv_left](bv2323_txd83f_irv_left.md) · [bv2323_txd83f_star](bv2323_txd83f_star.md) · [bv2324_vbdjwp_irv](bv2324_vbdjwp_irv.md) · [bv2324_vbdjwp_irv_left](bv2324_vbdjwp_irv_left.md) · [bv2324_vbdjwp_star](bv2324_vbdjwp_star.md) · [bv2325_kw384x_irv](bv2325_kw384x_irv.md) · [bv2325_kw384x_star](bv2325_kw384x_star.md) · [bv2326_vtbtpv_irv](bv2326_vtbtpv_irv.md) · [bv2326_vtbtpv_star](bv2326_vtbtpv_star.md) · [bv2327_89ycdc_irv](bv2327_89ycdc_irv.md) · [bv2327_89ycdc_star](bv2327_89ycdc_star.md) · [bv2328_t3md6d_irv](bv2328_t3md6d_irv.md) · [bv2328_t3md6d_star](bv2328_t3md6d_star.md) · [bv2329_mfrmc9_irv](bv2329_mfrmc9_irv.md) · [bv2329_mfrmc9_star](bv2329_mfrmc9_star.md) · [bv2330_dbtr8y_irv](bv2330_dbtr8y_irv.md) · [bv2330_dbtr8y_star](bv2330_dbtr8y_star.md) · [bv2331_qb6m82_star](bv2331_qb6m82_star.md) · [bv2332_g6hjr9_irv](bv2332_g6hjr9_irv.md) · [bv2332_g6hjr9_star](bv2332_g6hjr9_star.md) · [bv2333_9pbccx_irv](bv2333_9pbccx_irv.md) · [bv2333_9pbccx_star](bv2333_9pbccx_star.md) · [bv2334_jrxdwf_irv](bv2334_jrxdwf_irv.md) · [bv2334_jrxdwf_star](bv2334_jrxdwf_star.md) · [bv2335_chx6wp_irv](bv2335_chx6wp_irv.md) · [bv2335_chx6wp_irv_left](bv2335_chx6wp_irv_left.md) · [bv2335_chx6wp_star](bv2335_chx6wp_star.md) · [bv2336_f9gtmw_irv](bv2336_f9gtmw_irv.md) · [bv2336_f9gtmw_irv_seeded](bv2336_f9gtmw_irv_seeded.md) · [bv2336_f9gtmw_star](bv2336_f9gtmw_star.md)
