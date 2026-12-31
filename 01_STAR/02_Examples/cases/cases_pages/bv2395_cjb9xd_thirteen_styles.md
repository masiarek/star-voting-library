---
search:
  exclude: true
---

# Thirteen voting styles, one election (BV2395, cjb9xd)

*Generated from [`bv2395_cjb9xd_thirteen_styles.yaml`](../bv2395_cjb9xd_thirteen_styles.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Mint

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/cjb9xd) · **[results ↗](https://bettervoting.com/cjb9xd/results)** (election `cjb9xd` · test `BV2395`).

**Official tie-break (lot) order:** Mint > Lemon > Vanilla > Chocolate > Strawberry — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

Thirteen friends score the same five flavors, each in a different voting style.
All thirteen ballots are allowed. Each one is the ballot pictured on its style's
own page. A "-" is a line the voter left blank, and it counts as 0.

Mint gets 55 stars and Chocolate 29, one more than Strawberry. In the runoff Mint
has 6 votes, Chocolate has 1 and 6 ballots show Equal Support. Those six voters
gave both finalists the same score, so other people chose between the two.

Gwen's scores are only 2s and 3s. The 3 for Chocolate over the 2 for Mint is a
full vote, and it is the only one Chocolate gets.

Hugo's ballot has 3 stars for every flavor. BetterVoting treats it as an
abstention and leaves it out, so its totals are 3 stars lower for each flavor.
The finalists, the winner and the 6-1 runoff are the same, with 5 Equal Support.

Live results (BV2395): https://bettervoting.com/cjb9xd/results
Lesson: 01_STAR/01_Learn/voting_styles/README.md

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

Markers on these ballots: `-` blank · `~` race abstention · `&` candidate abstention · `?` spoiled · `%` spoiled+reissued — all tabulate as 0 (reported honestly).

```text
Chocolate,Vanilla,Mint,Strawberry,Lemon
        1,      4,   5,         -,    4   # Abby: Nuanced
        -,      -,   5,         -,    4   # Ben: Decent Backup
        -,      -,   5,         -,    1   # Cara: Not Much of a Backup
        5,      -,   5,         5,    5   # Dan: Anyone But… Vanilla
        -,      -,   5,         -,    -   # Ella: Traditional
        2,      4,   5,         3,    1   # Finn: Ranked
        3,      3,   2,         2,    2   # Gwen: Compressed Middle
        3,      3,   3,         3,    3   # Hugo: Same Score for All
        -,      -,   5,         3,    -   # Iris: Partial Ballot
        5,      -,   5,         5,    -   # Jack: Partisan
        5,      0,   5,         5,    0   # Kim: Approval-style
        5,      1,   5,         2,    0   # Leo: Exaggerated Compromise
        -,      1,   -,         -,    -   # Mia: Protest Vote
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 13 ballots.
Chocolate,Vanilla,Mint,Strawberry,Lemon
        1,      4,   5,         -,    4
        -,      -,   5,         -,    4
        -,      -,   5,         -,    1
        5,      -,   5,         5,    5
        -,      -,   5,         -,    -
        2,      4,   5,         3,    1
        3,      3,   2,         2,    2
        3,      3,   3,         3,    3
        -,      -,   5,         3,    -
        5,      -,   5,         5,    -
        5,      0,   5,         5,    0
        5,      1,   5,         2,    0
        -,      1,   -,         -,    -
  ('-' = left blank / abstained; '0' = scored zero — both count as 0 stars.)

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Mint          -- 55 -- First place
   Chocolate     -- 29 -- Second place
   Strawberry    -- 28
   Lemon         -- 20
   Vanilla       -- 16
 Mint and Chocolate advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Mint          -- 6 -- First place
   Chocolate     -- 1
   Equal Support -- 6
 Mint wins.
   Runoff math:
     13  ballots cast
   −  6  Equal Support (no preference between the two finalists)
     ──
      7  voters with a preference  (majority = 4)
           Mint 6 (86%)  ·  Chocolate 1 (14%)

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
                   |  * Chocolate   |    Vanilla    |    * Mint     |   Strawberry  |     Lemon     |
-----------------------------------------------------------------------------------------------------
     * Chocolate > |      ---       |  4 -  6 -  3  |  1 -  6 -  6  |  3 -  8 -  2  |  5 -  5 -  3  |
         Vanilla > |   3 -  6 -  4  |     ---       |  2 -  1 - 10  |  4 -  4 -  5  |  4 -  6 -  3  |
          * Mint > |   6 -  6 -  1  | 10 -  1 -  2  |     ---       |  7 -  6 -  0  |  9 -  4 -  0  |
      Strawberry > |   2 -  8 -  3  |  5 -  4 -  4  |  0 -  6 -  7  |     ---       |  5 -  5 -  3  |
           Lemon > |   3 -  5 -  5  |  3 -  6 -  4  |  0 -  4 -  9  |  3 -  5 -  5  |     ---       |

[Condorcet Winner]
  Condorcet Winner: Mint — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Lemon — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                    Score
Candidate    5   4   3   2   1   0  Abs  | Total  Avg all  Avg rated
Chocolate    4   0   2   1   1   0    5  |    29      2.2        3.6
Vanilla      0   2   2   0   2   1    6  |    16      1.2        2.3
Mint        10   0   1   1   0   0    1  |    55      4.2        4.6
Strawberry   3   0   3   2   0   0    5  |    28      2.2        3.5
Lemon        1   2   1   1   2   2    4  |    20      1.5        2.2
  Avg all   = Total / all ballots — a blank counts as 0, so this is the Total the Scoring Round ranks on, per ballot.
  Avg rated = Total / the ballots that scored this candidate (Abs excluded) — support among voters who had an opinion.
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2395_cjb9xd_thirteen_styles_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/cases/bv2395_cjb9xd_thirteen_styles.yaml
```

## See also

- [Runoff reversal (worked set)](../../runoff_overturns_leader/README.md)
- [Ballot & terminology basics](../../../../07_Concepts/topics/ballot_and_terminology_basics.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [02a_c3_b1_three-candidates](02a_c3_b1_three-candidates.md) · [02b_c3_b2_three-candidates](02b_c3_b2_three-candidates.md) · [03a_c3_b3_style-bullet-vote](03a_c3_b3_style-bullet-vote.md) · [03b_c3_b3_1_style-protest-vote](03b_c3_b3_1_style-protest-vote.md) · [03b_c3_b3_2_expand_style-protest-vote](03b_c3_b3_2_expand_style-protest-vote.md) · [03c_c6_b8_style-gallery](03c_c6_b8_style-gallery.md) · [03d_c5_b5_style-gallery-five-more](03d_c5_b5_style-gallery-five-more.md) · [04b_c4_b3_display-options-all](04b_c4_b3_display-options-all.md) · [05a_c5_b3_unanimous-ballots](05a_c5_b3_unanimous-ballots.md) · [06a_c9_b3_large-field-equal-support](06a_c9_b3_large-field-equal-support.md) · [06b_c9_runoff-overturns-leader](06b_c9_runoff-overturns-leader.md) · [09_c4_b100_tennessee-capital](09_c4_b100_tennessee-capital.md) · [abstentions](abstentions.md) · [bv2182_tg4779_faq_runoff_reversal](bv2182_tg4779_faq_runoff_reversal.md) · [bv2184_fyy886_lunch_vote](bv2184_fyy886_lunch_vote.md) · [bv2187_qrw6wb_ann-bob-cal](bv2187_qrw6wb_ann-bob-cal.md) · [bv2256_c8h3tb_traditional_style](bv2256_c8h3tb_traditional_style.md) · [bv2263_xw23m9_over_50_percent](bv2263_xw23m9_over_50_percent.md) · [bv2372_tkp82b_strawberry_joins](bv2372_tkp82b_strawberry_joins.md) · [bv2373_b7m6kv_three_flavors](bv2373_b7m6kv_three_flavors.md) · [bv2394_6pd6rk_one_unclear_line](bv2394_6pd6rk_one_unclear_line.md) · [bv2396_6mx8jy_everyone_traditional](bv2396_6mx8jy_everyone_traditional.md) · [csv_ambiguity_ex1_c4_b8](csv_ambiguity_ex1_c4_b8.md) · [display_options_demo](display_options_demo.md) · [equal_support_runoff_demo](equal_support_runoff_demo.md) · [homomorphic_tally_c3_b3](homomorphic_tally_c3_b3.md) · [quorum_demo_c3_b6](quorum_demo_c3_b6.md) · [quorum_fail_demo_c3_b6](quorum_fail_demo_c3_b6.md) · [same_mean_different_spread_c2_b5](same_mean_different_spread_c2_b5.md) · [star_ala_approval](star_ala_approval.md) · [three_winners_cw_score_runoff](three_winners_cw_score_runoff.md) · [vote_splitting](vote_splitting.md) · [vote_splitting2](vote_splitting2.md) · [vote_splitting3](vote_splitting3.md) · [vote_splitting_scenario1_spoiler](vote_splitting_scenario1_spoiler.md) · [vote_splitting_scenario2_bloc_leads](vote_splitting_scenario2_bloc_leads.md) · [vote_splitting_scenario3_outsider_wins](vote_splitting_scenario3_outsider_wins.md)
