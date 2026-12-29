---
search:
  exclude: true
---

# BV2391 — Chocolate against the rest — the Plurality count

*Generated from [`bv2391_r4pryf_lab_chocolate_rest_plurality.yaml`](../bv2391_r4pryf_lab_chocolate_rest_plurality.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [plurality](../../../../07_Concepts/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/r4pryf) · **[results ↗](https://bettervoting.com/r4pryf/results)** (election `r4pryf` · test `BV2391`).

## Scenario

Can the biggest group win against a majority?
Three of seven friends love Chocolate. The other four each love a different flavor, so they split their votes. Chocolate wins 3–1–1–1–1 with fewer than half of the votes.
This is race 1 of the election on BetterVoting. Race 2 asks the same seven voters for 0 to 5 stars, and Vanilla wins the STAR runoff 4–3.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint,Strawberry,Coffee
1,0,0,0,0
1,0,0,0,0
1,0,0,0,0
0,1,0,0,0
0,0,1,0,0
0,0,0,1,0
0,0,0,0,1
```

## What the engine says

Full report from the [`_tabulated` mirror](../cases_tabulated/bv2391_r4pryf_lab_chocolate_rest_plurality_tabulated.txt) (regenerated on every run; every analysis forced on):

<!-- --8<-- [start:report] -->
```text
--- Choose-One / Plurality Voting Method (single winner) ---
 Tabulating 7 ballots.

                   Chocolate  Vanilla   Mint  Strawberry  Coffee 
                       X         -       -        -         -    
                       X         -       -        -         -    
                       X         -       -        -         -    
                       -         X       -        -         -    
                       -         -       X        -         -    
                       -         -       -        X         -    
                       -         -       -        -         X    

  Count the marks:  Chocolate 3 · Vanilla 1 · Mint 1 · Strawberry 1 · Coffee 1

Winner — Choose-One / Plurality Voting Method (single winner)
 Chocolate   (3 of 7 marks)
```
<!-- --8<-- [end:report] -->

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 06_Other/Plurality/cases/bv2391_r4pryf_lab_chocolate_rest_plurality.yaml
```

## See also

- [Vote splitting (worked set)](../../../../method_comparisons/split_voting/README.md)
- [Runoff reversal (worked set)](../../../../01_STAR/02_Examples/runoff_overturns_leader/README.md)
- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [lunch_choose_one_dead_tie](lunch_choose_one_dead_tie.md)
