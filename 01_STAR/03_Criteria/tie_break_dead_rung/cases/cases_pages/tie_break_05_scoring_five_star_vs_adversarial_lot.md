---
search:
  exclude: true
---

# Dead rung 01 — scoring tie, five-star rung ALIVE

*Generated from [`tie_break_05_scoring_five_star_vs_adversarial_lot.yaml`](../tie_break_05_scoring_five_star_vs_adversarial_lot.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Ben

**Official tie-break (lot) order:** Cara > Ann > Ben — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

Ben and Cara tie for the second finalist slot (11 points each) AND tie
pairwise (2-2). The FIVE-STAR rung decides: Ben has two 5s, Cara one, so
Ben advances — and then beats Ann in the runoff 3-2.
The lot order deliberately favors Cara: if the engine skipped the five-star
rung and went straight to the lot, Cara would advance and ANN would win.
The expected winner (Ben) therefore proves the rung was consulted.

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Ann | Ben | Cara |
|:--:|:--|:--:|:--:|:--:|
| 1 | <img src="../img/tie_break_05_scoring_five_star_vs_adversarial_lot_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben bloc: Ann 3, Ben 5, Cara 2."> | 3 | 5 | 2 |
| 2 | <img src="../img/tie_break_05_scoring_five_star_vs_adversarial_lot_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben bloc: Ann 3, Ben 5, Cara 0."> | 3 | 5 | 0 |
| 3 | <img src="../img/tie_break_05_scoring_five_star_vs_adversarial_lot_ballot_3.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Cara bloc: Ann 4, Ben 0, Cara 3."> | 4 | 0 | 3 |
| 4 | <img src="../img/tie_break_05_scoring_five_star_vs_adversarial_lot_ballot_4.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Cara bloc: Ann 4, Ben 0, Cara 5."> | 4 | 0 | 5 |
| 5 | <img src="../img/tie_break_05_scoring_five_star_vs_adversarial_lot_ballot_5.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — low-score voter: Ann 0, Ben 1, Cara 1."> | 0 | 1 | 1 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Ann,Ben,Cara
3,5,2   # Ben bloc
3,5,0   # Ben bloc
4,0,3   # Cara bloc
4,0,5   # Cara bloc
0,1,1   # low-score voter
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Ben
  Choose-One (Plurality) = Cara   (differs from STAR)
  RCV-IRV                = Cara   (differs from STAR)
  Approval               = Ann   (differs from STAR)
  Note: 1 of 5 ballots (20%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/tie_break_05_scoring_five_star_vs_adversarial_lot_RCV-IRV_tabulated.txt

[Runoff Reversal]
 - Score Round Winner(s) = (Ann)
 - Runoff Round Winner   = (Ben)
  Candidate Ann earned the highest total score, but
  Candidate Ben won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 5 ballots.
Ann,Ben,Cara
  3,  5,   2
  3,  5,   0
  4,  0,   3
  4,  0,   5
  0,  1,   1

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Ann           -- 14 -- First place
   Ben           -- 11 -- Tied for second place
   Cara          -- 11 -- Tied for second place
 Ann advances, but there's a two-way tie for second.

[STAR Voting: Scoring Round: First tiebreaker]
 The candidate preferred in the most head-to-head matchups advances.
   Ben           -- 2 -- Tied for second place
   Cara          -- 2 -- Tied for second place
   Equal Support -- 1
 There's still a two-way tie for second.

[STAR Voting: Scoring Round: Second tiebreaker]
 The candidate with the most votes of score 5 advances.
   Ben           -- 2 -- Second place
   Cara          -- 1
 Ann and Ben advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Ben           -- 3 -- First place
   Ann           -- 2
   Equal Support -- 0
 Ben wins.
   Runoff math:
     5  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Ben 3 (60%)  ·  Ann 2 (40%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Ben
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
        Note: Ben and Cara tied at 11 in the Scoring Round, and the five-star
              rung advanced Ben. The * marks who advanced, not who scored
              highest.

               |   * Ann    |  * Ben    |    Cara   |
-----------------------------------------------------
       * Ann > |    ---     |2 - 0 - 3  |3 - 0 - 2  |
       * Ben > | 3 - 0 - 2  |   ---     |2 - 1 - 2  |
        Cara > | 2 - 0 - 3  |2 - 1 - 2  |   ---     |

[Condorcet Winner]
  No strict Condorcet winner; weak Condorcet winner: Ben — matches the STAR winner

[Condorcet Loser]
  No strict Condorcet loser; weak Condorcet loser: Cara (never wins a matchup) — elected by Choose-One (Plurality)!

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Ann        0  2  2  0  0  1  |    14   2.8
Ben        2  0  0  0  1  2  |    11   2.2
Cara       1  0  1  1  1  1  |    11   2.2
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/tie_break_05_scoring_five_star_vs_adversarial_lot_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_dead_rung/cases/tie_break_05_scoring_five_star_vs_adversarial_lot.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/IRV_DIFFERS_ARTIFACT/tie_break_05_scoring_five_star_vs_adversarial_lot.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Runoff reversal (worked set)](../../../../02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv126_ties_every_step_8fvd2x](bv126_ties_every_step_8fvd2x.md) · [dead_rung_scoring_dead_cap2](dead_rung_scoring_dead_cap2.md) · [dead_rung_scoring_dead_cap3](dead_rung_scoring_dead_cap3.md) · [dead_rung_scoring_dead_cap4](dead_rung_scoring_dead_cap4.md) · [tie_break_01_scoring_five_star_breaks](tie_break_01_scoring_five_star_breaks.md) · [tie_break_02_scoring_no_fives_to_lot](tie_break_02_scoring_no_fives_to_lot.md) · [tie_break_03_runoff_no_fives_to_lot](tie_break_03_runoff_no_fives_to_lot.md) · [tie_break_04_runoff_five_star_breaks](tie_break_04_runoff_five_star_breaks.md) · [tie_break_06_scoring_dead_rung_adversarial_lot](tie_break_06_scoring_dead_rung_adversarial_lot.md) · [tie_break_07_runoff_five_star_vs_adversarial_lot](tie_break_07_runoff_five_star_vs_adversarial_lot.md) · [tie_break_08_runoff_dead_rung_adversarial_lot](tie_break_08_runoff_dead_rung_adversarial_lot.md) · [tie_break_09_five_star_tied_nonzero](tie_break_09_five_star_tied_nonzero.md)
