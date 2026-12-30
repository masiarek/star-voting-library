# STAR election files and reports

**What’s available, what’s missing, and which format to use**

For a voter, start with the winner, the status of the count and the runoff. For someone checking the result, keep the original ballots, the counting rules and the report together. A picture answers “Who won?” A file of individual scores lets another person repeat the count.

[Open the report gallery](report_styles.html#case=ann-bob-cal&style=audit) · [Browse elections](../../../07_Concepts/YAML_test_case_index/CATALOG.md) · [Start with the YAML Library](../../../YAML_library/README.md)

## What works today

The gallery is a teaching tool for **one seat** in [STAR Voting](../STAR_start_here.md) (Score Then Automatic Runoff). Each voter gives each choice 0–5 stars. The two highest totals advance. Each ballot then counts once for the finalist it scores higher. A ballot giving those two the same score shows **Equal Support** and gives neither a runoff vote.

| Starting point | What you can do | What’s missing or limited |
|---|---|---|
| [BetterVoting results](https://docs.bettervoting.com/help/exporting_your_data.html) | When access permits, download CSV ballot rows or JSON with election settings, ballots and available results. Keep the original for checking. | The results menu has no YAML or XML export. I found no general election-manager YAML import. Uploading a voter list adds eligible people, not votes. |
| [STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html) | Edit practice scores and download the live text report. The gallery can read its table following “Tabulating … ballots.” | A chart, a screenshot or totals alone cannot recover individual scores. A custom Lab tiebreak does not transfer with the scores. |
| [Library cases](../../../07_Concepts/YAML_test_case_index/README.md) | Open the case page, keep the source YAML, read the full text count or run the [engine’s JSON command](../../../07_Concepts/tabulation_engines/result_schema.md). | The engine result describes the count. It does not contain the individual score rows you would need for a new count. |
| [Report gallery](report_styles.html#case=lunch&style=story) | Pick an example or use **Use your own ballots**. Select a view, inspect the numbers, then print or download. Files are read in this browser. | Practice preview only. No account access, election publication, automatic certification, multi-seat count or import from a live URL. |
| [BetterVoting conversion script](../../../YAML_library/1_positive/01_convert_json_yaml.py) | Convert a BetterVoting JSON archive to a Library YAML case for a repeatable check. | A conversion is a new file. Retain the original, including the results and tie information. The browser accepts a smaller set of files than the full engine. |

## Which format fits the job?

| Format | Strongest use | Trade-off |
|---|---|---|
| **HTML, picture or story** | A phone, meeting or lesson. People can switch views and inspect another round. | A screenshot loses the underlying numbers and can cut off the status or denominator. Include a text alternative. |
| **Print / PDF** | A dated handout or a fixed copy of a view. Select Save as PDF in the print dialog if offered. | Wide tables can be clipped. Check print preview and keep a separate data file. |
| **Plain text** | A readable, searchable record for email, minutes or a code review. | Line wrapping changes the layout. Headings are a poor interface between programs. Only specific reports include readable ballot rows. |
| **CSV** | Sorting candidate totals, verifying matchups or opening a score grid in a spreadsheet. | One table per file. `1` can mean one star, first choice or approval. Identify the method, column order, blank policy and units. A summary CSV cannot replace a ballot CSV. |
| **YAML** | Authoring a small teaching election with its method, seat count and ballot block. [See the template](../../../YAML_library/YAML_authoring_template.md). | Indentation and special values matter. A result in YAML is a different document from an input election in YAML. |
| **JSON** | Automated checks, nested rounds and comparisons. Use the [versioned engine result](../../../07_Concepts/tabulation_engines/result_schema.md) when another program depends on its fields. | The BetterVoting archive, engine result and gallery summary have different structures. The file extension cannot identify which one you have. |
| **XML** | Passing an aggregate report to an XML-based system and inspecting individual fields. | More verbose. The gallery’s XML is a local representation, with no claim of compliance with an election data standard. XML import is unavailable. |

**Recommended handoff.** Send the short result and a link to its accessible table. For a repeatable exercise add the original example, exact engine version, settings, any recorded draw and the machine-readable count. Record what changed between preliminary and final versions. Keep ballot-level files separate and share them only when authorized. A distinctive pattern of scores may identify a person even without a name.

## Five different operations

1. **Import.** Read the original file without changing it. Record the source, race, version and date. Record whether voting was still open.
2. **Validate.** Check the method, number of seats, columns and marks before counting. Keep missing marks distinct from explicit zeros. Explain each rejection.
3. **Convert.** Changing a results table from JSON to XML changes its representation. Changing scores to ranks discards information. Record the rule and the number of affected rows.
4. **Retabulate.** Apply a specified rule to the ballots. To reproduce an election, keep its original treatment of abstentions and ties. To compare methods, label the alternatives as estimates.
5. **Report.** Select what readers should see. Switching from Story to Audit should leave every number unchanged.

## A first upload

Choose [Use your own ballots](report_styles.html#upload=1&style=audit). Declare the format before opening a file. Select **Validate**. A failed check stops both reporting and conversion. Correct the source and validate again. A passing check offers two paths.

- **Show report** counts the ballots for a practice preview. Choose a style and a separate download format.
- **Convert counted rows to** downloads an election YAML, score CSV or derived rank CSV without requiring a winner. The gallery reads score CSV and election YAML back to verify that each name and score survived. For ranks, also download **Conversion notes**. If you need to preserve identifiers, exclusions or other metadata, retain the original file.

Select **Clear my data** when finished. A link to a practice preview does not contain your ballots.

Open [Ann, Bob and Cal](../../02_Examples/cases/cases_pages/bv2187_qrw6wb_ann-bob-cal.md). In the gallery choose **Use your own ballots** and paste this [score CSV](samples/ann-bob-cal.csv) or select the [original YAML](../../02_Examples/cases/bv2187_qrw6wb_ann-bob-cal.yaml). The [full text file](../../02_Examples/cases/cases_tabulated/bv2187_qrw6wb_ann-bob-cal_tabulated.txt) also works because its first part includes the source election.

```csv
Ann,Bob,Cal
5,4,0
3,5,2
0,3,5
```

**Bob wins 2–1 over Ann in this example.** Check the columns first. Bob has 12 stars, Ann 8 and Cal 7. The first row prefers Ann. The other two prefer Bob. Score Voting stops at the totals and also picks Bob. Counting only each row’s favorite gives one vote apiece. A three-way tie does not give a unique winner.

### Import checks

| Input | Accepted in the gallery | What stops or changes the preview |
|---|---|---|
| Score CSV | UTF-8, a header of distinct candidate names, then one row of whole numbers from 0 through 5 per ballot. Separate cells with commas, tabs or semicolons. Tabs are what you get when you paste from a spreadsheet. Spaces around a number are ignored. | Wrong width, duplicate names, fractions, out-of-range scores or an unsupported header stop the whole import. So does a [blank cell](#blank-cells), unless you choose to count it as 0. Choose the input type explicitly when numbers are ranks. |
| Library YAML | A single STAR contest with `num_winners: 1` and a literal ballot block. The [practice file rules](../../../YAML_library/README.md#practice-files) also explain repeated ballots. | Duplicate keys, unsupported fields, recorded draws, marker symbols and other methods need review or the full engine. Expected winners are never used to pick the winner. |
| Library or Lab text | A Library source block before the tabulation, or the Lab’s complete numeric table and declared row count. | The preview uses the scores, never a winner mentioned in the prose. A partial report cannot stand in for a complete file. |
| BetterVoting | Choose BetterVoting STAR CSV explicitly, or open a single-race STAR JSON archive. A score the voter left blank counts as 0, as it does in BetterVoting, and the message says how many there were. The gallery ignores voter groups and ballot identifiers in its output. | The CSV has no method field, so confirm STAR at the source. Multiple races and unknown or repeated candidate IDs need the original system. |
| Rank CSV | Choose ranks explicitly. The first choice is rank 1. Equal numbers share a place. | This is a model. Review the conversion notes before interpreting a winner. |

The gallery accepts **2–20 choices** and **1–1,000 ballots** after expanding copies. The score grid or YAML file must fit in **32 KiB**. Larger exports need the full engine. A tie across the finalist cutoff or a tied runoff stops the practice decision. Consult the [tie rules](../../../07_Concepts/tabulation_engines/tiebreak_ladders.md) before claiming a winner.

#### Blank cells

An empty cell, a cell holding only spaces and the Library’s blank mark `-` are all blank. A blank can mean that the voter gave no stars, or that somebody skipped a cell while typing. The file cannot say which, so you choose with **Blank cells** next to the input format.

| Choice | What happens |
|---|---|
| **Stop and show me** (starting choice) | The import stops at the first blank and names its row and column. |
| **Count as 0 stars** | Each blank becomes 0 and the message says how many there were. A ballot with no scores at all is an abstention, so it is set aside and reported. |

A blank adds 0 to a candidate’s total in both BetterVoting and the Library. [Abstention, zero and “none of the above”](../properties_and_limits/abstention_vs_zero_vs_nota.md) explains the difference for the voter. Converted files contain the zeros, so keep the original if you need to know which cells were blank. The choice applies to **Score CSV** only. BetterVoting files don’t need it: BetterVoting records a skipped candidate as blank and counts it as 0, so the gallery does the same.

#### Scores above 5

STAR uses 0–5. A file with 6–9 or 10 in it is a Score Voting file on a larger scale, and the gallery refuses it. Squeezing 0–9 into 0–5 [can change the winner](../../../07_Concepts/scores_and_ranks/scale_granularity_flips_the_winner.md). A CSV does not state its scale, so a 0–9 file where nobody scored above 5 would pass. Check the ballot’s scale at the source.

**A flat ballot is a separate question.** BetterVoting’s STAR export may include a row giving *everyone* the same score. The BetterVoting import sets those rows aside and reports how many. The Library counts complete numeric rows as supplied. A counted ballot tying only the finalists still contributes its stars. Compare the [two bookkeeping rules](reporting_diff_BV_LH.md) before comparing totals. A valid file alone cannot show that every eligible ballot arrived or that everyone voted only once.

[Try accepted and rejected files](samples/README.md) · [Check the original validation examples](../../../YAML_library/README.md)

## Scores, ranks and new assumptions

**Keep the original scores.** Ranks show order, while stars can also distinguish a narrow gap from a large one. [Scores and ranks](../../../07_Concepts/scores_and_ranks/scores_vs_ranks.md) explains the difference.

A score-to-rank download uses **dense ranks**. Assign 1 to the highest distinct score, 2 to the next distinct score and so on. Keep equal scores together. An explicit zero is scored and can share a rank. On the second ballot, Ann, Bob and Cal received 3, 5 and 2 stars, giving ranks 2, 1 and 3. Twenty candidates can occupy at most six score groups. Sorting tied names alphabetically would invent preferences.

Going back requires a choice. The optional model gives the highest group 5 stars and the lowest 0, spaces the groups evenly, and rounds halves up. With three groups the scores become 5, 3 and 0. That second ballot returns as **3, 5, 0**. Cal’s original 2 stars are gone. With more than six groups, some formerly distinct preferences merge. The conversion notes identify these changes. An all-equal rank row has no endpoints and needs an explicit decision.

For [RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md) (instant runoff), a strict ranking requires a unique order. The comparison stops at an ambiguous preference or elimination rather than deciding by column position. Other rules can [keep equal ranks](../../../07_Concepts/scores_and_ranks/weak_ranks.md). A conversion note should travel with the derived file. Record the names and order, ties, zeros, omissions, rounding, collisions, input and output counts and any exclusions.

## Who needs which evidence?

| Reader | Start here | One useful check |
|---|---|---|
| Voter or journalist | Headline and summary card | Is the result preliminary, final or an example? Is the margin in votes or percentage points? |
| Learner or teacher | Teaching steps and picture | Trace one ballot through both rounds, including a voter whose favorite did not advance. |
| Election manager | Dated result, totals and exception log | Reconcile submitted, counted, excluded and pending ballots. Keep the reason for each exclusion and the version being released. |
| Auditor or observer | Original records, rules, audit view and independent recount | Recompute scores, finalist selection, each tiebreak and the runoff. A successful arithmetic check alone cannot certify an election. |
| Developer or data custodian | Engine JSON, schema, source reference and validation cases | Read by field name, verify the version, and exercise both a valid and a rejected input. Check for unexpected identifying fields. |
| Researcher or campaign analyst | Score distribution, all pairs and method comparisons | Distinguish measured marks from assumed approval thresholds and inferred rankings. Do not generalize from one example. |
| Accessibility reviewer or archivist | Text record, labelled tables and printable view | Check the reading order without colors, verify the download names and retain a dated copy of the source. |

**Try two checks.** Can a voter explain [how Vanilla won a 0–0 runoff](draw_and_close_seat.md#star-summary)? Can a reviewer account for [all 31 ballots in each of three seats](draw_and_close_seat.md#bloc-audit)? Compare the short answer with the supporting numbers in each example.

## More than the winner

- **Audit the runoff.** Each finalist’s votes plus Equal Support must account for every counted ballot. Give both [percentage denominators](../the_count/runoff_percentages.md). When nobody expressed a preference, the share between finalists is undefined. Show a dash and explain why.
- **Inspect every pair.** For each pair show how many preferred the first choice, how many preferred the second and how many scored them equally. Each row must add to the counted ballot total. A tied matchup can prevent an outright head-to-head winner even without a cycle.
- **Inspect the spread.** Show counts at every star value alongside [average stars](score_averages.md) and the median. Two choices with the same mean can have very different distributions. These describe recorded marks. They cannot measure voter happiness.
- **Compare methods.** Open the [six friends example](report_styles.html#case=six-friends&style=audit). Chocolate leads on stars, Strawberry wins STAR, and one ballot ties those two for first. Changing the cutoff for an assumed approval can change the leader. Compare the assumptions as carefully as the names.
- **Keep the next question visible.** Useful future reports include a change log between snapshots, a side-by-side comparison of two counters and a sensitivity table for each unresolved tie. The gallery does not yet reconcile two uploaded results or generate an official audit finding.

## Related BetterVoting work

These proposals live in the BetterVoting tracker. Their presence here does not mean they have shipped.

- [YAML file standard #778](https://github.com/Equal-Vote/bettervoting/issues/778) and [STAR CSV quick entry #1154](https://github.com/Equal-Vote/bettervoting/issues/1154).
- [Bulk uploads #1603](https://github.com/Equal-Vote/bettervoting/issues/1603), [CSV and JSON parsers #1609](https://github.com/Equal-Vote/bettervoting/issues/1609) and [the upload dialog #1610](https://github.com/Equal-Vote/bettervoting/issues/1610).
- [Export syntax #1581](https://github.com/Equal-Vote/bettervoting/issues/1581), [raw and processed exports #1160](https://github.com/Equal-Vote/bettervoting/issues/1160) and [tiebreak explanations #1432](https://github.com/Equal-Vote/bettervoting/issues/1432).

[Seven report styles](report_styles.html) · [Eight ways to explain a count](reporting_a_star_result.md) · [All the links](reporting_links.md) · [Reporting home](README.md)
