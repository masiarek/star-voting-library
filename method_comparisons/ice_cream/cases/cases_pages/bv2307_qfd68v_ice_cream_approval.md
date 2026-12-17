---
search:
  exclude: true
---

# BV2307 — Ice cream by Approval Voting

*Generated from [`bv2307_qfd68v_ice_cream_approval.yaml`](../bv2307_qfd68v_ice_cream_approval.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Approval Voting](../../../../04_Approval/01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/qfd68v) · **[results ↗](https://bettervoting.com/qfd68v/results)** (election `qfd68v` · test `BV2307`).

## Scenario

For this example each score of 3 or more becomes a check. Two Vanilla fans also approve Chocolate, which wins 4–3. Each voter can set their own cutoff on a real ballot.

## Ballots

Row 1 = candidate names; each later row is one voter's approvals (`1` = approve, `0`/blank = not approved).

```text
Vanilla,Chocolate,Mint
1,0,0
1,1,0
1,1,0
0,1,0
0,1,0
```

## What the engine says

Full report from the [`_tabulated` mirror](../cases_tabulated/bv2307_qfd68v_ice_cream_approval_tabulated.txt) (regenerated on every run; every analysis forced on):

<!-- --8<-- [start:report] -->
```text
--- Approval Voting (single winner) ---
 Tabulating 5 ballots (any non-zero score = approval).

Ballots:
   columns = Vanilla, Chocolate, Mint      (1 = approve; 0 = not approved)
     1 × 1,0,0
     2 × 1,1,0
     2 × 0,1,0

   Chocolate -- 4 (80%) -- Elected
   Vanilla   -- 3 (60%)
   Mint      -- 0 (0%)

[Approval Distribution] (how many candidates each ballot approved)
   7 approvals across 5 ballots — average 1.4 of 3 (range 1–2).
     approved 1: 3 ballots
     approved 2: 2 ballots

[Co-Approval Matrix]
 Of the voters who approved the ROW candidate, the % who ALSO approved the COLUMN candidate.
              | Chocolate |  Vanilla  |    Mint   |
   ------------------------------------------------
   Chocolate  |     --    |    50%    |     0%    |
   Vanilla    |    67%    |     --    |     0%    |
   Mint       |     ·     |     ·     |     --    |

Winner — Approval Voting (single winner)
  Chocolate
```
<!-- --8<-- [end:report] -->

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/ice_cream/cases/bv2307_qfd68v_ice_cream_approval.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2307_qfd68v_ice_cream_plurality](bv2307_qfd68v_ice_cream_plurality.md) · [bv2307_qfd68v_ice_cream_star](bv2307_qfd68v_ice_cream_star.md)
