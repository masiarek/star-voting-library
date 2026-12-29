---
search:
  exclude: true
---

# BV2371 — Six friends and four flavors — count a STAR election yourself

*Generated from [`bv2371_9wrtc2_lab_your_turn.yaml`](../bv2371_9wrtc2_lab_your_turn.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Strawberry

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/9wrtc2) · **[results ↗](https://bettervoting.com/9wrtc2/results)** (election `9wrtc2` · test `BV2371`).

## Scenario

Can you count a STAR election yourself?
Abby, Ben, Cara, Dan, Ella and Finn give every flavor 0 to 5 stars. The ballots below are in that order. Chocolate gets 22 stars, Strawberry 20, Mint 14 and Vanilla 9, so Chocolate and Strawberry go to the runoff.
Abby and Ben prefer Chocolate. Cara, Dan and Ella prefer Strawberry. Finn gives both 5 stars, which shows equal support. Strawberry wins 3–2.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint,Strawberry
5,3,0,1
5,1,0,2
2,0,4,5
2,1,5,3
3,0,5,4
5,4,0,5
```

## What the engine says

<img src="../img/bv2371_9wrtc2_lab_your_turn_star.svg" width="380" alt="STAR. Total stars Chocolate 22, Vanilla 9, Mint 14, Strawberry 20. Chocolate and Strawberry advance. Runoff Chocolate 2, Strawberry 3, equal support 1. Strawberry wins.">

*The STAR card. Total stars for each candidate, split into one piece per ballot; then one tile per ballot in the automatic runoff, with each finalist's count and share of the voters who had a preference.*

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Strawberry
  Choose-One (Plurality) = Chocolate   (differs from STAR)
  RCV-IRV                = Chocolate   (differs from STAR)
  Approval               = Chocolate   (differs from STAR)
  Note: 1 of 6 ballots (17%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2371_9wrtc2_lab_your_turn_RCV-IRV_tabulated.txt

[Runoff Reversal]
 - Score Round Winner(s) = (Chocolate)
 - Runoff Round Winner   = (Strawberry)
  Candidate Chocolate earned the highest total score, but
  Candidate Strawberry won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 6 ballots.
Chocolate,Vanilla,Mint,Strawberry
        5,      3,   0,         1
        5,      1,   0,         2
        2,      0,   4,         5
        2,      1,   5,         3
        3,      0,   5,         4
        5,      4,   0,         5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 22 -- First place
   Strawberry    -- 20 -- Second place
   Mint          -- 14
   Vanilla       --  9
 Chocolate and Strawberry advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Strawberry    -- 3 -- First place
   Chocolate     -- 2
   Equal Support -- 1
 Strawberry wins.
   Runoff math:
     6  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Strawberry 3 (60%)  ·  Chocolate 2 (40%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Strawberry
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                   |  * Chocolate   |    Vanilla    |      Mint     | * Strawberry  |
-------------------------------------------------------------------------------------
     * Chocolate > |      ---       |  6 - 0 - 0    |  3 - 0 - 3    |  2 - 1 - 3    |
         Vanilla > |   0 - 0 - 6    |     ---       |  3 - 0 - 3    |  1 - 0 - 5    |
            Mint > |   3 - 0 - 3    |  3 - 0 - 3    |     ---       |  2 - 0 - 4    |
    * Strawberry > |   3 - 1 - 2    |  5 - 0 - 1    |  4 - 0 - 2    |     ---       |

[Condorcet Winner]
  Condorcet Winner: Strawberry — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; jointly weak Condorcet losers: Vanilla, Mint (winless — pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                 Score
Candidate   5  4  3  2  1  0  | Total   Avg
Chocolate   3  0  1  2  0  0  |    22   3.7
Vanilla     0  1  1  0  2  2  |     9   1.5
Mint        2  1  0  0  0  3  |    14   2.3
Strawberry  2  1  1  1  1  0  |    20   3.3
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2371_9wrtc2_lab_your_turn_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2371_9wrtc2_lab_your_turn.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/IRV_DIFFERS_ARTIFACT/bv2371_9wrtc2_lab_your_turn.md) — its entry in the divergence review ledger
- [Runoff reversal (worked set)](../../../runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
