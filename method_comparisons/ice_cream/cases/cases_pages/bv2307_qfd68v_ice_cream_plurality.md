---
search:
  exclude: true
---

# BV2307 — Ice cream by Plurality

*Generated from [`bv2307_qfd68v_ice_cream_plurality.yaml`](../bv2307_qfd68v_ice_cream_plurality.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [plurality](../../../../07_Concepts/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/qfd68v) · **[results ↗](https://bettervoting.com/qfd68v/results)** (election `qfd68v` · test `BV2307`).

## Scenario

Each voter picks the flavor they scored highest. Three pick Vanilla and two pick Chocolate. Vanilla wins 3–2.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Vanilla,Chocolate,Mint
1,0,0
1,0,0
1,0,0
0,1,0
0,1,0
```

## What the engine says

Full report from the [`_tabulated` mirror](../cases_tabulated/bv2307_qfd68v_ice_cream_plurality_tabulated.txt) (regenerated on every run; every analysis forced on):

<!-- --8<-- [start:report] -->
```text
--- Choose-One / Plurality Voting Method (single winner) ---
 Tabulating 5 ballots.

                   Vanilla  Chocolate   Mint 
                      X         -        -   
                      X         -        -   
                      X         -        -   
                      -         X        -   
                      -         X        -   

  Count the marks:  Vanilla 3 · Chocolate 2 · Mint 0

Winner — Choose-One / Plurality Voting Method (single winner)
 Vanilla   (3 of 5 marks)
```
<!-- --8<-- [end:report] -->

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/ice_cream/cases/bv2307_qfd68v_ice_cream_plurality.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2307_qfd68v_ice_cream_approval](bv2307_qfd68v_ice_cream_approval.md) · [bv2307_qfd68v_ice_cream_star](bv2307_qfd68v_ice_cream_star.md)
