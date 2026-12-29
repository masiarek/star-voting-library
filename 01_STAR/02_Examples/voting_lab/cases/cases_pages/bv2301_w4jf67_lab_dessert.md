---
search:
  exclude: true
---

# BV2301 — STAR Voting Lab 4 of 9 — Dessert · Same totals B

*Generated from [`bv2301_w4jf67_lab_dessert.yaml`](../bv2301_w4jf67_lab_dessert.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Pie

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/w4jf67) · **[results ↗](https://bettervoting.com/w4jf67/results)** (election `w4jf67` · test `BV2301`).

## Scenario

Can the same star totals produce a different winner?
Cake matches Pizza at 10 stars, Pie matches Tacos at 11 and Flan matches Soup at 0. The first two ballots give both finalists 5. Only the third favors a finalist, so Pie wins 1–0.
Open the text report. Pie wins one of three ballots overall but all of the ballots that express a preference. Which denominator answers each question?

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Cake,Pie,Flan
5,5,0
5,5,0
0,1,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Pie
  Choose-One (Plurality) = Cake   (differs from STAR)
  RCV-IRV                = Cake   (differs from STAR)
  Approval               = Cake   (differs from STAR)
  Note: 2 of 3 ballots (67%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2301_w4jf67_lab_dessert_RCV-IRV_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Count × Cake,Pie,Flan
    2 ×    5,  5,   0
    1 ×    0,  1,   0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Pie           -- 11 -- First place
   Cake          -- 10 -- Second place
   Flan          --  0
 Pie and Cake advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Pie           -- 1 -- First place
   Cake          -- 0
   Equal Support -- 2
 Pie wins.
   Runoff math:
     3  ballots cast
   − 2  Equal Support (no preference between the two finalists)
     ─
     1  voters with a preference  (majority = 1)
           Pie 1 (100%)  ·  Cake 0 (0%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Pie
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
               |   * Cake   |  * Pie    |    Flan   |
-----------------------------------------------------
      * Cake > |    ---     |0 - 2 - 1  |2 - 1 - 0  |
       * Pie > | 1 - 2 - 0  |   ---     |3 - 0 - 0  |
        Flan > | 0 - 1 - 2  |0 - 0 - 3  |   ---     |

[Condorcet Winner]
  Condorcet Winner: Pie — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Flan — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Cake       2  0  0  0  0  1  |    10   3.3
Pie        2  0  0  0  1  0  |    11   3.7
Flan       0  0  0  0  0  3  |     0   0.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2301_w4jf67_lab_dessert_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2301_w4jf67_lab_dessert.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/IRV_DIFFERS_ARTIFACT/bv2301_w4jf67_lab_dessert.md) — its entry in the divergence review ledger
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
