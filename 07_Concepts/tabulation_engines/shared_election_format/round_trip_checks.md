# Round-trip checks for the shared election file

**Level: reference · deep dive**

**One line:** send an election from one tool to another and back, then compare; this page says what must come back, and whose code has to change first.

The format itself is in [One election file for every voting tool](README.md).

## What must come back

| Compare | Rule |
|---|---|
| Title, method, seats | the same |
| Choices | the same names in the same order |
| Ballots | the same ballots, each the same number of times. The order may change, and `12 × 5,0` equals twelve rows of `5,0` |
| Blanks | a blank stays a blank and a 0 stays a 0 |
| Draw order | the same, or the file says in `notes` that the tool made its own |
| Notes and unknown fields | the same text |
| Winner | the same |

## Library to BetterVoting and back

| Step | Today | What has to change |
|---|---|---|
| 1. Make a draft election from the file | [our script](../../../STARVote_LH_tabulation_engine/tools_adam/create_bv_test_election.py) makes test elections from a setup typed by hand | **BetterVoting:** open a YAML file as a draft. Until then, ours: let the script read the file |
| 2. Add the test ballots | the same script. [bettervoting#1764](https://github.com/Equal-Vote/bettervoting/pull/1764) (not merged) adds ballots from a CSV file | **BetterVoting:** read them from the YAML file, and keep them as test ballots |
| 3. Keep the notes and unknown fields | no field for them | **BetterVoting:** a place to store them |
| 4. Count with the file's draw order | BetterVoting always draws its own | **BetterVoting:** accept `lot_numbers` for a test election |
| 5. Download the file | JSON and CSV only | **BetterVoting:** a YAML download. Until then, ours: the [converter](../../../YAML_library/1_positive/01_convert_json_yaml.py) turns the JSON into version 1 |
| 6. Compare | nothing does this | ours: one comparison script |

These do not come back, even when all of that is built:

- **the order of the ballots.** BetterVoting shuffles them in every download, on purpose
- **voter names and ballot notes.** An export of a real election must not have them
- **the marks `~`, `&`, `?` and `%`.** BetterVoting has one kind of blank, so they all become `-`

### The half we can build now

Go the other way: BetterVoting download → version 1 file → compare with the download. The repository already has 229 frozen downloads with 466 races, so this needs no new election and no change in BetterVoting. A throwaway script passed on all of them. The real one belongs in the test suite.

BetterVoting's method names map like this:

| BetterVoting | In the file |
|---|---|
| `STAR`, one seat | `STAR` |
| `STAR`, more seats | `Bloc STAR` |
| `STAR_PR` | `allocated` |
| `Approval` | `Approval`, or `Approval_Multi_Winner` |
| `RankedRobin` | `RankedRobin` |
| `IRV` | `RCV-IRV` |
| `STV`, `Plurality` | the same |

## Lab to Library and back

All of this is our own code. BetterVoting is not involved.

| Step | Today | What has to change |
|---|---|---|
| 1. Save the election from the Lab | **Copy scores** copies the grid, without the method or the draw order. **Copy link** keeps the draw order too, but only the Lab can open it | **Lab:** a **Save election** button |
| 2. Count the file in the Library | works for a STAR file with plain names | Library: the [first step](README.md#first-step) |
| 3. Open the file in the Lab | the new Lab cannot open files. The earlier one [reads simple files](https://github.com/masiarek/star-voting-library/blob/master/YAML_library/validation/README.md), but refuses a blank and any field it does not know | **Lab:** an **Open election** button that takes blanks, keeps the notes and carries unknown fields |
| 4. Compare | nothing does this | ours: save, open, save again. The two files must be the same |

Voter names come back here, because the Lab's voters are invented.

A Lab that cannot count a file must say so and stop. The STAR Lab should refuse a ranked file, and never show a wrong winner.

## The test files

- the three [examples](README.md#what-it-looks-like)
- one hard file: a comma in a name, a blank ballot, a skipped rank, a repeated row, a ballot note, a choice nobody ranked, and a field no tool knows
- one file with `format_version: 2`, which every tool must refuse

*Up: [the shared election file](README.md)*
