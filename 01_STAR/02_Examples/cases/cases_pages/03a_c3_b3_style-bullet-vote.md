---
search:
  exclude: true
---

# Voting styles — a valid STAR bullet vote (3 candidates)

*Generated from [`03a_c3_b3_style-bullet-vote.yaml`](../03a_c3_b3_style-bullet-vote.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

## Scenario

Three legal STAR ballot styles on one ballot set: a full/expressive ballot
using the whole 0-5 range, a ballot with equal scores, and a bullet vote
(only one candidate scored). All are valid; bullet voting is allowed but not
recommended — if your one pick doesn't reach the runoff, your ballot has no
say in the final head-to-head, so you forfeit influence. Vanilla wins here
either way.

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Choco | Almond | Vanilla |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/03a_c3_b3_style-bullet-vote_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — full/expressive style: Choco 1, Almond 2, Vanilla 5."> | 1 | 2 | 5 |
| 2 | <img src="../img/03a_c3_b3_style-bullet-vote_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — equal scores are OK: Choco 0, Almond 5, Vanilla 5."> | 0 | 5 | 5 |
| 3 | <img src="../img/03a_c3_b3_style-bullet-vote_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — bullet voting: Choco 0, Almond 0, Vanilla 5."> | 0 | 0 | 5 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Choco,Almond,Vanilla
    1,     2,      5   # full/expressive style
    0,     5,      5   # equal scores are OK
    0,     0,      5   # bullet voting
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Choco,Almond,Vanilla
    1,     2,      5
    0,     5,      5
    0,     0,      5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 15 -- First place
   Almond        --  7 -- Second place
   Choco         --  1
 Vanilla and Almond advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 2 -- First place
   Almond        -- 0
   Equal Support -- 1
 Vanilla wins.
   Runoff math:
     3  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     2  voters with a preference  (majority = 2)
           Vanilla 2 (100%)  ·  Almond 0 (0%)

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
                |     Choco   | * Almond   | * Vanilla  |
---------------------------------------------------------
        Choco > |     ---     | 0 - 1 - 2  | 0 - 0 - 3  |
     * Almond > |  2 - 1 - 0  |    ---     | 0 - 1 - 2  |
    * Vanilla > |  3 - 0 - 0  | 2 - 1 - 0  |    ---     |

[Condorcet Winner]
  Condorcet Winner: Vanilla — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Choco — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Choco      0  0  0  0  1  2  |     1   0.3
Almond     1  0  0  1  0  1  |     7   2.3
Vanilla    3  0  0  0  0  0  |    15   5.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/03a_c3_b3_style-bullet-vote_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/cases/03a_c3_b3_style-bullet-vote.yaml
```

## See also

- [Runoff reversal (worked set)](../../runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [02a_c3_b1_three-candidates](02a_c3_b1_three-candidates.md) · [02b_c3_b2_three-candidates](02b_c3_b2_three-candidates.md) · [03b_c3_b3_1_style-protest-vote](03b_c3_b3_1_style-protest-vote.md) · [03b_c3_b3_2_expand_style-protest-vote](03b_c3_b3_2_expand_style-protest-vote.md) · [03c_c6_b8_style-gallery](03c_c6_b8_style-gallery.md) · [03d_c5_b5_style-gallery-five-more](03d_c5_b5_style-gallery-five-more.md) · [04b_c4_b3_display-options-all](04b_c4_b3_display-options-all.md) · [05a_c5_b3_unanimous-ballots](05a_c5_b3_unanimous-ballots.md) · [06a_c9_b3_large-field-equal-support](06a_c9_b3_large-field-equal-support.md) · [06b_c9_runoff-overturns-leader](06b_c9_runoff-overturns-leader.md) · [09_c4_b100_tennessee-capital](09_c4_b100_tennessee-capital.md) · [abstentions](abstentions.md) · [bv2182_tg4779_faq_runoff_reversal](bv2182_tg4779_faq_runoff_reversal.md) · [bv2184_fyy886_lunch_vote](bv2184_fyy886_lunch_vote.md) · [bv2187_qrw6wb_ann-bob-cal](bv2187_qrw6wb_ann-bob-cal.md) · [bv2256_c8h3tb_traditional_style](bv2256_c8h3tb_traditional_style.md) · [bv2263_xw23m9_over_50_percent](bv2263_xw23m9_over_50_percent.md) · [bv2372_tkp82b_strawberry_joins](bv2372_tkp82b_strawberry_joins.md) · [bv2373_b7m6kv_three_flavors](bv2373_b7m6kv_three_flavors.md) · [bv2394_6pd6rk_one_unclear_line](bv2394_6pd6rk_one_unclear_line.md) · [bv2395_cjb9xd_thirteen_styles](bv2395_cjb9xd_thirteen_styles.md) · [bv2396_6mx8jy_everyone_traditional](bv2396_6mx8jy_everyone_traditional.md) · [csv_ambiguity_ex1_c4_b8](csv_ambiguity_ex1_c4_b8.md) · [display_options_demo](display_options_demo.md) · [equal_support_runoff_demo](equal_support_runoff_demo.md) · [homomorphic_tally_c3_b3](homomorphic_tally_c3_b3.md) · [quorum_demo_c3_b6](quorum_demo_c3_b6.md) · [quorum_fail_demo_c3_b6](quorum_fail_demo_c3_b6.md) · [same_mean_different_spread_c2_b5](same_mean_different_spread_c2_b5.md) · [star_ala_approval](star_ala_approval.md) · [three_winners_cw_score_runoff](three_winners_cw_score_runoff.md) · [vote_splitting](vote_splitting.md) · [vote_splitting2](vote_splitting2.md) · [vote_splitting3](vote_splitting3.md) · [vote_splitting_scenario1_spoiler](vote_splitting_scenario1_spoiler.md) · [vote_splitting_scenario2_bloc_leads](vote_splitting_scenario2_bloc_leads.md) · [vote_splitting_scenario3_outsider_wins](vote_splitting_scenario3_outsider_wins.md)
