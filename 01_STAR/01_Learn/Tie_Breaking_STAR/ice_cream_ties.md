---
title: "Ice cream ties: one small election for each STAR tie step"
description: "Eight tiny STAR elections with Chocolate, Vanilla and Mint. Each shows one tie step, counted by BetterVoting, the STAR Voting Library and the original starvote program."
---

# Ice Cream Ties

**Level: 101 · for voters**

**One line:** eight tiny elections with the same three flavors, and each one shows one step of the STAR tie rule.

Abby, Ben, Cara and Dan score Chocolate, Vanilla and Mint from 0 to 5 stars. No election has more than four ballots, so you can count each one by hand. Explaining ties to someone else? Start with these.

| What settles it | Election | BetterVoting | Library | LH |
|---|---|---|---|---|
| **A tie for second place** | | | | |
| [One on one](#one-on-one-picks-second-place) |  | Vanilla | Vanilla | Vanilla |
| [Five-star ratings](#five-star-ratings-pick-second-place) |  | Chocolate | Chocolate | Chocolate |
| [A draw](#a-draw-picks-second-place) |  | Chocolate | Chocolate | Chocolate |
| **A tie in the runoff** | | | | |
| [Total stars](#total-stars-pick-the-winner) |  | Chocolate | Chocolate | Chocolate |
| [Five-star ratings](#five-star-ratings-pick-the-winner) |  | Chocolate | Chocolate | Chocolate |
| [A draw](#a-draw-picks-the-winner) |  | By draw | By draw | By draw |
| **Three tie, and the rules split** | | | | |
| [Three ballots](#three-tie-and-the-rules-split) | BV2382 | **Mint** | **Vanilla** | **Vanilla** |
| [Four ballots](#four-ballots-three-winners) |  | **Mint** | **Vanilla** | **Chocolate** |

**Library** is this STAR Voting Library, which follows Equal Vote's *Official Tiebreaker Protocol* as published in 2025. **LH** is Larry Hastings' original [starvote](https://github.com/larryhastings/starvote) program. [Compare the rules](tie_breaking.md#other-versions-of-the-tie-rule).

In the first six elections all three programs use the same step. In the last two they don't, and the winner changes.

## A tie for second place

Chocolate has the most stars, so it is in the runoff. Vanilla and Mint tie for the other place.

### One on one picks second place

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 0 | 2 |
| Ben | 2 | 3 | 2 |
| Cara | 2 | 3 | 2 |
| **Total stars** | **9** | **6** | **6** |
| **Five-star ratings** | **1** | **0** | **0** |

Vanilla and Mint have 6 stars each. Compare them on each ballot. Ben and Cara prefer Vanilla, and Abby prefers Mint. **Vanilla advances 2–1.** In the runoff Ben and Cara prefer Vanilla to Chocolate, so **Vanilla wins 2–1**.

### Five-star ratings pick second place

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 5 | 1 |
| Ben | 5 | 0 | 4 |
| **Total stars** | **10** | **5** | **5** |
| **Five-star ratings** | **2** | **1** | **0** |

Vanilla and Mint have 5 stars each. Abby prefers Vanilla and Ben prefers Mint, so one on one is a tie. Now count the five-star ratings. Vanilla has one and Mint has none. **Vanilla advances.** In the runoff Ben prefers Chocolate, and Abby scored both the same. **Chocolate wins 1–0.**

### A draw picks second place

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 3 | 1 |
| Ben | 5 | 1 | 3 |
| **Total stars** | **10** | **4** | **4** |
| **Five-star ratings** | **2** | **0** | **0** |

Vanilla and Mint have 4 stars each. Abby prefers Vanilla and Ben prefers Mint. Neither flavor has a five-star rating. Nothing on the ballots can separate them, so a draw picks one. **Chocolate wins 2–0 against either flavor.**

## A tie in the runoff

Chocolate and Vanilla are the finalists here. Abby prefers Chocolate and Ben prefers Vanilla, so each runoff is a 1–1 tie.

### Total stars pick the winner

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 3 | 0 |
| Ben | 2 | 3 | 1 |
| **Total stars** | **7** | **6** | **1** |
| **Five-star ratings** | **1** | **0** | **0** |

Chocolate has 7 stars and Vanilla has 6. **Chocolate wins.**

### Five-star ratings pick the winner

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 4 | 0 |
| Ben | 1 | 2 | 1 |
| **Total stars** | **6** | **6** | **1** |
| **Five-star ratings** | **1** | **0** | **0** |

Both finalists have 6 stars. Chocolate has one five-star rating and Vanilla has none. **Chocolate wins.**

### A draw picks the winner

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 1 | 0 |
| Ben | 1 | 5 | 1 |
| **Total stars** | **6** | **6** | **1** |
| **Five-star ratings** | **1** | **1** | **0** |

Both finalists have 6 stars and one five-star rating. The two flavors are even at every step, so **a draw picks the winner**. Another draw order can elect the other flavor. That is why the draw order should be public before voting starts.

## Three tie, and the rules split

All three flavors have the same number of stars, but only two can go to the runoff. Now it matters whose rule you use.

### Three ballots, two winners

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 0 | 2 | 1 |
| Ben | 1 | 2 | 5 |
| Cara | 5 | 2 | 0 |
| **Total stars** | **6** | **6** | **6** |
| **Five-star ratings** | **1** | **0** | **1** |

- **The Library** drops the flavor that loses the most matchups. Chocolate loses to both others. Vanilla beats Mint 2–1. **Vanilla wins.**
- **LH** adds up how many ballots prefer each flavor to the others. Vanilla gets 4, Mint 3 and Chocolate 2. Vanilla and Mint advance, and **Vanilla wins**.
- **BetterVoting** counts five-star ratings. Vanilla has none, so it is out. Mint beats Chocolate 2–1. **Mint wins.**

[Read the full story](three_way_tie_rules.md) or [watch it in two minutes](https://youtu.be/kToWqOlHixs).

BV2382: [BetterVoting result](https://bettervoting.com/xx2f34/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2382_xx2f34_three_way_tie_rules.md)

### Four ballots, three winners

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 0 | 1 | 1 |
| Ben | 0 | 2 | 1 |
| Cara | 5 | 4 | 3 |
| Dan | 5 | 3 | 5 |
| **Total stars** | **10** | **10** | **10** |
| **Five-star ratings** | **2** | **0** | **1** |

- **The Library** counts lost matchups. Vanilla has none, so it advances. Chocolate and Mint have one each, and Mint beats Chocolate 2–1 for the other place. In the runoff Vanilla beats Mint 2–1. **Vanilla wins.**
- **LH** adds up preferences. Vanilla gets 4 and advances. Chocolate and Mint get 3 each, and Chocolate has more five-star ratings. In the runoff Chocolate and Vanilla tie 2–2 and 10–10, and Chocolate has more five-star ratings again. **Chocolate wins.**
- **BetterVoting** counts five-star ratings. Vanilla has none, so it is out. Mint beats Chocolate 2–1. **Mint wins.**

No draw is involved. The [comparison of four programs](tie_comparison_study.md) shows that with three flavors tied on stars, three different winners need at least four ballots.

## Where to go next

- [Tie-Breaking in STAR](README.md): the overview
- [STAR Tie-Breaking: The Full Chain](tie_breaking.md): every step explained
- [Seven sets of ballots to try](tie_cases.html): step through the counts
