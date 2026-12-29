---
search:
  exclude: true
---

# BV2300 — STAR Voting Lab 3 of 9 — Lunch · Same totals A

*Generated from [`bv2300_qdpg77_lab_lunch.yaml`](../bv2300_qdpg77_lab_lunch.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Pizza

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/qdpg77) · **[results ↗](https://bettervoting.com/qdpg77/results)** (election `qdpg77` · test `BV2300`).

## Scenario

How much does the size of a preference matter?
Pizza earns 10 stars, Tacos 11 and Soup 0. The columns in Dessert have the same totals. Here, two ballots favor Pizza 5–4 and one favors Tacos 3–0. Each preference counts once, so Pizza wins 2–1.
Compare Lunch and Dessert column by column. Which ratings change while the totals stay the same?

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Pizza,Tacos,Soup
5,4,0
5,4,0
0,3,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR     = Pizza
  Approval = Tacos   (differs from STAR)

[Runoff Reversal]
 - Score Round Winner(s) = (Tacos)
 - Runoff Round Winner   = (Pizza)
  Candidate Tacos earned the highest total score, but
  Candidate Pizza won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Count × Pizza,Tacos,Soup
    2 ×     5,    4,   0
    1 ×     0,    3,   0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Tacos         -- 11 -- First place
   Pizza         -- 10 -- Second place
   Soup          --  0
 Tacos and Pizza advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Pizza         -- 2 -- First place
   Tacos         -- 1
   Equal Support -- 0
 Pizza wins.
   Runoff math:
     3  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           Pizza 2 (67%)  ·  Tacos 1 (33%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Pizza
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
               |  * Pizza   | * Tacos   |    Soup   |
-----------------------------------------------------
     * Pizza > |    ---     |2 - 0 - 1  |2 - 1 - 0  |
     * Tacos > | 1 - 0 - 2  |   ---     |3 - 0 - 0  |
        Soup > | 0 - 1 - 2  |0 - 0 - 3  |   ---     |

[Condorcet Winner]
  Condorcet Winner: Pizza — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Soup — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Pizza      2  0  0  0  0  1  |    10   3.3
Tacos      0  2  1  0  0  0  |    11   3.7
Soup       0  0  0  0  0  3  |     0   0.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2300_qdpg77_lab_lunch_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2300_qdpg77_lab_lunch.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/APPROVAL_OR_MINOR/bv2300_qdpg77_lab_lunch.md) — its entry in the divergence review ledger
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2303_g2vym7_lab_breakfast](bv2303_g2vym7_lab_breakfast.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
