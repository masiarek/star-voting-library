# One election file for every voting tool

**Level: reference · deep dive**

**One line:** the Library's own case file, plus a version number and four small fields, is enough for the Library, the STAR Voting Lab and [BetterVoting](../BV/README.md) to swap elections without losing the setup, the blanks or the notes.

> **Status: a proposal, with a first tool.** The **Full report** in the [STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html), the [Bloc STAR Lab](../../../02_STAR_Bloc/02_Examples/voting_lab/play.html), the [Approval Voting Lab](../../../04_Approval/02_Examples/voting_lab/play.html), the [Ranked Robin Lab](../../../05_Ranked_Robin/02_Examples/voting_lab/play.html), the [Range Voting Lab](../../../06_Other/Range/voting_lab/play.html) and the [Plurality Lab](../../../06_Other/Plurality/voting_lab/play.html) writes version 1. No tool reads every field yet. The public discussion is [bettervoting#1896](https://github.com/Equal-Vote/bettervoting/issues/1896), which builds on [bettervoting#778](https://github.com/Equal-Vote/bettervoting/issues/778).

## What it looks like

```yaml
format_version: 1

election_title: "Which ice cream should we share?"
election_status: open

voting_method: STAR
num_winners: 1
candidates: ["Chocolate", "Vanilla", "Mint"]
lot_numbers: ["Mint", "Vanilla", "Chocolate"]

ballots: |-
  Chocolate,Vanilla,Mint
  5,2,0   # Abby
  2,1,0   # Ben
  3,0,4   # Cara
  1,3,5   # Dan
  4,2,-   # Ella. She left Mint blank.

expected_winners: ["Chocolate"]

notes: |-
  The first five ballots of a poll that is still open.
```

Three complete files, and the Library's engine already counts all three:

- [a small STAR race](examples/star_which_ice_cream.yaml), with one blank
- [a race with two seats](examples/bloc_star_two_ice_creams.yaml), counted with [Bloc STAR](../../../02_STAR_Bloc/README.md)
- [a ranked race](examples/ranked_robin_three_flavors.yaml) that only the draw order can settle

## Answers to the questions in #1896

| Question | Answer |
|---|---|
| Blank or zero? | `0` is a score. `-` is a blank. `~` means the voter skipped the race on purpose. |
| Comments? | A `notes` field and the note on a ballot row [survive a load and save](#comments-or-a-notes-field). Other comments may be lost. |
| Privacy? | Anonymous ballots only: no names, emails or voter IDs. |
| Imports? | Into a draft or test election only. |
| Several races? | One file per race. |
| Versions? | `format_version: 1`. A tool stops at a version it does not know. |

## What each tool keeps today

| | Library case file | Library [JSON contract](../input_schema.md) | BetterVoting JSON download | BetterVoting CSV download | Lab, **Copy scores** |
|---|---|---|---|---|---|
| Title | yes | yes | yes | no | no |
| Description | yes | **no** | yes | no | no |
| Method and seats | yes | yes | yes | no | no |
| Choices, in order | yes for scores; a ranked file misses a choice nobody ranked | same | yes | yes | yes |
| Blank is not 0 | yes for scores; a blank **ranked** ballot is misread | same | yes | yes, an empty cell | yes, an empty cell |
| Repeated ballots | one row with a count | one row with a count | one row each | one row each | one row each |
| Draw order | yes | yes | yes, once counted | no | no |
| Status (draft, open, closed) | no | no | yes | no | no |
| Notes on the election | only as the description | no | no field | no | no |
| Notes on a ballot | yes | **no** | no field | no | no |
| Voter names | only as a ballot note | no | never | never | yes |

The misread is real: the engine takes a ranked row holding only `-` as a vote for a choice called "-".

## The fields

| Field | Holds | |
|---|---|---|
| `format_version` | `1` | **new** |
| `election_title`, `scenario_description` | the public title and description | |
| `race_title` | the race's own title, when the election has several races | **new** |
| `election_status` | `draft`, `finalized`, `open`, `closed` or `archived` (BetterVoting's words), or `example` | **new** |
| `voting_method`, `num_winners` | the method and the seats | |
| `candidates` | every choice, in ballot order | **new** |
| `lot_numbers` | the [draw order](../tiebreak_ladders.md); the first name wins a tie | |
| `eligible_voters`, `quorum` | for a race that needs a [minimum turnout](../../topics/quorum.md) | |
| `ballots` | the grid below | |
| `expected_winners`, `expected_outcome` | the known winners, or that nobody won, so a reader can check its own count | |
| `notes` | anything worth keeping about the election | **new** |

A reader needs `voting_method`, `num_winners` and `ballots`. A tool that exports a file also writes `format_version` and `candidates`.

The format in [bettervoting#778](https://github.com/Equal-Vote/bettervoting/issues/778) dropped `candidates`, so the names could not drift away from the columns. It is back because a ranked grid has no row of names, and because long names need short codes. If the list and the first row of the grid disagree, a tool must stop.

### Ballot rows

| Row | Means |
|---|---|
| `5,0,-` | 5, then a real 0, then a blank |
| `12 × 5,3,0` | twelve ballots like this. A count is always 6 or more, so nobody takes it for a score |
| `Mint>Chocolate=Vanilla` | Mint first, the other two equal second |
| `Mint>>Vanilla` | Mint first, second place skipped, Vanilla third |
| `-` in a ranked race | a blank ballot |
| `5,2,0   # Abby` | the text after `#` is this ballot's note |

The other marks (`~`, `&`, `?`, `%`) keep the meanings in [Eight lines of CSV](../../../YAML_library/csv_ambiguity.md).

A name that holds a comma, a colon, `>`, `=`, `#` or a double quote can break the grid. Give those choices short codes and use the codes in the grid and in `lot_numbers`:

```yaml
candidates:
  - {code: C1, name: "Smith, Jo"}
  - {code: C2, name: "Lee, Ann", note: "Withdrew after the ballots were printed."}
```

A choice can also have a `note` and a `url`.

### Rules for every tool

1. **No version number** means version 1. The Library's flat case files, more than 700 of them, stay valid. About 30 older files nest their races, and those are not version 1.
2. **A higher version number** than the tool knows: stop and say so.
3. **A field the tool does not know:** keep it and write it out again. It must not change the count. A tool's own fields start with its name, like `bv_results_url` or the Labs' `lab_report`, which holds their count.
4. **A new field that can change the count** needs a new version number.
5. **Something the tool cannot keep:** say what was left out in `notes`.
6. **Put quotes around names and titles.** Without them, some YAML readers turn a choice called `No` into "false".
7. **One race per file.**
8. **Never export a real voter's name, email or ID.** The names in our examples are invented.

## Comments or a `notes` field?

Most YAML readers throw comments away. We loaded and saved a file with the usual Python and JavaScript readers (PyYAML and `yaml`):

| Where you write it | After load and save | Use it for |
|---|---|---|
| `# text` between the fields | **lost** | hints to the person editing the file |
| `# text` on a ballot row | **kept**, because the whole grid is one piece of text | a note on that ballot |
| `notes: \|-` | **kept** | anything that must survive |

So a tool that turns the grid into ballots must keep each row's note with its ballot. More than 1,200 ballot rows in the Library already have one.

## Does it hold a real election?

We wrote all 229 frozen BetterVoting downloads in this repository as version 1 files and read them back. That is 466 races and 25,836 ballots. Every choice, score, rank and blank came back the same, and the Python and JavaScript readers agreed on every file.

It also showed what the format needs: 13 blank ranked ballots, 19 ballots that skip a rank, 3 races with a choice nobody ranked, and 7 races that need short codes. In 44 ranked races some choices have rank 0. BetterVoting counts rank 0 as not ranked, so the file leaves those choices out.

This was a one-time check with a throwaway script. It did not cover descriptions, links or settings. The checks to build are in the [round-trip plan](round_trip_checks.md).

## Why not use a format that exists?

None of these holds scores, ranks, blanks, seats, a draw order and notes together. We took ideas from each.

| Format | What we took | What is missing for us |
|---|---|---|
| [ABIF](https://electowiki.org/wiki/ABIF) | scores and ranks in readable rows, with counts and `#` comments | seats, method, draw order |
| [Condorcet Election Format](https://github.com/CondorcetVote/CondorcetElectionFormat) | a clear way to write a blank ranked ballot | scores |
| [PrefVote YAML](https://github.com/ikluft/prefvote/blob/main/doc/PrefVote_YAML_input.md) | short codes for long names | scores, notes |
| [PrefLib](https://github.com/PrefLib/PrefLib-Data/blob/main/FORMAT_SPECIFICATION.md) | a header that names every choice | scores, method, seats |
| [Pabulib](https://pabulib.org/format) | a real `comment` field beside the data | it is made for budgets, not seats |
| [NIST cast vote records](https://pages.nist.gov/CastVoteRecords/) | a blank and an unclear mark are different things; notes are real fields | a file a person can read |

The JSON contract stays as the strict form for programs. It is made from the case file, so it needs the new fields too.

## First step

**Teach the Library to read version 1.** It needs no other project and fixes a real misreading:

- read `candidates`, with or without codes
- read `-` alone on a ranked row as a blank ballot, and `~` as a skipped race
- stop on `format_version: 2`
- pass the description and the notes on to the JSON contract

Done means the three examples and one hard file (a comma in a name, a blank ranked ballot, a skipped rank, a field nobody knows) are in the test suite.

Then, each on its own:

1. **Library:** make the [existing converter](../../../YAML_library/1_positive/01_convert_json_yaml.py) write version 1 from a BetterVoting download.
2. **Lab:** the **Full report** already saves an election. Next comes a button that opens one.
3. **BetterVoting:** a YAML download next to JSON and CSV. That is their code and their decision.

## Open decisions

| Question | Suggestion |
|---|---|
| One race per file, or a whole election in one file? | One race. More than half of our BetterVoting downloads have several races, so an election becomes a few files with the same `bv_election_id`. |
| Should the files show which ballots in two races came from the same voter? | Not in version 1. In a small group that link can reveal who voted. |
| Should BetterVoting accept a draw order from a file? | For test elections only. Otherwise a tied election can have another winner after a round trip. |
| Should the file say whether voters could abstain? | Wait for [bettervoting#1485](https://github.com/Equal-Vote/bettervoting/issues/1485). |
| Who owns the version number? | The Library, until another project adopts the format. |

Version 1 has no place for write-in votes. None of the 229 downloads has one.

*Up: [Tabulation engines](../README.md) · next: [the round-trip plan](round_trip_checks.md)*
