# "Traditional" — the choose-one habit, transplanted

**Level: 101 · for voters**

*One 5 for your favorite, every other row left blank. The familiar single-choice vote, written on a 5-star ballot.*

← One of thirteen [voting styles](README.md). Every style is legal and counted; this page is what this one means, when it fits, and what it trades away.

<img src="img/style_traditional.png" width="420" alt="A STAR ballot marked traditional-style: Mint scored 5; Chocolate, Vanilla, Strawberry, and Lemon left blank, which counts as 0 for each.">

## What this ballot says

**"Mint. Period."** Mint gets the full 5; every other row is blank, and a blank simply counts as 0. To the count, this voter loves Mint and puts everything else at the very bottom — even flavors they may never have thought about.

## When it fits

- You genuinely support one candidate and genuinely score everyone else at zero — then this ballot is *exactly* honest, not a shortcut.
- You're new to scored ballots and reach for the familiar one-mark habit. It works: your vote is legal, full-weight, and can't be spoiled.

## The trade-off, honestly

The blanks are real information — *"everyone else: 0"* — whether or not you meant them that deeply. If Mint makes the [runoff](../the_count/STAR_Automatic_Runoff.md), your full vote backs it there. But if it doesn't, your ballot scores both finalists 0 — [Equal Support](../../../07_Concepts/GLOSSARY.md), no preference — and you sit out the final head-to-head by your own choice. This ballot gives 5 of the 25 stars it could. Nothing about that is penalized; it's just under-used.

## This ballot, counted

The thirteen ballots in this gallery are also [one election](../../02_Examples/cases/cases_pages/bv2395_cjb9xd_thirteen_styles.md) ([BetterVoting results ↗](https://bettervoting.com/cjb9xd/results)). The ballot pictured above is Ella’s. Mint and Chocolate reach the runoff, and Mint wins 6–1 with 6 Equal Support.

Ella’s one mark is for Mint, a finalist, so it becomes a full runoff vote for the winner. That is the happy path.

The unhappy path is in the Lab’s [Voting styles example](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=styles), where Coffee takes Lemon’s place. There Ella gives 5 stars to Strawberry and nothing to the others. Strawberry comes third and misses the runoff. Ella’s ballot has 0 for both finalists, so it shows Equal Support ([full count](../../02_Examples/voting_lab/cases/cases_pages/bv2392_khdkhp_lab_voting_styles.md)). For a smaller election where the lone pick wins, see [a bullet vote](../../02_Examples/cases/cases_pages/03a_c3_b3_style-bullet-vote.md).

## What if *everyone* voted this way?

Then the 5-star ballot has nothing left to work with. Here three friends score the same five flavors, and each marks only one. This is a separate election from the one above:

**▶ Live on BetterVoting:** [vote](https://bettervoting.com/6mx8jy) · **[results ↗](https://bettervoting.com/6mx8jy/results)** (election `6mx8jy`, Test ID BV2396).

| Voter | Chocolate | Vanilla | Mint | Strawberry | Lemon |
|---|:--:|:--:|:--:|:--:|:--:|
| Abby — *"Mint. Period."* | – | – | **5** | – | – |
| Ben — *"Vanilla. Period."* | – | **5** | – | – | – |
| Cara — *"Vanilla. Period."* | – | **5** | – | – | – |

<!-- report:bv2396_6mx8jy_everyone_traditional -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 3 ballots.
Count × Chocolate,Vanilla,Mint,Strawberry,Lemon
    2 ×         -,      5,   -,         -,    -
    1 ×         -,      -,   5,         -,    -
  ('-' = left blank / abstained; '0' = scored zero — both count as 0 stars.)

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Vanilla       -- 10 -- First place
   Mint          --  5 -- Second place
   Chocolate     --  0
   Lemon         --  0
   Strawberry    --  0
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

The scoring round only counts favorites, and the runoff has nothing to add. Chocolate, Strawberry and Lemon finish on 0. That doesn’t mean the voters scored them last. Nobody said anything about them. With one mark per voter, this count can’t do better than the choose-one ballot it copies.

**As a strategy, this is a poor use of a STAR ballot**, *unless* one choice really is the only one you can accept. Then it is exactly honest and you should vote it. Nothing is penalized and nothing can be spoiled. A backup score still leaves your runoff vote with your favorite whenever your favorite gets there. (Full count: [everyone votes Traditional](../../02_Examples/cases/cases_pages/bv2396_6mx8jy_everyone_traditional.md).)

## Related

- [Decent Backup](decent_backup.md) — the one-change upgrade: keep your 5, add a 4
- [The Equally Weighted Vote](../properties_and_limits/equally_weighted_vote.md) — why no style, this one included, carries secret extra weight
