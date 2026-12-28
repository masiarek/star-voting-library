---
title: "How are ties broken in STAR Voting?"
description: "See when tied candidates both advance, how a tied runoff is decided and why three-way ties can give different results. Try three small elections."
---

# Tie-Breaking in STAR

**Voting?** Give each choice 0 to 5 stars. You may give two choices the same score. You never need to cast a second ballot.

**Running an election?** Publish the tie rule before voting. [See why three flavors can lead to two different winners](three_way_tie_rules.md).

**Checking software?** [Try seven sets of ballots](tie_cases.html) or [compare the four programs and all test cases](tie_comparison_study.md).

## Which round tied?

STAR stands for **Score Then Automatic Runoff**. First add the stars to find two finalists. Then count how many ballots prefer each finalist. A tie needs attention only if it keeps you from choosing the two finalists or the winner.

### Two leaders, two places

In [Fruit](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=fruit&report=text), Apple and Mango each get 10 stars. Pear gets 3. Both leaders fit in the runoff, so there is no tie to break. Two voters prefer Apple and one prefers Mango. **Apple wins 2–1.**

### Two choices, one place

In [Breakfast](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=breakfast&report=text), Waffles leads with 13 stars. Toast and Eggs each have 6. Who gets the second spot?

1. Compare the tied choices on each ballot. One voter prefers Toast, one prefers Eggs and one scores them equally. Still tied, 1–1.
2. Count the five-star ratings for Toast and Eggs. Both have zero.
3. Use the order drawn for this example. Toast comes before Eggs, so Toast advances. Waffles then beats Toast 3–0.

With three or more tied choices competing for too few places, the rule matters. This Library compares losses in head-to-head matchups. BetterVoting checks five-star ratings first. The [three-flavor example](three_way_tie_rules.md) shows how this changes the finalists.

### Two finalists, one winner

In [Gelato](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=gelato&report=text), four people score Coffee, Pistachio and Lemon. Coffee and Pistachio reach the runoff.

| Ballot | Coffee | Pistachio | Lemon | Runoff vote |
|---|---:|---:|---:|---|
| 1 | 5 | 1 | 0 | Coffee |
| 2 | 5 | 2 | 1 | Coffee |
| 3 | 3 | 4 | 2 | Pistachio |
| 4 | 2 | 5 | 0 | Pistachio |
| **Total stars** | **15** | **12** | **3** | **2–2 tie** |

**Coffee wins.** The runoff tied, so compare the total stars. Coffee leads 15–12. Stop there. Only if the stars also tie do we compare five-star ratings and then, if necessary, use the draw.

The [STAR Voting Room](../../02_Examples/voting_lab/room.html) draws a random order when a room opens. The Lab replays the order saved with each example. A fresh room can give a different result when a tie reaches that last step.

[Follow the full rules](tie_breaking.md) or check the original ballots for [Fruit](../../02_Examples/voting_lab/cases/cases_pages/bv2302_3wffgk_lab_fruit.md), [Breakfast](../../02_Examples/voting_lab/cases/cases_pages/bv2303_g2vym7_lab_breakfast.md) and [Gelato](../../02_Examples/voting_lab/cases/cases_pages/bv2304_cbkjwv_lab_gelato.md).

## Explore the details

- [Three Flavors Tie: Which Rule Decides?](three_way_tie_rules.md) — three ballots where the published tie rules elect different winners, and how to choose a rule before you vote.
- [STAR Tie-Breaking — The Full Chain](tie_breaking.md) — the complete ladder, rung by rung, with worked examples for ties in the scoring round and the runoff.
- [The "dead rung" in STAR's official tiebreaker ladder](dead_rung_note_for_equal_vote.md) — a rung that can never decide anything, documented for Equal Vote.
- [Matchups won vs. preference votes](matchups_won_vs_preference_votes.md) — the same rung read two ways: why they agree at two tied candidates, diverge at three, and how the wrong reading advances a Condorcet loser.
- [Tie-Breaking in BetterVoting JSON — Format & Mapping to YAML](tie_breaking_JSON.md) — where BV exports record tie information and how it maps onto this library's `lot_numbers`.
- [Equal Vote's optional *Condorcet Tiebreaker*](condorcet_tiebreaker.md) — the **third** protocol (matches-won → total preference votes → win margin → random), an alternative to the 5-Star Tiebreaker for hand counts, worked on two examples; and why a Condorcet *tiebreaker* is **not** Condorcet *compliance*.
- **[Eric Gorr's Voting Calculator](https://condorcet.ericgorr.net/)** — counts one set of ballots by many voting methods at once. For STAR it offers two tie rules, **STAR spec v1.3** and **BetterVoting five-star** ([what each one checks](https://condorcet.ericgorr.net/readme.html#star)). On the [three-flavor tie](three_way_tie_rules.md), the first elects Vanilla and the second elects Mint. Keep **Report ties (break none)** selected for that comparison. With a fixed order, its BetterVoting setting elected Vanilla, while BetterVoting itself elects Mint (checked 28 December 2026).

## External reference

- [BetterVoting’s tie rules](https://docs.bettervoting.com/help/ties.html) explain what its software does. See [the comparison](tie_breaking.md#lh-vs-bettervoting-where-the-two-star-ladders-differ) for how this differs from the Library and the original starvote program.
