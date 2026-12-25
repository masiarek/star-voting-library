---
search:
  exclude: true
---

# Two ice creams for five friends

*Generated from [`lab_five_friends_two_ice_creams.yaml`](../lab_five_friends_two_ice_creams.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Bloc STAR (multi-winner, majoritarian)](../../../01_Learn/README.md) · **2 seats** · **Expected winners:** Chocolate, Vanilla

## Scenario

Abby, Ben, Cara, Dan and Ella give every flavor 0 to 5 stars. The ballots below are in that order. They can buy two ice creams.
Chocolate gets 17 stars, Vanilla 15 and Mint 8. Chocolate and Vanilla go to the first runoff and Chocolate wins 3–2.
Then take Chocolate off the list and count the same five ballots again. Nobody loses any voting power. Vanilla and Mint are left, and Vanilla wins 4–1. Dan is the only one who prefers Mint.
With one ice cream to buy, the same ballots elect Chocolate. See BV2370, the first count in the STAR Voting Lab.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint
5,2,0
5,2,1
1,5,2
4,1,5
2,5,0
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- Bloc STAR Voting Method (2 winners) ---

[Bloc STAR]
 Tabulating 5 ballots to fill 2 seats.
Chocolate,Vanilla,Mint
        5,      2,   0
        5,      2,   1
        1,      5,   2
        4,      1,   5
        2,      5,   0

[Bloc STAR: Round 1: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 17 -- First place
   Vanilla       -- 15 -- Second place
   Mint          --  8
 Chocolate and Vanilla advance.

[Bloc STAR: Round 1: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Chocolate     -- 3 -- First place
   Vanilla       -- 2
   Equal Support -- 0
 Chocolate wins.
   Runoff math:
     5  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Chocolate 3 (60%)  ·  Vanilla 2 (40%)

──────────────────────────────────────────────────

[Bloc STAR: Round 2: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 15 -- First place
   Mint          --  8 -- Second place
 Vanilla and Mint advance.

[Bloc STAR: Round 2: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 4 -- First place
   Mint          -- 1
   Equal Support -- 0
 Vanilla wins.
   Runoff math:
     5  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     5  voters with a preference  (majority = 3)
           Vanilla 4 (80%)  ·  Mint 1 (20%)

[Bloc STAR: Winners — Bloc STAR Voting Method (2 winners)]
 Chocolate
 Vanilla
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Preference Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        Informational only — not part of the 2-winner count below,
        so no Top-2 finalists are marked.
                  |    Chocolate  |    Vanilla   |     Mint     |
-----------------------------------------------------------------
      Chocolate > |      ---      |  3 - 0 - 2   |  3 - 0 - 2   |
        Vanilla > |   2 - 0 - 3   |     ---      |  4 - 0 - 1   |
           Mint > |   2 - 0 - 3   |  1 - 0 - 4   |     ---      |

[Condorcet Winner]
  Condorcet Winner: Chocolate — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Mint — loses every head-to-head matchup

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Chocolate  2  1  0  1  1  0  |    17   3.4
Vanilla    2  0  0  2  1  0  |    15   3.0
Mint       1  0  0  1  1  2  |     8   1.6
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/lab_five_friends_two_ice_creams_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 02_STAR_Bloc/02_Examples/cases/lab_five_friends_two_ice_creams.yaml
```

## See also

- [Runoff reversal (worked set)](../../../../01_STAR/02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [00_c3_b3_bloc-baseline-2-seats](00_c3_b3_bloc-baseline-2-seats.md) · [01_c4_b2_bloc-star-2-seats](01_c4_b2_bloc-star-2-seats.md) · [b484mbm_tie_every_rung](b484mbm_tie_every_rung.md) · [bloc_lot_path_dependence_a_c3_b5](bloc_lot_path_dependence_a_c3_b5.md) · [bloc_lot_path_dependence_b_c3_b5](bloc_lot_path_dependence_b_c3_b5.md) · [bv129_score_tiebreak_bloc](bv129_score_tiebreak_bloc.md) · [bv130_bloc_pagination_731](bv130_bloc_pagination_731.md) · [bv130r2_dead_rung_bloc](bv130r2_dead_rung_bloc.md) · [bv131_guido_bloc](bv131_guido_bloc.md) · [bv132_verify_votes_bloc](bv132_verify_votes_bloc.md) · [bv1525_condorcet_loser_bloc](bv1525_condorcet_loser_bloc.md) · [bv1815_bloc_3c2s_basic](bv1815_bloc_3c2s_basic.md) · [bv1835_8h3yrx_score_leader_no_seat](bv1835_8h3yrx_score_leader_no_seat.md) · [bv2105_r4dqvd_ice_cream_bloc](bv2105_r4dqvd_ice_cream_bloc.md) · [bv2105r2_w3vvff_ice_cream_recheck](bv2105r2_w3vvff_ice_cream_recheck.md) · [bv2269_t488h9_race_nobody_can_lose](bv2269_t488h9_race_nobody_can_lose.md) · [bv750_tie_breaking_bloc](bv750_tie_breaking_bloc.md) · [lab_chocolate_wins_both](lab_chocolate_wins_both.md) · [lackner_skowron_shadow_bloc_star_c7_b12](lackner_skowron_shadow_bloc_star_c7_b12.md) · [race_nobody_can_lose_two_seat_control](race_nobody_can_lose_two_seat_control.md)
