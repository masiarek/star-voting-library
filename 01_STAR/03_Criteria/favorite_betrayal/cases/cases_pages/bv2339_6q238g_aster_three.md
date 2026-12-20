---
search:
  exclude: true
---

# STAR — Aster 3 and Bluebell 5

*Generated from [`bv2339_6q238g_aster_three.yaml`](../bv2339_6q238g_aster_three.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Bluebell

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/6q238g) · **[results ↗](https://bettervoting.com/6q238g/results)** (election `6q238g` · test `BV2339`).

## Scenario

The very same voter changes only Aster from five stars to three. Bluebell makes the runoff and wins against Clover. This is a constructed example, with no estimate of how often the tactic helps.
https://masiarek.github.io/star-voting-library/07_Concepts/topics/favorite_betrayal_and_later_no_harm.html
Live results for race 2 of BV2339 at https://bettervoting.com/6q238g/results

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
3,5,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR     = Bluebell
  Approval = Clover   (differs from STAR)

[Runoff Reversal]
 - Score Round Winner(s) = (Clover)
 - Runoff Round Winner   = (Bluebell)
  Candidate Clover earned the highest total score, but
  Candidate Bluebell won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 57 ballots.
Count × Aster,Bluebell,Clover
   24 ×     0,       1,     0
   18 ×     0,       0,     4
    6 ×     5,       0,     0
    5 ×     4,       5,     0
    3 ×     5,       5,     0
    1 ×     3,       5,     0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Clover        -- 72 -- First place
   Bluebell      -- 69 -- Second place
   Aster         -- 68
 Clover and Bluebell advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Bluebell      -- 33 -- First place
   Clover        -- 18
   Equal Support --  6
 Bluebell wins.
   Runoff math:
     57  ballots cast
   −  6  Equal Support (no preference between the two finalists)
     ──
     51  voters with a preference  (majority = 26)
           Bluebell 33 (65%)  ·  Clover 18 (35%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Bluebell
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                 |     Aster    | * Bluebell  |  * Clover   |
-------------------------------------------------------------
         Aster > |     ---      | 6 - 21 - 30 |15 - 24 - 18 |
    * Bluebell > | 30 - 21 -  6 |    ---      |33 -  6 - 18 |
      * Clover > | 18 - 24 - 15 |18 -  6 - 33 |    ---      |

[Condorcet Winner]
  Condorcet Winner: Bluebell — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Aster — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                   Score
Candidate   5   4   3   2   1   0  | Total   Avg
Aster       9   5   1   0   0  42  |    68   1.2
Bluebell    9   0   0   0  24  24  |    69   1.2
Clover      0  18   0   0   0  39  |    72   1.3
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2339_6q238g_aster_three_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/favorite_betrayal/cases/bv2339_6q238g_aster_three.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/APPROVAL_OR_MINOR/bv2339_6q238g_aster_three.md) — its entry in the divergence review ledger
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2206_7mckyg_fbc_honest_tepid_consensus](bv2206_7mckyg_fbc_honest_tepid_consensus.md) · [bv2207_b6xrdr_fbc_betrayal_pays](bv2207_b6xrdr_fbc_betrayal_pays.md) · [bv2339_6q238g_aster_five](bv2339_6q238g_aster_five.md)
