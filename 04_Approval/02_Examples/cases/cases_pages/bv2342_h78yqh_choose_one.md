---
search:
  exclude: true
---

# Choose-One — which flavor is your favorite?

*Generated from [`bv2342_h78yqh_choose_one.yaml`](../bv2342_h78yqh_choose_one.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [plurality](../../../../07_Concepts/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/h78yqh) · **[results ↗](https://bettervoting.com/h78yqh/results)** (election `h78yqh` · test `BV2342`).

## Scenario

Two voters pick Chocolate. One picks Vanilla. Each voter picks just one flavor.
This is the original three-ballot snapshot of a reusable practice election.
Live draft for race 2 of BV2342 at https://bettervoting.com/h78yqh/vote
Results may change at https://bettervoting.com/h78yqh/results

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Strawberry
1,0,0
1,0,0
0,1,0
```

## What the engine says

Full report from the [`_tabulated` mirror](../cases_tabulated/bv2342_h78yqh_choose_one_tabulated.txt) (regenerated on every run; every analysis forced on):

<!-- --8<-- [start:report] -->
```text
--- Choose-One / Plurality Voting Method (single winner) ---
 Tabulating 3 ballots.

                   Chocolate  Vanilla  Strawberry 
                       X         -         -      
                       X         -         -      
                       -         X         -      

  Count the marks:  Chocolate 2 · Vanilla 1 · Strawberry 0

Winner — Choose-One / Plurality Voting Method (single winner)
 Chocolate   (2 of 3 marks)
```
<!-- --8<-- [end:report] -->

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 04_Approval/02_Examples/cases/bv2342_h78yqh_choose_one.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [approval_101_c3_b5](approval_101_c3_b5.md) · [bv2342_h78yqh_approval](bv2342_h78yqh_approval.md)
