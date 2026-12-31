---
search:
  exclude: true
---

# Counted without opening a ballot - the encrypted-tally example

*Generated from [`homomorphic_tally_c3_b3.yaml`](../homomorphic_tally_c3_b3.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Cello

## Scenario

The plain count behind "Counting under encryption"
(07_Concepts/topics/homomorphic_tallying.md). The star-toy teaching app
(https://github.com/masiarek/star-toy) runs these same three ballots
encrypted, as its scenario S2, with candidates A, B, C standing for
Accordion, Banjo, Cello. It adds the locked scores, opens only five totals
and never opens a ballot. This file counts the same ballots in the open, so
the engine checks the toy's answer.

The count: Scoring Round totals Cello 9, Accordion 3, Banjo 1 -> finalists
Cello & Accordion. Automatic Runoff: Cello is preferred on 2 ballots,
Accordion on none, and Voter 1 (Accordion 3, Cello 3) is Equal Support ->
Cello wins 2-0.

The encrypted run opens exactly the numbers this count needs: the three
score totals, then the two runoff totals "Cello over Accordion" (2) and
"Accordion over Cello" (0). Equal Support is never opened; it is what is
left over (3 ballots - 2 - 0 = 1).

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Accordion,Banjo,Cello
3,1,3   # Voter 1 - Accordion and Cello tied: Equal Support in the runoff
0,0,1   # Voter 2 - a lone 1 for Cello still counts as a full runoff vote
0,0,5   # Voter 3 - Cello only
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Accordion,Banjo,Cello
        3,    1,    3
        0,    0,    1
        0,    0,    5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Cello         -- 9 -- First place
   Accordion     -- 3 -- Second place
   Banjo         -- 1
 Cello and Accordion advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Cello         -- 2 -- First place
   Accordion     -- 0
   Equal Support -- 1
 Cello wins.
   Runoff math:
     3  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     2  voters with a preference  (majority = 2)
           Cello 2 (100%)  ·  Accordion 0 (0%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Cello
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                  |  * Accordion  |     Banjo    |   * Cello    |
-----------------------------------------------------------------
    * Accordion > |      ---      |  1 - 2 - 0   |  0 - 1 - 2   |
          Banjo > |   0 - 2 - 1   |     ---      |  0 - 0 - 3   |
        * Cello > |   2 - 1 - 0   |  3 - 0 - 0   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Cello — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Banjo — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Accordion  0  0  1  0  0  2  |     3   1.0
Banjo      0  0  0  0  1  2  |     1   0.3
Cello      1  0  1  0  1  0  |     9   3.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/homomorphic_tally_c3_b3_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/cases/homomorphic_tally_c3_b3.yaml
```

## See also

- [Runoff reversal (worked set)](../../runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [02a_c3_b1_three-candidates](02a_c3_b1_three-candidates.md) · [02b_c3_b2_three-candidates](02b_c3_b2_three-candidates.md) · [03a_c3_b3_style-bullet-vote](03a_c3_b3_style-bullet-vote.md) · [03b_c3_b3_1_style-protest-vote](03b_c3_b3_1_style-protest-vote.md) · [03b_c3_b3_2_expand_style-protest-vote](03b_c3_b3_2_expand_style-protest-vote.md) · [03c_c6_b8_style-gallery](03c_c6_b8_style-gallery.md) · [03d_c5_b5_style-gallery-five-more](03d_c5_b5_style-gallery-five-more.md) · [04b_c4_b3_display-options-all](04b_c4_b3_display-options-all.md) · [05a_c5_b3_unanimous-ballots](05a_c5_b3_unanimous-ballots.md) · [06a_c9_b3_large-field-equal-support](06a_c9_b3_large-field-equal-support.md) · [06b_c9_runoff-overturns-leader](06b_c9_runoff-overturns-leader.md) · [09_c4_b100_tennessee-capital](09_c4_b100_tennessee-capital.md) · [abstentions](abstentions.md) · [bv2182_tg4779_faq_runoff_reversal](bv2182_tg4779_faq_runoff_reversal.md) · [bv2184_fyy886_lunch_vote](bv2184_fyy886_lunch_vote.md) · [bv2187_qrw6wb_ann-bob-cal](bv2187_qrw6wb_ann-bob-cal.md) · [bv2256_c8h3tb_traditional_style](bv2256_c8h3tb_traditional_style.md) · [bv2263_xw23m9_over_50_percent](bv2263_xw23m9_over_50_percent.md) · [bv2372_tkp82b_strawberry_joins](bv2372_tkp82b_strawberry_joins.md) · [bv2373_b7m6kv_three_flavors](bv2373_b7m6kv_three_flavors.md) · [bv2394_6pd6rk_one_unclear_line](bv2394_6pd6rk_one_unclear_line.md) · [bv2395_cjb9xd_thirteen_styles](bv2395_cjb9xd_thirteen_styles.md) · [bv2396_6mx8jy_everyone_traditional](bv2396_6mx8jy_everyone_traditional.md) · [csv_ambiguity_ex1_c4_b8](csv_ambiguity_ex1_c4_b8.md) · [display_options_demo](display_options_demo.md) · [equal_support_runoff_demo](equal_support_runoff_demo.md) · [quorum_demo_c3_b6](quorum_demo_c3_b6.md) · [quorum_fail_demo_c3_b6](quorum_fail_demo_c3_b6.md) · [same_mean_different_spread_c2_b5](same_mean_different_spread_c2_b5.md) · [star_ala_approval](star_ala_approval.md) · [three_winners_cw_score_runoff](three_winners_cw_score_runoff.md) · [vote_splitting](vote_splitting.md) · [vote_splitting2](vote_splitting2.md) · [vote_splitting3](vote_splitting3.md) · [vote_splitting_scenario1_spoiler](vote_splitting_scenario1_spoiler.md) · [vote_splitting_scenario2_bloc_leads](vote_splitting_scenario2_bloc_leads.md) · [vote_splitting_scenario3_outsider_wins](vote_splitting_scenario3_outsider_wins.md)
