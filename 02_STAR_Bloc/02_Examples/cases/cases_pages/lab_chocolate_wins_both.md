---
search:
  exclude: true
---

# Four chocolate fans, three vanilla fans and two ice creams

*Generated from [`lab_chocolate_wins_both.yaml`](../lab_chocolate_wins_both.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Bloc STAR (multi-winner, majoritarian)](../../../01_Learn/README.md) · **2 seats** · **Expected winners:** Milk, Dark

## Scenario

Seven friends can buy two ice creams. The first four like Milk and Dark chocolate and give Vanilla 0. The last three give Vanilla 5.
Milk gets 20 stars, Dark 18 and Vanilla 15. Milk beats Dark 4–2, and one ballot rates them equally.
Take Milk off the list. All four chocolate fans prefer Dark to Vanilla, so Dark wins 4–3. The same four friends decide both choices.
Bloc STAR elects the most popular choice each time. A group that should get a share of the seats needs a proportional method such as STAR-PR.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Milk,Dark,Vanilla
5,4,0
5,3,0
4,5,0
3,5,0
0,0,5
1,0,5
2,1,5
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
[Divergence from STAR]
  STAR                   = Milk
  Choose-One (Plurality) = Vanilla   (differs from STAR)

--- Bloc STAR Voting Method (2 winners) ---

[Bloc STAR]
 Tabulating 7 ballots to fill 2 seats.
Milk,Dark,Vanilla
   5,   4,      0
   5,   3,      0
   4,   5,      0
   3,   5,      0
   0,   0,      5
   1,   0,      5
   2,   1,      5

[Bloc STAR: Round 1: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Milk          -- 20 -- First place
   Dark          -- 18 -- Second place
   Vanilla       -- 15
 Milk and Dark advance.

[Bloc STAR: Round 1: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Milk          -- 4 -- First place
   Dark          -- 2
   Equal Support -- 1
 Milk wins.
   Runoff math:
     7  ballots cast
   − 1  Equal Support (no preference between the two finalists)
     ─
     6  voters with a preference  (majority = 4)
           Milk 4 (67%)  ·  Dark 2 (33%)

──────────────────────────────────────────────────

[Bloc STAR: Round 2: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Dark          -- 18 -- First place
   Vanilla       -- 15 -- Second place
 Dark and Vanilla advance.

[Bloc STAR: Round 2: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Dark          -- 4 -- First place
   Vanilla       -- 3
   Equal Support -- 0
 Dark wins.
   Runoff math:
     7  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     7  voters with a preference  (majority = 4)
           Dark 4 (57%)  ·  Vanilla 3 (43%)

[Bloc STAR: Winners — Bloc STAR Voting Method (2 winners)]
 Milk
 Dark
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Preference Matrix ---
Head-to-head / pairwise comparison
Legend: For - Equal Support - Against
        Informational only — not part of the 2-winner count below,
        so no Top-2 finalists are marked.
                |     Milk    |    Dark    |   Vanilla  |
---------------------------------------------------------
         Milk > |     ---     | 4 - 1 - 2  | 4 - 0 - 3  |
         Dark > |  2 - 1 - 4  |    ---     | 4 - 0 - 3  |
      Vanilla > |  3 - 0 - 4  | 3 - 0 - 4  |    ---     |

[Condorcet Winner]
  Condorcet Winner: Milk — matches the STAR winner

[Condorcet Loser]
  Condorcet Loser: Vanilla — loses every head-to-head matchup — elected by Choose-One (Plurality)!

[Score Distribution] (how many ballots gave each star rating)
                Score
Candidate  5  4  3  2  1  0  | Total   Avg
Milk       2  1  1  1  1  1  |    20   2.9
Dark       2  1  1  0  1  2  |    18   2.6
Vanilla    3  0  0  0  0  4  |    15   2.1
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/lab_chocolate_wins_both_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 02_STAR_Bloc/02_Examples/cases/lab_chocolate_wins_both.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [00_c3_b3_bloc-baseline-2-seats](00_c3_b3_bloc-baseline-2-seats.md) · [01_c4_b2_bloc-star-2-seats](01_c4_b2_bloc-star-2-seats.md) · [b484mbm_tie_every_rung](b484mbm_tie_every_rung.md) · [bloc_lot_path_dependence_a_c3_b5](bloc_lot_path_dependence_a_c3_b5.md) · [bloc_lot_path_dependence_b_c3_b5](bloc_lot_path_dependence_b_c3_b5.md) · [bv129_score_tiebreak_bloc](bv129_score_tiebreak_bloc.md) · [bv130_bloc_pagination_731](bv130_bloc_pagination_731.md) · [bv130r2_dead_rung_bloc](bv130r2_dead_rung_bloc.md) · [bv131_guido_bloc](bv131_guido_bloc.md) · [bv132_verify_votes_bloc](bv132_verify_votes_bloc.md) · [bv1525_condorcet_loser_bloc](bv1525_condorcet_loser_bloc.md) · [bv1815_bloc_3c2s_basic](bv1815_bloc_3c2s_basic.md) · [bv1835_8h3yrx_score_leader_no_seat](bv1835_8h3yrx_score_leader_no_seat.md) · [bv2105_r4dqvd_ice_cream_bloc](bv2105_r4dqvd_ice_cream_bloc.md) · [bv2105r2_w3vvff_ice_cream_recheck](bv2105r2_w3vvff_ice_cream_recheck.md) · [bv2269_t488h9_race_nobody_can_lose](bv2269_t488h9_race_nobody_can_lose.md) · [bv750_tie_breaking_bloc](bv750_tie_breaking_bloc.md) · [lab_five_friends_two_ice_creams](lab_five_friends_two_ice_creams.md) · [lackner_skowron_shadow_bloc_star_c7_b12](lackner_skowron_shadow_bloc_star_c7_b12.md) · [race_nobody_can_lose_two_seat_control](race_nobody_can_lose_two_seat_control.md)
