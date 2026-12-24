# Import checks you can try

Choose [Use your own ballots](../report_styles.html#upload=1&style=audit), select the format below and open the sample or paste its contents. **Validate** checks the complete file. **Show report** runs a practice count only after the input passes.

## Files that pass

| Sample | Declare this format | Expected behavior |
|---|---|---|
| [Three voters](ann-bob-cal.csv) | Score CSV | Pass. Bob wins the runoff 2–1. [Check the original election](../../../02_Examples/cases/cases_pages/bv2187_qrw6wb_ann-bob-cal.md). |
| [The same order as ranks](ann-bob-cal-ranks.csv) | Rank CSV | Pass as a model. The second ballot becomes 3, 5, 0. It originally gave Cal 2 stars. |
| [Practice BetterVoting rows](practice-bv.csv) | BetterVoting STAR CSV | Pass. Set aside the flat first row, then count one ballot. No identifiers in the report. |
| [Every voter scores both finalists equally](equal-support.csv) | Score CSV | Valid file. The runoff ties 0–0 with two ballots showing Equal Support. No winner without a tie rule. |
| [One score left blank](../../../02_Examples/cases/bv2373_b7m6kv_three_flavors_bv_export.json), a real BetterVoting export | BetterVoting STAR JSON | Pass. One blank score counts as 0. Chocolate wins. |

For the Library engine, the files that pass are the Library’s own elections. [Browse them by voting method](../../../../07_Concepts/YAML_test_case_index/README.md). Most name the expected winner, and an automated test checks it.

## Files that are rejected

| Sample | Declare this format | Expected behavior |
|---|---|---|
| [A six-star mark](invalid-score.csv) | Score CSV | Reject score row 2, column 2. Use an integer from 0 to 5. |
| [Missing score](missing-score.csv) | Score CSV | Reject score row 1, column 2. Check the source first. To count it as zero, set **Blank cells** to **Count as 0 stars**. The file then passes with one blank counted as 0. |
| [Skipped rank](skipped-rank.csv) | Rank CSV | Reject the gap after rank 1. This conversion requires consecutive ranks. |
| [Two races in one CSV](two-races.csv) | BetterVoting STAR CSV | Reject race-prefixed columns. Select a file for one contest. |
| [Broken JSON syntax](invalid-archive.json) | BetterVoting STAR JSON | Reject the unmatched brackets before reading the election. |
| [Unknown candidate](unknown-candidate.json) | BetterVoting STAR JSON | Reject a score that cannot be matched to a declared candidate. |
| [Incomplete Lab text](incomplete-lab.txt) | Lab live text | Reject the missing third ballot. |
| [Totals without source](totals-only.txt) | Library full text | Reject totals without the YAML source. |
| [Two ballot blocks](../../../../YAML_library/2_negative/neg_duplicate_ballots_key.yaml) | Library YAML | Reject a duplicate field rather than overwriting one set of ballots. |

The Library engine has its own set of [broken YAML files](../../../../YAML_library/README.md#2_negative-the-validation-safety-net), one for each mistake it must catch.

The gallery checks structure and values. A plain numeric CSV cannot prove which voting method the author intended. Check its origin before choosing a format.

[File and report guide](../reporting_formats.md) · [YAML Library](../../../../YAML_library/README.md)
