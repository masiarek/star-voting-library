---
search:
  exclude: true
---

# Lot-decided tie (BV jfk7pd) — following BetterVoting's random draw

*Generated from [`lot_random_vs_published_jfk7pd_bv_order.yaml`](../lot_random_vs_published_jfk7pd_bv_order.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Ben

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/jfk7pd) · **[results ↗](https://bettervoting.com/jfk7pd/results)** (election `jfk7pd`).

**Official tie-break (lot) order:** Ben > Ada — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

Real BetterVoting election jfk7pd ("The BV recipe — the crazy scenario"): two
candidates (Ada, Ben), two ballots (Ada 4 / Ben 0, and Ada 0 / Ben 4). Every
STAR rung ties — both total 4, pairwise 1-1, and NEITHER holds a score-5 vote
(fiveStarCount 0), so the five-star rung is a DEAD RUNG reading 0-0. BetterVoting
resolved it with a RANDOM draw (tieBreakType: random; perm [Ben, Ada]) and
elected Ben. This file follows that drawn order (lot_numbers [Ben, Ada]) so the
LH engine reproduces BV's winner, Ben. Its twin (…published_order) uses a
deterministic pre-published order and elects Ada instead — same ballots, other
winner, decided only by the lot. See the lesson md and BV #1063.

## Ballots

The ballots as marked — the filled bubble is the score given, and the score is the number in its column:

| # | Ballot as marked | Ada | Ben |
|:--:|:--|:--:|:--:|
| 1 | <img src="../img/lot_random_vs_published_jfk7pd_bv_order_ballot_1.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 1: Ada 4, Ben 0."> | 4 | 0 |
| 2 | <img src="../img/lot_random_vs_published_jfk7pd_bv_order_ballot_2.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Voter 2: Ada 0, Ben 4."> | 0 | 4 |

The same ballots as the file records them:

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Ada,Ben
4,0
0,4
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR    = Ben
  RCV-IRV = Ada   (differs from STAR)
  Note: no ballots had tied scores, so RCV-IRV vs STAR here is a genuine
        method difference, not a tie-breaking artifact.
  Note: Ranked Robin (RCV-RR) agrees with STAR, so RCV-IRV is the lone
        outlier — the classic center-squeeze signature.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: lot_random_vs_published_jfk7pd_tabulated/lot_random_vs_published_jfk7pd_bv_order_RCV-IRV_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 2 ballots.
Ada,Ben
  4,  0
  0,  4

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Ada           -- 4 -- First place
   Ben           -- 4 -- Second place
 Ada and Ben advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Ada           -- 1 -- Tied for first place
   Ben           -- 1 -- Tied for first place
   Equal Support -- 0
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   Ada           -- 4 -- Tied for first place
   Ben           -- 4 -- Tied for first place
 There's still a two-way tie for first.

[STAR Voting: Automatic Runoff Round: Second tiebreaker]
 The candidate with the most votes of score 5 wins.
   Ada           -- 0 -- Tied for first place
   Ben           -- 0 -- Tied for first place
 There's still a two-way tie for first.

*(Ties are resolved by choosing the tied candidate with the highest-priority official lot number.)*
    Lot-number priority order: ['Ben', 'Ada']

[Tiebreaker: Lot Number Priority]
  Tie among: ['Ada', 'Ben']
  Resolved: ['Ben'] (selected by lot-number priority).

[Lot-decided tie — rare]
  ⚠ The ballots did not break this tie: the deterministic rungs
    (pairwise / score, then five-star) all came back equal, so the
    pre-published LOT order chose among the tied candidates — the
    result here was set by lot, not by the votes. Usually the
    "dead rung": no tied candidate held a score-5 vote (five-star
    counts fives, not fours). Verify the tied candidates' 5-counts.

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
               |   * Ada    |  * Ben    |
-----------------------------------------
       * Ada > |    ---     |1 - 0 - 1  |
       * Ben > | 1 - 0 - 1  |   ---     |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: Ada, Ben (pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Ada        0  1  0  0  0  1  |     4   2.0
Ben        0  1  0  0  0  1  |     4   2.0
```

Everything in one file: the [`_tabulated` mirror](../lot_random_vs_published_jfk7pd_tabulated/lot_random_vs_published_jfk7pd_bv_order_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/tie_break_dead_rung/lot_random_vs_published_jfk7pd/lot_random_vs_published_jfk7pd_bv_order.yaml
```

## See also

- [Methods disagree on this election](../../../../../method_comparisons/divergence_review/cases/CYCLE_OR_THREE_WAY/lot_random_vs_published_jfk7pd_bv_order.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Glossary](../../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [lot_random_vs_published_jfk7pd_published_order](lot_random_vs_published_jfk7pd_published_order.md)
