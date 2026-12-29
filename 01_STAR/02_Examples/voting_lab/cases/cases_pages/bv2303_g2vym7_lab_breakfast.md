---
search:
  exclude: true
---

# BV2303 — STAR Voting Lab 6 of 9 — Breakfast · Finalist tie

*Generated from [`bv2303_g2vym7_lab_breakfast.yaml`](../bv2303_g2vym7_lab_breakfast.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Waffles

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/g2vym7) · **[results ↗](https://bettervoting.com/g2vym7/results)** (election `g2vym7` · test `BV2303`).

**Official tie-break (lot) order:** Toast > Waffles > Eggs — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

What if two choices tie for one spot?
Waffles earns 13 stars. Toast and Eggs each earn 6. One ballot favors Toast, one favors Eggs and one scores them equally. Neither gets a 5. The Lab and the Library replay the original BetterVoting draw, which gives Toast the second spot. Waffles beats Toast 3–0.
Add one ballot with 1 star for Eggs and 0 for both other choices. Who advances now? Does the draw still matter?

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Waffles,Toast,Eggs
5,4,0
5,0,4
3,2,2
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Waffles,Toast,Eggs
      5,    4,   0
      5,    0,   4
      3,    2,   2

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Waffles       -- 13 -- First place
   Eggs          --  6 -- Tied for second place
   Toast         --  6 -- Tied for second place
 Waffles advances, but there's a two-way tie for second.

[STAR Voting: Scoring Round: First tiebreaker]
 The candidate preferred in the most head-to-head matchups advances.
   Eggs          -- 1 -- Tied for second place
   Toast         -- 1 -- Tied for second place
   Equal Support -- 1
 There's still a two-way tie for second.

[STAR Voting: Scoring Round: Second tiebreaker]
 The candidate with the most votes of score 5 advances.
   Eggs          -- 0 -- Tied for second place
   Toast         -- 0 -- Tied for second place
 There's still a two-way tie for second.

*(Ties are resolved by choosing the tied candidate with the highest-priority official lot number.)*
    Lot-number priority order: ['Toast', 'Waffles', 'Eggs']

[Tiebreaker: Lot Number Priority]
  Tie among: ['Eggs', 'Toast']
  Resolved: ['Toast'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Waffles       -- 3 -- First place
   Toast         -- 0
   Equal Support -- 0
 Waffles wins.
   Runoff math:
     3  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           Waffles 3 (100%)  ·  Toast 0 (0%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Waffles
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
        Note: Eggs and Toast tied at 6 in the Scoring Round, and the lot rung
              (the ballots could not separate them) advanced Toast. The *
              marks who advanced, not who scored highest.

                |  * Waffles  |  * Toast   |    Eggs    |
---------------------------------------------------------
    * Waffles > |     ---     | 3 - 0 - 0  | 3 - 0 - 0  |
      * Toast > |  0 - 0 - 3  |    ---     | 1 - 1 - 1  |
         Eggs > |  0 - 0 - 3  | 1 - 1 - 1  |    ---     |

[Condorcet Winner]
  Condorcet Winner: Waffles — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; jointly weak Condorcet losers: Toast, Eggs (winless — pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Waffles    2  0  1  0  0  0  |    13   4.3
Toast      0  1  0  1  0  1  |     6   2.0
Eggs       0  1  0  1  0  1  |     6   2.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2303_g2vym7_lab_breakfast_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/voting_lab/cases/bv2303_g2vym7_lab_breakfast.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bakery_worked_example](bakery_worked_example.md) · [bv2298_xwr4m3_lab_snacks](bv2298_xwr4m3_lab_snacks.md) · [bv2299_77qq74_lab_ice_cream](bv2299_77qq74_lab_ice_cream.md) · [bv2300_qdpg77_lab_lunch](bv2300_qdpg77_lab_lunch.md) · [bv2301_w4jf67_lab_dessert](bv2301_w4jf67_lab_dessert.md) · [bv2302_3wffgk_lab_fruit](bv2302_3wffgk_lab_fruit.md) · [bv2304_cbkjwv_lab_gelato](bv2304_cbkjwv_lab_gelato.md) · [bv2305_rrt23b_lab_sorbet](bv2305_rrt23b_lab_sorbet.md) · [bv2370_37w3yf_lab_first_count](bv2370_37w3yf_lab_first_count.md) · [bv2371_9wrtc2_lab_your_turn](bv2371_9wrtc2_lab_your_turn.md) · [bv2378_8wbwxg_lab_six_flavors](bv2378_8wbwxg_lab_six_flavors.md) · [bv2379_2j69cf_lab_ice_cream_party](bv2379_2j69cf_lab_ice_cream_party.md) · [bv2380_2gv4by_lab_love_or_hate](bv2380_2gv4by_lab_love_or_hate.md) · [bv2381_y2qtch_lab_guess_the_winner](bv2381_y2qtch_lab_guess_the_winner.md) · [bv2391_r4pryf_lab_chocolate_rest_star](bv2391_r4pryf_lab_chocolate_rest_star.md) · [bv2392_khdkhp_lab_voting_styles](bv2392_khdkhp_lab_voting_styles.md)
