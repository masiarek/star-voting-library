# The absolute loser paradox

A **majority loser**, also called an **absolute loser**, is a candidate whom more than half the voters put alone in last place. On a STAR ballot that means a lower score than every rival, even if the voter gave the candidate some stars.

The **majority loser criterion** says this candidate must lose. Electing that candidate produces the absolute loser paradox. The same majority would choose *any* opponent over this candidate. That explains why [Copeland, Ranked Robin and STAR](../../method_comparisons/robin_star/compare.html#majority-loser) all pass this test.

→ Glossary: [`absolute loser`](../GLOSSARY.md) · Felsenthal's taxonomy: [README](README.md)

## The 7-voter demonstration

In [BV2144 — Felsenthal Example 1](../../method_comparisons/felsenthal_paradoxes/bv2144_mxfmhm_felsenthal_ex1.md), 4 of 7 voters — a majority — rank Ana **last**. Choose-One elects **Ana**: her 3 first-choice votes beat Bo's 2 and Cal's 2, and the ballot never records what the other 4 voters think of her. The majority's shared bottom choice wins because *their* first choices split 2–2.

## Relation to the Condorcet loser

The absolute loser is the stronger condition: if a majority ranks Ana last, then in **every** pairwise matchup that same majority prefers Ana's opponent, so an absolute loser is always a [Condorcet loser](condorcet_loser_paradox.md) too. The reverse doesn't hold — a Condorcet loser can lose each matchup to *different* coalitions without any single majority ranking them last.

## Which methods are vulnerable

The immunities mirror the Condorcet loser paradox, since electing an absolute loser implies electing a Condorcet loser: Choose-One (Plurality) is vulnerable — [BV2144](../../method_comparisons/felsenthal_paradoxes/bv2144_mxfmhm_felsenthal_ex1.md) shows it with 7 voters; RCV-IRV, STAR, and Ranked Robin are not (each ends in, or is built from, head-to-head comparisons an absolute loser cannot survive). Approval sits in between: it can't see "ranked last," but a candidate approved by fewer than half the voters can still win if everyone else is approved by fewer.

## Why it matters

"The majority's last choice won" is the one-sentence indictment of choose-one voting — no pairwise table needed, no criterion jargon. It's the sharpest single fact to hand a debate audience, and it takes only seven ballots to make it real: [run the case](../../method_comparisons/felsenthal_paradoxes/cases/bv2144_mxfmhm_plurality.yaml) or see it [live on BetterVoting](https://bettervoting.com/mxfmhm/results).
