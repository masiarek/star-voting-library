---
search:
  exclude: true
---

# BV2397 — Love or hate — the Approval count

*Generated from [`bv2397_rwmmxr_love_or_hate_approval.yaml`](../bv2397_rwmmxr_love_or_hate_approval.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [Approval Voting](../../../../04_Approval/01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/rwmmxr) · **[results ↗](https://bettervoting.com/rwmmxr/results)** (election `rwmmxr` · test `BV2397`).

**Official tie-break (lot) order:** Mint > Chocolate > Vanilla — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

Who wins if everyone says yes or no to each flavor?
Nine friends buy one tub. Abby, Ben, Cara, Dan and Ella love Chocolate. Finn, Gwen, Hugo and Iris can't stand it. The ballots are in that order.
Here a flavor with 3 or more stars gets a yes. Vanilla gets nine, Mint eight and Chocolate five. Vanilla wins. If only 5 stars meant yes, Chocolate would win 5–4–0.
This is one of five races in the same election on BetterVoting. Chocolate wins with Plurality, RCV-IRV and Ranked Robin. Vanilla wins with Approval and STAR.

## Ballots

Row 1 = candidate names; each later row is one voter's approvals (`1` = approve, `0`/blank = not approved).

```text
Chocolate,Vanilla,Mint
1,1,1
1,1,0
1,1,1
1,1,1
1,1,1
0,1,1
0,1,1
0,1,1
0,1,1
```

## What the engine says

Full report from the [`_tabulated` mirror](../cases_tabulated/bv2397_rwmmxr_love_or_hate_approval_tabulated.txt) (regenerated on every run; every analysis forced on):

<!-- --8<-- [start:report] -->
```text
--- Approval Voting (single winner) ---
 Tabulating 9 ballots (any non-zero score = approval).

Ballots:
   columns = Chocolate, Vanilla, Mint      (1 = approve; 0 = not approved)
     4 × 1,1,1
     1 × 1,1,0
     4 × 0,1,1

   Vanilla   -- 9 (100%) -- Elected
   Mint      -- 8 (89%)
   Chocolate -- 5 (56%)

[Approval Distribution] (how many candidates each ballot approved)
   22 approvals across 9 ballots — average 2.4 of 3 (range 2–3).
     approved 2: 5 ballots
     approved 3: 4 ballots

[Co-Approval Matrix]
 Of the voters who approved the ROW candidate, the % who ALSO approved the COLUMN candidate.
              |  Vanilla  |    Mint   | Chocolate |
   ------------------------------------------------
   Vanilla    |     --    |    89%    |    56%    |
   Mint       |    100%   |     --    |    50%    |
   Chocolate  |    100%   |    80%    |     --    |

Winner — Approval Voting (single winner)
  Vanilla
```
<!-- --8<-- [end:report] -->

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/love_or_hate_five_methods/cases/bv2397_rwmmxr_love_or_hate_approval.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2397_rwmmxr_love_or_hate_irv](bv2397_rwmmxr_love_or_hate_irv.md) · [bv2397_rwmmxr_love_or_hate_plurality](bv2397_rwmmxr_love_or_hate_plurality.md) · [bv2397_rwmmxr_love_or_hate_ranked_robin](bv2397_rwmmxr_love_or_hate_ranked_robin.md) · [bv2397_rwmmxr_love_or_hate_star](bv2397_rwmmxr_love_or_hate_star.md)
