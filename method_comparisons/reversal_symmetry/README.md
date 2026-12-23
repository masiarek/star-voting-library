# Reversal symmetry — when a method's "best" candidate is also its "worst"

**Reversal symmetry** asks what happens when everyone turns their ballot upside down. If one candidate won outright, that candidate should no longer win outright after the reversal.

The [RCV-IRV](../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md) example below reverses the order of the candidates on each ballot. The [STAR example](#reversing-star-scores) reverses the stars. Both examples show how a change of opponent can leave the same winner.

→ Related: [RCV-IRV non-monotonicity](../../06_Other/RCV_IRV/concepts/RCV_IRV_non_monotonicity.md) · [the participation / no-show paradox](../participation_no_show/README.md) · [Condorcet cycles](../../05_Ranked_Robin/01_Learn/cycle_resolution.md) · glossary [`reversal symmetry`](../../07_Concepts/GLOSSARY.md).

---

## The example

24 voters, three candidates, forming a **Condorcet cycle** (A beats B, B beats C, C beats A — nobody beats everyone):

<!-- ballots:reversal_irv_original -->
Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
9:B>C>A
8:A>B>C
7:C>A>B
```
<!-- /ballots -->

**Original — RCV-IRV elects A** ([`reversal_irv_original`](cases/cases_pages/reversal_irv_original.md)): C has the fewest first-choices, is eliminated, and C's ballots flow to A → **A wins 15–9.**

**Now reverse every ballot** (each voter expresses the exact opposite — as if electing the *worst* candidate) ([`reversal_irv_reversed`](cases/cases_pages/reversal_irv_reversed.md)): you'd expect A to finish *last*. Instead B is eliminated first, B's ballots flow to A, and **A wins again, 16–8.** IRV's "best" candidate and its "worst" candidate are the same one. That's a **reversal symmetry failure.**

## Which methods fail it

| Method | Reversal symmetry | On this example |
|---|:--:|---|
| **RCV-IRV**, Plurality | ❌ fail | RCV-IRV elects **A both ways** |
| **Range / Score, Borda, Approval** | ✅ pass | additive — reversing the ballots reverses the totals |
| **Ranked Pairs, Schulze** (Condorcet) | ✅ pass | — |
| **STAR** | [Can fail](#reversing-star-scores) | original → **B**, reversed → **A** ([star original](cases/cases_pages/reversal_star_original.md) · [reversed](cases/cases_pages/reversal_star_reversed.md)) — a *different* winner each way, so no winner=loser |
| **Ranked Robin** | *avoids it here* | flags the [cycle](../../05_Ranked_Robin/01_Learn/cycle_resolution.md) and resolves by margin |

In the 24-voter example, the conversion from rankings to 5, 3 and 0 stars gives STAR different winners. Reversing rankings and assigning those scores again leaves the middle score at 3. Reversing the **scores themselves** on a 0–5 scale changes 3 to 2. Here is how to test that rule directly.

## Reversing STAR scores

**Can one candidate win outright even after every voter reverses their scores?** Replace each score with **5 minus that score**. Five stars become zero, four become one, and three become two. Every pairwise preference reverses and equal scores stay equal.

These are the three ballots from the [Reversal symmetry row](../robin_star/compare.html#reversal-symmetry). Each triple gives the stars for **A, B, C**, in that order.

| Voter | Original | Reversed |
|---|---|---|
| 1 | 3, 0, 5 | 2, 5, 0 |
| 2 | 5, 2, 0 | 0, 3, 5 |
| 3 | 0, 3, 2 | 5, 2, 3 |
| **Total stars** | **8, 5, 7** | **7, 10, 8** |

- **Original.** A and C advance. Voters 1 and 3 prefer C to A. C wins 2–1.
- **Reversed.** B and C advance. Voters 2 and 3 now prefer C to B. C wins 2–1 again.

**C stays second in total stars and faces a different opponent.** C would now lose to A, but A misses the runoff. This one example shows STAR can fail reversal symmetry. Compare [monotonicity](../../07_Concepts/topics/monotonicity/README.md), where only the support for one candidate changes.

## Keep it in proportion — the fair reading

- **The mechanism differs by method.** In the 24-voter RCV-IRV example, the order of elimination matters, as it does in [center squeeze](../../07_Concepts/topics/center_squeeze/README.md) and [non-monotonicity](../../06_Other/RCV_IRV/concepts/RCV_IRV_non_monotonicity.md). In the three-voter STAR example, the finalist pair changes.
- **The 24-voter example is a deliberate Condorcet cycle** — there is *no* "correct" winner (Gibbard territory), so this is an engineered worst case, not a "STAR right, IRV wrong" story. Every method is on hard ground in a cycle.
- **Two of the source's other "disasters" are things we already cover.** The page's "strategic reversal" twist (raising A from bottom to top makes A *lose*) is plain [non-monotonicity](../../06_Other/RCV_IRV/concepts/RCV_IRV_non_monotonicity.md); its "no-show" twist is the [participation paradox](../participation_no_show/README.md). Nothing new there.
- **Disclose the lean.** The source is [rangevoting.org](https://www.rangevoting.org/IrvRevFail.html) — Warren Smith / the Center for Range Voting, an aggressively pro-**Range** advocacy site (advocacy-adjacent: strong for mechanics, weak for verdicts). Its framing ("psychotic," "insane," "silly myth") is polemic, and the criterion it prizes — like [self-consistency](../../06_Other/RCV_IRV/concepts/RCV_IRV_non_monotonicity.md#a-sharper-critique-and-where-it-overreaches-reading-advocacy-critically) — is one *additive* methods have and elimination methods lack, so the argument is really a case for pure Score (it would fault STAR's runoff too, in principle). We include it because the library checks pro-Range anti-IRV arguments by the same standard it checks the [pro-RCV ones](../fairvote_star_whitepaper/README.md). *(The page also cites "Peru 2006" as a real instance; we haven't verified that and don't repeat it as fact.)*

## Reproduce it

```
python3 STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/reversal_symmetry/cases/reversal_irv_original.yaml
python3 STARVote_LH_tabulation_engine/starvote_larry_hastings.py method_comparisons/reversal_symmetry/cases/reversal_irv_reversed.yaml
```
