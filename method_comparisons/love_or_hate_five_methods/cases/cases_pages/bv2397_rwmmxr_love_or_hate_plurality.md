---
search:
  exclude: true
---

# BV2397 — Love or hate — the Plurality count

*Generated from [`bv2397_rwmmxr_love_or_hate_plurality.yaml`](../bv2397_rwmmxr_love_or_hate_plurality.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [plurality](../../../../07_Concepts/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/rwmmxr) · **[results ↗](https://bettervoting.com/rwmmxr/results)** (election `rwmmxr` · test `BV2397`).

**Official tie-break (lot) order:** Chocolate > Vanilla > Mint — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

Who wins if everyone picks one flavor?
Nine friends buy one tub. Abby, Ben, Cara, Dan and Ella love Chocolate. Finn, Gwen, Hugo and Iris can't stand it. The ballots are in that order.
Five pick Chocolate and four pick Vanilla. Nobody picks Mint. Chocolate wins 5–4.
This is one of five races in the same election on BetterVoting. Chocolate wins with Plurality, RCV-IRV and Ranked Robin. Vanilla wins with Approval and STAR.

## Ballots

Row 1 = candidate names; each later row is one voter's 0–5 scores (a `N ×` prefix = N identical ballots).

```text
Chocolate,Vanilla,Mint
1,0,0
1,0,0
1,0,0
1,0,0
1,0,0
0,1,0
0,1,0
0,1,0
0,1,0
```

## What the engine says

Full report from the [`_tabulated` mirror](../cases_tabulated/bv2397_rwmmxr_love_or_hate_plurality_tabulated.txt) (regenerated on every run; every analysis forced on):

<!-- --8<-- [start:report] -->
```text
--- Choose-One / Plurality Voting Method (single winner) ---
 Tabulating 9 ballots.

                   Chocolate  Vanilla   Mint 
                       X         -       -   
                       X         -       -   
                       X         -       -   
                       X         -       -   
                       X         -       -   
                       -         X       -   
                       -         X       -   
                       -         X       -   
                       -         X       -   

  Count the marks:  Chocolate 5 · Vanilla 4 · Mint 0

Winner — Choose-One / Plurality Voting Method (single winner)
 Chocolate   (5 of 9 marks)
```
<!-- --8<-- [end:report] -->

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/love_or_hate_five_methods/cases/bv2397_rwmmxr_love_or_hate_plurality.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2397_rwmmxr_love_or_hate_approval](bv2397_rwmmxr_love_or_hate_approval.md) · [bv2397_rwmmxr_love_or_hate_irv](bv2397_rwmmxr_love_or_hate_irv.md) · [bv2397_rwmmxr_love_or_hate_ranked_robin](bv2397_rwmmxr_love_or_hate_ranked_robin.md) · [bv2397_rwmmxr_love_or_hate_star](bv2397_rwmmxr_love_or_hate_star.md)
