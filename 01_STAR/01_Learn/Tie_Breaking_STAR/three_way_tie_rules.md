---
description: "Replay BV2382 on BetterVoting and Eric Gorr’s calculator. Three voters give every flavor six stars and the finalist rule changes who wins."
---

# Three Flavors Tie: Which Rule Decides?

**Level: 201 · for voters**

**One line:** when three or more choices tie in the scoring round, STAR's published tie rules don't all say the same thing, and three ballots are enough to make them elect different winners.

[Official BetterVoting result for BV2382](https://bettervoting.com/xx2f34/results) · Mint won 2–1 on three ballots.

**[Watch it in two minutes](https://youtu.be/kToWqOlHixs)**: the same three ballots, counted both ways.

**[Join the discussion](https://docs.google.com/document/d/1ePQyBkNY_wYiHldM8EI2yYverahM5kruC3E2-sgY7zc/edit)**: which rule should count is still open. Anyone can add their view to this Google Doc. The same question is [on Reddit, in r/EndFPTP](https://www.reddit.com/r/EndFPTP/comments/1yyw4l3/). Reddit's filter is holding that post for now, so you may not see its text yet.

## Three friends, three flavors

Abby, Ben and Cara are buying one tub. Each scores three flavors from 0 to 5 stars.

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 0 | 2 | 1 |
| Ben | 1 | 2 | 5 |
| Cara | 5 | 2 | 0 |
| **Total stars** | **6** | **6** | **6** |
| **Five-star ratings** | **1** | **0** | **1** |

Only two flavors can go to the runoff, and all three have 6 stars. Something has to choose.

There are two things you could look at next.

- **Compare them one on one.** Vanilla beats Chocolate 2–1. Vanilla beats Mint 2–1. Mint beats Chocolate 2–1.
- **Count the five-star ratings.** Chocolate has one, Mint has one and Vanilla has none.

The first puts Vanilla in the runoff. The second leaves it out.

## The same ballots, two winners

![Two paths from the same three ballots. The STAR Voting Library starts at S1, one-on-one matchups: Vanilla beats Chocolate 2–1 and Mint 2–1, and Mint beats Chocolate 2–1. Chocolate lost both matchups, so it is out. Vanilla beats Mint 2–1 in the runoff and wins. BetterVoting starts at S2, five-star ratings: Chocolate has 1, Vanilla has 0 and Mint has 1. Vanilla is out. Mint beats Chocolate 2–1 in the runoff and wins.](img/three_flavors_two_rules.png)

S1 and S2 are [the first two tie steps](tie_breaking.md#the-tie-steps-in-both-rounds) of the scoring round.

Read the rules: [the Library's](tie_breaking.md) · [BetterVoting's](https://docs.bettervoting.com/help/ties.html) · [Equal Vote's 2025 protocol](http://web.archive.org/web/20250912011025/https://www.starvoting.org/ties), which the Library follows. The three ballots: [BV2382 on BetterVoting](https://bettervoting.com/xx2f34/results).

| Rule | What it checks first | Finalists | Runoff | Winner |
|---|---|---|---|---|
| [STAR specification v1.3](https://assets.nationbuilder.com/unifiedprimary/pages/501/attachments/original/1734730674/STAR_Voting_Technical_Specifications_V1.3.pdf), section 2.b | Who is preferred over all the other tied choices | Vanilla, Mint | Vanilla 2–1 | **Vanilla** |
| [Equal Vote's tie protocol](http://web.archive.org/web/20250912011025/https://www.starvoting.org/ties), as published in 2025 | Who lost the most one-on-one matchups. They are out | Vanilla, Mint | Vanilla 2–1 | **Vanilla** |
| [BetterVoting](https://docs.bettervoting.com/help/ties.html) | With three or more tied, five-star ratings | Chocolate, Mint | Mint 2–1 | **Mint** |

The specification names only the choice preferred over all the others, which is Vanilla. For the second place we applied the same comparison to the two flavors left, and Mint beats Chocolate.

Nobody made a counting mistake. The rules ask different questions. BetterVoting [skips the one-on-one step on purpose](https://github.com/Equal-Vote/bettervoting/issues/1379) when more than two are tied, to keep the rule simpler.

## Which rule is better?

Each one keeps something and gives something up.

- **Comparing one on one** favors broad support. Two of the three friends prefer Vanilla to either rival. But nobody loves it.
- **Counting five-star ratings** favors strong support. Someone loves Chocolate and someone loves Mint. But the flavor that beats both never reaches the runoff.

Counting fives is also quicker by hand. With three tied choices there are three pairs to compare, and with five there are ten.

## How did each rule do in a test?

On January 1, 2027 we counted 5,700 random elections under both rules, the Library's and BetterVoting's. In every one of them, three or more choices tied for too few places in the runoff.

| | 3 choices, 3 voters | 3 choices, 5 voters | 3 choices, 9 voters | 5 choices, 9 voters |
|---|---:|---:|---:|---:|
| Tied elections counted | 1,500 | 1,500 | 1,500 | 1,200 |
| **The rules elect different winners, without any draw** | **17** | **101** | **147** | **94** |
| More voters prefer the Library's winner | 17 | 88 | 122 | 66 |
| More voters prefer BetterVoting's winner | 0 | 0 | 0 | 20 |
| As many voters prefer one as the other | 0 | 13 | 25 | 8 |
| **One choice beats every other one on one** | **374** | **491** | **559** | **450** |
| The Library's rule elects it, whatever the draw | 100.0% | 100.0% | 100.0% | 99.3% |
| BetterVoting's rule elects it, whatever the draw | 33.7% | 37.3% | 49.0% | 83.1% |
| **The winner depends on the draw** | | | | |
| With the Library's rule | 44.0% | 24.3% | 15.1% | 8.8% |
| With BetterVoting's rule | 71.9% | 53.5% | 40.7% | 21.8% |

- **The Library's rule did better on these three measures.** When the winners differed without a draw, more voters preferred the Library's winner in 293 elections and BetterVoting's in 20. In the other 46 it was equal.
- **BetterVoting's rule needs the draw more often,** because it has one step fewer before it.
- **The test has limits.** The ballots are random, with every score from 0 to 5 equally likely, so they are not real voters. All three measures also suit a rule that starts one on one. The test shows what each rule does. It can't show which one is right.
- **Only tied elections were counted.** In ordinary elections, and above all in large ones, three choices rarely tie for too few places.

Claude (AI) wrote and ran the test, and nobody else has reviewed it. [Read the script or run it yourself](https://github.com/masiarek/star-secure-spec/blob/main/phase1/web/tie-rule-study.mjs). It uses the [STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html)'s own count for both rules, and it gives the same numbers every time. Elections where a voter gave every choice the same score were left out.

**Which rule should count?** That decision is still open. [Read the discussion and add your view](https://docs.google.com/document/d/1ePQyBkNY_wYiHldM8EI2yYverahM5kruC3E2-sgY7zc/edit) in a Google Doc that anyone can edit.

## Two choices tied? The rules agree

When exactly two are tied for a place, all three rules start with the same step: compare the two and advance the one more voters prefer. [Start with three small examples](README.md#which-round-tied) to see that case.

They can part again if that comparison is tied too. The specification then goes to a random draw, unless another step was announced before the election. BetterVoting counts five-star ratings first.

## "Five-star" means five

BetterVoting's five-star step counts only scores of exactly 5. If the highest score any tied choice received is a 4, the step has nothing to count and the tie goes to the draw. The Library calls this a [dead rung](../../03_Criteria/tie_break_dead_rung/README.md).

## Why does BetterVoting mention a random draw here?

Its data file marks this election's tie-break as `random`. Mint and Chocolate have one five-star rating each, so a draw put one of them first. Both still advanced, so **the draw could not change the winner**.

## Try both rules in Eric Gorr’s calculator

Choose STAR in [Eric Gorr’s Voting Calculator](https://condorcet.ericgorr.net/) and keep **Report ties (break none)** selected. Paste the three ballots below. [The calculator’s guide](https://condorcet.ericgorr.net/readme.html#star) describes its two STAR settings.

```
candidates: Chocolate, Vanilla, Mint
Chocolate:0, Vanilla:2, Mint:1
Chocolate:1, Vanilla:2, Mint:5
Chocolate:5, Vanilla:2, Mint:0
```

On 28 December 2026, **STAR spec v1.3** elected Vanilla and **BetterVoting five-star** elected Mint. With **BetterVoting five-star** and a fixed order of Mint, Chocolate, Vanilla, the calculator elected Vanilla. It advanced Mint and then compared the other two head to head. BetterVoting itself kept both flavors with a five.

[Compare the settings and see the test results](tie_comparison_study.md#eric-gorrs-calculator) or [replay the ballots](tie_cases.html#BV2382).

## What to do before your vote

1. Choose a tie rule and write it down.
2. Tell the voters before the first ballot is cast.
3. Say what happens if every step is still tied, such as an order drawn in advance.

This deliberately small example uses three ballots. The [exhaustive check](tie_comparison_study.md#how-small-can-the-examples-be) found no smaller case with three choices tied on stars where BetterVoting and the Library elect different winners under every possible priority order.

## Check the count

This is the Library's report. It uses Equal Vote's published rule, so it elects Vanilla.

<!-- report:bv2382_xx2f34_three_way_tie_rules -->
```text
[Divergence from STAR]
  STAR                   = Vanilla
  Choose-One (Plurality) = Chocolate   (differs from STAR)
  Approval               = Chocolate   (differs from STAR)

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Chocolate,Vanilla,Mint
        0,      2,   1
        1,      2,   5
        5,      2,   0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 6 -- Tied for first place
   Mint          -- 6 -- Tied for first place
   Vanilla       -- 6 -- Tied for first place
 There's a three-way tie for first.

[STAR Voting: Scoring Round: First tiebreaker]
 Compare the tied candidates head to head.
 Whoever lost the most matchups is eliminated.
   Vanilla       -- 0 lost -- First place
   Mint          -- 1 lost -- Second place
   Chocolate     -- 2 lost -- Eliminated
   Equal Support -- 0
 Vanilla and Mint advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Vanilla       -- 2 -- First place
   Mint          -- 1
   Equal Support -- 0
 Vanilla wins.
   Runoff math:
     3  ballots cast
   − 0  Equal Support (no preference between the two finalists)
     ─
     3  voters with a preference  (majority = 2)
           Vanilla 2 (67%)  ·  Mint 1 (33%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Vanilla
```
<!-- /report -->

- [Ice Cream Ties](ice_cream_ties.md): this election and eight more tiny ties
- [The full count, with ballots](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2382_xx2f34_three_way_tie_rules.md)
- [The Library's STAR Tie Rule, Step by Step](tie_breaking.md): every step, in both rounds
- [Matchups won vs. preference votes](matchups_won_vs_preference_votes.md): how the one-on-one step is counted
- [Tiebreak ladders](../../../07_Concepts/tabulation_engines/tiebreak_ladders.md): every method and every counting program

*Equal Vote and BetterVoting promote STAR Voting. They are cited here for their own rules.*
