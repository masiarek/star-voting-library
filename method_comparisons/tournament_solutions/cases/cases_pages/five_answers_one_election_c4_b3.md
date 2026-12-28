---
search:
  exclude: true
---

# Five defensible answers, one three-ballot election (tournament solutions)

*Generated from [`five_answers_one_election_c4_b3.yaml`](../five_answers_one_election_c4_b3.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Ranked Robin (RCV-RR / Copeland)](../../../../05_Ranked_Robin/01_Learn/README.md) · **1 seat** · **Expected winner:** A

## Scenario

The smallest election that makes the whole tournament-solutions literature necessary. Three voters, four candidates, ballots that are just one ranking rotated: A>B>C>D, B>C>D>A, D>A>B>C. Every head-to-head is decided (no ties), so the pairwise results form a genuine TOURNAMENT — a complete directed graph. There is no Condorcet winner: D beats A, so the top of the graph cycles. Now the famous C1 rules, which read ONLY that graph, split four ways (five, until 2026-08-19 — Ranked Robin's tiebreak used to supply a fifth answer, B, and that turned out to be an engine bug rather than a rule): Top cycle / Schwartz = {A, B, C, D} (everyone); Uncovered set = Banks set = Bipartisan set = {A, B, D} (C is COVERED — B beats C and beats everyone C beats, so C is strictly redundant); Copeland set = {A, B} (both win 2, C and D win 1); Slater set = Markov set = {A}. Five different answers to "who should win," each with a published defense, from three ballots. Ranked Robin is the Copeland set, so the engine lands on {A, B} and must break the tie. Its 1st Degree tiebreaker asks for the margins among the FINALISTS only, and with exactly two finalists that is a single number — their own head-to-head, which A wins 2-1. So Ranked Robin elects A, agreeing with Slater and Markov, and the tiebreak never leaves the tournament: who-beat-whom is C1 information, margins or no margins. Ranked Robin does leave C1, but one rung lower down. Its 2nd Degree compares margins over the WHOLE FIELD, and those are not in the tournament at all — on these ballots they run the other way (B +3 vs A's +1), which is exactly the answer this engine printed until 2026-08-19, when it was applying the 2nd Degree in place of the 1st. See 05_Ranked_Robin/03_Criteria/rr_tiebreaks/degrees_of_ties.md. This is Figure 3.3 of Brandt, Brill & Harrenstein, "Tournament Solutions" (Handbook of Computational Social Choice, 2016, ch. 3), turned back into ballots — the chapter gives the graph, and McGarvey's theorem guarantees some profile produces it; this three-voter rotation is one. Candidate labels are kept as bare A/B/C/D deliberately, matching the figure, so the book can be read side by side with the tabulation. Verified two ways: the LH engine's Ranked Robin below, and pref_voting's independent C1 module via tournament_solutions_report.py. This is also the picture every write-up of the subject opens with. Wikipedia's "Tournament solution" leads with A = {1,2,3,4} and the pairs (1,2) (1,4) (2,4) (3,1) (3,2) (4,3); read 3=A, 1=B, 2=C, 4=D and that is this matrix, arrow for arrow. Not a coincidence: there are exactly four tournaments on four vertices up to relabelling and only ONE is strongly connected, so every four-candidate election with a cycling top and no pairwise ties draws this graph. LH-only as a file, but NOT because BetterVoting can't count it — the earlier note claiming that was wrong. Exactly two candidates tie and they played each other, so BV's head-to-head rung settles it deterministically (tieBreakType "none") and elects A. The same profile is live on BV under tree names as BV2270 (8h4bvh): Alder=A, Birch=B, Cedar=C, Dogwood=D. The two engines now agree on A — BV's head-to-head rung IS the 1st Degree for two finalists — and pref_voting still declines to choose, returning the leader set {A, B}, which is the honest position for a library that implements the tally and not the tiebreak.

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
A>B>C>D
B>C>D>A
D>A>B>C
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- Ranked Robin (RCV-RR / Copeland) Method (single winner) ---
 Tabulating 3 ballots (ranked ballots).

Ballots:
     1 × A > B > C > D
     1 × B > C > D > A
     1 × D > A > B > C

Round-Robin — every pair, head-to-head (For – Against):
   A  beats B   2 – 1
   A  beats C   2 – 1
   D  beats A   2 – 1
   B  beats C   3 – 0
   B  beats D   2 – 1
   C  beats D   2 – 1

--- Pairwise (Round-Robin) Matrix ---
Head-to-head / pairwise comparison — the Ranked Robin tally
Legend: For - Equal Support - Against   (row vs column)
      |     A     |    B     |    C     |    D     |
----------------------------------------------------
  A > |    ---    |2 - 0 - 1 |2 - 0 - 1 |1 - 0 - 2 |
  B > | 1 - 0 - 2 |   ---    |3 - 0 - 0 |2 - 0 - 1 |
  C > | 1 - 0 - 2 |0 - 0 - 3 |   ---    |2 - 0 - 1 |
  D > | 2 - 0 - 1 |1 - 0 - 2 |1 - 0 - 2 |   ---    |

Win–loss record — Copeland score = wins + ½·ties (highest score wins; ties broken by the Ranked Robin degrees, then lot order):
    #  Candidate  W–L–T  Copeland  Margin  vs finalists  Beats
    1  A          2–1–0         2      +1            +1  B, C
    2  B          2–1–0         2      +3            -1  C, D
    3  C          1–2–0         1      -3             —  D
    4  D          1–2–0         1      -1             —  A

Winner — Ranked Robin (RCV-RR): A
   *** 2 candidates tie for the most wins (A, B) — tied on the tally, not a cycle (some of them beat others head-to-head, but no loop closes). Resolved by the 1st Degree tiebreaker: A has the greatest sum of win margins over the other finalists (+1).
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (4 of 4): A, B, C, D
   Outside (0):        —
   More than one member ⇒ NO Condorcet winner: the top of the tournament is a
   cycle, so the strongest "candidate" is a set, not a person. Which member of
   the set should win is exactly what Minimax / Ranked Pairs / Schulze disagree
   about — see 05_Ranked_Robin/01_Learn/cycle_resolution.md.
   Note: the Copeland leaders (A, B) are only part of the set — the
   win–loss table's top block understates how wide the contention is.
   Ranked Robin (RCV-RR) winner A is INSIDE the Smith set. ✓
      Guaranteed: Ranked Robin (Copeland) is Smith-efficient — every member of
      the set outscores every outsider, so the top of the win–loss table is
      always inside the set, however the tie among them is then broken.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/five_answers_one_election_c4_b3_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/tournament_solutions/cases/five_answers_one_election_c4_b3.yaml
```

## See also

- [Condorcet efficiency (topic hub)](../../../../07_Concepts/topics/condorcet/README.md)
- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Vote splitting (worked set)](../../../split_voting/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [copeland_vs_clones_c5_b3](copeland_vs_clones_c5_b3.md) · [star_elects_a_covered_candidate_c4_b5](star_elects_a_covered_candidate_c4_b5.md)
