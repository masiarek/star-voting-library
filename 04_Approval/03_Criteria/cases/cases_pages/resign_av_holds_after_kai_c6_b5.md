---
search:
  exclude: true
---

# Resignation monotonicity — Kai resigns, and Approval keeps everyone else

*Generated from [`resign_av_holds_after_kai_c6_b5.yaml`](../resign_av_holds_after_kai_c6_b5.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Approval Voting](../../../01_Learn/README.md) · **5 seats** · **Expected winners:** Lena, Nora, Omar, Pia, Quinn

**Official tie-break (lot) order:** Lena > Milo > Nora > Omar > Pia > Quinn — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

`resign_av_holds_c7_b5.yaml` again with Kai's column struck after he resigns.

Approval re-runs and returns Nora, Omar, Pia and Quinn — every winner who
stayed — plus whichever of Lena and Milo the lot favours for the vacated seat.
That is resignation monotonicity holding, and it holds for a reason a voter can
check by eye: Approval ranks candidates by a score that does not depend on who
else is elected, so striking one name cannot reorder the rest.

The contrast is the lesson. On this same profile PAV, seq-Phragmén and the
Method of Equal Shares elect the same five as Approval does before the
resignation — and afterwards, NONE of them will return all four of Nora, Omar,
Pia and Quinn, under any tie-breaking. Justified representation now demands a
seat for Lena AND one for Milo, and there is only one seat free. The full
account is on the resignation monotonicity page in 04_Approval/03_Criteria.

## Ballots

Row 1 = candidate names; each later row is one voter's approvals (`1` = approve, `0`/blank = not approved).

```text
Lena,Milo,Nora,Omar,Pia,Quinn
1,0,0,0,0,0     # was Kai + Lena
0,1,0,0,0,0     # was Kai + Milo
0,0,1,1,1,1     # the slate
0,0,1,1,1,1     # the slate
0,0,1,1,1,1     # the slate
```

## What the engine says

Full report from the [`_tabulated` mirror](../cases_tabulated/resign_av_holds_after_kai_c6_b5_tabulated.txt) (regenerated on every run; every analysis forced on):

<!-- --8<-- [start:report] -->
```text
--- Approval Voting (5 winners) ---
 Tabulating 5 ballots (any non-zero score = approval).

Ballots:
   columns = Lena, Milo, Nora, Omar, Pia, Quinn      (1 = approve; 0 = not approved)
     1 × 1,0,0,0,0,0
     1 × 0,1,0,0,0,0
     3 × 0,0,1,1,1,1

   Nora  -- 3 (60%) -- Elected
   Omar  -- 3 (60%) -- Elected
   Pia   -- 3 (60%) -- Elected
   Quinn -- 3 (60%) -- Elected
   Lena  -- 1 (20%) -- Elected
   Milo  -- 1 (20%)
  Note: Lena, Milo each have 1 approval and tie for the last 1 seat.
        Candidate priority order (Lena > Milo) broke the tie: Lena elected, Milo not elected.

[Approval Distribution] (how many candidates each ballot approved)
   14 approvals across 5 ballots — average 2.8 of 6 (range 1–4).
     approved 1: 2 ballots
     approved 4: 3 ballots

[Co-Approval Matrix]
 Of the voters who approved the ROW candidate, the % who ALSO approved the COLUMN candidate.
          |  Nora  |  Omar  |  Pia   | Quinn  |  Lena  |  Milo  |
   --------------------------------------------------------------
   Nora   |   --   |  100%  |  100%  |  100%  |   0%   |   0%   |
   Omar   |  100%  |   --   |  100%  |  100%  |   0%   |   0%   |
   Pia    |  100%  |  100%  |   --   |  100%  |   0%   |   0%   |
   Quinn  |  100%  |  100%  |  100%  |   --   |   0%   |   0%   |
   Lena   |   0%   |   0%   |   0%   |   0%   |   --   |   0%   |
   Milo   |   0%   |   0%   |   0%   |   0%   |   0%   |   --   |

Winners — Approval Voting (5 winners)
  Nora, Omar, Pia, Quinn, Lena
```
<!-- --8<-- [end:report] -->

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 04_Approval/03_Criteria/cases/resign_av_holds_after_kai_c6_b5.yaml
```

## See also

- [Monotonicity (topic hub)](../../../../07_Concepts/topics/monotonicity/README.md)
- [Ties & tie-breaking (topic hub)](../../../../07_Concepts/topics/ties/README.md)
- [The Library's STAR tie rule, step by step](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [abc_committee_monotonicity_1seat_c3_b10](abc_committee_monotonicity_1seat_c3_b10.md) · [abc_committee_monotonicity_2seats_c3_b10](abc_committee_monotonicity_2seats_c3_b10.md) · [cc_pareto_dominated_c4_b2](cc_pareto_dominated_c4_b2.md) · [monroe_pareto_dominated_c4_b24](monroe_pareto_dominated_c4_b24.md) · [resign_av_holds_c7_b5](resign_av_holds_c7_b5.md) · [resign_rrv_after_hana_c4_b5](resign_rrv_after_hana_c4_b5.md) · [resign_rrv_seated_c5_b5](resign_rrv_seated_c5_b5.md) · [resign_star_pr_after_bruno_c3_b5](resign_star_pr_after_bruno_c3_b5.md) · [resign_star_pr_seated_c4_b5](resign_star_pr_seated_c4_b5.md) · [sav_strategy_bullet_vote_c5_b2](sav_strategy_bullet_vote_c5_b2.md)
