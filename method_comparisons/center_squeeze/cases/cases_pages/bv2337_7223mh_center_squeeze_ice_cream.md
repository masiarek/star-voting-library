---
search:
  exclude: true
---

# BV2337 — Center squeeze - nine friends pick an ice cream

*Generated from [`bv2337_7223mh_center_squeeze_ice_cream.yaml`](../bv2337_7223mh_center_squeeze_ice_cream.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/7223mh) · **[results ↗](https://bettervoting.com/7223mh/results)** (election `7223mh` · test `BV2337`).

## Scenario

Nine friends pick one flavour. One row per friend, named in the comment.

Anna, Ben, Carla and Dan love Chocolate and can live with Vanilla
(4 × 5,3,0). Emma, Frank and Grace love Mint and can live with Vanilla
(3 × 0,3,5). Hugo and Ivy love Vanilla (2 × 3,5,1).

Vanilla is everyone's first or second choice and beats both rivals head to
head: 5–4 against Chocolate and 6–3 against Mint. It is the Condorcet winner.
But only two friends put it first.

RCV-IRV counts first choices only: Chocolate 4, Mint 3, Vanilla 2. Vanilla is
eliminated first, Hugo and Ivy move to Chocolate, and Chocolate wins 6–3.
STAR counts every star: Vanilla 31, Chocolate 26, Mint 17. Vanilla and
Chocolate reach the runoff, and five friends prefer Vanilla, so Vanilla wins
5–4. Choose-one voting would also pick Chocolate (4 of 9).

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint
5,3,0   # Anna  — Chocolate > Vanilla > Mint
5,3,0   # Ben
5,3,0   # Carla
5,3,0   # Dan
0,3,5   # Emma  — Mint > Vanilla > Chocolate
0,3,5   # Frank
0,3,5   # Grace
3,5,1   # Hugo  — Vanilla > Chocolate > Mint
3,5,1   # Ivy
```

## What the engine says

<img src="../img/bv2337_7223mh_center_squeeze_ice_cream_star.svg" width="380" alt="STAR. Total stars Chocolate 26, Vanilla 31, Mint 17. Vanilla and Chocolate advance. Runoff Vanilla 5, Chocolate 4, equal support 0. Vanilla wins.">

*The STAR card. Total stars for each candidate, split into one piece per ballot; then one tile per ballot in the automatic runoff, with each finalist's count and share of the voters who had a preference.*

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Vanilla
  Choose-One (Plurality) = Chocolate   (differs from STAR)
  RCV-IRV                = Chocolate   (differs from STAR)
  Note: no ballots had tied scores, so RCV-IRV vs STAR here is a genuine
        method difference, not a tie-breaking artifact.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2337_7223mh_center_squeeze_ice_cream_RCV-IRV_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 9 ballots.
Count × Chocolate,Vanilla,Mint
    4 ×         5,      3,   0
    3 ×         0,      3,   5
    2 ×         3,      5,   1

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 31 -- First place
   Chocolate     -- 26 -- Second place
   Mint          -- 17
 Vanilla and Chocolate advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 5 -- First place
   Chocolate     -- 4
   Equal Support -- 0
 Vanilla wins.
   Runoff math:
     9  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     9  voters with a preference  (majority = 5)
           Vanilla 5 (56%)  ·  Chocolate 4 (44%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Vanilla
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                  |  * Chocolate  |  * Vanilla   |     Mint     |
-----------------------------------------------------------------
    * Chocolate > |      ---      |  4 - 0 - 5   |  6 - 0 - 3   |
      * Vanilla > |   5 - 0 - 4   |     ---      |  6 - 0 - 3   |
           Mint > |   3 - 0 - 6   |  3 - 0 - 6   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Mint — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  4  0  2  0  0  3  |    26   2.9
Vanilla    2  0  7  0  0  0  |    31   3.4
Mint       3  0  0  0  2  4  |    17   1.9
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2337_7223mh_center_squeeze_ice_cream_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/center_squeeze/cases/bv2337_7223mh_center_squeeze_ice_cream.yaml
```

## See also

- [Methods disagree on this election](../../../divergence_review/cases/IRV_OUTLIER_RR_WITH_STAR/bv2337_7223mh_center_squeeze_ice_cream.md) — its entry in the divergence review ledger
- [Center squeeze (topic hub)](../../../../07_Concepts/topics/center_squeeze/README.md)
- [Condorcet efficiency (topic hub)](../../../../07_Concepts/topics/condorcet/README.md)
- [Runoff reversal (worked set)](../../../../01_STAR/02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [center_squeeze_irv](center_squeeze_irv.md) · [center_squeeze_star](center_squeeze_star.md) · [center_squeeze_voteline_1d](center_squeeze_voteline_1d.md)
