---
search:
  exclude: true
---

# BV2373 — Which ice cream should we share? — Three flavors, one quick poll

*Generated from [`bv2373_b7m6kv_three_flavors.yaml`](../bv2373_b7m6kv_three_flavors.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/b7m6kv) · **[results ↗](https://bettervoting.com/b7m6kv/results)** (election `b7m6kv` · test `BV2373`).

## Scenario

What does a quick BetterVoting poll look like after five votes?
Abby, Ben, Cara, Dan and Ella give every flavor 0 to 5 stars. The ballots below are in that order. Chocolate gets 15 stars, Mint 9 and Vanilla 8, so Chocolate and Mint go to the runoff.
Abby, Ben and Ella prefer Chocolate. Cara and Dan prefer Mint. Chocolate wins 3–2.
Ella left Mint empty, and the ballot below shows it as 0.
Anyone can still vote in this poll, so the live results can differ from this count of the first five ballots.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint
5,2,0
2,1,0
3,0,4
1,3,5
4,2,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 5 ballots.
Chocolate,Vanilla,Mint
        5,      2,   0
        2,      1,   0
        3,      0,   4
        1,      3,   5
        4,      2,   0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 15 -- First place
   Mint          --  9 -- Second place
   Vanilla       --  8
 Chocolate and Mint advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Chocolate     -- 3 -- First place
   Mint          -- 2
   Equal Support -- 0
 Chocolate wins.
   Runoff math:
     5  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Chocolate 3 (60%)  ·  Mint 2 (40%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Chocolate
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                  |  * Chocolate  |    Vanilla   |   * Mint     |
-----------------------------------------------------------------
    * Chocolate > |      ---      |  4 - 0 - 1   |  3 - 0 - 2   |
        Vanilla > |   1 - 0 - 4   |     ---      |  3 - 0 - 2   |
         * Mint > |   2 - 0 - 3   |  2 - 0 - 3   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Chocolate — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Mint — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  1  1  1  1  1  0  |    15   3.0
Vanilla    0  0  1  2  1  1  |     8   1.6
Mint       1  1  0  0  0  3  |     9   1.8
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2373_b7m6kv_three_flavors_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/02_Examples/cases/bv2373_b7m6kv_three_flavors.yaml
```

## See also

- [Runoff reversal (worked set)](../../runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [02a_c3_b1_three-candidates](02a_c3_b1_three-candidates.md) · [02b_c3_b2_three-candidates](02b_c3_b2_three-candidates.md) · [03a_c3_b3_style-bullet-vote](03a_c3_b3_style-bullet-vote.md) · [03b_c3_b3_1_style-protest-vote](03b_c3_b3_1_style-protest-vote.md) · [03b_c3_b3_2_expand_style-protest-vote](03b_c3_b3_2_expand_style-protest-vote.md) · [03c_c6_b8_style-gallery](03c_c6_b8_style-gallery.md) · [03d_c5_b5_style-gallery-five-more](03d_c5_b5_style-gallery-five-more.md) · [04b_c4_b3_display-options-all](04b_c4_b3_display-options-all.md) · [05a_c5_b3_unanimous-ballots](05a_c5_b3_unanimous-ballots.md) · [06a_c9_b3_large-field-equal-support](06a_c9_b3_large-field-equal-support.md) · [06b_c9_runoff-overturns-leader](06b_c9_runoff-overturns-leader.md) · [09_c4_b100_tennessee-capital](09_c4_b100_tennessee-capital.md) · [abstentions](abstentions.md) · [bv2182_tg4779_faq_runoff_reversal](bv2182_tg4779_faq_runoff_reversal.md) · [bv2184_fyy886_lunch_vote](bv2184_fyy886_lunch_vote.md) · [bv2187_qrw6wb_ann-bob-cal](bv2187_qrw6wb_ann-bob-cal.md) · [bv2256_c8h3tb_traditional_style](bv2256_c8h3tb_traditional_style.md) · [bv2263_xw23m9_over_50_percent](bv2263_xw23m9_over_50_percent.md) · [bv2372_tkp82b_strawberry_joins](bv2372_tkp82b_strawberry_joins.md) · [bv2394_6pd6rk_one_unclear_line](bv2394_6pd6rk_one_unclear_line.md) · [bv2395_cjb9xd_thirteen_styles](bv2395_cjb9xd_thirteen_styles.md) · [bv2396_6mx8jy_everyone_traditional](bv2396_6mx8jy_everyone_traditional.md) · [csv_ambiguity_ex1_c4_b8](csv_ambiguity_ex1_c4_b8.md) · [display_options_demo](display_options_demo.md) · [equal_support_runoff_demo](equal_support_runoff_demo.md) · [homomorphic_tally_c3_b3](homomorphic_tally_c3_b3.md) · [quorum_demo_c3_b6](quorum_demo_c3_b6.md) · [quorum_fail_demo_c3_b6](quorum_fail_demo_c3_b6.md) · [same_mean_different_spread_c2_b5](same_mean_different_spread_c2_b5.md) · [star_ala_approval](star_ala_approval.md) · [three_winners_cw_score_runoff](three_winners_cw_score_runoff.md) · [vote_splitting](vote_splitting.md) · [vote_splitting2](vote_splitting2.md) · [vote_splitting3](vote_splitting3.md) · [vote_splitting_scenario1_spoiler](vote_splitting_scenario1_spoiler.md) · [vote_splitting_scenario2_bloc_leads](vote_splitting_scenario2_bloc_leads.md) · [vote_splitting_scenario3_outsider_wins](vote_splitting_scenario3_outsider_wins.md)
