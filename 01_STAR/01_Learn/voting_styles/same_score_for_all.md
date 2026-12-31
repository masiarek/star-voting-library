# "Same Score for All" — every choice gets the same number of stars

**Level: 101 · for voters**

*A valid, counted ballot that can’t help one choice beat another. It shows no preference between any two of them.*

← One of thirteen [voting styles](README.md). Every style is legal and counted; this page is what this one means, when it fits, and what it trades away.

<img src="img/style_same_score_for_all.png" width="420" alt="A STAR ballot with every flavor scored 3: Chocolate, Vanilla, Mint, Strawberry, and Lemon all identical.">

## What this ballot says

**No preference between any two choices.** Usually the voter means something warm by it — *"I like them all!"* — and occasionally something cold — *"they're interchangeable."* Either way, the count can’t tell the two apart.

Four ballots that look quite different on paper have the same effect once counted: **every row 5**, **every row 3**, **every row 0**, and **every row blank**. Adding the same number to every candidate raises every total by that number, so nothing moves relative to anything else — and with no gaps anywhere, there's no preference to carry into a runoff either. "I love them all" and "I hate them all" are, as votes, identical.

**Why not call it a null ballot?** This page used to. But a null vote is an invalid one in many countries, and this ballot is valid and counted.

**Is it the same as Equal Support?** Not quite. [Equal Support](../../../07_Concepts/GLOSSARY.md) is about the two finalists. A ballot of 5, 5 and 0 shows Equal Support only if the first two choices reach the runoff. With the same score for all, it’s Equal Support whoever gets there.

## When it fits

As a strategy, never — it is the only ballot in this gallery with no influence whatsoever, and every other style on the page beats it. It's documented here for two better reasons.

- Voters really do cast it, most often the "I like them all" version, believing it helps everyone they like. It helps no one.
- It's a legitimate way to **abstain from a race while still returning a ballot** — you turn in the paper, you're counted in the turnout, and you decline this particular contest. If that's what you want, this is how to do it deliberately rather than by accident.

## The trade-off, honestly

There is no trade-off, because nothing is being traded. In the **scoring round** the ballot adds the same number to every candidate, which cannot change their order. In the **[runoff](../the_count/STAR_Automatic_Runoff.md)** it is [Equal Support](../../../07_Concepts/GLOSSARY.md) against every possible pair of finalists. Both rounds, no effect, guaranteed in advance — not by chance in this election, but by arithmetic in every election.

If the feeling behind it is sincere — you really are content with all of them — the ballot that expresses *that* and still counts is a narrow honest spread: your mild favorite a 3, your mild least-favorite a 2, everyone else where they fall. That's the [Compressed Middle](compressed_middle.md), and it takes one extra mark to go from silent to decisive.

If instead the feeling is "none of these deserve my support," the [Protest Vote](protest_vote.md) records displeasure in a way the count can actually hear.

## This ballot, counted

The thirteen ballots in this gallery are also [one election](../../02_Examples/cases/cases_pages/bv2395_cjb9xd_thirteen_styles.md) ([BetterVoting results ↗](https://bettervoting.com/cjb9xd/results)). The ballot pictured above is Hugo’s. Mint and Chocolate reach the runoff, and Mint wins 6–1 with 6 Equal Support.

Take Hugo’s ballot away and nothing that decides the election moves. The finalists are the same, Mint still wins and the runoff is still **6–1**. Every total drops by 3 stars, Mint from 55 to 52 and Chocolate from 29 to 26, and Equal Support drops from 6 to 5.

You can see that second count on BetterVoting. It treats Hugo’s ballot as an abstention and leaves it out, so its results page shows 52 stars for Mint and 26 for Chocolate. Its runoff percentages come from the other 12 ballots: Mint 50%, Chocolate 8% and Equal Support 42%.

## When every ballot is Same Score for All

[Read this result five ways](../reporting/draw_and_close_seat.md#star-summary) or [check both tiebreaks](../reporting/draw_and_close_seat.md#star-audit).

Nobody would run this election for real. People who write or check counting software will, because the right answer is known before anyone counts.

| | Dark | Rocky | Fudge | Vanilla | Mint | Strawberry |
|---|---:|---:|---:|---:|---:|---:|
| Abby | 5 | 5 | 5 | 5 | 5 | 5 |
| Ben | 4 | 4 | 4 | 4 | 4 | 4 |
| Cara | 3 | 3 | 3 | 3 | 3 | 3 |
| Dan | 2 | 2 | 2 | 2 | 2 | 2 |
| Ella | 1 | 1 | 1 | 1 | 1 | 1 |
| Finn | 0 | 0 | 0 | 0 | 0 | 0 |
| **Total stars** | **15** | **15** | **15** | **15** | **15** | **15** |
| **Five-star ratings** | **1** | **1** | **1** | **1** | **1** | **1** |

A correct report shows:

- **Six ballots**, and none of them blank.
- **15 stars and one five-star rating** for every flavor.
- **0–0 in the runoff**, with 6 Equal Support.
- **A draw** that picks both finalists and the winner, and says so.

**Finn's ballot is the hard one.** The specification (rule 1.p) says that on a ballot with several races, a race with only zeros doesn't count as a vote in that race. It doesn't say what happens when there's only one race, as here. A program that lists five votes and Finn's ballot separately has a reason for it. The stars don't change, and Equal Support is then 5.

Two programs can elect the same flavor only if they use the same draw order. So compare the numbers first, then the order, and don't read anything into who won.

**What BetterVoting shows.** On 29 December 2026 it counted all six ballots as abstentions. Its results page says "No votes have been cast", while its [saved result](https://bettervoting.com/API/ElectionResult/2qtyh3) has 0 stars for every flavor and a winner picked by draw, Vanilla. An open change, [pull request #1820](https://github.com/Equal-Vote/bettervoting/pull/1820), would count every ballot that has at least one score. This election can check it.

BV2393: [BetterVoting result](https://bettervoting.com/2qtyh3/results) · [full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2393_2qtyh3_six_flavors_same_score.md) · [step by step in the Lab, with a different draw order](https://masiarek.github.io/star-secure-spec/phase1/report-style.html#title=Blank+grid+%C2%B7+Your+own+group&rows=555555.444444.333333.222222.111111.000000&choice=Dark&choice=Rocky&choice=Fudge&choice=Vanilla&choice=Mint&choice=Strawberry&draw=2.4.5.1.0.3)

## Related

- [Compressed Middle](compressed_middle.md) — one mark away, and decisive
- [Protest Vote](protest_vote.md) — how to register "none of these" so that it counts
- [Partisan](partisan.md) — equal scores used deliberately, on part of the field instead of all of it
- [STAR's Automatic Runoff](../the_count/STAR_Automatic_Runoff.md) — where Equal Support ballots land
