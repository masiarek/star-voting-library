---
search:
  exclude: true
---

# BV2381 — Guess the winner — six ballots that keep changing the result

*Generated from [`bv2381_y2qtch_lab_guess_the_winner.yaml`](../bv2381_y2qtch_lab_guess_the_winner.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Mint

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/y2qtch) · **[results ↗](https://bettervoting.com/y2qtch/results)** (election `y2qtch` · test `BV2381`).

## Scenario

Can you guess the winner before each new ballot is counted?
Abby, Ben, Cara, Dan, Ella and Finn vote one at a time. The ballots below are in that order. Every new ballot changes the winner: Chocolate, Vanilla, Chocolate, Mint, Chocolate, Mint.
After all six ballots, Vanilla has 21 stars, Mint 19 and Chocolate 18. Vanilla and Mint go to the runoff. Cara, Dan and Finn prefer Mint, Abby and Ella prefer Vanilla, and Ben gives both 5 stars. Mint wins 3–2.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint
5,4,1
0,5,5
5,2,3
2,4,5
5,3,0
1,3,5
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Mint
  Choose-One (Plurality) = Chocolate   (differs from STAR)
  RCV-IRV                = Chocolate   (differs from STAR)
  Approval               = Vanilla   (differs from STAR)
  Note: 1 of 6 ballots (17%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2381_y2qtch_lab_guess_the_winner_RCV-IRV_tabulated.txt

[Runoff Reversal]
 - Score Round Winner(s) = (Vanilla)
 - Runoff Round Winner   = (Mint)
  Candidate Vanilla earned the highest total score, but
  Candidate Mint won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 6 ballots.
Chocolate,Vanilla,Mint
        5,      4,   1
        0,      5,   5
        5,      2,   3
        2,      4,   5
        5,      3,   0
        1,      3,   5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 21 -- First place
   Mint          -- 19 -- Second place
   Chocolate     -- 18
 Vanilla and Mint advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Mint          -- 3 -- First place
   Vanilla       -- 2
   Equal Support -- 1
 Mint wins.
   Runoff math:
     6  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Mint 3 (60%)  ·  Vanilla 2 (40%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Mint
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                  |    Chocolate  |  * Vanilla   |   * Mint     |
-----------------------------------------------------------------
      Chocolate > |      ---      |  3 - 0 - 3   |  3 - 0 - 3   |
      * Vanilla > |   3 - 0 - 3   |     ---      |  2 - 1 - 3   |
         * Mint > |   3 - 0 - 3   |  3 - 1 - 2   |     ---      |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: Chocolate, Mint (pairwise ties)

[Condorcet Loser]
  No strict Condorcet loser; jointly weak Condorcet losers: Chocolate, Vanilla (winless — pairwise ties) — Chocolate elected by Choose-One (Plurality); Vanilla elected by Approval!

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  3  0  0  1  1  1  |    18   3.0
Vanilla    1  2  2  1  0  0  |    21   3.5
Mint       3  0  1  0  1  1  |    19   3.2
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2381_y2qtch_lab_guess_the_winner_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2381_y2qtch_lab_guess_the_winner.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/IRV_DIFFERS_ARTIFACT/bv2381_y2qtch_lab_guess_the_winner.md) — its entry in the divergence review ledger
- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
