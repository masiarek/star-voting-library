---
search:
  exclude: true
---

# BV2336 · STAR Voting · Nine candidates — A or F depending on the order within ties

*Generated from [`bv2336_f9gtmw_star.yaml`](../bv2336_f9gtmw_star.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** F

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/f9gtmw) · **[results ↗](https://bettervoting.com/f9gtmw/results)** (election `f9gtmw` · test `BV2336`).

## Scenario

Race 1 of 3 · Election Search · 5 synthetic voters · left to right within ties · seed 42 · trial 1695. STAR elects F over A 2–1 with 2 equal. RCV-IRV elects A. Only the ranked ballot uses an assumed order for equal scores. With seeded ordering, RCV-IRV elects F.
STAR Voting. Winner F.
Live results: https://bettervoting.com/f9gtmw/results
Replay: https://masiarek.github.io/election-search/star-irv.html?candidates=9&voters=5&model=left-to-right&trial=1695#replay

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
A,B,C,D,E,F,G,H,I
5,2,0,1,3,5,3,0,4
5,3,5,2,4,0,4,2,0
2,4,2,1,4,5,3,3,2
5,3,4,5,1,5,1,2,5
0,4,1,0,0,2,3,3,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = F
  Choose-One (Plurality) = A   (differs from STAR)
  RCV-IRV                = A   (differs from STAR)
  Approval               = B   (differs from STAR)
  Note: 5 of 5 ballots (100%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2336_f9gtmw_star_RCV-IRV_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 5 ballots.
A,B,C,D,E,F,G,H,I
5,2,0,1,3,5,3,0,4
5,3,5,2,4,0,4,2,0
2,4,2,1,4,5,3,3,2
5,3,4,5,1,5,1,2,5
0,4,1,0,0,2,3,3,0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   A             -- 17 -- First place
   F             -- 17 -- Second place
   B             -- 16
   G             -- 14
   C             -- 12
   E             -- 12
   I             -- 11
   H             -- 10
   D             --  9
 A and F advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   F             -- 2 -- First place
   A             -- 1
   Equal Support -- 2
 F wins.
   Runoff math:
     5  ballots cast
   − 2  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           F 2 (67%)  ·  A 1 (33%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 F
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
               |    * A     |     B     |     C     |     D     |     E     |   * F     |     G     |     H     |     I     |
-----------------------------------------------------------------------------------------------------------------------------
         * A > |    ---     |3 - 0 - 2  |2 - 2 - 1  |3 - 2 - 0  |3 - 1 - 1  |1 - 2 - 2  |3 - 0 - 2  |3 - 0 - 2  |2 - 3 - 0  |
           B > | 2 - 0 - 3  |   ---     |3 - 0 - 2  |4 - 0 - 1  |2 - 1 - 2  |2 - 0 - 3  |3 - 0 - 2  |5 - 0 - 0  |3 - 0 - 2  |
           C > | 1 - 2 - 2  |2 - 0 - 3  |   ---     |3 - 0 - 2  |3 - 0 - 2  |1 - 0 - 4  |2 - 0 - 3  |2 - 1 - 2  |2 - 1 - 2  |
           D > | 0 - 2 - 3  |1 - 0 - 4  |2 - 0 - 3  |   ---     |1 - 1 - 3  |1 - 1 - 3  |1 - 0 - 4  |2 - 1 - 2  |1 - 2 - 2  |
           E > | 1 - 1 - 3  |2 - 1 - 2  |2 - 0 - 3  |3 - 1 - 1  |   ---     |1 - 0 - 4  |1 - 3 - 1  |3 - 0 - 2  |2 - 1 - 2  |
         * F > | 2 - 2 - 1  |3 - 0 - 2  |4 - 0 - 1  |3 - 1 - 1  |4 - 0 - 1  |   ---     |3 - 0 - 2  |3 - 0 - 2  |3 - 2 - 0  |
           G > | 2 - 0 - 3  |2 - 0 - 3  |3 - 0 - 2  |4 - 0 - 1  |1 - 3 - 1  |2 - 0 - 3  |   ---     |2 - 2 - 1  |3 - 0 - 2  |
           H > | 2 - 0 - 3  |0 - 0 - 5  |2 - 1 - 2  |2 - 1 - 2  |2 - 0 - 3  |2 - 0 - 3  |1 - 2 - 2  |   ---     |3 - 0 - 2  |
           I > | 0 - 3 - 2  |2 - 0 - 3  |2 - 1 - 2  |2 - 2 - 1  |2 - 1 - 2  |0 - 2 - 3  |2 - 0 - 3  |2 - 0 - 3  |   ---     |

[Condorcet Winner]
  Condorcet Winner: F — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; weak Condorcet loser: D (never wins a matchup)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
A          3  0  0  1  0  1  |    17   3.4
B          0  2  2  1  0  0  |    16   3.2
C          1  1  0  1  1  1  |    12   2.4
D          1  0  0  1  2  1  |     9   1.8
E          0  2  1  0  1  1  |    12   2.4
F          3  0  0  1  0  1  |    17   3.4
G          0  1  3  0  1  0  |    14   2.8
H          0  0  2  2  0  1  |    10   2.0
I          1  1  0  1  0  2  |    11   2.2
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2336_f9gtmw_star_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/winner_tests/cases/bv2336_f9gtmw_star.yaml
```

## See also

- [Methods disagree on this election](../../../divergence_review/cases/IRV_DIFFERS_ARTIFACT/bv2336_f9gtmw_star.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2318_jkq3r2_irv](bv2318_jkq3r2_irv.md) · [bv2318_jkq3r2_star](bv2318_jkq3r2_star.md) · [bv2319_hmb9bj_irv](bv2319_hmb9bj_irv.md) · [bv2319_hmb9bj_star](bv2319_hmb9bj_star.md) · [bv2320_y8mtpb_irv](bv2320_y8mtpb_irv.md) · [bv2320_y8mtpb_star](bv2320_y8mtpb_star.md) · [bv2321_8w38g2_irv](bv2321_8w38g2_irv.md) · [bv2321_8w38g2_star](bv2321_8w38g2_star.md) · [bv2322_qgbbk3_irv](bv2322_qgbbk3_irv.md) · [bv2322_qgbbk3_irv_left](bv2322_qgbbk3_irv_left.md) · [bv2322_qgbbk3_star](bv2322_qgbbk3_star.md) · [bv2323_txd83f_irv](bv2323_txd83f_irv.md) · [bv2323_txd83f_irv_left](bv2323_txd83f_irv_left.md) · [bv2323_txd83f_star](bv2323_txd83f_star.md) · [bv2324_vbdjwp_irv](bv2324_vbdjwp_irv.md) · [bv2324_vbdjwp_irv_left](bv2324_vbdjwp_irv_left.md) · [bv2324_vbdjwp_star](bv2324_vbdjwp_star.md) · [bv2325_kw384x_irv](bv2325_kw384x_irv.md) · [bv2325_kw384x_star](bv2325_kw384x_star.md) · [bv2326_vtbtpv_irv](bv2326_vtbtpv_irv.md) · [bv2326_vtbtpv_star](bv2326_vtbtpv_star.md) · [bv2327_89ycdc_irv](bv2327_89ycdc_irv.md) · [bv2327_89ycdc_star](bv2327_89ycdc_star.md) · [bv2328_t3md6d_irv](bv2328_t3md6d_irv.md) · [bv2328_t3md6d_star](bv2328_t3md6d_star.md) · [bv2329_mfrmc9_irv](bv2329_mfrmc9_irv.md) · [bv2329_mfrmc9_star](bv2329_mfrmc9_star.md) · [bv2330_dbtr8y_irv](bv2330_dbtr8y_irv.md) · [bv2330_dbtr8y_star](bv2330_dbtr8y_star.md) · [bv2331_qb6m82_irv](bv2331_qb6m82_irv.md) · [bv2331_qb6m82_star](bv2331_qb6m82_star.md) · [bv2332_g6hjr9_irv](bv2332_g6hjr9_irv.md) · [bv2332_g6hjr9_star](bv2332_g6hjr9_star.md) · [bv2333_9pbccx_irv](bv2333_9pbccx_irv.md) · [bv2333_9pbccx_star](bv2333_9pbccx_star.md) · [bv2334_jrxdwf_irv](bv2334_jrxdwf_irv.md) · [bv2334_jrxdwf_star](bv2334_jrxdwf_star.md) · [bv2335_chx6wp_irv](bv2335_chx6wp_irv.md) · [bv2335_chx6wp_irv_left](bv2335_chx6wp_irv_left.md) · [bv2335_chx6wp_star](bv2335_chx6wp_star.md) · [bv2336_f9gtmw_irv](bv2336_f9gtmw_irv.md) · [bv2336_f9gtmw_irv_seeded](bv2336_f9gtmw_irv_seeded.md)
