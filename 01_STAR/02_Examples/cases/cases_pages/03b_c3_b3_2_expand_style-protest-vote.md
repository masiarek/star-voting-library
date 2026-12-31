---
search:
  exclude: true
---

# Voting styles — low-score ballots (continued)

*Generated from [`03b_c3_b3_2_expand_style-protest-vote.yaml`](../03b_c3_b3_2_expand_style-protest-vote.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Almond

## Scenario

Follow-up to the previous example. The voters and their preferences are
unchanged; we only raised each "least-bad" score from 1 to 2.

The winner is still Almond. That is the point: STAR decides this election by
the RELATIVE ordering on each ballot (and which candidate more voters prefer),
not by the absolute number. Scaling everyone's scores up the same way doesn't
change the result.

(Where higher scores DO matter is when voters differ - giving a candidate a 2
instead of a 1 adds more weight in the score round relative to other voters'
ballots.)

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Choco | Almond | Vanilla |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/03b_c3_b3_2_expand_style-protest-vote_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — least-bad = Almond: Choco 0, Almond 2, Vanilla 0."> | 0 | 2 | 0 |
| 2 | <img src="../img/03b_c3_b3_2_expand_style-protest-vote_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — least-bad = Vanilla: Choco 0, Almond 0, Vanilla 2."> | 0 | 0 | 2 |
| 3 | <img src="../img/03b_c3_b3_2_expand_style-protest-vote_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — least-bad = Almond: Choco 0, Almond 2, Vanilla 0."> | 0 | 2 | 0 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Choco,Almond,Vanilla
    0,     2,      0   # least-bad = Almond
    0,     0,      2   # least-bad = Vanilla
    0,     2,      0   # least-bad = Almond
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR     = Almond
  Approval = Choco   (differs from STAR)

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Count × Choco,Almond,Vanilla
    2 ×     0,     2,      0
    1 ×     0,     0,      2

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Almond        -- 4 -- First place
   Vanilla       -- 2 -- Second place
   Choco         -- 0
 Almond and Vanilla advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Almond        -- 2 -- First place
   Vanilla       -- 1
   Equal Support -- 0
 Almond wins.
   Runoff math:
     3  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           Almond 2 (67%)  ·  Vanilla 1 (33%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Almond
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
        Choco > |     ---     | 0 - 1 - 2  | 0 - 2 - 1  |
     * Almond > |  2 - 1 - 0  |    ---     | 2 - 0 - 1  |
    * Vanilla > |  1 - 2 - 0  | 1 - 0 - 2  |    ---     |

[Condorcet Winner]
  Condorcet Winner: Almond — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Choco — loses every head-to-head matchup — elected by Approval!

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Choco      0  0  0  0  0  3  |     0   0.0
Almond     0  0  0  2  0  1  |     4   1.3
Vanilla    0  0  0  1  0  2  |     2   0.7
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/03b_c3_b3_2_expand_style-protest-vote_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/cases/03b_c3_b3_2_expand_style-protest-vote.yaml
```

## See also

- [Methods disagree on this election](../../../../method_comparisons/divergence_review/cases/APPROVAL_OR_MINOR/03b_c3_b3_2_expand_style-protest-vote.md) — its entry in the divergence review ledger
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [02a_c3_b1_three-candidates](02a_c3_b1_three-candidates.md) · [02b_c3_b2_three-candidates](02b_c3_b2_three-candidates.md) · [03a_c3_b3_style-bullet-vote](03a_c3_b3_style-bullet-vote.md) · [03b_c3_b3_1_style-protest-vote](03b_c3_b3_1_style-protest-vote.md) · [03c_c6_b8_style-gallery](03c_c6_b8_style-gallery.md) · [03d_c5_b5_style-gallery-five-more](03d_c5_b5_style-gallery-five-more.md) · [04b_c4_b3_display-options-all](04b_c4_b3_display-options-all.md) · [05a_c5_b3_unanimous-ballots](05a_c5_b3_unanimous-ballots.md) · [06a_c9_b3_large-field-equal-support](06a_c9_b3_large-field-equal-support.md) · [06b_c9_runoff-overturns-leader](06b_c9_runoff-overturns-leader.md) · [09_c4_b100_tennessee-capital](09_c4_b100_tennessee-capital.md) · [abstentions](abstentions.md) · [bv2182_tg4779_faq_runoff_reversal](bv2182_tg4779_faq_runoff_reversal.md) · [bv2184_fyy886_lunch_vote](bv2184_fyy886_lunch_vote.md) · [bv2187_qrw6wb_ann-bob-cal](bv2187_qrw6wb_ann-bob-cal.md) · [bv2256_c8h3tb_traditional_style](bv2256_c8h3tb_traditional_style.md) · [bv2263_xw23m9_over_50_percent](bv2263_xw23m9_over_50_percent.md) · [bv2372_tkp82b_strawberry_joins](bv2372_tkp82b_strawberry_joins.md) · [bv2373_b7m6kv_three_flavors](bv2373_b7m6kv_three_flavors.md) · [bv2394_6pd6rk_one_unclear_line](bv2394_6pd6rk_one_unclear_line.md) · [bv2395_cjb9xd_thirteen_styles](bv2395_cjb9xd_thirteen_styles.md) · [bv2396_6mx8jy_everyone_traditional](bv2396_6mx8jy_everyone_traditional.md) · [csv_ambiguity_ex1_c4_b8](csv_ambiguity_ex1_c4_b8.md) · [display_options_demo](display_options_demo.md) · [equal_support_runoff_demo](equal_support_runoff_demo.md) · [homomorphic_tally_c3_b3](homomorphic_tally_c3_b3.md) · [quorum_demo_c3_b6](quorum_demo_c3_b6.md) · [quorum_fail_demo_c3_b6](quorum_fail_demo_c3_b6.md) · [same_mean_different_spread_c2_b5](same_mean_different_spread_c2_b5.md) · [star_ala_approval](star_ala_approval.md) · [three_winners_cw_score_runoff](three_winners_cw_score_runoff.md) · [vote_splitting](vote_splitting.md) · [vote_splitting2](vote_splitting2.md) · [vote_splitting3](vote_splitting3.md) · [vote_splitting_scenario1_spoiler](vote_splitting_scenario1_spoiler.md) · [vote_splitting_scenario2_bloc_leads](vote_splitting_scenario2_bloc_leads.md) · [vote_splitting_scenario3_outsider_wins](vote_splitting_scenario3_outsider_wins.md)
