# The counting program

Every count in this Library comes from the program in this folder. It reads one election file and prints the whole count, step by step.

Larry Hastings wrote [starvote](https://github.com/larryhastings/starvote), the STAR Voting counter at its heart. This Library keeps an edited copy and adds other voting methods, clearer reports and tests. Problems you find here are ours to fix, so [report them to the Library](https://github.com/masiarek/star-voting-library/issues).

## Count an election

From the Library's main folder:

```bash
./star demo
```

```bash
./star run 01_STAR/02_Examples/cases/02a_c3_b1_three-candidates.yaml --full
```

`./star` counts a temporary copy, so your file stays as it is. First time here? [Contributing](../CONTRIBUTING.md) has the setup. To write your own election, start with [YAML election files](../YAML_library/README.md).

Want to count without installing anything? [Use the Lab in your browser](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first).

## What is in this folder

| Page or folder | What it is for |
|---|---|
| [The program and its options](README_larry_hastings.md) | Run one file, choose a report and read the change log |
| [Everything we added or changed](LH_ENGINE_CHANGES.md) | Voting methods, reports and fixes, in one list |
| [Our edits to starvote itself](FORK_NOTES.md) | The original version and each edit to the counting code |
| [The original README](UPSTREAM_README.md) | Larry Hastings's own guide to the package and its Python commands |
| [Tests](tests/README.md) | How we check that every count still comes out right |
| [Test elections](test_elections/README.md) | Files the original tests use |
| [Election file schema](star_election.schema.json) · [result schema](star_result.schema.json) | For programs that read or write these files |
| `tools_adam/` | Scripts that build the Library's pages, import elections and run simulations |

## Three counting bugs, explained

All three are in the original program. They affect proportional methods, which fill several seats. Each page shows the ballots, the wrong result and the fix used here.

- [Allocated Score counted ballots where it should have added up their weight](BUG_allocated_count_vs_weight.md)
- [Sequentially Spent Score gave different winners when the report was turned off](BUG_sss_verbosity.md)
- [Sequentially Spent Score dropped ballots that gave the winner no stars](BUG_sss_zero_score_ballots.md)

## Check it against other programs

One program can be wrong, so the Library also counts many elections with independent software. See [the tabulation engines](../07_Concepts/tabulation_engines/README.md) and [where BetterVoting and this program differ](../07_Concepts/tabulation_engines/bettervoting_and_the_engine.md).
