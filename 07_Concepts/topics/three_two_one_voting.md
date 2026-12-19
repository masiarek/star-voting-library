---
tags:
  - ballots
---

# 3-2-1 Voting — the "Good / OK / Bad" method, and how it compares to STAR

*A well-regarded rated method designed by **Jameson Quinn** (Center for Election Science). Voters rate every candidate **Good**, **OK**, or **Bad**; the winner is found in three steps — **3** semifinalists, then **2** finalists, then **1** winner. It dodges the same strategic traps STAR does (no center squeeze, a non-slippery chicken dilemma, a built-in dark-horse guard), which is why it keeps coming up as a serious reform option. This page explains it fairly and lays it next to STAR — they're close cousins, with real trade-offs either way.*

→ Related: [the strategic pathologies (five Molochs)](strategic_pathologies.md) · [scores vs. ranks](../scores_and_ranks/scores_vs_ranks.md) · [Approval voting](../../04_Approval/01_Learn/approval_voting.md).

---

## The ballot and the three steps

**Ballot:** rate each candidate **Good**, **OK**, or **Bad** (a 3-level rated ballot — coarser than STAR's 0–5, finer than Approval's yes/no).

1. **3 — Semifinalists.** Take the **three** candidates with the most **Good** ratings.
2. **2 — Finalists.** Of those three, keep the **two** with the fewest **Bad** ratings.
3. **1 — Winner.** Of those two, the winner is the one rated higher on **more ballots** — the pairwise winner (Good > OK > Bad).

### Two guard rules for the third semifinalist

