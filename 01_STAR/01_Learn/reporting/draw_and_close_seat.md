# A STAR win by draw and a close Bloc STAR seat

**Two practice results for five audiences** · [One election, eight views](reporting_a_star_result.md) · [BetterVoting comparison](reporting_diff_BV_LH.md#six-ballots-and-no-votes-for-either-finalist) · [Discussion](https://github.com/masiarek/star-voting-library/issues/75)

Can a flavor win with zero runoff votes? Can six votes decide a seat on 31 ballots? Choose a question below. Use these two synthetic elections to test the Library’s [existing report styles](report_styles.html). The five rows show how much detail [different readers need](reporting_formats.md#who-needs-which-evidence).

| Audience | [Single-winner STAR](../STAR_start_here.md) · Six flavors | [Bloc STAR](../../../02_STAR_Bloc/README.md) · Three seats |
|---|---|---|
| Public · Summary | [Who won the draw?](#star-summary) | [Who got the three seats?](#bloc-summary) |
| Voters · Standard | [Where did the six ballots go?](#star-standard) | [What happened in each runoff?](#bloc-standard) |
| Learners · Detailed | [How can 36 scores give zero runoff votes?](#star-detailed) | [Can the same ballot help twice?](#bloc-detailed) |
| Reviewers · Full audit | [Check both uses of the draw](#star-audit) | [Reconcile all 31 ballots at every seat](#bloc-audit) |
| Software · Machine-readable | [Check the two tiebreak events](#star-data) | [Reproduce the seat totals](#bloc-data) |

**Where did the votes come from?** Compare the same count by [district](report_breakdowns.html#bloc-2-district), [voting room](report_breakdowns.html#bloc-2-room) or [mode](report_breakdowns.html#bloc-2-mode). The grouping is fictional. The ballots stay the same.

## STAR summary

**Example · Vanilla wins by the draw.** All six flavors had 15 stars. Vanilla and Fudge tied 0–0 with 6 Equal Support because everyone scored both finalists equally. The order drawn in advance put Vanilla first.

[Six flavors · BV2393](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2393_2qtyh3_six_flavors_same_score.md) · [Read the numbers](#star-standard)

## STAR standard

**Vanilla wins the tiebreak.** All six flavors received 15 stars each. With two places in the runoff, the tie rules came down to the saved draw order. Vanilla and Fudge were first and second.

| What each ballot showed | Ballots |
|---|---:|
| Vanilla scored higher | 0 |
| Fudge scored higher | 0 |
| Both scored the same ([Equal Support](reporting_LH/matrix.md)) | 6 |
| **Total counted** | **6** |

A ballot gives one runoff vote to the finalist it scored higher. Here neither finalist received a runoff vote. There are no ballots with a preference to use as a percentage base. The same draw order broke the tie for the win.

[See one ballot in both rounds](#star-detailed) · [Compare districts](report_breakdowns.html#star-1-district)

## STAR detailed

**Abby gave Vanilla five stars. Why didn’t Vanilla get her runoff vote?** Look across Abby’s row, then down the Vanilla column.

<!-- sample:star-ballots -->

| Voter | Dark | Rocky | Fudge | Vanilla | Mint | Strawberry |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Abby | 5 | 5 | 5 | 5 | 5 | 5 |
| Ben | 4 | 4 | 4 | 4 | 4 | 4 |
| Cara | 3 | 3 | 3 | 3 | 3 | 3 |
| Dan | 2 | 2 | 2 | 2 | 2 | 2 |
| Ella | 1 | 1 | 1 | 1 | 1 | 1 |
| Finn | 0 | 0 | 0 | 0 | 0 | 0 |

<!-- /sample -->

1. **Down a column.** Every flavor gets 5 + 4 + 3 + 2 + 1 + 0 = 15 stars. One voter gave each flavor five stars. No flavor beats another in a head-to-head comparison. The first two in the saved order advance.
2. **Across a row.** Abby gave Fudge five stars too. Her two fives help both totals and give neither finalist an advantage in the runoff. Finn marked two zeros for the same pair. Both ballots count as Equal Support in this example.
3. **Read the outcome.** All six ballots treat the finalists equally. After the 0–0 tie, the total stars and the number of fives still match. Vanilla comes before Fudge in the saved order, so Vanilla wins.

**Try a prediction.** If Fudge and Vanilla exchanged places in the draw, which numbers would change?

<details><summary>Check the prediction</summary>
<p>Only their positions in the draw would change. The same two finalists would tie 0–0 on the same six ballots. Fudge would win. This is a hypothetical change to the order, separate from the recorded result.</p>
</details>

[Why equal scores count](../voting_styles/same_score_for_all.md#when-every-ballot-is-same-score-for-all) · [Check every tie](#star-audit)

## STAR audit

**BV2393 · Six flavors · 6 ballots · 1 seat · Vanilla by the draw**

[Ballots](#star-detailed) · [Compare BetterVoting’s two downloads](reporting_diff_BV_LH.md#six-ballots-and-no-votes-for-either-finalist) · [Original long text report](../../03_Criteria/tie_break_ladder/cases/cases_tabulated/bv2393_2qtyh3_six_flavors_same_score_tabulated.txt) · [Engine files](#star-data)

**Input check.** All 36 marks are integers from 0 through 5. All six rows count in this Library example. Finn’s six explicit zeros are present. Excluding that row would leave every total unchanged but reduce Equal Support from six to five. Record this choice when comparing implementations.

**Score distribution.** Each numbered column counts ballots giving that many stars. The average includes all six ballots.

<!-- sample:star-distribution -->

| Choice | 5 | 4 | 3 | 2 | 1 | 0 | Stars | Mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Dark | 1 | 1 | 1 | 1 | 1 | 1 | 15 | 2.50 |
| Rocky | 1 | 1 | 1 | 1 | 1 | 1 | 15 | 2.50 |
| Fudge | 1 | 1 | 1 | 1 | 1 | 1 | 15 | 2.50 |
| Vanilla | 1 | 1 | 1 | 1 | 1 | 1 | 15 | 2.50 |
| Mint | 1 | 1 | 1 | 1 | 1 | 1 | 15 | 2.50 |
| Strawberry | 1 | 1 | 1 | 1 | 1 | 1 | 15 | 2.50 |

<!-- /sample -->

**All 15 pairs.** Read each cell as ballots favoring the row, Equal Support, ballots favoring the column. Each comparison appears in both directions. No flavor wins or loses any of its five comparisons.

<!-- sample:star-matrix -->

| Row vs column | Dark | Rocky | Fudge | Vanilla | Mint | Strawberry |
| --- | --- | --- | --- | --- | --- | --- |
| Dark | — | 0–6–0 | 0–6–0 | 0–6–0 | 0–6–0 | 0–6–0 |
| Rocky | 0–6–0 | — | 0–6–0 | 0–6–0 | 0–6–0 | 0–6–0 |
| Fudge | 0–6–0 | 0–6–0 | — | 0–6–0 | 0–6–0 | 0–6–0 |
| Vanilla | 0–6–0 | 0–6–0 | 0–6–0 | — | 0–6–0 | 0–6–0 |
| Mint | 0–6–0 | 0–6–0 | 0–6–0 | 0–6–0 | — | 0–6–0 |
| Strawberry | 0–6–0 | 0–6–0 | 0–6–0 | 0–6–0 | 0–6–0 | — |

<!-- /sample -->

**Two places in the runoff.** Apply [the Library’s STAR tie rule](../Tie_Breaking_STAR/tie_breaking.md#the-tie-steps-in-both-rounds). The S steps choose the finalists. The R steps settle a tied runoff.

- **S1 · One on one.** Every comparison is a tie. All six flavors have zero losses.
- **S2 · Five-star ratings.** Each flavor has one five. They still tie.
- **S3 · A draw.** The saved order puts Vanilla first and Fudge second. Those two advance.

<!-- sample:star-draw -->

| Flavor | Stars | S1 · Losses | S2 · Fives | S3 · Draw position | Outcome |
| --- | ---: | ---: | ---: | ---: | --- |
| Vanilla | 15 | 0 | 1 | 1 | Advances |
| Fudge | 15 | 0 | 1 | 2 | Advances |
| Dark | 15 | 0 | 1 | 3 | Out |
| Rocky | 15 | 0 | 1 | 4 | Out |
| Strawberry | 15 | 0 | 1 | 5 | Out |
| Mint | 15 | 0 | 1 | 6 | Out |

<!-- /sample -->

**One winner.** The finalists tie 0–0 with 6 Equal Support. Compare the two finalists at each remaining step of the Library’s rule.

<!-- sample:star-finish -->

| Check | Vanilla | Fudge | Outcome |
| --- | ---: | ---: | --- |
| Runoff votes | 0 | 0 | Tie |
| R1 · Total stars | 15 | 15 | Tie |
| R2 · Five-star ratings | 1 | 1 | Tie |
| R3 · A draw | 1 | 2 | Vanilla wins |

<!-- /sample -->

**Reconciliation.** Six flavors × 15 stars = 90 stars across the grid. The runoff accounts for 0 + 0 + 6 = 6 ballots. The same recorded order was used twice. No second draw was needed.

[Check the machine result](#star-data) · [Compare the Bloc STAR audit](#bloc-audit)

## STAR data

**Single-winner STAR · BV2393** · [Input YAML](../../03_Criteria/tie_break_ladder/cases/bv2393_2qtyh3_six_flavors_same_score.yaml) · [Result JSON](report_examples/star.json) · [JSON schema](../../../STARVote_LH_tabulation_engine/star_result.schema.json)

The YAML file holds the election and its answer key. The JSON records what the engine calculated. Compare the two only after the count.

| Check | Expected observation |
|---|---|
| Scoring | Six entries in `rounds.scoring`, each with value 15 |
| Runoff | Both `preferred_by` counts are 0, `equal_support` is 6 and `decided_voters` is 0. Skip division when that count is zero. |
| Decision | Two entries in `tiebreaks` have `rung` set to `lot`. The stages are `finalists` and `winner`. Read priority from `election.lot_order`. |
| Answer check | Calculated winner Vanilla. Expected winner Vanilla. Both the outcome and the route to it matter. |

[Reproduce the files](#reproduction) · [Bloc STAR data](#bloc-data)

## Bloc summary

**Example · Croissant, Almond and Brioche won the three seats.** All 31 ballots counted for every seat. The closest runoff was Almond’s 6–5 win over Brioche. Twenty ballots scored those two equally.

[Three seats · 31 ballots](../../../02_STAR_Bloc/02_Examples/bloc_shapes/cases/cases_pages/bloc_equal_support_seat.md) · [Read the seat results](#bloc-standard)

## Bloc standard

**One set of ballots fills three seats.** For each seat, the two remaining choices with the most stars advance. Each ballot gives one vote to the finalist it scored higher. Equal scores give neither a runoff vote. Remove the winner and use the same ballots at full weight for the next seat.

<!-- sample:bloc-seats -->

| Seat | Votes for first | Votes for second | Equal Support | Winner |
| --- | --- | --- | ---: | --- |
| 1 | Croissant 25 | Almond 6 | 0 | Croissant |
| 2 | Almond 6 | Brioche 5 | 20 | Almond |
| 3 | Brioche 31 | Danish 0 | 0 | Brioche |

<!-- /sample -->

**How did six votes win seat 2?** Of 31 ballots, 20 gave Almond and Brioche the same score. Of the 11 that scored them differently, 6 favored Almond and 5 favored Brioche. That gives Almond 6 of 11 (54.5%) among ballots with a preference, or 6 of 31 (19.4%) among all ballots. The count uses the 6–5 comparison.

[Follow the 20 ballots](#bloc-detailed) · [Break down seat 2 by voting mode](report_breakdowns.html#bloc-2-mode)

## Bloc detailed

**Twenty ballots helped Croissant win, gave neither finalist a vote in the second runoff, then helped Brioche win.** How can they do all three?

The 31 ballots have three distinct patterns. The number on the left tells how many friends marked that row.

<!-- sample:bloc-ballots -->

| Ballots | Almond | Brioche | Croissant | Danish | Eclair |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 20 | 4 | 4 | 5 | 1 | 0 |
| 6 | 5 | 2 | 3 | 0 | 1 |
| 5 | 2 | 5 | 3 | 0 | 1 |

<!-- /sample -->

| Ballots | Seat 1 · Croissant vs Almond | Seat 2 · Almond vs Brioche | Seat 3 · Brioche vs Danish |
|---:|---|---|---|
| 20 | Croissant (5 > 4) | Equal Support (4 = 4) | Brioche (4 > 1) |
| 6 | Almond (5 > 3) | Almond (5 > 2) | Brioche (2 > 0) |
| 5 | Croissant (3 > 2) | Brioche (5 > 2) | Brioche (5 > 0) |

**Follow Brioche.** It starts third on stars and misses the first runoff. With Croissant elected, Brioche reaches the next runoff and loses 5–6. Only the winner leaves, so Brioche stays eligible and wins the third seat 31–0. The five voters who favored it in the second runoff still have their full say in the third.

**Try a prediction.** What if the count ended after two seats?

<details><summary>Check the prediction</summary>
<p>Croissant and Almond would still win. Brioche’s 31–0 win belongs to a different pair in a later seat. Adding runoff votes across seats would mix different questions.</p>
</details>

[See all three seats by room](report_breakdowns.html#bloc-1-room) · [Check the count](#bloc-audit)

## Bloc audit

**31 ballots · 5 choices · 3 seats · Croissant, Almond, Brioche**

[Ballot patterns](#bloc-detailed) · [Original long text report](../../../02_STAR_Bloc/02_Examples/bloc_shapes/cases/cases_tabulated/bloc_equal_support_seat_tabulated.txt) · [Engine files](#bloc-data)

**Score distribution.** All 155 marks are integers from 0 through 5. Each row accounts for 31 ballots. Only a winning choice leaves the next count. Every remaining choice keeps its total.

<!-- sample:bloc-distribution -->

| Choice | 5 | 4 | 3 | 2 | 1 | 0 | Stars | Mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Croissant | 20 | 0 | 11 | 0 | 0 | 0 | 133 | 4.29 |
| Almond | 6 | 20 | 0 | 5 | 0 | 0 | 120 | 3.87 |
| Brioche | 5 | 20 | 0 | 6 | 0 | 0 | 117 | 3.77 |
| Danish | 0 | 0 | 0 | 0 | 20 | 11 | 20 | 0.65 |
| Eclair | 0 | 0 | 0 | 0 | 11 | 20 | 11 | 0.35 |

<!-- /sample -->

**All 10 pairs.** Each cell shows ballots favoring the row, Equal Support, ballots favoring the column. For a seat, use only the cell for its two finalists.

<!-- sample:bloc-matrix -->

| Row vs column | Almond | Brioche | Croissant | Danish | Eclair |
| --- | --- | --- | --- | --- | --- |
| Almond | — | 6–20–5 | 6–0–25 | 31–0–0 | 31–0–0 |
| Brioche | 5–20–6 | — | 5–0–26 | 31–0–0 | 31–0–0 |
| Croissant | 25–0–6 | 26–0–5 | — | 31–0–0 | 31–0–0 |
| Danish | 0–0–31 | 0–0–31 | 0–0–31 | — | 20–0–11 |
| Eclair | 0–0–31 | 0–0–31 | 0–0–31 | 11–0–20 | — |

<!-- /sample -->

**Seat checks.** The first two remaining choices in descending star order reach each runoff. Each row must account for the same 31 ballots.

<!-- sample:bloc-checks -->

| Seat | First · stars | Second · stars | Votes + votes + equal | Remove |
| --- | --- | --- | --- | --- |
| 1 | Croissant 133 | Almond 120 | 25 + 6 + 0 = 31 | Croissant |
| 2 | Almond 120 | Brioche 117 | 6 + 5 + 20 = 31 | Almond |
| 3 | Brioche 117 | Danish 20 | 31 + 0 + 0 = 31 | Brioche |

<!-- /sample -->

The three winning choices are distinct. No tiebreak was needed. Each seat reconciles to 31. Adding those three totals would count each ballot three times.

[Check the machine result](#bloc-data) · [Check the districts](report_breakdowns.html#bloc-2-district)

## Bloc data

**Bloc STAR · Three seats** · [Input YAML](../../../02_STAR_Bloc/02_Examples/bloc_shapes/cases/bloc_equal_support_seat.yaml) · [Result JSON](report_examples/bloc.json) · [JSON schema](../../../STARVote_LH_tabulation_engine/star_result.schema.json)

| Check | Expected observation |
|---|---|
| Election | `election.method` is `bloc_star`, `seats` is 3 and `ballots_cast` is 31. |
| Current engine output | The JSON includes scoring totals, winners and pairwise counts. The [long text report](../../../02_STAR_Bloc/02_Examples/bloc_shapes/cases/cases_tabulated/bloc_equal_support_seat_tabulated.txt) gives the sequence of seats. |
| Seat 2 | In `pairwise.prefer.Almond.Brioche`, read 6 for, 20 Equal Support and 5 against. Reconcile to 31. |
| Answer check | Calculated and expected committees both contain Croissant, Almond and Brioche. Check seat order separately because `matches_expected` compares membership. |

**Proposed addition for discussion.** A seat record could list seat number, remaining choices, star totals, finalists, runoff votes, Equal Support, tiebreak steps and winner removed. This example’s JSON has no seat-by-seat runoff array. The [seat checks](#bloc-audit) show what a reader would need from that array.

## Reproduction

Use the [Library engine](../../../07_Concepts/tabulation_engines/result_schema.md) with the original filename and bytes. The result records the source fingerprint, engine name, software version and schema version. From a checkout of the Library, run either command.

```sh
python3 STARVote_LH_tabulation_engine/starvote_larry_hastings.py --json 01_STAR/03_Criteria/tie_break_ladder/cases/bv2393_2qtyh3_six_flavors_same_score.yaml
python3 STARVote_LH_tabulation_engine/starvote_larry_hastings.py --json 02_STAR_Bloc/02_Examples/bloc_shapes/cases/bloc_equal_support_seat.yaml
```

Validate the result against the linked schema and compare the fields above. A matching count shows what follows from those inputs. It cannot establish who cast a ballot, whether a ballot went missing or how the draw was conducted.

[Reporting home](README.md) · [Report gallery](report_styles.html) · [Compare the eight views](reporting_a_star_result.md)
