---
search:
  exclude: true
---

# BV2397 — Love or hate — the RCV-IRV count

*Generated from [`bv2397_rwmmxr_love_or_hate_irv.yaml`](../bv2397_rwmmxr_love_or_hate_irv.yaml) — do not edit by hand. Regenerate: `python STARVote_LH_tabulation_engine/tools_adam/scripts/build_yaml_pages.py`.*

**Method:** [RCV-IRV (Instant Runoff)](../../../../06_Other/RCV_IRV/concepts/README.md) · **1 seat** · **Expected winner:** Chocolate

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/rwmmxr) · **[results ↗](https://bettervoting.com/rwmmxr/results)** (election `rwmmxr` · test `BV2397`).

**Official tie-break (lot) order:** Mint > Chocolate > Vanilla — consulted only if every deterministic tiebreaker stays tied ([how the ladder works](../../../../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)).

## Scenario

Who wins if everyone ranks the flavors?
Nine friends buy one tub. Abby, Ben, Cara, Dan and Ella love Chocolate. Finn, Gwen, Hugo and Iris can't stand it. The ballots are in that order.
Chocolate has five of the nine first choices. That is more than half, so RCV-IRV stops after round 1 and elects Chocolate.
This is one of five races in the same election on BetterVoting. Chocolate wins with Plurality, RCV-IRV and Ranked Robin. Vanilla wins with Approval and STAR.

## Ballots

Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
Chocolate>Vanilla>Mint
Chocolate>Vanilla>Mint
Chocolate>Vanilla>Mint
Chocolate>Vanilla>Mint
Chocolate>Vanilla>Mint
Vanilla>Mint>Chocolate
Vanilla>Mint>Chocolate
Vanilla>Mint>Chocolate
Vanilla>Mint>Chocolate
```

## What the engine says

The count, step by step — the rounds and how the winner is reached:

<!-- --8<-- [start:report] -->
```text
--- RCV / Instant-Runoff Voting (single winner) ---
  BV2397 — Love or hate — the RCV-IRV count
 Tabulating 9 ballots (ranked ballots).

FINAL RESULT
Candidate      Votes  Status
-----------  -------  --------
Chocolate          5  Elected
Vanilla            4  Rejected
Mint               0  Rejected


Winner(s) — RCV / Instant-Runoff Voting (single winner)
  Chocolate
```
<!-- --8<-- [end:report] -->

### Full audit — preference matrix, Condorcet, and score distribution

```text
--- Smith Set (the generalized Condorcet winner) ---
The smallest group whose every member beats every candidate outside it —
the honest answer to "who is even in contention?".
   Smith set (1 of 3): Chocolate
   Outside (2):        Vanilla, Mint
   One member ⇒ Chocolate is the Condorcet winner, beating every rival head-to-head.
   RCV-IRV winner Chocolate is INSIDE the Smith set. ✓
      Not guaranteed — RCV-IRV is not Smith-efficient — but it holds here.
   More: 07_Concepts/topics/smith_set.md
```

Everything in one file: the [`_tabulated` mirror](../cases_tabulated/bv2397_rwmmxr_love_or_hate_irv_tabulated.txt) (regenerated on every run; every analysis forced on).

Run it yourself:

```bash
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/love_or_hate_five_methods/cases/bv2397_rwmmxr_love_or_hate_irv.yaml
```

## See also

- [Glossary](../../../../07_Concepts/GLOSSARY.md) · [all cases by method](../../../../07_Concepts/YAML_test_case_index/README.md)

More cases in this set: [bv2397_rwmmxr_love_or_hate_approval](bv2397_rwmmxr_love_or_hate_approval.md) · [bv2397_rwmmxr_love_or_hate_plurality](bv2397_rwmmxr_love_or_hate_plurality.md) · [bv2397_rwmmxr_love_or_hate_ranked_robin](bv2397_rwmmxr_love_or_hate_ranked_robin.md) · [bv2397_rwmmxr_love_or_hate_star](bv2397_rwmmxr_love_or_hate_star.md)