- **Clone guard:** the third semifinalist can't be a near-duplicate of the first two (not the same party as both, or — nonpartisan — don't count its "Good"s on ballots that also rated the first semifinalist Good). Stops a party from cloning its way into the finals.
- **Dark-horse guard:** the third semifinalist must have at least **½ as many Good ratings** as the top semifinalist. If none qualifies, skip step 2. This is what keeps a [dark horse](../../method_comparisons/dark_horse_borda/README.md#the-scenario-quinns-dark-horse-3) — a nobody with almost no real support — out of the finals.

## Worked example — it resolves the chicken dilemma (usually)

Take the [chicken/Burr scenario](../../method_comparisons/chicken_dilemma/README.md#the-scenario): allies **A** and **B** must beat **C**, whom the majority opposes (35 prefer A>B, 25 prefer B>A, 40 back C). If the A/B voters use **OK** to separate their favorite from their ally (A-voters: A Good, B OK; B-voters: B Good, A OK; C-voters: C Good, both allies Bad):

```
             Good   Bad
   A          35     40
   B          25     40
   C          40     60
Step 1  → semifinalists A, B, C (only three candidates)
Step 2  → finalists A, B        (fewest Bad; C's 60 Bad knocks it out)
Step 3  → A beats B, 35 to 25   → A wins
```

3-2-1 elects **A** — the honest pairwise winner — and the majority-opposed C is knocked out in the finalist step. Same answer STAR gives, and no slippery slope.

### Why the finalists can tie

Suppose the 60 voters who favor A or B now give **both** candidates Good. The other 40 give both Bad. All 100 ballots rate A and B equally, so the runoff is **0–0**.

[Electowiki’s tiebreak](https://electowiki.org/wiki/3-2-1_voting#Tiebreaker) gives 2 points for Good and 1 for OK. Both finalists have 120 points, so a random draw would decide this example. The library’s calculator keeps the finalist it placed first going into a tied runoff. With the candidates listed as A, B, C, it returns B here.

Voters can express a preference by giving one ally Good and the other OK. STAR’s [finer scale](../scores_and_ranks/preference_vs_support.md) also lets a voter give A 5 stars and B 4, supporting both while favoring A in the runoff.

## What 3-2-1 is good at

- **No center squeeze** — the finalist step is by fewest-Bad, not fewest-first-choices, so a broadly-liked centrist isn't eliminated for lacking first-place love the way [IRV](../../06_Other/RCV_IRV/concepts/RCV_IRV_center_squeeze.md) does.
- **Non-slippery chicken** — like STAR, a few defectors can't start an avalanche (a final head-to-head means small defections don't snowball).
- **Explicit dark-horse and clone guards** — where STAR resists dark horse *implicitly* (via support-reading), 3-2-1 bolts on rules that do it explicitly.
- **Genuinely explainable** — "your worst candidate gets knocked out before the finals" is an intuitive, even chantable pitch; several people find it the easiest good method to explain across the aisle.
- **[Summable](summability/README.md#see-it-both-ways-runnable)** — precincts can report Good tallies, Bad tallies, and the pairwise matrix; the winner is computable from those aggregates (no need to centralize raw ballots). Same virtue STAR has.

## 3-2-1 vs. STAR — close cousins, real trade-offs

This table includes both guard rules. The [library’s 3-2-1 calculator](../../06_Other/three_two_one/README.md#known-gaps-documented-not-faked) leaves the dark-horse rule off by default and omits the party-clone rule because its ballots carry no party information.

| Term | [STAR](../../01_STAR/01_Learn/STAR_start_here.md#meet-star-in-one-breath) | [3-2-1](../../06_Other/three_two_one/README.md) |
|---|---|---|
| [Ballot](../scores_and_ranks/score_ballot.md#what-it-looks-like) | 0–5 stars (6 levels) | Good / OK / Bad (3 levels) |
| [Tabulation](voting_method_ballot_and_count.md#the-two-parts) | add scores → top 2 → [pairwise runoff](../../01_STAR/01_Learn/the_count/STAR_Automatic_Runoff.md) (**2 steps**) | most Good → fewest Bad → head-to-head runoff (**3 steps** + [2 guard rules](#two-guard-rules-for-the-third-semifinalist)) |
| [Center squeeze](center_squeeze/README.md) | avoids | avoids |
| [Chicken dilemma](../../method_comparisons/chicken_dilemma/README.md) | [non-slippery](../../method_comparisons/chicken_dilemma/README.md#why-star-converts-slippery-non-slippery) | non-slippery (see [why the finalists can tie](#why-the-finalists-can-tie)) |
| [Dark horse](../../method_comparisons/dark_horse_borda/README.md) | resisted through total scores | the third semifinalist needs at least half the leader’s Good ratings |
| [Summable](summability/README.md) | yes (score totals + [preference matrix](../../01_STAR/01_Learn/reporting/reporting_LH/matrix.md)) | yes (Good and Bad tallies + [preference matrix](pairwise_counting.md#two-terms-one-thing-a-verb-and-a-noun)) |
| [Granularity](../scores_and_ranks/scale_granularity_flips_the_winner.md#the-one-idea) | six levels let voters distinguish close favorites | three levels can leave both finalists rated Good |
| [Rule complexity](what_makes_a_voting_method_good.md#2-simplicity-practicality) | two counting steps | two extra rules for the third semifinalist |
| [People and groups](advocacy_organizations.md) | Equal Vote Coalition | [Jameson Quinn](in_memoriam_jameson_quinn.md#what-he-gave-the-field) (Center for Election Science) |

Neither is strictly better. **STAR** is finer-grained and structurally simpler (two clean steps, no special cases), and its extra levels break the exact tie that can trip 3-2-1. **3-2-1** answers voters who find 0–5 daunting with just three words, and it hard-codes the dark-horse and clone protections that STAR gets for free from its scores. Both are honest, summable, center-squeeze-free rated methods — worlds better than plurality or IRV, and disagreeing mainly at the margins.

## Honest limits

- **Not strategy-proof** — [Gibbard](gibbard_satterthwaite_theorem.md) forbids that for any method. Quinn notes 3-2-1 becomes tactical with **four or more** serious candidates.
- **The guard rules are real complexity** — the "third semifinalist" clone and dark-horse conditions are fiddly to write into law and to explain in full, even if the top-line pitch is simple.
- **Three levels can under-resolve** — the finalist tie above; a Good/OK/Bad ballot simply carries less information than 0–5.
- **Not in public use** — 3-2-1 is a **proposed** method (no governmental adoption we know of) and is **not** offered by [BetterVoting](../tabulation_engines/BV/README.md), so this library can't back a 3-2-1 case with a live election the way it does STAR / Approval / Ranked Robin / IRV. The example above is worked by hand; the LH engine does not tabulate 3-2-1.

## Sources

- [3-2-1 voting — electowiki](https://electowiki.org/wiki/3-2-1_voting) — the clearest mechanics reference for this niche/branded method (**advocacy-adjacent**: electowiki leans reformer, and 3-2-1 is a Center for Election Science proposal — cite it for *how it works*, not for verdicts).
- Jameson Quinn, *The Six Voting Molochs* — where 3-2-1 is proposed as the non-slippery fix to the [chicken dilemma](../../method_comparisons/chicken_dilemma/README.md); Quinn is CES-aligned (Approval/3-2-1), which is exactly why his praise of methods he *didn't* design carries weight.
- Contrast within this library: [STAR](../../01_STAR/01_Learn/STAR_start_here.md) · [Approval](../../04_Approval/01_Learn/approval_voting.md) · [Ranked Robin](../../05_Ranked_Robin/01_Learn/README.md) · glossary [`3-2-1 voting`](../GLOSSARY.md).
