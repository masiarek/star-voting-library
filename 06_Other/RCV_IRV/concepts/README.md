# RCV-IRV — concept pages

Everything explaining **RCV-IRV** — ranked ballots counted by **instant runoff** (IRV): rank the candidates, eliminate the last-place candidate each round, transfer their ballots, repeat until someone has a majority of continuing ballots.

**[RCV-IRV in review — when does your second choice count?](RCV_IRV_review.md)** Compare the strengths and drawbacks of instant runoff, Ranked Robin and STAR Voting using Alaska’s 2022 special election.

**First, the word.** "RCV" names a *ballot* (ranked); "IRV" names *one tabulation* of it. Start here so the rest reads precisely:

- [Is it RCV or IRV? (and why "RCV-IRV")](RCV_or_IRV_whats_the_right_word.md) — the house-terminology page
- [RCV vs. IRV vs. RCV-IRV — a note on terminology](RCV-IRV-confusing-name.md)
- [RCV-IRV (Hare)](RCV-IRV-Hare.md) — the specific method US "RCV" almost always means

## The case for it

- [**Why RCV-IRV — the case for it, made fairly**](why_rcv_irv.md) — what the method genuinely gets right, made the way its advocates make it: it fixes the ordinary spoiler, guarantees later-no-harm and mutual majority (both of which STAR fails), is clone-independent, and is the reform that actually passed. Read this **before** the critiques below, or you'll be arguing with a strawman.

## How it counts

- [RCV-IRV reporting, round by round](RCV_IRV_reporting.md) — check transfers, active totals and percentages in a five-round count
- [Is RCV-IRV "simple"? — which half?](RCV_IRV_is_simple.md) — the ballot is simple; the count is not
- [Is RCV-IRV "just plurality in sequence"?](RCV_IRV_and_plurality.md)
- [Exhausted (inactive) ballots](RCV_IRV_exhausted_ballots.md) — ballots that drop out of the count mid-tally
- [Elimination ties — who gets cut when two are tied for last](../../../07_Concepts/topics/ties/tiebreaking_star_vs_irv.md) — the tie IRV has that STAR doesn't, and the one that matters most: whichever candidate you cut transfers different ballots, so it reshapes every round after it. Also [batch elimination](../../../07_Concepts/topics/ties/batch_elimination.md) (what happens when *everyone* is tied) · [the Ties & Tie-Breaking hub](../../../07_Concepts/topics/ties/README.md) · [what our engine actually does](../RCV_IRV_tabulation_engine/README.md#known-limitation-elimination-ties)

## The IRV-specific critiques

These are properties of **IRV the tabulation**, not of ranked ballots in general (Ranked Robin isn't squeezed) — keep them attached to IRV:

- [Center squeeze](RCV_IRV_center_squeeze.md) — the moderate eliminated early
- [Non-monotonicity](RCV_IRV_non_monotonicity.md) — when *more* support makes you lose
- [Not summable](RCV_IRV_lack_of_summability.md) — local first-choice totals alone cannot determine the transfers. See [the costs of a central count](../../../07_Concepts/topics/central_tabulation.md)
- [Fails the Equal Vote criterion](RCV_IRV_equal_vote.md)
- [Exhausted ballots (301)](exhausted_ballots_301.md) · [forced vs. voluntary exhaustion](forced_vs_voluntary_exhaustion.md)
- [Misconceptions & false claims — an index](rcv_irv_false_claims.md)

## Variants — other tabulations of the ranked ballot

The [**variants/**](variants/README.md) subfolder — same ranked ballot, different elimination rule:

- [Which RCV-IRV? — the variants & tie-breaks](variants/RCV_IRV_variants.md) · [family tree](variants/RCV_methods_family_tree.mermaid)
- [BTR](variants/RCV-IRV-BTR.md) · [Baldwin & Nanson](variants/RCV-IRV-Baldwin-Nanson.md) (Borda-elimination, Condorcet-safe) · [Coombs](variants/RCV-IRV-Coombs.md) (eliminates on last choices) · [Contingent & Supplementary](variants/RCV-IRV-contingent-supplementary.md) · [Block Preferential](variants/RCV-IRV-block-preferential.md) (the same rule, re-run once per seat — majoritarian multi-winner, not STV)

## Case studies — RCV-IRV in the wild

The [**case_studies/**](case_studies/README.md) subfolder — real elections:

- [Alaska 2022](case_studies/RCV_IRV_alaska_2022.md) — spoiler + center squeeze + non-monotonicity in one federal race
- [The Alternative Vote in Australia](case_studies/RCV_IRV_australia.md) — a century, assessed evenhandedly
- [North Carolina](case_studies/RCV_IRV_north_carolina.md) · [History](case_studies/RCV_IRV_history.md)

## Reference

- Glossary: [RCV-IRV & ranked-ballot terms](glossary_rcv_irv.md)

*(Other tabulations of the same ranked ballot: [Ranked Robin](../../../05_Ranked_Robin/01_Learn/README.md) (Condorcet/consensus), [STV](../../../03_STAR_PR/01_Learn/README.md) (proportional). Up: the docs hub [`00_START_HERE`](../../../07_Concepts/00_START_HERE.md).)*
