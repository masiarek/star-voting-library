---
description: "BetterVoting saves its random tie order in the JSON export. Give the same order to other software to compare winners, or carry it into YAML."
---

# Tie-Breaking in BetterVoting JSON — Format & Mapping to YAML

**Level: reference · deep dive**

**What travels with the file?** The converter can preserve BetterVoting’s tie order in YAML. This lets another program replay a final draw. A [different rule for choosing finalists](three_way_tie_rules.md) may still produce a different winner.

→ For the *rest* of the export — `Election`, `Ballots`, and everything in `Results` other than the lot — see [The BetterVoting JSON export, field-by-field](../../../07_Concepts/tabulation_engines/BV/bv_json_export_format.md).

→ Companion to [The Library's STAR Tie Rule, Step by Step](tie_breaking.md) (the tiebreak *ladder* and the hand-written-YAML side). This page is the **JSON-side reference**: where the order lives in the export, and exactly how it maps to YAML. Implemented in the converter ([`YAML_library/1_positive/01_convert_json_yaml.py`](../../../YAML_library/1_positive/01_convert_json_yaml.py)), guarded by [`tests/test_lot_number_tiebreak.py`](../../../STARVote_LH_tabulation_engine/tests/test_lot_number_tiebreak.py) · Level **301**.

---

## Compare BetterVoting with other software

BetterVoting saves its random order in the export. Give another program the same order before you compare winners. Then the draw can't be the reason they differ.

1. On the results page, choose **Download**, then **Download JSON**. For a quick look, open the results address with the election's ID at the end, such as [BV2388's results](https://bettervoting.com/API/ElectionResult/32drvg).
2. Under `summaryData`, find `tieBreakOrder` for each candidate and sort from 0 up. In BV2388 that gives Mint, Vanilla, Chocolate.
3. Give that order to the other program and count the same ballots.

| Program | Where the order goes | BetterVoting's order | Reversed |
|---|---|---|---|
| STAR Voting Library | `lot_numbers: [Mint, Vanilla, Chocolate]` in the YAML file | Vanilla | Chocolate |
| Larry Hastings' starvote | `tiebreaker=starvote.predefined_permutation_tiebreaker(["Mint", "Vanilla", "Chocolate"])` | Vanilla | Chocolate |
| [Eric Gorr's calculator](https://condorcet.ericgorr.net/) | Under Ties, choose **Break with a fixed order…** and enter `Mint, Vanilla, Chocolate` | Vanilla | Chocolate |

[BetterVoting elected Vanilla](https://bettervoting.com/32drvg/results), and with its order the other three agree. The ballots are in [Ice Cream Ties](ice_cream_ties.md#a-draw-picks-the-winner).

**Still a different winner?** Then the programs use different rules. In [BV2389](ice_cream_ties.md#four-ballots-three-winners) three programs elect three different flavors, and no order changes that. With three or more tied, Eric's calculator can also [differ from BetterVoting when you set a fixed order](tie_comparison_study.md#eric-gorrs-calculator).

**When did BetterVoting start saving the order?** In May 2026. [Issue #1296](https://github.com/Equal-Vote/bettervoting/issues/1296) and [PR #1297](https://github.com/Equal-Vote/bettervoting/pull/1297) made the order repeatable and added `tieBreakOrder`. [PR #1373](https://github.com/Equal-Vote/bettervoting/pull/1373) added `perm`, the same order as one list. [Issue #1417](https://github.com/Equal-Vote/bettervoting/issues/1417) had asked for a draw that a re-count can repeat, and was closed as done in July. An order published before voting is still an open request, [#1063](https://github.com/Equal-Vote/bettervoting/issues/1063).

---

## Why the order is in the file at all

BetterVoting’s [shuffle](https://github.com/Equal-Vote/bettervoting/blob/4b2d42732587b2c37ae1c08e1ad5a279fb4eead2/packages/backend/src/Tabulators/shuffleCandidatesForRandomTiebreak.ts#L31-L43) is repeatable for a given version, race ID, raw ballot count and original candidate order. The raw count may exceed the number of ballots included in the tally. To replay the final priority step, use the order in the same export as the results.

---

## Where the order lives in the JSON

The export's `Results[]` carries the tie-break order in up to three related places. The converter reads them in this order of preference:

1. **`Results[].perm`** — a list of candidate **UUIDs** in **the order they were drawn, first one first**. This *is* the lot order; `perm[0]` wins any tie it's part of.
2. **`Results[].summaryData.candidates[].tieBreakOrder`** — a per-candidate integer, and **the smallest number wins a tie**. This is the same information spread across the candidates (`perm` is just the candidates sorted by `tieBreakOrder`). Used **only as a fallback** when `perm` is missing (older exports).
3. **Neither present** — the export carries no official order. The converter does **not** invent one; it omits `lot_numbers` (see [the three input shapes](#the-three-input-shapes)).

`Results[].elected` is the winner BetterVoting computed. It is **not** used to build the order — it's the answer key the converter and tests check our tabulation against.

Here is the relevant slice of the Ice Cream export (UUIDs are BetterVoting's):

```jsonc
"Election": {
  "races": [{
    "candidates": [
      { "candidate_id": "c-rp3", "candidate_name": "Chocolate" },
      { "candidate_id": "c-ymx", "candidate_name": "Chocolate Chip" },
      { "candidate_id": "c-p4q", "candidate_name": "Fudge Brownie" },
      { "candidate_id": "c-34j", "candidate_name": "Vanilla" },
      { "candidate_id": "c-dym", "candidate_name": "Strawberry" },
      { "candidate_id": "c-gt7", "candidate_name": "Mango" }
    ]
  }]
},
"Results": [{
  "votingMethod": "STAR",
  "elected": [{ "id": "c-dym", "name": "Strawberry" }],
  "perm": ["c-dym", "c-p4q", "c-gt7", "c-ymx", "c-34j", "c-rp3"],
  "summaryData": {
    "candidates": [
      { "id": "c-dym", "tieBreakOrder": 0 },   // Strawberry
      { "id": "c-p4q", "tieBreakOrder": 1 },   // Fudge Brownie
      { "id": "c-gt7", "tieBreakOrder": 2 },   // Mango
      { "id": "c-ymx", "tieBreakOrder": 3 },   // Chocolate Chip
      { "id": "c-34j", "tieBreakOrder": 4 },   // Vanilla
      { "id": "c-rp3", "tieBreakOrder": 5 }    // Chocolate
    ]
  }
}]
```

In this example, sorting by increasing `tieBreakOrder` reproduces `perm`. If both fields are present, check that they contain each candidate exactly once and agree before relying on them.

---

## The mapping to YAML

The converter turns that order into the race's `lot_numbers:` list:

| JSON (source) | YAML (result) | Rule |
|---|---|---|
| `Results[].perm` (UUIDs) | `lot_numbers:` (cand_ids) | Translate each UUID to its `cand_id`, **preserving order**. |
| `summaryData[].tieBreakOrder` | `lot_numbers:` (cand_ids) | Fallback: sort candidates by `tieBreakOrder` ascending, then translate. |
| candidate UUID → name | `cand_id` | `cand_id` is the candidate's **real name** now, so the UUID `c-dym` becomes `Strawberry`. |
| `Results[].elected` | `expected_results.winners` | The answer key; checked, not used to build the order. |

Two invariants worth stating plainly:

- **First in the list wins.** The tied candidate nearest the start of `perm`, with the smallest `tieBreakOrder`, wins. This carries straight through to `lot_numbers`, where the first name wins too.
- **Order is all that matters.** The UUIDs themselves are discarded; only the resulting sequence of `cand_id`s is kept.

### Worked mapping — Ice Cream

```
perm (UUIDs):   c-dym   c-p4q          c-gt7   c-ymx            c-34j     c-rp3
                  │        │              │       │               │         │
UUID → cand_id:   ▼        ▼              ▼       ▼               ▼         ▼
lot_numbers:  Strawberry, Fudge Brownie, Mango, Chocolate Chip, Vanilla, Chocolate
```

…which is exactly what lands in the generated file:

```yaml
lot_numbers: [Strawberry, Fudge Brownie, Mango, Chocolate Chip, Vanilla, Chocolate]
```

(In this particular election the lot is never actually consulted — five-star and score settle both ties first. The order is carried anyway, so the file stays faithful and reproducible if the ballots ever change. See the full trace in [The Library's STAR Tie Rule, Step by Step](tie_breaking.md).)

---

## The three input shapes

What the converter emits depends on what the export carries:

| Export carries | `lot_numbers` in the YAML | If the same tied candidates reach the last step… |
|---|---|---|
| `perm` | written from `perm` | …uses BetterVoting’s priority. |
| no `perm`, but `tieBreakOrder` | written from `tieBreakOrder` | …uses BetterVoting’s priority. |
| neither | **omitted** | …falls back to CSV column order — which **need not** match BetterVoting. |

If neither field is present, the converter omits the list. Treat the column order as a local fallback. Regenerating BetterVoting’s order requires the original inputs and the matching shuffle implementation. Record any missing evidence in the report.

---

## How this is guarded

[`tests/test_lot_number_tiebreak.py`](../../../STARVote_LH_tabulation_engine/tests/test_lot_number_tiebreak.py) exercises all three shapes against a perfect symmetric tie (where the lot is the *only* decider, so the checks aren't vacuous):

- `perm` → `lot_numbers`, reproduces `elected`;
- `tieBreakOrder` fallback when `perm` is absent;
- no sequence → `lot_numbers` omitted, column-order fallback;
- a **self-check**: scrambling the order makes the engine **disagree** with `elected`, proving the result genuinely hinges on the carried order.

---

## See also

- **BetterVoting's official tie-breaking protocol** — the source of the order carried in the export (their "Random Tie-breakers" section describes the candidate shuffle that becomes `perm`): <https://docs.bettervoting.com/help/ties.html>
- [The Library's STAR Tie Rule, Step by Step](tie_breaking.md) — the tiebreak ladder (both rounds) and what you may set in a **hand-written** YAML.
- [STAR Voting — Education & Test-Case Library](../../../readme.md) — the converter in the overall pipeline.
- Glossary: **Tiebreaker** — [Glossary — voting methods & criteria](../../../07_Concepts/GLOSSARY.md)
