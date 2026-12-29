---
title: "Ice cream ties: one small election for each STAR tie step"
description: "Nine tiny STAR elections with Chocolate, Vanilla and Mint. Each shows one tie step, counted by BetterVoting, the STAR Voting Library and the original starvote program."
---

# Ice Cream Ties

**Level: 101 · for voters**

**One line:** nine tiny elections with the same three flavors. They show each step of the STAR tie rule, two ties where the rules split, and one where every step ties.

Abby, Ben, Cara and Dan score Chocolate, Vanilla and Mint from 0 to 5 stars. No election has more than four ballots, so you can count each one by hand. Explaining ties to someone else? Start with these. Checking software? Go to [Cross-check the counts](#cross-check-the-counts).

| What settles it | Election | BetterVoting | Library | LH | Try it |
|---|---|---|---|---|---|
| **A tie for second place** |  |  |  |  |  |
| [S1. One on one](#one-on-one-picks-second-place) | BV2383 | [Vanilla](https://bettervoting.com/x23x27/results) | [Vanilla](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2383_x23x27_ice_cream_one_on_one_second_place.md) | Vanilla | [Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place1) |
| [S2. Five-star ratings](#five-star-ratings-pick-second-place) | BV2384 | [Chocolate](https://bettervoting.com/qbhqy4/results) | [Chocolate](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2384_qbhqy4_ice_cream_five_star_second_place.md) | Chocolate | [Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place2) |
| [S3. A draw](#a-draw-picks-second-place) | BV2385 | [Chocolate](https://bettervoting.com/tjdb3d/results) | [Chocolate](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2385_tjdb3d_ice_cream_draw_second_place.md) | Chocolate | [Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place3) |
| **A tie in the runoff** |  |  |  |  |  |
| [R1. Total stars](#total-stars-pick-the-winner) | BV2386 | [Chocolate](https://bettervoting.com/36k7rd/results) | [Chocolate](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2386_36k7rd_ice_cream_total_stars_winner.md) | Chocolate | [Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=runoff1) |
| [R2. Five-star ratings](#five-star-ratings-pick-the-winner) | BV2387 | [Chocolate](https://bettervoting.com/p679mw/results) | [Chocolate](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2387_p679mw_ice_cream_five_star_winner.md) | Chocolate | [Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=runoff2) |
| [R3. A draw](#a-draw-picks-the-winner) | BV2388 | [By draw](https://bettervoting.com/32drvg/results) | [By draw](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2388_32drvg_ice_cream_draw_winner.md) | By draw | [Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=runoff3) |
| **Three tie, and the rules split: S1 or S2 first?** |  |  |  |  |  |
| [Three ballots](#three-tie-and-the-rules-split) | BV2382 | [**Mint**](https://bettervoting.com/xx2f34/results) | [**Vanilla**](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2382_xx2f34_three_way_tie_rules.md) | **Vanilla** | [Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=three1) |
| [Four ballots](#four-ballots-three-winners) | BV2389 | [**Mint**](https://bettervoting.com/k47mvm/results) | [**Vanilla**](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2389_k47mvm_ice_cream_three_winners.md) | **Chocolate** | [Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=three2) |
| **The worst case** |  |  |  |  |  |
| [A draw, both times](#every-step-ties) | BV2390 | [By draw](https://bettervoting.com/m3y2xp/results) | [By draw](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2390_m3y2xp_ice_cream_every_step_ties.md) | By draw | [Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=worst) |

**S** steps belong to the scoring round and **R** steps to the runoff. [All six steps](tie_breaking.md#the-tie-steps-in-both-rounds).

Under BetterVoting each winner links to the results, and under Library to the full count. **Try it** opens the ballots in the [STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place1), where you can change them.

**Library** is this STAR Voting Library, which follows Equal Vote's *Official Tiebreaker Protocol* as published in 2025. **LH** is Larry Hastings' original [starvote](https://github.com/larryhastings/starvote) program. [Compare the rules](tie_breaking.md#other-versions-of-the-tie-rule).

In the first six elections all three programs use the same step. When three tie they don't, and in BV2382 and BV2389 that changes the winner. In the last election no step can help, so all three end with the draw.

![The tie steps in both rounds, with the election that shows each one. Scoring round: S1, one on one, is BV2383. S2, five-star ratings, is BV2384. S3, a draw, is BV2385. Automatic runoff: R1, total stars, is BV2386. R2, five-star ratings, is BV2387. R3, a draw, is BV2388. With three or more tied, the Library starts at S1 and BetterVoting skips to S2, as BV2382 and BV2389 show.](img/ice_cream_ties_map.png)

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

Vanilla and Mint have 6 stars each. **S1:** compare them on each ballot. Ben and Cara prefer Vanilla, and Abby prefers Mint. **Vanilla advances 2–1.** In the runoff Ben and Cara prefer Vanilla to Chocolate, so **Vanilla wins 2–1**.

BV2383: [BetterVoting result](https://bettervoting.com/x23x27/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [try it in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place1)

### Five-star ratings pick second place

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 5 | 1 |
| Ben | 5 | 0 | 4 |
| **Total stars** | **10** | **5** | **5** |
| **Five-star ratings** | **2** | **1** | **0** |

Vanilla and Mint have 5 stars each. Abby prefers Vanilla and Ben prefers Mint, so S1 is a tie. **S2:** count the five-star ratings. Vanilla has one and Mint has none. **Vanilla advances.** In the runoff Ben prefers Chocolate, and Abby scored both the same. **Chocolate wins 1–0.**

BV2384: [BetterVoting result](https://bettervoting.com/qbhqy4/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [try it in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place2)

### A draw picks second place

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 3 | 1 |
| Ben | 5 | 1 | 3 |
| **Total stars** | **10** | **4** | **4** |
| **Five-star ratings** | **2** | **0** | **0** |

Vanilla and Mint have 4 stars each. Abby prefers Vanilla and Ben prefers Mint. Neither flavor has a five-star rating. Nothing on the ballots can separate them, so **S3**, a draw, picks one. **Chocolate wins 2–0 against either flavor.**

BV2385: [BetterVoting result](https://bettervoting.com/tjdb3d/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2385_tjdb3d_ice_cream_draw_second_place.md) · [try it in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place3)

## A tie in the runoff

Chocolate and Vanilla are the finalists here. Abby prefers Chocolate and Ben prefers Vanilla, so each runoff is a 1–1 tie.

### Total stars pick the winner

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 3 | 0 |
| Ben | 2 | 3 | 1 |
| **Total stars** | **7** | **6** | **1** |
| **Five-star ratings** | **1** | **0** | **0** |

**R1:** Chocolate has 7 stars and Vanilla has 6. **Chocolate wins.**

BV2386: [BetterVoting result](https://bettervoting.com/36k7rd/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2386_36k7rd_ice_cream_total_stars_winner.md) · [try it in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=runoff1)

### Five-star ratings pick the winner

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 4 | 0 |
| Ben | 1 | 2 | 1 |
| **Total stars** | **6** | **6** | **1** |
| **Five-star ratings** | **1** | **0** | **0** |

Both finalists have 6 stars, so R1 is a tie. **R2:** Chocolate has one five-star rating and Vanilla has none. **Chocolate wins.**

BV2387: [BetterVoting result](https://bettervoting.com/p679mw/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2387_p679mw_ice_cream_five_star_winner.md) · [try it in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=runoff2)

### A draw picks the winner

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 1 | 0 |
| Ben | 1 | 5 | 1 |
| **Total stars** | **6** | **6** | **1** |
| **Five-star ratings** | **1** | **1** | **0** |

Both finalists have 6 stars and one five-star rating. The two flavors are even at R1 and R2, so **R3, a draw, picks the winner**. BetterVoting drew Vanilla. It saves its order, so you can [give other software the same one](tie_breaking_JSON.md#compare-bettervoting-with-other-software). Another draw order can elect the other flavor. That is why the draw order should be public before voting starts.

BV2388: [BetterVoting result](https://bettervoting.com/32drvg/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2388_32drvg_ice_cream_draw_winner.md) · [try it in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=runoff3)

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

- **The Library** starts at S1 and drops the flavor that loses the most matchups. Chocolate loses to both others. Vanilla beats Mint 2–1. **Vanilla wins.**
- **LH** adds up how many ballots prefer each flavor to the others. Vanilla gets 4, Mint 3 and Chocolate 2. Vanilla and Mint advance, and **Vanilla wins**.
- **BetterVoting** skips to S2 and counts five-star ratings. Vanilla has none, so it is out. Mint beats Chocolate 2–1. **Mint wins.**

[Read the full story](three_way_tie_rules.md) or [watch it in two minutes](https://youtu.be/kToWqOlHixs).

BV2382: [BetterVoting result](https://bettervoting.com/xx2f34/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2382_xx2f34_three_way_tie_rules.md) · [try it in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=three1)

### Four ballots, three winners

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 0 | 1 | 1 |
| Ben | 0 | 2 | 1 |
| Cara | 5 | 4 | 3 |
| Dan | 5 | 3 | 5 |
| **Total stars** | **10** | **10** | **10** |
| **Five-star ratings** | **2** | **0** | **1** |

- **The Library** starts at S1 and counts lost matchups. Vanilla has none, so it advances. Chocolate and Mint have one each, and Mint beats Chocolate 2–1 for the other place. In the runoff Vanilla beats Mint 2–1. **Vanilla wins.**
- **LH** adds up preferences. Vanilla gets 4 and advances. Chocolate and Mint get 3 each, and Chocolate has more five-star ratings. In the runoff Chocolate and Vanilla tie 2–2 and 10–10, and Chocolate has more five-star ratings again. **Chocolate wins.**
- **BetterVoting** skips to S2 and counts five-star ratings. Vanilla has none, so it is out. Mint beats Chocolate 2–1. **Mint wins.**

No draw is involved. The [comparison of four programs](tie_comparison_study.md) shows that with three flavors tied on stars, three different winners need at least four ballots.

BV2389: [BetterVoting result](https://bettervoting.com/k47mvm/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2389_k47mvm_ice_cream_three_winners.md) · [try it in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=three2)

## The worst case

### Every step ties

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Abby | 5 | 0 | 0 |
| Ben | 0 | 5 | 0 |
| Cara | 0 | 0 | 5 |
| **Total stars** | **5** | **5** | **5** |
| **Five-star ratings** | **1** | **1** | **1** |

Each friend loves a different flavor. All three have 5 stars, every pair ties 1–1, and each has one five-star rating. **A draw picks both finalists.** The runoff ties 1–1, the stars tie 5–5 and the five-star ratings tie 1–1, so **the draw picks the winner too**.

BetterVoting drew Chocolate first, Vanilla second and Mint third, so Chocolate wins. Put another flavor first and that one wins. The three programs have different rules for a three-way tie, but here no rule finds a difference.

- **Another voting method wouldn't help.** Each flavor has one fan and nothing else. Any method that treats all voters and all flavors alike ends in the same three-way tie.
- **One more voter would.** If Dan gives any flavor a single star, that flavor wins, whatever the draw says.

Two older elections tie at every step too. In [BV2285](../../03_Criteria/tie_break_dead_rung/three_way_dead_rung_tie/three_way_dead_rung_tie.md) nobody gives 5 stars, and [BV126](../../03_Criteria/tie_break_dead_rung/bv126_ties_every_step_8fvd2x.md) has seven ballots.

For software, there is a harder check: [six flavors and six ballots, each with the same score for all](../voting_styles/same_score_for_all.md#when-every-ballot-is-same-score-for-all) (BV2393).

BV2390: [BetterVoting result](https://bettervoting.com/m3y2xp/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2390_m3y2xp_ice_cream_every_step_ties.md) · [try it in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=worst)

## Cross-check the counts

This part is for people who work on STAR software. Start with BV2382 and BV2389, the two where the winners differ. The other seven agree.

The [table at the top](#ice-cream-ties) links every BetterVoting result, every full count in the Library and every election in the Lab. This one is for BetterVoting's JSON.

| Election | JSON | Winner (`elected`) | Step (`tieBreakType`) | Saved order (`perm`) |
|---|---|---|---|---|
| BV2383 | [`x23x27`](https://bettervoting.com/API/ElectionResult/x23x27) | Vanilla | `head_to_head` | Vanilla, Chocolate, Mint |
| BV2384 | [`qbhqy4`](https://bettervoting.com/API/ElectionResult/qbhqy4) | Chocolate | `five_star` | Vanilla, Chocolate, Mint |
| BV2385 | [`tjdb3d`](https://bettervoting.com/API/ElectionResult/tjdb3d) | Chocolate | `random` | Chocolate, Mint, Vanilla |
| BV2386 | [`36k7rd`](https://bettervoting.com/API/ElectionResult/36k7rd) | Chocolate | `score` | Vanilla, Mint, Chocolate |
| BV2387 | [`p679mw`](https://bettervoting.com/API/ElectionResult/p679mw) | Chocolate | `five_star` | Mint, Vanilla, Chocolate |
| BV2388 | [`32drvg`](https://bettervoting.com/API/ElectionResult/32drvg) | Vanilla | `random` | Mint, Vanilla, Chocolate |
| BV2382 | [`xx2f34`](https://bettervoting.com/API/ElectionResult/xx2f34) | Mint | `random` | Mint, Chocolate, Vanilla |
| BV2389 | [`k47mvm`](https://bettervoting.com/API/ElectionResult/k47mvm) | Mint | `five_star` | Vanilla, Mint, Chocolate |
| BV2390 | [`m3y2xp`](https://bettervoting.com/API/ElectionResult/m3y2xp) | Chocolate | `random` | Chocolate, Vanilla, Mint |

**Same order, fair comparison.** The Library and LH got BetterVoting's saved order here. Only BV2388 and BV2390 depend on it. With the order reversed, the Library and LH elect Chocolate in BV2388 and Mint in BV2390.

**In the JSON.** Look under `results[0]`:

- `elected` is the winner.
- `tieBreakType` is the last tie step used. In BV2382 it says `random`, but the draw there only decides which finalist is listed first. Mint wins under every order.
- `perm` is the draw order as candidate IDs. `summaryData.candidates` has the names and the same order as `tieBreakOrder`.
- `roundResults[0].logs` lists every step of the count.

The file from **Download JSON** on the results page has the same fields under `Results[0]`. [Compare BetterVoting with other software](tie_breaking_JSON.md#compare-bettervoting-with-other-software) shows where each program takes the order.

### Count them in Eric Gorr's calculator

[Eric Gorr's calculator](https://condorcet.ericgorr.net/) is a separate count to check against. It can't save an election or link to one, so the ballots are below, ready to paste. Under Methods choose **One method** and **STAR**. Under Ties choose **Break with a fixed order…** and copy the order from the first line of the block.

We ran all nine on 28 December 2026 with BetterVoting's saved order:

| Election | BetterVoting elected | Tie rule "BetterVoting five-star" | Tie rule "STAR spec v1.3" |
|---|---|---|---|
| BV2383 | Vanilla | Vanilla | Vanilla |
| BV2384 | Chocolate | Chocolate | Chocolate |
| BV2385 | Chocolate | Chocolate | Chocolate |
| BV2386 | Chocolate | Chocolate | Chocolate |
| BV2387 | Chocolate | Chocolate | **Vanilla** |
| BV2388 | Vanilla | Vanilla | Vanilla |
| BV2382 | Mint | **Vanilla** | Vanilla |
| BV2389 | Mint | **Chocolate** | Vanilla |
| BV2390 | Chocolate | Chocolate | Chocolate |

Three differences are worth a look:

- **BV2387.** The "STAR spec v1.3" setting has no five-star step in the runoff, so the order decides.
- **BV2382 and BV2389.** The "BetterVoting five-star" setting doesn't elect BetterVoting's winner. [The comparison study](tie_comparison_study.md#eric-gorrs-calculator) explains why.

His list of examples has two STAR ties of its own, "STAR: runoff tie, two tie rules" and "STAR: three-way tie for finalist".

```text
# BV2383 · fixed order: Vanilla, Chocolate, Mint
candidates: Chocolate, Vanilla, Mint
Chocolate:5, Vanilla:0, Mint:2
Chocolate:2, Vanilla:3, Mint:2
Chocolate:2, Vanilla:3, Mint:2
```

```text
# BV2384 · fixed order: Vanilla, Chocolate, Mint
candidates: Chocolate, Vanilla, Mint
Chocolate:5, Vanilla:5, Mint:1
Chocolate:5, Vanilla:0, Mint:4
```

```text
# BV2385 · fixed order: Chocolate, Mint, Vanilla
candidates: Chocolate, Vanilla, Mint
Chocolate:5, Vanilla:3, Mint:1
Chocolate:5, Vanilla:1, Mint:3
```

```text
# BV2386 · fixed order: Vanilla, Mint, Chocolate
candidates: Chocolate, Vanilla, Mint
Chocolate:5, Vanilla:3, Mint:0
Chocolate:2, Vanilla:3, Mint:1
```

```text
# BV2387 · fixed order: Mint, Vanilla, Chocolate
candidates: Chocolate, Vanilla, Mint
Chocolate:5, Vanilla:4, Mint:0
Chocolate:1, Vanilla:2, Mint:1
```

```text
# BV2388 · fixed order: Mint, Vanilla, Chocolate
candidates: Chocolate, Vanilla, Mint
Chocolate:5, Vanilla:1, Mint:0
Chocolate:1, Vanilla:5, Mint:1
```

```text
# BV2382 · fixed order: Mint, Chocolate, Vanilla
candidates: Chocolate, Vanilla, Mint
Chocolate:0, Vanilla:2, Mint:1
Chocolate:1, Vanilla:2, Mint:5
Chocolate:5, Vanilla:2, Mint:0
```

```text
# BV2389 · fixed order: Vanilla, Mint, Chocolate
candidates: Chocolate, Vanilla, Mint
Chocolate:0, Vanilla:1, Mint:1
Chocolate:0, Vanilla:2, Mint:1
Chocolate:5, Vanilla:4, Mint:3
Chocolate:5, Vanilla:3, Mint:5
```

```text
# BV2390 · fixed order: Chocolate, Vanilla, Mint
candidates: Chocolate, Vanilla, Mint
Chocolate:5, Vanilla:0, Mint:0
Chocolate:0, Vanilla:5, Mint:0
Chocolate:0, Vanilla:0, Mint:5
```

## Where to go next

- [Tie-Breaking in STAR](README.md): the overview
- [The Library's STAR Tie Rule, Step by Step](tie_breaking.md): every step explained
- [Seven sets of ballots to try](tie_cases.html): step through the counts
