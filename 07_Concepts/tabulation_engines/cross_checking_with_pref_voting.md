# Cross-checking the LH engine with `pref_voting`

The Library checks selected counts with [`pref_voting`](https://github.com/voting-tools/pref_voting), a separate implementation of voting methods. For [RCV-IRV](../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md), which counts ranked ballots by instant runoff, a tie for last place can change which answers are possible.

→ engine: [the pref_voting engine](../../STARVote_LH_tabulation_engine/tools_adam/pref_voting_tabulation_engine/README.md) · test: [`tests/test_pref_voting_crosscheck.py`](../../STARVote_LH_tabulation_engine/tests/test_pref_voting_crosscheck.py).

---

## Why have a second engine at all?

The Library’s counting program builds on Larry Hastings’ `starvote` and uses `pyrankvote` for instant runoff. The comparison program prepares the same preferences for a second count in `pref_voting`. Agreement provides evidence about the tested examples. The programs share some input preparation, so they can still share a mistake there.

## What it can and can't check

| Method | Cross-checked? | Notes |
|--------|:---:|-------|
| **[Condorcet winner](../topics/condorcet/README.md)** | ✅ always | tie-aware on both sides (equal scores = no preference) |
| **RCV-IRV** | ✅ | truncation preserved (unranked = exhausted, like the LH engine) |
| **Plurality** | ✅ | first-choice (top score) winner |
| **Copeland** | Extra result | See the separate [Ranked Robin report](../../STARVote_LH_tabulation_engine/tools_adam/pref_voting_tabulation_engine/README.md#ranked-robin-report-independent-cross-check) for a comparison of head-to-head wins |
| **Borda** | Extra result | Only the second program reports it here |
| **STAR** | ❌ not wired | `pref_voting` **does** have STAR — `grade_methods.star` on a `GradeProfile` (verified on 1.18.1) — but our guard script doesn't feed it scores yet (it derives rankings). Until it's wired, STAR's runoff is covered by the [STAR positive tests](../../STARVote_LH_tabulation_engine/tests/test_single_winner_positive.py). |

For instant runoff, a score of zero leaves a candidate unranked. Equal positive scores follow the example’s priority order. A ballot with no remaining ranked choice stops contributing to that count. Pairwise comparisons keep equal scores tied. With [zero scores throughout](../../method_comparisons/zero_support_election/README.md), neither instant runoff nor Plurality has a first choice to compare. The tool labels both rows “no rankings to compare” and still checks the head-to-head result.

## How ties are handled (the important subtlety)

In the [seven-ballot chocolate example](../../method_comparisons/split_voting/_main/_main_pages/08b_smallest_spoiler_star.md), Vanilla has three first choices. Milk Chocolate and Dark Chocolate have two each. Each chocolate voter prefers the other chocolate to Vanilla.

- **Eliminate one candidate at a time.** Whichever chocolate stays gains two votes and wins 4–3. Either chocolate can win, depending on the tie decision.
- **Eliminate both tied candidates together.** Vanilla is the only choice left. The comparison prints this separate result when it differs.

The check uses [`instant_runoff_put`](https://pref-voting.readthedocs.io/en/latest/iterative_methods.html#pref_voting.iterative_methods.instant_runoff_put) to try each possible single elimination at a tie. The Library’s winner must be reachable by this rule. A match checks the outcome against the set of possible winners. It leaves the choice of tiebreak unverified. Many tied candidates can make this check slow.

## Current status

The [automated comparison](../../STARVote_LH_tabulation_engine/tests/test_pref_voting_crosscheck.py) names the example sets it checks and reports any winner outside the allowed set. The result applies to those cases and counting conventions.

## Run it yourself

From the repository root with [uv](https://docs.astral.sh/uv/) installed, try the chocolate case and the comparison tests.

```bash
./star compare method_comparisons/split_voting/_main/08b_smallest_spoiler_star.yaml
uv run --group docs pytest -q STARVote_LH_tabulation_engine/tests/test_pref_voting_crosscheck.py
```

Two companion reports cover additional methods and checks.

```bash
uv run …/pref_voting_tabulation_engine/ranked_robin_report.py FILE.yaml         # the independent Copeland third opinion
uv run …/pref_voting_tabulation_engine/cycle_resolution_report.py FILE.yaml     # Minimax / Ranked Pairs / Schulze / Split Cycle / Stable Voting
uv run …/pref_voting_tabulation_engine/cycle_resolution_report.py FILE.yaml --drop Bryce   # …and the same field minus a candidate
```

`cycle_resolution_report.py` is what makes the [cycle-resolution](../../05_Ranked_Robin/01_Learn/cycle_resolution.md) and [Split Cycle](../topics/condorcet/split_cycle.md) pages runnable rather than asserted: it prints the pairwise margins, the Smith set, and every cycle-resolution rule's winner *set*, tagged by [Fishburn class](../topics/condorcet/condorcet_reading_list.md). The `--drop` flag re-runs the same ballots with a candidate removed, which is how a spoiler or IIA failure gets demonstrated. It's a *report*, not a guard — there's no LH result to compare against.

The pytest **skips cleanly** if `pref_voting` isn't installed, so it never blocks the core suite. Declared as the `crosscheck` optional-dependency extra in the engine's `pyproject.toml` (`pip install -e .[crosscheck]`).

## Speaking `pref_voting`: its five election-data classes, in our vocabulary

`pref_voting`'s [election-data overview](https://pref-voting.readthedocs.io/en/latest/edata_overview.html) organizes everything around five input classes. They map cleanly onto this library's terms — useful when reading its docs or wiring a new cross-check:

| `pref_voting` class | Their definition (paraphrased) | Our term, in STAR context |
|---|---|---|
| `Profile` | each voter submits a **linear order** | a **strict, complete ranked profile** — the theory default the [glossary's profile entry](../GLOSSARY.md) warns is *silently* assumed; our guard script builds one from scores when ballots have no ties |
| `ProfileWithTies` | a **(truncated) ranking** | **weak ranks** / truncated ballots — what real ranked ballots look like; `ranked_robin_report.py` switches to it the moment ballots tie or truncate |
| `GradeProfile` | an **assignment of grades** to each candidate | the **score ballot itself** — a STAR 0–5 ballot *is* a grade profile ([score ballot](../scores_and_ranks/score_ballot.md); the grade-primitive view: [grading as a rival primitive](../scores_and_ranks/grading_as_a_rival_primitive.md)) |
| `UtilityProfile` | each voter submits a **utility function** (real numbers) | not a ballot — the **simulation-side latent preference** behind [VSE](../topics/what_makes_a_good_winner.md) (a ballot is a lossy encoding of it: [the fidelity ladder](../scores_and_ranks/fidelity_ladder.md)) |
| `SpatialProfile` | voters & candidates as points in **issue space** | the **[spatial model](../topics/spatial_voting_model.md)** — utility = −distance; the electorate model behind the simulations and the median voter theorem |

Note the wording shift in their own definitions: classes 1–3 "represent **an election**" (things voters actually submit), classes 4–5 "represent **a situation**" (models of the electorate you can't collect on a ballot). That's the same line this library draws between ballot types and simulation models.

## Other independent calculators (quick hand-checks)

For a fast manual second opinion on a *ranked* example, Rob LeGrand's [**ranked-ballot voting calculator**](https://www.cs.angelo.edu/~rlegrand/rbvote/calc.html) computes the winners under many ranked methods (Condorcet variants, Borda, Hare/IRV, Coombs, Bucklin…). Handily, it takes the **same `count:A>B>C` ballot syntax** our RCV-IRV YAMLs use — so you can paste a file's ballots straight in. It also ships ready-made teaching inputs (the Tennessee example, a "Hare jumps to extremes" center squeeze, and a Hitler/Washington/Stalin case). Use it as a sanity check, not an automated guard — the `pref_voting` cross-check above is the gate.

## Mining `pref_voting` for new teaching scenarios (balance-aware)

`pref_voting` ships profile **generators** (`generate_profiles`, spatial models) and axiom checkers (monotonicity, no-show, etc.) that can *find* fresh paradox cases automatically — a great source for the [paradoxes & whoops gallery](../../method_comparisons/paradoxes_and_whoops/README.md).

**House rule when mining:** respect the gallery's [balance ledger](../../method_comparisons/paradoxes_and_whoops/README.md#balance-ledger). The generators make IRV failures especially easy to surface — so deliberately search for cases that embarrass the **score family (STAR/Approval)** and **Condorcet/Ranked Robin** too, not just IRV. A mismatch the cross-check ever flags is itself a candidate teaching case (and a bug report): investigate before adding.
