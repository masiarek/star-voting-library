---
search:
  exclude: true
---

# BV2335 · STAR Voting · Eight candidates — B or H depending on the order within ties

*Generated from [`bv2335_chx6wp_star.yaml`](../bv2335_chx6wp_star.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** B

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/chx6wp) · **[results ↗](https://bettervoting.com/chx6wp/results)** (election `chx6wp` · test `BV2335`).

## Scenario

Race 1 of 3 · Election Search · 5 synthetic voters · seeded order within ties · seed 42 · trial 1372. STAR elects B over F 3–1 with 1 equal. RCV-IRV elects H. Only the ranked ballot uses an assumed order for equal scores. With left-to-right ordering, RCV-IRV elects B.
STAR Voting. Winner B.
Live results: https://bettervoting.com/chx6wp/results
Replay: https://masiarek.github.io/election-search/star-irv.html?candidates=8&voters=5&model=seeded-stars&trial=1372#replay

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
A,B,C,D,E,F,G,H
2,5,5,4,2,2,2,5
1,4,0,2,1,3,2,4
0,5,1,3,5,4,2,5
1,2,2,2,3,5,0,0
2,4,4,1,1,4,3,3
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 5 ballots.
A,B,C,D,E,F,G,H
2,5,5,4,2,2,2,5
1,4,0,2,1,3,2,4
0,5,1,3,5,4,2,5
1,2,2,2,3,5,0,0
2,4,4,1,1,4,3,3

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   B             -- 20 -- First place
   F             -- 18 -- Second place
   H             -- 17
   C             -- 12
   D             -- 12
   E             -- 12
   G             --  9
   A             --  6
 B and F advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   B             -- 3 -- First place
   F             -- 1
   Equal Support -- 1
 B wins.
   Runoff math:
     5  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     4  voters with a preference  (majority = 3)
           B 3 (75%)  ·  F 1 (25%)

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
               |      A     |   * B     |     C     |     D     |     E     |   * F     |     G     |     H     |
-----------------------------------------------------------------------------------------------------------------
           A > |    ---     |0 - 0 - 5  |1 - 0 - 4  |1 - 0 - 4  |1 - 2 - 2  |0 - 1 - 4  |1 - 1 - 3  |1 - 0 - 4  |
         * B > | 5 - 0 - 0  |   ---     |2 - 3 - 0  |4 - 1 - 0  |3 - 1 - 1  |3 - 1 - 1  |5 - 0 - 0  |2 - 3 - 0  |
           C > | 4 - 0 - 1  |0 - 3 - 2  |   ---     |2 - 1 - 2  |2 - 0 - 3  |1 - 1 - 3  |3 - 0 - 2  |2 - 1 - 2  |
           D > | 4 - 0 - 1  |0 - 1 - 4  |2 - 1 - 2  |   ---     |2 - 1 - 2  |1 - 0 - 4  |3 - 1 - 1  |1 - 0 - 4  |
           E > | 2 - 2 - 1  |1 - 1 - 3  |3 - 0 - 2  |2 - 1 - 2  |   ---     |1 - 1 - 3  |2 - 1 - 2  |1 - 1 - 3  |
         * F > | 4 - 1 - 0  |1 - 1 - 3  |3 - 1 - 1  |4 - 0 - 1  |3 - 1 - 1  |   ---     |4 - 1 - 0  |2 - 0 - 3  |
           G > | 3 - 1 - 1  |0 - 0 - 5  |2 - 0 - 3  |1 - 1 - 3  |2 - 1 - 2  |0 - 1 - 4  |   ---     |0 - 2 - 3  |
           H > | 4 - 0 - 1  |0 - 3 - 2  |2 - 1 - 2  |4 - 0 - 1  |3 - 1 - 1  |3 - 0 - 2  |3 - 2 - 0  |   ---     |

[Condorcet Winner]
  Condorcet Winner: B — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: A — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
A          0  0  0  2  2  1  |     6   1.2
B          2  2  0  1  0  0  |    20   4.0
C          1  1  0  1  1  1  |    12   2.4
D          0  1  1  2  1  0  |    12   2.4
E          1  0  1  1  2  0  |    12   2.4
F          1  2  1  1  0  0  |    18   3.6
G          0  0  1  3  0  1  |     9   1.8
H          2  1  1  0  0  1  |    17   3.4
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2335_chx6wp_star_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/winner_tests/cases/bv2335_chx6wp_star.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2318_jkq3r2_irv](bv2318_jkq3r2_irv.md) · [bv2318_jkq3r2_star](bv2318_jkq3r2_star.md) · [bv2319_hmb9bj_irv](bv2319_hmb9bj_irv.md) · [bv2319_hmb9bj_star](bv2319_hmb9bj_star.md) · [bv2320_y8mtpb_irv](bv2320_y8mtpb_irv.md) · [bv2320_y8mtpb_star](bv2320_y8mtpb_star.md) · [bv2321_8w38g2_irv](bv2321_8w38g2_irv.md) · [bv2321_8w38g2_star](bv2321_8w38g2_star.md) · [bv2322_qgbbk3_irv](bv2322_qgbbk3_irv.md) · [bv2322_qgbbk3_irv_left](bv2322_qgbbk3_irv_left.md) · [bv2322_qgbbk3_star](bv2322_qgbbk3_star.md) · [bv2323_txd83f_irv](bv2323_txd83f_irv.md) · [bv2323_txd83f_irv_left](bv2323_txd83f_irv_left.md) · [bv2323_txd83f_star](bv2323_txd83f_star.md) · [bv2324_vbdjwp_irv](bv2324_vbdjwp_irv.md) · [bv2324_vbdjwp_irv_left](bv2324_vbdjwp_irv_left.md) · [bv2324_vbdjwp_star](bv2324_vbdjwp_star.md) · [bv2325_kw384x_irv](bv2325_kw384x_irv.md) · [bv2325_kw384x_star](bv2325_kw384x_star.md) · [bv2326_vtbtpv_irv](bv2326_vtbtpv_irv.md) · [bv2326_vtbtpv_star](bv2326_vtbtpv_star.md) · [bv2327_89ycdc_irv](bv2327_89ycdc_irv.md) · [bv2327_89ycdc_star](bv2327_89ycdc_star.md) · [bv2328_t3md6d_irv](bv2328_t3md6d_irv.md) · [bv2328_t3md6d_star](bv2328_t3md6d_star.md) · [bv2329_mfrmc9_irv](bv2329_mfrmc9_irv.md) · [bv2329_mfrmc9_star](bv2329_mfrmc9_star.md) · [bv2330_dbtr8y_irv](bv2330_dbtr8y_irv.md) · [bv2330_dbtr8y_star](bv2330_dbtr8y_star.md) · [bv2331_qb6m82_irv](bv2331_qb6m82_irv.md) · [bv2331_qb6m82_star](bv2331_qb6m82_star.md) · [bv2332_g6hjr9_irv](bv2332_g6hjr9_irv.md) · [bv2332_g6hjr9_star](bv2332_g6hjr9_star.md) · [bv2333_9pbccx_irv](bv2333_9pbccx_irv.md) · [bv2333_9pbccx_star](bv2333_9pbccx_star.md) · [bv2334_jrxdwf_irv](bv2334_jrxdwf_irv.md) · [bv2334_jrxdwf_star](bv2334_jrxdwf_star.md) · [bv2335_chx6wp_irv](bv2335_chx6wp_irv.md) · [bv2335_chx6wp_irv_left](bv2335_chx6wp_irv_left.md) · [bv2336_f9gtmw_irv](bv2336_f9gtmw_irv.md) · [bv2336_f9gtmw_irv_seeded](bv2336_f9gtmw_irv_seeded.md) · [bv2336_f9gtmw_star](bv2336_f9gtmw_star.md)
