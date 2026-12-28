---
search:
  exclude: true
---

# Dead rung 02 — same tie, but nobody scored a 5

*Generated from [`tie_break_06_scoring_dead_rung_adversarial_lot.yaml`](../tie_break_06_scoring_dead_rung_adversarial_lot.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Ann

**Official tie-break (lot) order:** Cara > Ann > Ben — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

The SAME tie shape as case 01 — Ann leads, Ben and Cara tie for the second
finalist slot (9-9) and tie pairwise (2-2) — but here no score in the tied
pair reaches the 0-5 maximum, so the five-star rung reads 0-0 and is a DEAD
RUNG. The tie falls through to the lot, which favors Cara; Ann then beats
Cara in the runoff 3-1.
Whether the tied pair holds any 5s is the whole difference: case 01 is
decided by ballots (five-star), case 02 by the pre-drawn lot. See
01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md.

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Ann | Ben | Cara |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/tie_break_06_scoring_dead_rung_adversarial_lot_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben bloc — tops out at 4: Ann 3, Ben 4, Cara 1."> | 3 | 4 | 1 |
| 2 | <img src="../img/tie_break_06_scoring_dead_rung_adversarial_lot_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben bloc: Ann 3, Ben 4, Cara 0."> | 3 | 4 | 0 |
| 3 | <img src="../img/tie_break_06_scoring_dead_rung_adversarial_lot_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Cara bloc: Ann 4, Ben 0, Cara 3."> | 4 | 0 | 3 |
| 4 | <img src="../img/tie_break_06_scoring_dead_rung_adversarial_lot_ballot_4.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Cara bloc: Ann 4, Ben 0, Cara 4."> | 4 | 0 | 4 |
| 5 | <img src="../img/tie_break_06_scoring_dead_rung_adversarial_lot_ballot_5.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — low-score voter: Ann 0, Ben 1, Cara 1."> | 0 | 1 | 1 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Ann,Ben,Cara
3,4,1   # Ben bloc — tops out at 4
3,4,0   # Ben bloc
4,0,3   # Cara bloc
4,0,4   # Cara bloc
0,1,1   # low-score voter
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Ann
  Choose-One (Plurality) = Cara   (differs from STAR)
  RCV-IRV                = Cara   (differs from STAR)
  RCV-RR                 = Ben   (differs from STAR)
  Note: 2 of 5 ballots (40%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/tie_break_06_scoring_dead_rung_adversarial_lot_RCV-IRV_tabulated.txt
  RCV-RR round-robin: cases_tabulated/tie_break_06_scoring_dead_rung_adversarial_lot_RCV-RR_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 5 ballots.
Ann,Ben,Cara
  3,  4,   1
  3,  4,   0
  4,  0,   3
  4,  0,   4
  0,  1,   1

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Ann           -- 14 -- First place
   Ben           --  9 -- Tied for second place
   Cara          --  9 -- Tied for second place
 Ann advances, but there's a two-way tie for second.

[STAR Voting: Scoring Round: First tiebreaker]
 The candidate preferred in the most head-to-head matchups advances.
   Ben           -- 2 -- Tied for second place
   Cara          -- 2 -- Tied for second place
   Equal Support -- 1
 There's still a two-way tie for second.

[STAR Voting: Scoring Round: Second tiebreaker]
 The candidate with the most votes of score 5 advances.
   Ben           -- 0 -- Tied for second place
   Cara          -- 0 -- Tied for second place
 There's still a two-way tie for second.

*(Ties are resolved by choosing the tied candidate with the highest-priority official lot number.)*
    Lot-number priority order: ['Cara', 'Ann', 'Ben']

[Tiebreaker: Lot Number Priority]
  Tie among: ['Ben', 'Cara']
  Resolved: ['Cara'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Ann           -- 3 -- First place
   Cara          -- 1
   Equal Support -- 1
 Ann wins.
   Runoff math:
     5  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     4  voters with a preference  (majority = 3)
           Ann 3 (75%)  ·  Cara 1 (25%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Ann
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
        Note: Ben and Cara tied at 9 in the Scoring Round, and the lot rung
              (the ballots could not separate them) advanced Cara. The * marks
              who advanced, not who scored highest.

               |   * Ann    |    Ben    |  * Cara   |
-----------------------------------------------------
       * Ann > |    ---     |2 - 0 - 3  |3 - 1 - 1  |
         Ben > | 3 - 0 - 2  |   ---     |2 - 1 - 2  |
      * Cara > | 1 - 1 - 3  |2 - 1 - 2  |   ---     |

[Condorcet Winner]
  No strict Condorcet winner; weak Condorcet winner: Ben — STAR elected Ann instead (Ben was eliminated in the scoring round)

[Condorcet Loser]
  No strict Condorcet loser; weak Condorcet loser: Cara (never wins a matchup) — elected by Choose-One (Plurality)!

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Ann        0  2  2  0  0  1  |    14   2.8
Ben        0  2  0  0  1  2  |     9   1.8
Cara       0  1  1  0  2  1  |     9   1.8
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/tie_break_06_scoring_dead_rung_adversarial_lot_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_dead_rung/cases/tie_break_06_scoring_dead_rung_adversarial_lot.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/CYCLE_OR_THREE_WAY/tie_break_06_scoring_dead_rung_adversarial_lot.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv126_ties_every_step_8fvd2x](bv126_ties_every_step_8fvd2x.md) · [dead_rung_scoring_dead_cap2](dead_rung_scoring_dead_cap2.md) · [dead_rung_scoring_dead_cap3](dead_rung_scoring_dead_cap3.md) · [dead_rung_scoring_dead_cap4](dead_rung_scoring_dead_cap4.md) · [tie_break_01_scoring_five_star_breaks](tie_break_01_scoring_five_star_breaks.md) · [tie_break_02_scoring_no_fives_to_lot](tie_break_02_scoring_no_fives_to_lot.md) · [tie_break_03_runoff_no_fives_to_lot](tie_break_03_runoff_no_fives_to_lot.md) · [tie_break_04_runoff_five_star_breaks](tie_break_04_runoff_five_star_breaks.md) · [tie_break_05_scoring_five_star_vs_adversarial_lot](tie_break_05_scoring_five_star_vs_adversarial_lot.md) · [tie_break_07_runoff_five_star_vs_adversarial_lot](tie_break_07_runoff_five_star_vs_adversarial_lot.md) · [tie_break_08_runoff_dead_rung_adversarial_lot](tie_break_08_runoff_dead_rung_adversarial_lot.md) · [tie_break_09_five_star_tied_nonzero](tie_break_09_five_star_tied_nonzero.md)
