---
search:
  exclude: true
---

# Flat scores 08 — every ballot flat (BetterVoting counts 0)

*Generated from [`Flat_scores_ties_08_all_flat_zero_count.yaml`](../Flat_scores_ties_08_all_flat_zero_count.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Anchovy

## Scenario

Five voters, every ballot FLAT at a different level: 1s..5s. Each pizza totals 15 — a
3-way tie LH resolves by lot to Anchovy. BetterVoting mis-files ALL FIVE as abstentions,
so its ballot count reads 0. Intersects #1407, BV126 #1052, BV200 #1035. Level 301.
Lesson: 09_Parked/Flat_scores_ties/README.md#case-08  (BV id pending).

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Anchovy | Basil | Caper |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/Flat_scores_ties_08_all_flat_zero_count_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 1: Anchovy 1, Basil 1, Caper 1."> | 1 | 1 | 1 |
| 2 | <img src="../img/Flat_scores_ties_08_all_flat_zero_count_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 2: Anchovy 2, Basil 2, Caper 2."> | 2 | 2 | 2 |
| 3 | <img src="../img/Flat_scores_ties_08_all_flat_zero_count_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 3: Anchovy 3, Basil 3, Caper 3."> | 3 | 3 | 3 |
| 4 | <img src="../img/Flat_scores_ties_08_all_flat_zero_count_ballot_4.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 4: Anchovy 4, Basil 4, Caper 4."> | 4 | 4 | 4 |
| 5 | <img src="../img/Flat_scores_ties_08_all_flat_zero_count_ballot_5.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 5: Anchovy 5, Basil 5, Caper 5."> | 5 | 5 | 5 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Anchovy, Basil, Caper
1, 1, 1
2, 2, 2
3, 3, 3
4, 4, 4
5, 5, 5
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 5 ballots.
Anchovy,Basil,Caper
      1,    1,    1
      2,    2,    2
      3,    3,    3
      4,    4,    4
      5,    5,    5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Anchovy       -- 15 -- Tied for first place
   Basil         -- 15 -- Tied for first place
   Caper         -- 15 -- Tied for first place
 There's a three-way tie for first.

[STAR Voting: Scoring Round: First tiebreaker]
 Compare the tied candidates head to head.
 Whoever lost the most matchups is eliminated.
   Anchovy       -- 0 lost -- Tied for first place
   Basil         -- 0 lost -- Tied for first place
   Caper         -- 0 lost -- Tied for first place
   Equal Support -- 5
 There's still a three-way tie for first.
 Every head-to-head among the tied candidates is a draw, so none of them lost a matchup.

[STAR Voting: Scoring Round: Second tiebreaker]
 The two candidates with the most votes of score 5 advance.
   Anchovy       -- 1 -- Tied for first place
   Basil         -- 1 -- Tied for first place
   Caper         -- 1 -- Tied for first place
 There's still a three-way tie for first.

*(Ties are resolved by choosing the tied candidate with the highest-priority official lot number.)*
    Lot-number priority order: ['Anchovy', 'Basil', 'Caper']

[Tiebreaker: Lot Number Priority]
  Tie among: ['Anchovy', 'Basil', 'Caper']
  Resolved: ['Anchovy', 'Basil'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Anchovy       -- 0 -- Tied for first place
   Basil         -- 0 -- Tied for first place
   Equal Support -- 5
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   Anchovy       -- 15 -- Tied for first place
   Basil         -- 15 -- Tied for first place
 There's still a two-way tie for first.

[STAR Voting: Automatic Runoff Round: Second tiebreaker]
 The candidate with the most votes of score 5 wins.
   Anchovy       -- 1 -- Tied for first place
   Basil         -- 1 -- Tied for first place
 There's still a two-way tie for first.

[Tiebreaker: Lot Number Priority]
  Tie among: ['Anchovy', 'Basil']
  Resolved: ['Anchovy'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Anchovy
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
        Note: Anchovy, Basil and Caper tied at 15 in the Scoring Round, and
              the lot rung (the ballots could not separate them) advanced
              Anchovy and Basil. The * marks who advanced, not who scored
              highest.

                |  * Anchovy  |  * Basil   |    Caper   |
---------------------------------------------------------
    * Anchovy > |     ---     | 0 - 5 - 0  | 0 - 5 - 0  |
      * Basil > |  0 - 5 - 0  |    ---     | 0 - 5 - 0  |
        Caper > |  0 - 5 - 0  | 0 - 5 - 0  |    ---     |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: Anchovy, Basil, Caper (pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Anchovy    1  1  1  1  1  0  |    15   3.0
Basil      1  1  1  1  1  0  |    15   3.0
Caper      1  1  1  1  1  0  |    15   3.0
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/Flat_scores_ties_08_all_flat_zero_count_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/09_Parked/Flat_scores_ties/cases/Flat_scores_ties_08_all_flat_zero_count.yaml
```

## See also

- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [Ballot & terminology basics](../../../../../07_Concepts/topics/ballot_and_terminology_basics.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [Flat_scores_ties_01_baseline_clean](Flat_scores_ties_01_baseline_clean.md) · [Flat_scores_ties_02_runoff_tie_2cand](Flat_scores_ties_02_runoff_tie_2cand.md) · [Flat_scores_ties_03_runoff_tie_split](Flat_scores_ties_03_runoff_tie_split.md) · [Flat_scores_ties_04_scoring_tie_2way](Flat_scores_ties_04_scoring_tie_2way.md) · [Flat_scores_ties_05_scoring_tie_3way_xmyf7k](Flat_scores_ties_05_scoring_tie_3way_xmyf7k.md) · [Flat_scores_ties_06_scoring_tie_4way](Flat_scores_ties_06_scoring_tie_4way.md) · [Flat_scores_ties_07_fully_flat](Flat_scores_ties_07_fully_flat.md)
