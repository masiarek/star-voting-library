---
search:
  exclude: true
---

# Three-way dead-rung tie — published order A,B,C elects A

*Generated from [`three_way_dead_rung_A.yaml`](../three_way_dead_rung_A.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** A

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/vx89hj) · **[results ↗](https://bettervoting.com/vx89hj/results)** (election `vx89hj` · test `BV2285`).

**Official tie-break (lot) order:** A > B > C — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

A perfectly symmetric THREE-candidate dead-rung tie (the 3-candidate analog of
BV jfk7pd). Three ballots, each a rotation: A 4/0/0, B 0/4/0, C 0/0/4. Every
candidate totals 4, every pairwise is 1-1, and nobody scored a 5, so the
five-star rung is a DEAD RUNG (0-0-0). Nothing on the ballots separates the
three — the winner is decided ONLY by the lot order. This file pins the
published order [A, B, C], so A wins. Its siblings (_B, _C) use rotated orders
and elect B and C from the identical ballots: three candidates, three possible
winners.

These exact ballots are now live on BetterVoting as BV2285 (vx89hj). BV's
tie-break is a SEEDED SHUFFLE labelled "random", and on this election it drew
the order A, B, C — the same order this file publishes — so BV also elects A
and this file reproduces the live result exactly. Do not read that agreement as
the ballots choosing A: it is one draw out of three, recorded rather than
derived. Two things the live election shows that the 2-candidate jfk7pd cannot:
the lot fires TWICE (once to pick which two of the three advance to the runoff,
once to settle the runoff), and BV logs
"pairwise_too_many_candidates" — it skips the head-to-head rung entirely once
3+ candidates are tied, where this engine runs it and reads 0-0-0. See the
lesson md and BV #1063.

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | A | B | C |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/three_way_dead_rung_A_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 1: A 4, B 0, C 0."> | 4 | 0 | 0 |
| 2 | <img src="../img/three_way_dead_rung_A_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 2: A 0, B 4, C 0."> | 0 | 4 | 0 |
| 3 | <img src="../img/three_way_dead_rung_A_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 3: A 0, B 0, C 4."> | 0 | 0 | 4 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
A,B,C
4,0,0
0,4,0
0,0,4
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR    = A
  RCV-IRV = B   (differs from STAR)
  Note: no ballots had tied scores, so RCV-IRV vs STAR here is a genuine
        method difference, not a tie-breaking artifact.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: three_way_dead_rung_tie_tabulated/three_way_dead_rung_A_RCV-IRV_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
A,B,C
4,0,0
0,4,0
0,0,4

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   A             -- 4 -- Tied for first place
   B             -- 4 -- Tied for first place
   C             -- 4 -- Tied for first place
 There's a three-way tie for first.

[STAR Voting: Scoring Round: First tiebreaker]
 Compare the tied candidates head to head.
 Whoever lost the most matchups is eliminated.
   A             -- 0 lost -- Tied for first place
   B             -- 0 lost -- Tied for first place
   C             -- 0 lost -- Tied for first place
   Equal Support -- 0
 There's still a three-way tie for first.
 Every head-to-head among the tied candidates is a draw, so none of them lost a matchup.

[STAR Voting: Scoring Round: Second tiebreaker]
 The two candidates with the most votes of score 5 advance.
   A             -- 0 -- Tied for first place
   B             -- 0 -- Tied for first place
   C             -- 0 -- Tied for first place
 There's still a three-way tie for first.

*(Ties are resolved by choosing the tied candidate with the highest-priority official lot number.)*
    Lot-number priority order: ['A', 'B', 'C']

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
   A             -- 1 -- Tied for first place
   B             -- 1 -- Tied for first place
   Equal Support -- 1
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   A             -- 4 -- Tied for first place
   B             -- 4 -- Tied for first place
 There's still a two-way tie for first.

[STAR Voting: Automatic Runoff Round: Second tiebreaker]
 The candidate with the most votes of score 5 wins.
   A             -- 0 -- Tied for first place
   B             -- 0 -- Tied for first place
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
        Note: A, B and C tied at 4 in the Scoring Round, and the lot rung (the
              ballots could not separate them) advanced A and B. The * marks
              who advanced, not who scored highest.

               |    * A     |   * B     |     C     |
-----------------------------------------------------
         * A > |    ---     |1 - 1 - 1  |1 - 1 - 1  |
         * B > | 1 - 1 - 1  |   ---     |1 - 1 - 1  |
           C > | 1 - 1 - 1  |1 - 1 - 1  |   ---     |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: A, B, C (pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
A          0  1  0  0  0  2  |     4   1.3
B          0  1  0  0  0  2  |     4   1.3
C          0  1  0  0  0  2  |     4   1.3
```

Everything in one file: the [`_tabulated` mirror](../three_way_dead_rung_tie_tabulated/three_way_dead_rung_A_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_dead_rung/three_way_dead_rung_tie/three_way_dead_rung_A.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/CYCLE_OR_THREE_WAY/three_way_dead_rung_A.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [three_way_dead_rung_B](three_way_dead_rung_B.md) · [three_way_dead_rung_C](three_way_dead_rung_C.md)
