---
search:
  exclude: true
---

# Everyone votes Traditional (BV2396, 6mx8jy)

*Generated from [`bv2396_6mx8jy_everyone_traditional.yaml`](../bv2396_6mx8jy_everyone_traditional.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/6mx8jy) · **[results ↗](https://bettervoting.com/6mx8jy/results)** (election `6mx8jy` · test `BV2396`).

## Scenario

Three friends score five flavors. Each gives one flavor 5 stars and leaves the
other four lines blank, and a blank line counts as 0.

The scoring round only counts favorites: Vanilla has 10 stars, Mint 5 and the
other three 0. The runoff adds nothing new, because nobody said anything about
a second choice. Vanilla wins 2-1.

All three ballots are allowed and count in full. They just say very little. A
voter with a second choice can show it: if both reach the runoff, the ballot
still goes to the favorite.

Live results (BV2396): https://bettervoting.com/6mx8jy/results
Lesson: 01_STAR/01_Learn/voting_styles/traditional.md

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

Markers on these ballots: `-` blank · `~` race abstention · `&` candidate abstention · `?` spoiled · `%` spoiled+reissued — all tabulate as 0 (reported honestly).

```text
Chocolate,Vanilla,Mint,Strawberry,Lemon
        -,      -,   5,         -,    -   # Abby: "Mint. Period."
        -,      5,   -,         -,    -   # Ben: "Vanilla. Period."
        -,      5,   -,         -,    -   # Cara: "Vanilla. Period."
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Count × Chocolate,Vanilla,Mint,Strawberry,Lemon
    2 ×         -,      5,   -,         -,    -
    1 ×         -,      -,   5,         -,    -
  ('-' = left blank / abstained; '0' = scored zero — both count as 0 stars.)

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 10 -- First place
   Mint          --  5 -- Second place
   Chocolate     --  0
   Lemon         --  0
   Strawberry    --  0
 Vanilla and Mint advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 2 -- First place
   Mint          -- 1
   Equal Support -- 0
 Vanilla wins.
   Runoff math:
     3  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           Vanilla 2 (67%)  ·  Mint 1 (33%)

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
                   |    Chocolate   |  * Vanilla    |    * Mint     |   Strawberry  |     Lemon     |
-----------------------------------------------------------------------------------------------------
       Chocolate > |      ---       |  0 - 1 - 2    |  0 - 2 - 1    |  0 - 3 - 0    |  0 - 3 - 0    |
       * Vanilla > |   2 - 1 - 0    |     ---       |  2 - 0 - 1    |  2 - 1 - 0    |  2 - 1 - 0    |
          * Mint > |   1 - 2 - 0    |  1 - 0 - 2    |     ---       |  1 - 2 - 0    |  1 - 2 - 0    |
      Strawberry > |   0 - 3 - 0    |  0 - 1 - 2    |  0 - 2 - 1    |     ---       |  0 - 3 - 0    |
           Lemon > |   0 - 3 - 0    |  0 - 1 - 2    |  0 - 2 - 1    |  0 - 3 - 0    |     ---       |

[Condorcet Winner]
  Condorcet Winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; jointly weak Condorcet losers: Chocolate, Strawberry, Lemon (winless — pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                 Score
Candidate   5  4  3  2  1  0  Abs  | Total  Avg all  Avg rated
Chocolate   0  0  0  0  0  0    3  |     0      0.0        0.0
Vanilla     2  0  0  0  0  0    1  |    10      3.3        5.0
Mint        1  0  0  0  0  0    2  |     5      1.7        5.0
Strawberry  0  0  0  0  0  0    3  |     0      0.0        0.0
Lemon       0  0  0  0  0  0    3  |     0      0.0        0.0
  Avg all   = Total / all ballots — a blank counts as 0, so this is the Total the Scoring Round ranks on, per ballot.
  Avg rated = Total / the ballots that scored this candidate (Abs excluded) — support among voters who had an opinion.
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2396_6mx8jy_everyone_traditional_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/cases/bv2396_6mx8jy_everyone_traditional.yaml
```

## See also

- [Runoff reversal (worked set)](../../runoff_overturns_leader/README.md)
- [Ballot & terminology basics](../../../../07_Concepts/topics/ballot_and_terminology_basics.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [02a_c3_b1_three-candidates](02a_c3_b1_three-candidates.md) · [02b_c3_b2_three-candidates](02b_c3_b2_three-candidates.md) · [03a_c3_b3_style-bullet-vote](03a_c3_b3_style-bullet-vote.md) · [03b_c3_b3_1_style-protest-vote](03b_c3_b3_1_style-protest-vote.md) · [03b_c3_b3_2_expand_style-protest-vote](03b_c3_b3_2_expand_style-protest-vote.md) · [03c_c6_b8_style-gallery](03c_c6_b8_style-gallery.md) · [03d_c5_b5_style-gallery-five-more](03d_c5_b5_style-gallery-five-more.md) · [04b_c4_b3_display-options-all](04b_c4_b3_display-options-all.md) · [05a_c5_b3_unanimous-ballots](05a_c5_b3_unanimous-ballots.md) · [06a_c9_b3_large-field-equal-support](06a_c9_b3_large-field-equal-support.md) · [06b_c9_runoff-overturns-leader](06b_c9_runoff-overturns-leader.md) · [09_c4_b100_tennessee-capital](09_c4_b100_tennessee-capital.md) · [abstentions](abstentions.md) · [bv2182_tg4779_faq_runoff_reversal](bv2182_tg4779_faq_runoff_reversal.md) · [bv2184_fyy886_lunch_vote](bv2184_fyy886_lunch_vote.md) · [bv2187_qrw6wb_ann-bob-cal](bv2187_qrw6wb_ann-bob-cal.md) · [bv2256_c8h3tb_traditional_style](bv2256_c8h3tb_traditional_style.md) · [bv2263_xw23m9_over_50_percent](bv2263_xw23m9_over_50_percent.md) · [bv2372_tkp82b_strawberry_joins](bv2372_tkp82b_strawberry_joins.md) · [bv2373_b7m6kv_three_flavors](bv2373_b7m6kv_three_flavors.md) · [bv2394_6pd6rk_one_unclear_line](bv2394_6pd6rk_one_unclear_line.md) · [bv2395_cjb9xd_thirteen_styles](bv2395_cjb9xd_thirteen_styles.md) · [csv_ambiguity_ex1_c4_b8](csv_ambiguity_ex1_c4_b8.md) · [display_options_demo](display_options_demo.md) · [equal_support_runoff_demo](equal_support_runoff_demo.md) · [homomorphic_tally_c3_b3](homomorphic_tally_c3_b3.md) · [quorum_demo_c3_b6](quorum_demo_c3_b6.md) · [quorum_fail_demo_c3_b6](quorum_fail_demo_c3_b6.md) · [same_mean_different_spread_c2_b5](same_mean_different_spread_c2_b5.md) · [star_ala_approval](star_ala_approval.md) · [three_winners_cw_score_runoff](three_winners_cw_score_runoff.md) · [vote_splitting](vote_splitting.md) · [vote_splitting2](vote_splitting2.md) · [vote_splitting3](vote_splitting3.md) · [vote_splitting_scenario1_spoiler](vote_splitting_scenario1_spoiler.md) · [vote_splitting_scenario2_bloc_leads](vote_splitting_scenario2_bloc_leads.md) · [vote_splitting_scenario3_outsider_wins](vote_splitting_scenario3_outsider_wins.md)
