---
search:
  exclude: true
---

# BV2333 · STAR Voting · Six candidates — B beats every rival and leaves first in RCV-IRV

*Generated from [`bv2333_9pbccx_star.yaml`](../bv2333_9pbccx_star.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** B

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/9pbccx) · **[results ↗](https://bettervoting.com/9pbccx/results)** (election `9pbccx` · test `BV2333`).

## Scenario

Race 1 of 2 · Election Search · 17 synthetic voters · distinct scores · seed 42 · trial 1517. STAR elects B over F 9–8. RCV-IRV elects F.
STAR Voting. Winner B.
Live results: https://bettervoting.com/9pbccx/results
Replay: https://masiarek.github.io/election-search/star-irv.html?candidates=6&voters=17&trial=1517#replay

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
A,B,C,D,E,F
5,3,1,2,4,0
1,3,2,4,0,5
3,2,5,1,0,4
2,4,0,3,5,1
1,5,4,0,2,3
0,4,2,3,1,5
4,3,0,5,1,2
0,3,4,5,1,2
0,1,2,4,3,5
1,0,2,4,3,5
2,3,0,1,5,4
5,3,4,2,0,1
5,3,2,1,0,4
1,4,5,3,2,0
2,1,4,3,0,5
5,3,0,2,4,1
2,4,3,0,5,1
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = B
  Choose-One (Plurality) = F   (differs from STAR)
  RCV-IRV                = F   (differs from STAR)
  Note: no ballots had tied scores, so RCV-IRV vs STAR here is a genuine
        method difference, not a tie-breaking artifact.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2333_9pbccx_star_RCV-IRV_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 17 ballots.
A,B,C,D,E,F
5,3,1,2,4,0
1,3,2,4,0,5
3,2,5,1,0,4
2,4,0,3,5,1
1,5,4,0,2,3
0,4,2,3,1,5
4,3,0,5,1,2
0,3,4,5,1,2
0,1,2,4,3,5
1,0,2,4,3,5
2,3,0,1,5,4
5,3,4,2,0,1
5,3,2,1,0,4
1,4,5,3,2,0
2,1,4,3,0,5
5,3,0,2,4,1
2,4,3,0,5,1

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   B             -- 49 -- First place
   F             -- 48 -- Second place
   D             -- 43
   C             -- 40
   A             -- 39
   E             -- 36
 B and F advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   B             -- 9 -- First place
   F             -- 8
   Equal Support -- 0
 B wins.
   Runoff math:
     17  ballots cast
   −  0  Equal Support (no preference between the two finalists)
     ──
     17  voters with a preference  (majority = 9)
           B 9 (53%)  ·  F 8 (47%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 B
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                 |       A      |    * B      |      C      |      D      |      E      |    * F      |
-------------------------------------------------------------------------------------------------------
             A > |     ---      | 8 -  0 -  9 | 7 -  0 - 10 | 8 -  0 -  9 | 8 -  0 -  9 | 8 -  0 -  9 |
           * B > |  9 -  0 -  8 |    ---      |10 -  0 -  7 |11 -  0 -  6 |10 -  0 -  7 | 9 -  0 -  8 |
             C > | 10 -  0 -  7 | 7 -  0 - 10 |    ---      | 7 -  0 - 10 | 9 -  0 -  8 | 7 -  0 - 10 |
             D > |  9 -  0 -  8 | 6 -  0 - 11 |10 -  0 -  7 |    ---      |11 -  0 -  6 | 7 -  0 - 10 |
             E > |  9 -  0 -  8 | 7 -  0 - 10 | 8 -  0 -  9 | 6 -  0 - 11 |    ---      | 6 -  0 - 11 |
           * F > |  9 -  0 -  8 | 8 -  0 -  9 |10 -  0 -  7 |10 -  0 -  7 |11 -  0 -  6 |    ---      |

[Condorcet Winner]
  Condorcet Winner: B — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: A — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
A          4  1  1  4  4  3  |    39   2.3
B          1  4  8  1  2  1  |    49   2.9
C          2  4  1  5  1  4  |    40   2.4
D          2  3  4  3  3  2  |    43   2.5
E          3  2  2  2  3  5  |    36   2.1
F          5  3  1  2  4  2  |    48   2.8
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2333_9pbccx_star_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/winner_tests/cases/bv2333_9pbccx_star.yaml
```

## See also

- [Methods disagree on this election](../../../divergence_review/cases/IRV_OUTLIER_RR_WITH_STAR/bv2333_9pbccx_star.md) — its entry in the divergence review ledger
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2318_jkq3r2_irv](bv2318_jkq3r2_irv.md) · [bv2318_jkq3r2_star](bv2318_jkq3r2_star.md) · [bv2319_hmb9bj_irv](bv2319_hmb9bj_irv.md) · [bv2319_hmb9bj_star](bv2319_hmb9bj_star.md) · [bv2320_y8mtpb_irv](bv2320_y8mtpb_irv.md) · [bv2320_y8mtpb_star](bv2320_y8mtpb_star.md) · [bv2321_8w38g2_irv](bv2321_8w38g2_irv.md) · [bv2321_8w38g2_star](bv2321_8w38g2_star.md) · [bv2322_qgbbk3_irv](bv2322_qgbbk3_irv.md) · [bv2322_qgbbk3_irv_left](bv2322_qgbbk3_irv_left.md) · [bv2322_qgbbk3_star](bv2322_qgbbk3_star.md) · [bv2323_txd83f_irv](bv2323_txd83f_irv.md) · [bv2323_txd83f_irv_left](bv2323_txd83f_irv_left.md) · [bv2323_txd83f_star](bv2323_txd83f_star.md) · [bv2324_vbdjwp_irv](bv2324_vbdjwp_irv.md) · [bv2324_vbdjwp_irv_left](bv2324_vbdjwp_irv_left.md) · [bv2324_vbdjwp_star](bv2324_vbdjwp_star.md) · [bv2325_kw384x_irv](bv2325_kw384x_irv.md) · [bv2325_kw384x_star](bv2325_kw384x_star.md) · [bv2326_vtbtpv_irv](bv2326_vtbtpv_irv.md) · [bv2326_vtbtpv_star](bv2326_vtbtpv_star.md) · [bv2327_89ycdc_irv](bv2327_89ycdc_irv.md) · [bv2327_89ycdc_star](bv2327_89ycdc_star.md) · [bv2328_t3md6d_irv](bv2328_t3md6d_irv.md) · [bv2328_t3md6d_star](bv2328_t3md6d_star.md) · [bv2329_mfrmc9_irv](bv2329_mfrmc9_irv.md) · [bv2329_mfrmc9_star](bv2329_mfrmc9_star.md) · [bv2330_dbtr8y_irv](bv2330_dbtr8y_irv.md) · [bv2330_dbtr8y_star](bv2330_dbtr8y_star.md) · [bv2331_qb6m82_irv](bv2331_qb6m82_irv.md) · [bv2331_qb6m82_star](bv2331_qb6m82_star.md) · [bv2332_g6hjr9_irv](bv2332_g6hjr9_irv.md) · [bv2332_g6hjr9_star](bv2332_g6hjr9_star.md) · [bv2333_9pbccx_irv](bv2333_9pbccx_irv.md) · [bv2334_jrxdwf_irv](bv2334_jrxdwf_irv.md) · [bv2334_jrxdwf_star](bv2334_jrxdwf_star.md) · [bv2335_chx6wp_irv](bv2335_chx6wp_irv.md) · [bv2335_chx6wp_irv_left](bv2335_chx6wp_irv_left.md) · [bv2335_chx6wp_star](bv2335_chx6wp_star.md) · [bv2336_f9gtmw_irv](bv2336_f9gtmw_irv.md) · [bv2336_f9gtmw_irv_seeded](bv2336_f9gtmw_irv_seeded.md) · [bv2336_f9gtmw_star](bv2336_f9gtmw_star.md)
