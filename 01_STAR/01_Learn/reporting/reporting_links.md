# Reporting, conversion and validation · all the links

Find the page for the job: read a result, understand a number, convert a file or check one. For the story in order, start at [STAR Reporting](README.md).

| Section | Use it to |
|---|---|
| [Reporting](#reporting) | Read a result, understand the numbers or choose a report |
| [Conversion](#conversion) | Get a file, validate it and change its format |
| [Validation](#validation) | Check a file before you count or convert it |
| [Software](#software) | Build or test a program that counts elections |

## Start here

| I want to… | Open |
|---|---|
| See one election reported seven ways | [Report gallery, team lunch](report_styles.html#case=lunch&style=story) |
| Check, convert or report on my own practice ballots | [Report gallery, your own ballots](report_styles.html#upload=1&style=audit) |
| Pick a file format and see what is missing | [STAR election files and reports](reporting_formats.md) |
| Change some scores and watch the count | [STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html) |

## Reporting

### Read a result

| Page | What you get |
|---|---|
| [Five audiences for STAR and Bloc STAR](report_targets.md) | Ten proposed reports, with [the full six-flavor count](../../03_Criteria/tie_break_ladder/cases/cases_tabulated/bv2393_2qtyh3_six_flavors_same_score_tabulated.txt) and [the three-seat count](../../../02_STAR_Bloc/02_Examples/bloc_shapes/cases/cases_tabulated/bloc_equal_support_seat_tabulated.txt) |
| [By district, voting room or mode](report_breakdowns.html#bloc-2-district) | Interactive totals, all three seats, print and CSV |
| [120 reporting ideas](reporting_ideas.md) | Questions for discussion and a comparison with BetterVoting |
| [One election explained eight ways](reporting_a_star_result.md) | The same result from one sentence to the full ballots, and who each view suits |
| [Before you share a result](reporting_a_star_result.md#before-you-share-a-result) | A short checklist |
| [Final, or so far?](README.md#final-or-so-far) | What to write while voting is still open |
| [How to read a BetterVoting results page](../../../07_Concepts/tabulation_engines/BV/reading_a_bv_results_page.md) | The headline, charts, tables and *Stats for Nerds*, one at a time |
| [How to read the Library’s text report](../../../07_Concepts/tabulation_engines/LH_starvote/reading_a_star_report.md) | Every section of the report, from ballots to winner |
| [Ice cream election audit](report_styles.html#case=ice-cream&style=audit) | Chocolate has the most stars and Vanilla wins the runoff. Check each step. |
| [Ann, Bob and Cal, full text report](../../02_Examples/cases/cases_tabulated/bv2187_qrw6wb_ann-bob-cal_tabulated.txt) | A complete report on three ballots (BV2187) |
| [Five ballots, two winners](visual_replay.md) | An animated count of the same ballots by STAR and by RCV-IRV |

### Understand the numbers

| Page | The question it answers |
|---|---|
| [Runoff percentages](../the_count/runoff_percentages.md) | Why can one runoff show two different percentages? |
| [Equal Support and abstentions](reporting_diff_BV_LH.md) | Why can BetterVoting and the Library print different totals for the same winner? |
| [Reporting ties](reporting_ties.md) | How does a tie appear in each report? |
| [Tiebreak rules, method by method](../../../07_Concepts/tabulation_engines/tiebreak_ladders.md) | What does each program do when a count ends in a tie? |
| [A win with no mandate](weak_mandate.md) | How strong is a win at 0.9 stars out of 5? |
| [Score distribution](reporting_LH/score_distribution.md) | How many ballots gave each number of stars? |
| [Score averages](score_averages.md) | Does a blank count when you work out the average? |
| [How averages are rounded](score_distribution_and_averages.md) | Why can 1.25 print as 1.2? |
| [Two views of the same scores](score_matrix_two_views.md) | Do you read the ballots by candidate or by voter? |
| [Preference matrix and Condorcet check](reporting_LH/matrix.md) | Who wins each head-to-head matchup? |
| [Six friends, methods compared](report_styles.html#case=six-friends&style=audit) | Would another voting method pick another winner? |

### Choose a report

| Page | What it covers |
|---|---|
| [BetterVoting and the Library engine](../../../07_Concepts/tabulation_engines/bettervoting_and_the_engine.md) | Why one election can have two reports |
| [BetterVoting’s results display](reporting_BV/README.md) | Bars, pie chart, percentages and abstentions |
| [The Library’s text report](reporting_LH/README.md) | Scores, matrix, both rounds and the runoff arithmetic |
| [Shorter and longer text reports](reporting_LH/options.md) | What `--full` and each option add or remove |

## Conversion

**Validate first.** Open [Use your own ballots](report_styles.html#upload=1&style=audit), press **Validate**, and convert once the file passes. If it is rejected, see [Validation](#validation).

Keep the original file. Turning scores into ranks loses information, and turning ranks into scores invents some.

| Page | What you get |
|---|---|
| [Convert your own ballots](report_styles.html#upload=1&style=audit) | Election YAML, score CSV or rank CSV, after the file passes |
| [Export from BetterVoting](https://docs.bettervoting.com/help/exporting_your_data.html) | How to download ballots as CSV or JSON |
| [What the BetterVoting JSON contains](../../../07_Concepts/tabulation_engines/BV/bv_json_export_format.md) | Each field explained |
| [From BetterVoting JSON to a Library file](../../../YAML_library/README.md#1_positive-the-bettervoting-import-pipeline) | The import steps, with an example |
| [Scores to ranks, and back](reporting_formats.md#scores-ranks-and-new-assumptions) | The exact rules the gallery uses |
| [The fidelity ladder](../../../07_Concepts/scores_and_ranks/fidelity_ladder.md) | How much each conversion loses or makes up |
| [Why ranks cannot give back the scores](../../../07_Concepts/scores_and_ranks/ranking_does_not_determine_scores.md) | A worked example |
| [Scores and ranks](../../../07_Concepts/scores_and_ranks/README.md) | The background, page by page |
| [Strict and shared ranks](../../../07_Concepts/scores_and_ranks/strict_vs_weak_ranks.md) | Which ranked ballots allow ties |
| [ABIF](../../../07_Concepts/scores_and_ranks/abif_format.md) | Another text format for ballots, compared with ours |

## Validation

Check a file before you count or [convert](#conversion) it. The **report gallery**, the **Lab and Room** and the **Library engine** each accept different files. Use the rules for the one you are using.

| Page | Applies to |
|---|---|
| [Validate your own ballots](report_styles.html#upload=1&style=audit) | Report gallery. Practice files only. |
| [What the gallery accepts](reporting_formats.md#import-checks) | Report gallery |
| [Files that pass](samples/README.md#files-that-pass) | Report gallery. Each sample lists the expected result. |
| [Files that are rejected](samples/README.md#files-that-are-rejected) | Report gallery. Each sample lists the reason. |
| [Practice file rules](../../../YAML_library/README.md#practice-files) | Lab and Room |
| [Marking abstentions](../../../YAML_library/README.md#practice-abstentions) | Lab and Room |
| [How the engine checks a file](../../../YAML_library/README.md#2-validate-the-engine-is-the-validator) | Library engine |
| [Elections that pass](../../../07_Concepts/YAML_test_case_index/README.md) | Library engine. Most name the expected winner. |
| [YAML files that must be rejected](../../../YAML_library/README.md#2_negative-the-validation-safety-net) | Library engine. Lists the mistakes covered, with [the files on GitHub](https://github.com/masiarek/star-voting-library/tree/master/YAML_library/2_negative). |
| [YAML template](../../../YAML_library/YAML_authoring_template.md) | Writing a Library file by hand |
| [Eight lines of CSV, eight questions](../../../YAML_library/csv_ambiguity.md) | Any CSV. Shows why numbers alone are not enough. |

## Software

Build or test a program that counts elections.

| Page | What it is for |
|---|---|
| [Election input contract](../../../07_Concepts/tabulation_engines/input_schema.md) | Reading the same election in another program · [JSON schema](../../../STARVote_LH_tabulation_engine/star_election.schema.json) |
| [Result contract](../../../07_Concepts/tabulation_engines/result_schema.md) | Comparing another program’s count with the Library’s · [JSON schema](../../../STARVote_LH_tabulation_engine/star_result.schema.json) |
| [Election files by voting method](../../../07_Concepts/YAML_test_case_index/README.md) | Finding test elections · [catalog by ballot type, seats and more](../../../07_Concepts/YAML_test_case_index/CATALOG.md) |
| [Second count with `pref_voting`](../../../07_Concepts/tabulation_engines/cross_checking_with_pref_voting.md) | Checking the engine against independent software |
| [JSON to YAML converter](https://github.com/masiarek/star-voting-library/blob/master/YAML_library/1_positive/01_convert_json_yaml.py) | Python source on GitHub |
| [Browser file checker](https://github.com/masiarek/star-voting-library/tree/master/YAML_library/validation) | Source and setup on GitHub · [its tests](https://github.com/masiarek/star-voting-library/blob/master/YAML_library/validation/check.test.mjs) |
| [Engine rejection tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_negative_validation.py) | Python source on GitHub · [the invalid YAML files](https://github.com/masiarek/star-voting-library/tree/master/YAML_library/2_negative) |
| [Sample CSV, JSON and text files](https://github.com/masiarek/star-voting-library/tree/master/01_STAR/01_Learn/reporting/samples) | The gallery’s samples as a folder on GitHub |

[Reporting home](README.md) · [YAML Library](../../../YAML_library/README.md)
