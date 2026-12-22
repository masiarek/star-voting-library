---
search:
  exclude: true
---

# BV2347 — STAR — Total stars break a runoff tie (BV code test case)

*Generated from [`BV_Library_star_runoff_tie_score_resolves.yaml`](../BV_Library_star_runoff_tie_score_resolves.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [STAR (single winner)](../../../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** Bill

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/b628x9) · **[results ↗](https://bettervoting.com/b628x9/results)** (election `b628x9` · test `BV2347`).

## Scenario

Each finalist has one runoff vote. Bill wins with seven stars to Allison’s three.
[BetterVoting test in Star.test.ts](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L77)

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Allison,Bill
0,5
3,2
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Bill
  Choose-One (Plurality) = Allison   (differs from STAR)
  Approval               = Allison   (differs from STAR)
  RCV-RR                 = Allison   (differs from STAR)
  Full round-by-round reports (generated for review):
  RCV-RR round-robin: cases_tabulated/BV_Library_star_runoff_tie_score_resolves_RCV-RR_tabulated.txt

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 2 ballots.
Allison,Bill
      0,   5
      3,   2

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Bill          -- 7 -- First place
   Allison       -- 3 -- Second place
 Bill and Allison advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Allison       -- 1 -- Tied for first place
   Bill          -- 1 -- Tied for first place
   Equal Support -- 0
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   Bill          -- 7 -- First place
   Allison       -- 3
 Bill wins.

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Bill
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Runoff (Preference) Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        * indicates Top 2 Finalist
                |  * Allison  |  * Bill    |
--------------------------------------------
    * Allison > |     ---     | 1 - 0 - 1  |
       * Bill > |  1 - 0 - 1  |    ---     |

[Condorcet Winner]
  No strict Condorcet winner; unbeaten candidates: Allison, Bill (pairwise ties)

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Allison    0  0  1  0  0  1  |     3   1.5
Bill       1  0  0  1  0  0  |     7   3.5
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/BV_Library_star_runoff_tie_score_resolves_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/BV_Library/cases/BV_Library_star_runoff_tie_score_resolves.yaml
```

## See also

- [Methods disagree on this election](../../../divergence_review/cases/CYCLE_OR_THREE_WAY/BV_Library_star_runoff_tie_score_resolves.md) — its entry in the divergence review ledger
- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [Runoff reversal (worked set)](../../../../01_STAR/02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [BV_Library_approval_single_winner](BV_Library_approval_single_winner.md) · [BV_Library_plurality_single_winner](BV_Library_plurality_single_winner.md) · [BV_Library_ranked_robin_single_winner](BV_Library_ranked_robin_single_winner.md) · [BV_Library_ranked_robin_ties](BV_Library_ranked_robin_ties.md) · [BV_Library_star_condorcet_winner](BV_Library_star_condorcet_winner.md) · [BV_Library_star_pr_basic_two_seats](BV_Library_star_pr_basic_two_seats.md) · [BV_Library_star_pr_fractional_surplus](BV_Library_star_pr_fractional_surplus.md) · [BV_Library_star_pr_voters_fewer_than_seats](BV_Library_star_pr_voters_fewer_than_seats.md) · [BV_Library_star_runnerup_tie](BV_Library_star_runnerup_tie.md) · [BV_Library_star_runoff](BV_Library_star_runoff.md) · [BV_Library_star_runoff_score_tie_five_star](BV_Library_star_runoff_score_tie_five_star.md) · [bv2344_jpt6hk_runner_up_order](bv2344_jpt6hk_runner_up_order.md) · [bv2349_vtwhd8_recorded_draw](bv2349_vtwhd8_recorded_draw.md)
