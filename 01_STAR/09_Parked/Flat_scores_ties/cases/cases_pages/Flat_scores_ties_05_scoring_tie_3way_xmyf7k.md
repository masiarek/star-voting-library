---
search:
  exclude: true
---

# Flat scores 05 — scoring-round 3-way tie (BV555, xmyf7k)

*Generated from [`Flat_scores_ties_05_scoring_tie_3way_xmyf7k.yaml`](../Flat_scores_ties_05_scoring_tie_3way_xmyf7k.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** A

## Scenario

A 3-way scoring-round tie (A, B, C all at 10) where every score-based tiebreaker
stays tied, so the winner turns on the TERMINAL tiebreak — and that is where LH and
BetterVoting part ways: LH uses a pre-published lot order (deterministic -> A, B
advance, A wins); BV uses its own shuffle (the first run: C, A -> C). BV now repeats
its order on a recount, but on 2026-12-28 its results page showed no counted ballots
here, so there is no BV result to compare (no _bv_export.json). The logic divergence is
working-as-intended, not a bug: BV's ties protocol deliberately skips head-to-head
for 3+ way ties (confirmed on #1379, closing WAI); LH's extra head-to-head-among-tied
rung is a no-op here anyway. What stays open is transparency — surfacing BV's
tie-break steps in the results/JSON export — now tracked in #1432 (builds on the
JSON-v2 export in PR #1419). Precedent: the Ranked Robin analog, rr_tiebreak_lh_vs_bv.md.
Level 201/301. Lesson: 09_Parked/Flat_scores_ties/README.md#case-05
BV: https://bettervoting.com/xmyf7k/results

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
A, B, C, D, E
5, 5, 5, 4, 4
5, 5, 5, 4, 4
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 2 ballots.
Count × A,B,C,D,E
    2 × 5,5,5,4,4

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   A             -- 10 -- Tied for first place
   B             -- 10 -- Tied for first place
   C             -- 10 -- Tied for first place
   D             --  8
   E             --  8
 There's a three-way tie for first.

[STAR Voting: Scoring Round: First tiebreaker]
 Compare the tied candidates head to head.
 Whoever lost the most matchups is eliminated.
   A             -- 0 lost -- Tied for first place
   B             -- 0 lost -- Tied for first place
   C             -- 0 lost -- Tied for first place
   Equal Support -- 2
 There's still a three-way tie for first.
 Every head-to-head among the tied candidates is a draw, so none of them lost a matchup.

[STAR Voting: Scoring Round: Second tiebreaker]
 The two candidates with the most votes of score 5 advance.
   A             -- 2 -- Tied for first place
   B             -- 2 -- Tied for first place
   C             -- 2 -- Tied for first place
 There's still a three-way tie for first.

*(Ties are resolved by choosing the tied candidate with the highest-priority official lot number.)*
    Lot-number priority order: ['A', 'B', 'C', 'D', 'E']

[Tiebreaker: Lot Number Priority]
  Tie among: ['A', 'B', 'C']
  Resolved: ['A', 'B'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   A             -- 0 -- Tied for first place
   B             -- 0 -- Tied for first place
   Equal Support -- 2
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   A             -- 10 -- Tied for first place
   B             -- 10 -- Tied for first place
 There's still a two-way tie for first.

[STAR Voting: Automatic Runoff Round: Second tiebreaker]
 The candidate with the most votes of score 5 wins.
   A             -- 2 -- Tied for first place
   B             -- 2 -- Tied for first place
 There's still a two-way tie for first.

[Tiebreaker: Lot Number Priority]
  Tie among: ['A', 'B']
  Resolved: ['A'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

[STAR Voting: Winner — STAR Voting Method (single winner)]
 A
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
        Note: A, B and C tied at 10 in the Scoring Round, and the lot rung
              (the ballots could not separate them) advanced A and B. The *
              marks who advanced, not who scored highest.

               |    * A     |   * B     |     C     |     D     |     E     |
-----------------------------------------------------------------------------
         * A > |    ---     |0 - 2 - 0  |0 - 2 - 0  |2 - 0 - 0  |2 - 0 - 0  |
         * B > | 0 - 2 - 0  |   ---     |0 - 2 - 0  |2 - 0 - 0  |2 - 0 - 0  |
           C > | 0 - 2 - 0  |0 - 2 - 0  |   ---     |2 - 0 - 0  |2 - 0 - 0  |
           D > | 0 - 0 - 2  |0 - 0 - 2  |0 - 0 - 2  |   ---     |0 - 2 - 0  |
           E > | 0 - 0 - 2  |0 - 0 - 2  |0 - 0 - 2  |0 - 2 - 0  |   ---     |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: A, B, C (pairwise ties)

[Condorcet Loser]
  No strict Condorcet loser; jointly weak Condorcet losers: D, E (winless — pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
A          2  0  0  0  0  0  |    10   5.0
B          2  0  0  0  0  0  |    10   5.0
C          2  0  0  0  0  0  |    10   5.0
D          0  2  0  0  0  0  |     8   4.0
E          0  2  0  0  0  0  |     8   4.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/Flat_scores_ties_05_scoring_tie_3way_xmyf7k_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/09_Parked/Flat_scores_ties/cases/Flat_scores_ties_05_scoring_tie_3way_xmyf7k.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [Flat_scores_ties_01_baseline_clean](Flat_scores_ties_01_baseline_clean.md) · [Flat_scores_ties_02_runoff_tie_2cand](Flat_scores_ties_02_runoff_tie_2cand.md) · [Flat_scores_ties_03_runoff_tie_split](Flat_scores_ties_03_runoff_tie_split.md) · [Flat_scores_ties_04_scoring_tie_2way](Flat_scores_ties_04_scoring_tie_2way.md) · [Flat_scores_ties_06_scoring_tie_4way](Flat_scores_ties_06_scoring_tie_4way.md) · [Flat_scores_ties_07_fully_flat](Flat_scores_ties_07_fully_flat.md) · [Flat_scores_ties_08_all_flat_zero_count](Flat_scores_ties_08_all_flat_zero_count.md)
