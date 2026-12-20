---
search:
  exclude: true
---

# Approval — which flavors would you enjoy?

*Generated from [`bv2342_h78yqh_approval.yaml`](../bv2342_h78yqh_approval.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Approval Voting](../../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/h78yqh) · **[results ↗](https://bettervoting.com/h78yqh/results)** (election `h78yqh` · test `BV2342`).

## Scenario

Two voters check Chocolate and Vanilla. One checks Vanilla and Strawberry. All three approve of Vanilla.
This is the original three-ballot snapshot of a reusable practice election.
Live draft for race 1 of BV2342 at https://bettervoting.com/h78yqh/vote
Results may change at https://bettervoting.com/h78yqh/results

## Ballots

Row 1 = candidate names; each later row is one voter's approvals (`1` = approve, `0`/blank = not approved).

```text
Chocolate,Vanilla,Strawberry
1,1,0
1,1,0
0,1,1
```

## What the engine says

Full report from the [`_tabulated` mirror](../cases_tabulated/bv2342_h78yqh_approval_tabulated.txt) (regenerated on every run; every analysis forced on):

<!-- --8<-- [start:report] -->
```text
--- Approval Voting (single winner) ---
 Tabulating 3 ballots (any non-zero score = approval).

Ballots:
   columns = Chocolate, Vanilla, Strawberry      (1 = approve; 0 = not approved)
     2 × 1,1,0
     1 × 0,1,1

   Vanilla    -- 3 (100%) -- Elected
   Chocolate  -- 2 (67%)
   Strawberry -- 1 (33%)

[Approval Distribution] (how many candidates each ballot approved)
   6 approvals across 3 ballots — average 2.0 of 3 (range 2–2).
     approved 2: 3 ballots

[Co-Approval Matrix]
 Of the voters who approved the ROW candidate, the % who ALSO approved the COLUMN candidate.
               |  Vanilla   | Chocolate  | Strawberry |
   ----------------------------------------------------
   Vanilla     |     --     |    67%     |    33%     |
   Chocolate   |    100%    |     --     |     0%     |
   Strawberry  |    100%    |     0%     |     --     |

Winner — Approval Voting (single winner)
  Vanilla
```
<!-- --8<-- [end:report] -->

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 04_Approval/02_Examples/cases/bv2342_h78yqh_approval.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [approval_101_c3_b5](approval_101_c3_b5.md) · [bv2342_h78yqh_choose_one](bv2342_h78yqh_choose_one.md)
