---
search:
  exclude: true
---

# Same ballots, different Condorcet rule — Schulze says Ana, Ranked Pairs says Bruno, Split Cycle says both

*Generated from [`cycle_schulze_vs_ranked_pairs_c4_b40.yaml`](../cycle_schulze_vs_ranked_pairs_c4_b40.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Ranked Robin (RCV-RR / Copeland)](../../../../05_Ranked_Robin/01_Learn/README.md) · **1 seat** · **Expected winner:** Bruno

**Official tie-break (lot) order:** Ana > Bruno > Chloe > Diego — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

The second worked profile behind "Cycle Resolution — why Minimax, Ranked Pairs,
and Schulze exist" (05_Ranked_Robin/01_Learn/cycle_resolution.md): the
point at which the Condorcet family stops agreeing. 40 members of a mural
committee rank four designs. Majority preference cycles:

    Ana beats Diego by 12 · Diego beats Bruno by 10 · Bruno beats Ana by 4

with Chloe hanging off the side (she loses to Ana and Bruno by 18 each, but
beats Diego by 12 — which is what pulls the whole field into the Smith set).
There is no Condorcet winner, and Copeland — the count under Ranked Robin —
ties Ana and Bruno at +1 each.

Now the refined rules split, on identical ballots:

    Minimax       Ana      (her worst defeat, 4, is the mildest in the field)
    Schulze       Ana
    Ranked Pairs  Bruno    (locks the big margins first, and they favor Bruno)
    Split Cycle   Ana AND Bruno

Split Cycle is the interesting one, and not because it is indecisive: it
discards the weakest defeat in every cycle, which erases Bruno>Ana (4) and
Diego>Bruno (10) alike, leaving BOTH Ana and Bruno undefeated. Its claim is
that Schulze and Ranked Pairs are not discovering a winner here — they are
applying a convention to a tie the ballots genuinely do not break. Split Cycle
hands the tie back rather than resolving it silently, which is why its winner
set is always a superset of theirs.

Verified with pref_voting:
  uv run STARVote_LH_tabulation_engine/tools_adam/pref_voting_tabulation_engine/cycle_resolution_report.py \
    method_comparisons/cycle_resolution/cases/cycle_schulze_vs_ranked_pairs_c4_b40.yaml

Ranked Robin's own answer is Bruno: Ana and Bruno tie on the tally, and the
1st Degree tiebreaker asks how the two finalists did against each other — Bruno
beat Ana by 4 — so Copeland lands with Ranked Pairs rather than with Minimax and
Schulze. (Until 2026-08-19 this engine broke the tie on margins over the whole
field, its 2nd Degree, and reported Ana; see
05_Ranked_Robin/03_Criteria/rr_tiebreaks/degrees_of_ties.md.)

LH-only (no BetterVoting election): BetterVoting resolves a two-way Copeland tie
head-to-head and would agree, but the case is kept here as a rules comparison
rather than a live election. The companion case where every rule agrees:
cycle_copeland_ties_c4_b21.yaml

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
7:Ana>Bruno>Chloe>Diego
8:Bruno>Ana>Chloe>Diego
14:Diego>Bruno>Ana>Chloe
11:Chloe>Ana>Diego>Bruno
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- Ranked Robin (RCV-RR / Copeland) Method (single winner) ---
 Tabulating 40 ballots (ranked ballots).

Ballots:
     7 × Ana > Bruno > Chloe > Diego
     8 × Bruno > Ana > Chloe > Diego
    14 × Diego > Bruno > Ana > Chloe
    11 × Chloe > Ana > Diego > Bruno

Round-Robin — every pair, head-to-head (For – Against):
   Bruno  beats Ana     22 – 18
   Ana    beats Chloe   29 – 11
   Ana    beats Diego   26 – 14
   Bruno  beats Chloe   29 – 11
   Diego  beats Bruno   25 – 15
   Chloe  beats Diego   26 – 14

--- Pairwise (Round-Robin) Matrix ---
Head-to-head / pairwise comparison — the Ranked Robin tally
Legend: For - Equal Support - Against   (row vs column)
          |     Ana      |   Bruno     |   Chloe     |   Diego     |
--------------------------------------------------------------------
    Ana > |     ---      |18 -  0 - 22 |29 -  0 - 11 |26 -  0 - 14 |
  Bruno > | 22 -  0 - 18 |    ---      |29 -  0 - 11 |15 -  0 - 25 |
  Chloe > | 11 -  0 - 29 |11 -  0 - 29 |    ---      |26 -  0 - 14 |
  Diego > | 14 -  0 - 26 |25 -  0 - 15 |14 -  0 - 26 |    ---      |

Win–loss record — Copeland score = wins + ½·ties (highest score wins; ties broken by the Ranked Robin degrees, then lot order):
    #  Candidate  W–L–T  Copeland  Margin  vs finalists  Beats
    1  Bruno      2–1–0         2     +12            +4  Ana, Chloe
    2  Ana        2–1–0         2     +26            -4  Chloe, Diego
    3  Chloe      1–2–0         1     -24             —  Diego
    4  Diego      1–2–0         1     -14             —  Bruno

Winner — Ranked Robin (RCV-RR): Bruno
   *** 2 candidates tie for the most wins (Ana, Bruno) — tied on the tally, not a cycle (some of them beat others head-to-head, but no loop closes). Resolved by the 1st Degree tiebreaker: Bruno has the greatest sum of win margins over the other finalists (+4).
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (4 of 4): Ana, Bruno, Chloe, Diego
   Outside (0):        —
   More than one member ⇒ NO Condorcet winner: the top of the tournament is a
   cycle, so the strongest "candidate" is a set, not a person. Which member of
   the set should win is exactly what Minimax / Ranked Pairs / Schulze disagree
   about — see 05_Ranked_Robin/01_Learn/cycle_resolution.md.
   Note: the Copeland leaders (Ana, Bruno) are only part of the set — the
   win–loss table's top block understates how wide the contention is.
   Ranked Robin (RCV-RR) winner Bruno is INSIDE the Smith set. ✓
      Guaranteed: Ranked Robin (Copeland) is Smith-efficient — every member of
      the set outscores every outsider, so the top of the win–loss table is
      always inside the set, however the tie among them is then broken.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/cycle_schulze_vs_ranked_pairs_c4_b40_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/cycle_resolution/cases/cycle_schulze_vs_ranked_pairs_c4_b40.yaml
```

## See also

- [Condorcet efficiency (topic hub)](../../../../07_Concepts/topics/condorcet/README.md)
- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Vote splitting (worked set)](../../../split_voting/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [cycle_copeland_ties_c4_b21](cycle_copeland_ties_c4_b21.md) · [cycle_family_splits_c5_b77](cycle_family_splits_c5_b77.md) · [cycle_vote_on_the_rule_irv_c5_b999](cycle_vote_on_the_rule_irv_c5_b999.md) · [cycle_vote_on_the_rule_rr_c5_b999](cycle_vote_on_the_rule_rr_c5_b999.md)
