---
search:
  exclude: true
---

# STAR — Aster 5 and Bluebell 5

*Generated from [`bv2339_6q238g_aster_five.yaml`](../bv2339_6q238g_aster_five.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Clover

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/6q238g) · **[results ↗](https://bettervoting.com/6q238g/results)** (election `6q238g` · test `BV2339`).

## Scenario

A voter prefers Aster to Bluebell to Clover. Giving both favorites five stars leaves Bluebell one star short of the runoff. The other 56 voters give Aster 65, Bluebell 64 and Clover 72.
https://masiarek.github.io/star-voting-library/07_Concepts/topics/favorite_betrayal_and_later_no_harm.html
Live results for race 1 of BV2339 at https://bettervoting.com/6q238g/results

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Aster,Bluebell,Clover
4,5,0
4,5,0
4,5,0
4,5,0
4,5,0
5,5,0
5,5,0
5,5,0
5,0,0
5,0,0
5,0,0
5,0,0
5,0,0
5,0,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,1,0
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
0,0,4
5,5,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Clover
  Choose-One (Plurality) = Bluebell   (differs from STAR)
  RCV-IRV                = Bluebell   (differs from STAR)
  RCV-RR (Condorcet)     = Bluebell   (differs from STAR)
  Note: 4 of 57 ballots (7%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Note: Ranked Robin (RCV-RR) sides with RCV-IRV, so STAR is the outlier
        here — STAR need not elect the Condorcet candidate.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2339_6q238g_aster_five_RCV-IRV_tabulated.txt
  RCV-RR round-robin: cases_tabulated/bv2339_6q238g_aster_five_RCV-RR_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 57 ballots.
Count × Aster,Bluebell,Clover
   24 ×     0,       1,     0
   18 ×     0,       0,     4
    6 ×     5,       0,     0
    5 ×     4,       5,     0
    4 ×     5,       5,     0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Clover        -- 72 -- First place
   Aster         -- 70 -- Second place
   Bluebell      -- 69
 Clover and Aster advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Clover        -- 18 -- First place
   Aster         -- 15
   Equal Support -- 24
 Clover wins.
   Runoff math:
     57  ballots cast
   − 24  Equal Support (no preference between the two finalists)
     ──
     33  voters with a preference  (majority = 17)
           Clover 18 (55%)  ·  Aster 15 (45%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Clover
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                 |   * Aster    |   Bluebell  |  * Clover   |
-------------------------------------------------------------
       * Aster > |     ---      | 6 - 22 - 29 |15 - 24 - 18 |
      Bluebell > | 29 - 22 -  6 |    ---      |33 -  6 - 18 |
      * Clover > | 18 - 24 - 15 |18 -  6 - 33 |    ---      |

[Condorcet Winner]
  Condorcet Winner: Bluebell — STAR elected Clover instead (Bluebell was eliminated in the scoring round)

[Condorcet Loser]
  Condorcet Loser: Aster — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                   Score
Candidate   5   4   3   2   1   0  | Total   Avg
Aster      10   5   0   0   0  42  |    70   1.2
Bluebell    9   0   0   0  24  24  |    69   1.2
Clover      0  18   0   0   0  39  |    72   1.3
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2339_6q238g_aster_five_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/favorite_betrayal/cases/bv2339_6q238g_aster_five.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/STAR_OUTLIER_RR_WITH_IRV/bv2339_6q238g_aster_five.md) — its entry in the divergence review ledger
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2206_7mckyg_fbc_honest_tepid_consensus](bv2206_7mckyg_fbc_honest_tepid_consensus.md) · [bv2207_b6xrdr_fbc_betrayal_pays](bv2207_b6xrdr_fbc_betrayal_pays.md) · [bv2339_6q238g_aster_three](bv2339_6q238g_aster_three.md)
