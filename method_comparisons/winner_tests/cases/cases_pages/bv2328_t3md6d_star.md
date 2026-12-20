---
search:
  exclude: true
---

# BV2328 · STAR Voting · Ten candidates and a majority from column order

*Generated from [`bv2328_t3md6d_star.yaml`](../bv2328_t3md6d_star.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** H

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/t3md6d) · **[results ↗](https://bettervoting.com/t3md6d/results)** (election `t3md6d` · test `BV2328`).

## Scenario

Race 1 of 2 · Election Search · 5 synthetic voters · left to right within ties · seed 42 · trial 37. STAR elects H over G 3–2. RCV-IRV elects A. Only the ranked ballot uses an assumed order for equal scores.
STAR Voting. Winner H.
Live results: https://bettervoting.com/t3md6d/results
Replay: https://masiarek.github.io/election-search/star-irv.html?candidates=10&voters=5&model=left-to-right&trial=37#replay

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
A,B,C,D,E,F,G,H,I,J
5,5,0,5,4,3,5,4,3,3
4,1,4,2,3,0,3,4,0,0
5,4,0,2,2,2,5,3,4,5
1,1,3,0,3,5,2,4,5,2
1,1,2,2,2,0,3,4,5,4
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = H
  Choose-One (Plurality) = A   (differs from STAR)
  RCV-IRV                = A   (differs from STAR)
  RCV-RR                 = G   (differs from STAR)
  Note: 5 of 5 ballots (100%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2328_t3md6d_star_RCV-IRV_tabulated.txt
  RCV-RR round-robin: cases_tabulated/bv2328_t3md6d_star_RCV-RR_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 5 ballots.
A,B,C,D,E,F,G,H,I,J
5,5,0,5,4,3,5,4,3,3
4,1,4,2,3,0,3,4,0,0
5,4,0,2,2,2,5,3,4,5
1,1,3,0,3,5,2,4,5,2
1,1,2,2,2,0,3,4,5,4

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   H             -- 19 -- First place
   G             -- 18 -- Second place
   I             -- 17
   A             -- 16
   E             -- 14
   J             -- 14
   B             -- 12
   D             -- 11
   F             -- 10
   C             --  9
 H and G advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   H             -- 3 -- First place
   G             -- 2
   Equal Support -- 0
 H wins.
   Runoff math:
     5  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           H 3 (60%)  ·  G 2 (40%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 H
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
               |      A     |     B     |     C     |     D     |     E     |     F     |   * G     |   * H     |     I     |     J     |
-----------------------------------------------------------------------------------------------------------------------------------------
           A > |    ---     |2 - 3 - 0  |2 - 1 - 2  |3 - 1 - 1  |3 - 0 - 2  |4 - 0 - 1  |1 - 2 - 2  |2 - 1 - 2  |3 - 0 - 2  |2 - 1 - 2  |
           B > | 0 - 3 - 2  |   ---     |2 - 0 - 3  |2 - 1 - 2  |2 - 0 - 3  |4 - 0 - 1  |0 - 1 - 4  |2 - 0 - 3  |2 - 1 - 2  |2 - 0 - 3  |
           C > | 2 - 1 - 2  |3 - 0 - 2  |   ---     |2 - 1 - 2  |1 - 2 - 2  |2 - 0 - 3  |2 - 0 - 3  |0 - 1 - 4  |1 - 0 - 4  |2 - 0 - 3  |
           D > | 1 - 1 - 3  |2 - 1 - 2  |2 - 1 - 2  |   ---     |1 - 2 - 2  |3 - 1 - 1  |0 - 1 - 4  |1 - 0 - 4  |2 - 0 - 3  |2 - 0 - 3  |
           E > | 2 - 0 - 3  |3 - 0 - 2  |2 - 2 - 1  |2 - 2 - 1  |   ---     |3 - 1 - 1  |1 - 1 - 3  |0 - 1 - 4  |2 - 0 - 3  |3 - 0 - 2  |
           F > | 1 - 0 - 4  |1 - 0 - 4  |3 - 0 - 2  |1 - 1 - 3  |1 - 1 - 3  |   ---     |1 - 0 - 4  |1 - 0 - 4  |0 - 3 - 2  |1 - 2 - 2  |
         * G > | 2 - 2 - 1  |4 - 1 - 0  |3 - 0 - 2  |4 - 1 - 0  |3 - 1 - 1  |4 - 0 - 1  |   ---     |2 - 0 - 3  |3 - 0 - 2  |2 - 2 - 1  |
         * H > | 2 - 1 - 2  |3 - 0 - 2  |4 - 1 - 0  |4 - 0 - 1  |4 - 1 - 0  |4 - 0 - 1  |3 - 0 - 2  |   ---     |2 - 0 - 3  |3 - 1 - 1  |
           I > | 2 - 0 - 3  |2 - 1 - 2  |4 - 0 - 1  |3 - 0 - 2  |3 - 0 - 2  |2 - 3 - 0  |2 - 0 - 3  |3 - 0 - 2  |   ---     |2 - 2 - 1  |
           J > | 2 - 1 - 2  |3 - 0 - 2  |3 - 0 - 2  |3 - 0 - 2  |2 - 0 - 3  |2 - 2 - 1  |1 - 2 - 2  |1 - 1 - 3  |1 - 2 - 2  |   ---     |

[Condorcet Winner]
  No Condorcet winner (majority cycle: B > F > C > B)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
A          2  1  0  0  2  0  |    16   3.2
B          1  1  0  0  3  0  |    12   2.4
C          0  1  1  1  0  2  |     9   1.8
D          1  0  0  3  0  1  |    11   2.2
E          0  1  2  2  0  0  |    14   2.8
F          1  0  1  1  0  2  |    10   2.0
G          2  0  2  1  0  0  |    18   3.6
H          0  4  1  0  0  0  |    19   3.8
I          2  1  1  0  0  1  |    17   3.4
J          1  1  1  1  0  1  |    14   2.8
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2328_t3md6d_star_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/winner_tests/cases/bv2328_t3md6d_star.yaml
```

## See also

- [Methods disagree on this election](../../../divergence_review/cases/CYCLE_OR_THREE_WAY/bv2328_t3md6d_star.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2318_jkq3r2_irv](bv2318_jkq3r2_irv.md) · [bv2318_jkq3r2_star](bv2318_jkq3r2_star.md) · [bv2319_hmb9bj_irv](bv2319_hmb9bj_irv.md) · [bv2319_hmb9bj_star](bv2319_hmb9bj_star.md) · [bv2320_y8mtpb_irv](bv2320_y8mtpb_irv.md) · [bv2320_y8mtpb_star](bv2320_y8mtpb_star.md) · [bv2321_8w38g2_irv](bv2321_8w38g2_irv.md) · [bv2321_8w38g2_star](bv2321_8w38g2_star.md) · [bv2322_qgbbk3_irv](bv2322_qgbbk3_irv.md) · [bv2322_qgbbk3_irv_left](bv2322_qgbbk3_irv_left.md) · [bv2322_qgbbk3_star](bv2322_qgbbk3_star.md) · [bv2323_txd83f_irv](bv2323_txd83f_irv.md) · [bv2323_txd83f_irv_left](bv2323_txd83f_irv_left.md) · [bv2323_txd83f_star](bv2323_txd83f_star.md) · [bv2324_vbdjwp_irv](bv2324_vbdjwp_irv.md) · [bv2324_vbdjwp_irv_left](bv2324_vbdjwp_irv_left.md) · [bv2324_vbdjwp_star](bv2324_vbdjwp_star.md) · [bv2325_kw384x_irv](bv2325_kw384x_irv.md) · [bv2325_kw384x_star](bv2325_kw384x_star.md) · [bv2326_vtbtpv_irv](bv2326_vtbtpv_irv.md) · [bv2326_vtbtpv_star](bv2326_vtbtpv_star.md) · [bv2327_89ycdc_irv](bv2327_89ycdc_irv.md) · [bv2327_89ycdc_star](bv2327_89ycdc_star.md) · [bv2328_t3md6d_irv](bv2328_t3md6d_irv.md) · [bv2329_mfrmc9_irv](bv2329_mfrmc9_irv.md) · [bv2329_mfrmc9_star](bv2329_mfrmc9_star.md) · [bv2330_dbtr8y_irv](bv2330_dbtr8y_irv.md) · [bv2330_dbtr8y_star](bv2330_dbtr8y_star.md) · [bv2331_qb6m82_irv](bv2331_qb6m82_irv.md) · [bv2331_qb6m82_star](bv2331_qb6m82_star.md) · [bv2332_g6hjr9_irv](bv2332_g6hjr9_irv.md) · [bv2332_g6hjr9_star](bv2332_g6hjr9_star.md) · [bv2333_9pbccx_irv](bv2333_9pbccx_irv.md) · [bv2333_9pbccx_star](bv2333_9pbccx_star.md) · [bv2334_jrxdwf_irv](bv2334_jrxdwf_irv.md) · [bv2334_jrxdwf_star](bv2334_jrxdwf_star.md) · [bv2335_chx6wp_irv](bv2335_chx6wp_irv.md) · [bv2335_chx6wp_irv_left](bv2335_chx6wp_irv_left.md) · [bv2335_chx6wp_star](bv2335_chx6wp_star.md) · [bv2336_f9gtmw_irv](bv2336_f9gtmw_irv.md) · [bv2336_f9gtmw_irv_seeded](bv2336_f9gtmw_irv_seeded.md) · [bv2336_f9gtmw_star](bv2336_f9gtmw_star.md)
