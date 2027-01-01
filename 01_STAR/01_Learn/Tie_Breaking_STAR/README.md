---
title: "How are ties broken in STAR Voting?"
description: "See when tied candidates both advance, how a tied runoff is decided and why three-way ties can give different results. Try three small elections."
---

# How are ties broken in STAR Voting?

<a id="tie-breaking-in-star"></a>

What happens when a STAR election ties? The ballots already cast usually settle it, and nobody votes again. A random draw decides only when every other step comes out even.

STAR stands for **Score Then Automatic Runoff**. First add the stars to find two finalists. Then count how many ballots prefer each finalist. A tie needs attention only if it keeps you from choosing the two finalists or the winner.

Take the steps in order and stop as soon as one settles the tie.

| Tie for a place in the runoff (scoring round) | Tie in the runoff |
|---|---|
| **S1. One on one.** Compare the tied choices in pairs. The choice that loses the most matchups is out. Repeat if needed. | **R1. Total stars.** The finalist with more stars wins. |
| **S2. Five-star ratings.** The choice with the most 5s goes on. | **R2. Five-star ratings.** The finalist with the most 5s wins. |
| **S3. A draw.** The first one drawn goes on. | **R3. A draw.** The first one drawn wins. |

**S** is the scoring round and **R** is the runoff. Our pages about STAR ties use these numbers. You may know the steps by [other names](tie_breaking.md#the-tie-steps-in-both-rounds), such as pairwise or lot order.

**Which version is this?** Equal Vote's *Official Tiebreaker Protocol* as published in 2025, which this Library counts with. BetterVoting and others start with a different check when three or more choices tie, and that can change the winner. [Compare the versions](tie_breaking.md#other-versions-of-the-tie-rule), [see how three flavors get two different winners](three_way_tie_rules.md), or [watch the two-minute video](https://youtu.be/kToWqOlHixs).

**Running an election?** Say which version you use, in writing, before voting starts.

**Checking software?** [Try seven sets of ballots](tie_cases.html) or [compare the four programs and all test cases](tie_comparison_study.md).

## Which round tied?

Three small elections show what can happen.

### Two leaders, two places

In [Fruit](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=fruit&report=text), Apple and Mango each get 10 stars. Pear gets 3. Both leaders fit in the runoff, so there is no tie to break. Two voters prefer Apple and one prefers Mango. **Apple wins 2–1.**

### Two choices, one place

In [Breakfast](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=breakfast&report=text), Waffles leads with 13 stars. Toast and Eggs each have 6. Who gets the second spot?

- **S1, one on one.** Compare the tied choices on each ballot. One voter prefers Toast, one prefers Eggs and one scores them equally. Still tied, 1–1.
- **S2, five-star ratings.** Count them for Toast and Eggs. Both have zero.
- **S3, a draw.** Use the order drawn for this example. Toast comes before Eggs, so Toast advances. Waffles then beats Toast 3–0.

With three or more tied choices competing for too few places, the rule matters. This Library starts at S1 and counts lost matchups. BetterVoting skips to S2 and counts five-star ratings. The [three-flavor example](three_way_tie_rules.md) shows how this changes the finalists.

### Two finalists, one winner

In [Gelato](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=gelato&report=text), four people score Coffee, Pistachio and Lemon. Coffee and Pistachio reach the runoff.

| Ballot | Coffee | Pistachio | Lemon | Runoff vote |
|---|---:|---:|---:|---|
| 1 | 5 | 1 | 0 | Coffee |
| 2 | 5 | 2 | 1 | Coffee |
| 3 | 3 | 4 | 2 | Pistachio |
| 4 | 2 | 5 | 0 | Pistachio |
| **Total stars** | **15** | **12** | **3** | **2–2 tie** |

**Coffee wins.** The runoff tied, so compare the total stars (R1). Coffee leads 15–12. Stop there. Only if the stars also tie do we compare five-star ratings (R2) and then, if necessary, use the draw (R3).

The [STAR Voting Room](../../02_Examples/voting_lab/room.html) draws a random order when a room opens. The Lab replays the order saved with each example. A fresh room can give a different result when a tie reaches that last step.

[Follow the full rules](tie_breaking.md) or check the original ballots for [Fruit](../../02_Examples/voting_lab/cases/cases_pages/bv2302_3wffgk_lab_fruit.md), [Breakfast](../../02_Examples/voting_lab/cases/cases_pages/bv2303_g2vym7_lab_breakfast.md) and [Gelato](../../02_Examples/voting_lab/cases/cases_pages/bv2304_cbkjwv_lab_gelato.md).

## Where to go next

### Learn the rule

- [Three Flavors Tie: Which Rule Decides?](three_way_tie_rules.md) — three ballots where the published tie rules elect different winners, and how to choose a rule before you vote.
- [The Library's STAR Tie Rule, Step by Step](tie_breaking.md) — every step in both rounds, with worked examples.

### See it in small elections

- [Ice cream ties](ice_cream_ties.md) — the simplest set: nine tiny elections, from one tie step to a tie at every step, counted by three programs.
- [Ties the ballots can settle](../../03_Criteria/tie_break_ladder/README.md) — elections that tie, and the step to watch in each one.
- [When nobody gives five stars](../../03_Criteria/tie_break_dead_rung/README.md) — the five-star check finds nothing to count, so the draw decides.
- [A map of every tie case](../../../07_Concepts/topics/ties/why_contrived_tie_cases.md#a-map-of-every-tie-case-single-winner-star) — one flowchart, with an example for each branch.

### Compare counting programs

- [Seven sets of ballots to try](tie_cases.html) and the [comparison of four programs](tie_comparison_study.md).
- [Eric Gorr's Voting Calculator](https://condorcet.ericgorr.net/) — counts one set of ballots by many voting methods at once, with [two STAR tie rules](https://condorcet.ericgorr.net/readme.html#star) to choose from. Keep **Report ties (break none)** selected when you compare it with BetterVoting. [A fixed order can give a different winner](tie_comparison_study.md#eric-gorrs-calculator).
- [Compare BetterVoting with other software](tie_breaking_JSON.md#compare-bettervoting-with-other-software) — its JSON export saves the random order. Give the other program the same order first.

### Go deeper

- [Matchups won vs. preference votes](matchups_won_vs_preference_votes.md) — two ways to read the head-to-head step. They agree for two tied choices and can differ for three.
- [Equal Vote's optional *Condorcet Tiebreaker*](condorcet_tiebreaker.md) — another set of tie steps, for hand counts.
- [A note to Equal Vote about the five-star step](dead_rung_note_for_equal_vote.md) — should the count look at fours when the fives tie?
- [Ties in Bloc STAR](../../../02_STAR_Bloc/01_Learn/bloc_tiebreaks.md) and [ties in every voting method](../../../07_Concepts/topics/ties/README.md).

## External reference

- [BetterVoting’s tie rules](https://docs.bettervoting.com/help/ties.html) explain what its software does. See [the comparison](tie_breaking.md#lh-vs-bettervoting-where-the-two-star-ladders-differ) for how this differs from the Library and the original starvote program.
