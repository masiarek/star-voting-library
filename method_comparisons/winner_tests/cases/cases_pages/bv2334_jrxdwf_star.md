---
search:
  exclude: true
---

# BV2334 · STAR Voting · Five candidates — D overturns a three-star lead

*Generated from [`bv2334_jrxdwf_star.yaml`](../bv2334_jrxdwf_star.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** D

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/jrxdwf) · **[results ↗](https://bettervoting.com/jrxdwf/results)** (election `jrxdwf` · test `BV2334`).

## Scenario

Race 1 of 2 · Election Search · 11 synthetic voters · distinct scores · seed 42 · trial 11. STAR elects D over C 6–5. RCV-IRV elects C.
STAR Voting. Winner D.
Live results: https://bettervoting.com/jrxdwf/results
Replay: https://masiarek.github.io/election-search/star-irv.html?candidates=5&voters=11&trial=11#replay

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
A,B,C,D,E
2,0,3,4,5
1,5,0,2,3
4,2,5,1,0
2,1,3,5,4
4,2,5,1,3
0,1,2,4,5
0,1,3,4,2
4,0,5,3,2
4,2,5,3,0
1,0,4,3,5
3,1,2,4,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = D
  Choose-One (Plurality) = C   (differs from STAR)
  RCV-IRV                = C   (differs from STAR)
  Approval               = C   (differs from STAR)
  Note: no ballots had tied scores, so RCV-IRV vs STAR here is a genuine
        method difference, not a tie-breaking artifact.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2334_jrxdwf_star_RCV-IRV_tabulated.txt

[Runoff Reversal]
 - Score Round Winner(s) = (C)
 - Runoff Round Winner   = (D)
  Candidate C earned the highest total score, but
  Candidate D won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 11 ballots.
A,B,C,D,E
2,0,3,4,5
1,5,0,2,3
4,2,5,1,0
2,1,3,5,4
4,2,5,1,3
0,1,2,4,5
0,1,3,4,2
4,0,5,3,2
4,2,5,3,0
1,0,4,3,5
3,1,2,4,0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   C             -- 37 -- First place
   D             -- 34 -- Second place
   E             -- 29
   A             -- 25
   B             -- 15
 C and D advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   D             -- 6 -- First place
   C             -- 5
   Equal Support -- 0
 D wins.
   Runoff math:
     11  ballots cast
   −  0  Equal Support (no preference between the two finalists)
     ──
     11  voters with a preference  (majority = 6)
           D 6 (55%)  ·  C 5 (45%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 D
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                 |       A      |      B      |    * C      |    * D      |      E      |
-----------------------------------------------------------------------------------------
             A > |     ---      | 8 -  0 -  3 | 2 -  0 -  9 | 4 -  0 -  7 | 5 -  0 -  6 |
             B > |  3 -  0 -  8 |    ---      | 1 -  0 - 10 | 3 -  0 -  8 | 4 -  0 -  7 |
           * C > |  9 -  0 -  2 |10 -  0 -  1 |    ---      | 5 -  0 -  6 | 6 -  0 -  5 |
           * D > |  7 -  0 -  4 | 8 -  0 -  3 | 6 -  0 -  5 |    ---      | 6 -  0 -  5 |
             E > |  6 -  0 -  5 | 7 -  0 -  4 | 5 -  0 -  6 | 5 -  0 -  6 |    ---      |

[Condorcet Winner]
  Condorcet Winner: D — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: B — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
A          0  4  1  2  2  2  |    25   2.3
B          1  0  0  3  4  3  |    15   1.4
C          4  1  3  2  0  1  |    37   3.4
D          1  4  3  1  2  0  |    34   3.1
E          3  1  2  2  0  3  |    29   2.6
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2334_jrxdwf_star_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/winner_tests/cases/bv2334_jrxdwf_star.yaml
```

## See also

- [Methods disagree on this election](../../../divergence_review/cases/IRV_OUTLIER_RR_WITH_STAR/bv2334_jrxdwf_star.md) — its entry in the divergence review ledger
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2318_jkq3r2_irv](bv2318_jkq3r2_irv.md) · [bv2318_jkq3r2_star](bv2318_jkq3r2_star.md) · [bv2319_hmb9bj_irv](bv2319_hmb9bj_irv.md) · [bv2319_hmb9bj_star](bv2319_hmb9bj_star.md) · [bv2320_y8mtpb_irv](bv2320_y8mtpb_irv.md) · [bv2320_y8mtpb_star](bv2320_y8mtpb_star.md) · [bv2321_8w38g2_irv](bv2321_8w38g2_irv.md) · [bv2321_8w38g2_star](bv2321_8w38g2_star.md) · [bv2322_qgbbk3_irv](bv2322_qgbbk3_irv.md) · [bv2322_qgbbk3_irv_left](bv2322_qgbbk3_irv_left.md) · [bv2322_qgbbk3_star](bv2322_qgbbk3_star.md) · [bv2323_txd83f_irv](bv2323_txd83f_irv.md) · [bv2323_txd83f_irv_left](bv2323_txd83f_irv_left.md) · [bv2323_txd83f_star](bv2323_txd83f_star.md) · [bv2324_vbdjwp_irv](bv2324_vbdjwp_irv.md) · [bv2324_vbdjwp_irv_left](bv2324_vbdjwp_irv_left.md) · [bv2324_vbdjwp_star](bv2324_vbdjwp_star.md) · [bv2325_kw384x_irv](bv2325_kw384x_irv.md) · [bv2325_kw384x_star](bv2325_kw384x_star.md) · [bv2326_vtbtpv_irv](bv2326_vtbtpv_irv.md) · [bv2326_vtbtpv_star](bv2326_vtbtpv_star.md) · [bv2327_89ycdc_irv](bv2327_89ycdc_irv.md) · [bv2327_89ycdc_star](bv2327_89ycdc_star.md) · [bv2328_t3md6d_irv](bv2328_t3md6d_irv.md) · [bv2328_t3md6d_star](bv2328_t3md6d_star.md) · [bv2329_mfrmc9_irv](bv2329_mfrmc9_irv.md) · [bv2329_mfrmc9_star](bv2329_mfrmc9_star.md) · [bv2330_dbtr8y_irv](bv2330_dbtr8y_irv.md) · [bv2330_dbtr8y_star](bv2330_dbtr8y_star.md) · [bv2331_qb6m82_irv](bv2331_qb6m82_irv.md) · [bv2331_qb6m82_star](bv2331_qb6m82_star.md) · [bv2332_g6hjr9_irv](bv2332_g6hjr9_irv.md) · [bv2332_g6hjr9_star](bv2332_g6hjr9_star.md) · [bv2333_9pbccx_irv](bv2333_9pbccx_irv.md) · [bv2333_9pbccx_star](bv2333_9pbccx_star.md) · [bv2334_jrxdwf_irv](bv2334_jrxdwf_irv.md) · [bv2335_chx6wp_irv](bv2335_chx6wp_irv.md) · [bv2335_chx6wp_irv_left](bv2335_chx6wp_irv_left.md) · [bv2335_chx6wp_star](bv2335_chx6wp_star.md) · [bv2336_f9gtmw_irv](bv2336_f9gtmw_irv.md) · [bv2336_f9gtmw_irv_seeded](bv2336_f9gtmw_irv_seeded.md) · [bv2336_f9gtmw_star](bv2336_f9gtmw_star.md)
