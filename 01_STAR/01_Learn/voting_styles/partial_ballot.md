# "Partial Ballot" — score the ones you know, leave the rest

**Level: 101 · for voters**

*The two you know get real scores. The others stay blank, because you have no opinion to give them.*

← One of thirteen [voting styles](README.md). Every style is legal and counted; this page is what this one means, when it fits, and what it trades away.

<img src="img/style_partial_ballot.png" width="420" alt="A partially filled STAR ballot: Mint scored 5 and Strawberry scored 3; Chocolate, Vanilla, and Lemon left blank, which counts as 0 for each.">

## What this ballot says

**"I like the Mint, the Strawberry is decent, and I haven't tried the other three."** This isn't a statement about the field — it's a statement about the voter's information. It's probably the most common ballot in any real down-ballot race, and it's completely legal: no skipped row can spoil a STAR ballot.

It's worth distinguishing from [Traditional](traditional.md), which looks similar in the marks. A traditional bullet vote is a decision — *this one, nobody else*. A partial ballot is a gap in knowledge. The count can't tell them apart, which is exactly what the next section is about.

## When it fits

- Long ballots and down-ballot races — judicial retention, water boards, at-large council seats — where nobody has met most of the candidates.
- Large primary fields where you know the three names from the news and none of the other eleven.
- Any race where you'd rather record a small honest opinion than a large invented one.

## The trade-off, honestly

Here is the part that surprises people: **a blank is not an abstention from that candidate — it's a zero.** The ballot's printed rules say so plainly ("those left blank receive zero stars"), and the count applies them literally. So a row you left empty because you'd never heard of the candidate lands on the tally in exactly the same place as a row you deliberately scored 0 to say "this one, never."

That's not a flaw to be fixed — a score has to be *some* number, and there's no neutral value available (see [abstention vs. zero vs. NOTA](../properties_and_limits/abstention_vs_zero_vs_nota.md) for why "no opinion" can't simply be left out of an average). But it does mean the choice is yours to make deliberately: if you'd rather not push an unknown candidate to the bottom of the field, give them a middle score instead of a blank. Leave the row empty when "I don't want this one" is true; use a 2 or a 3 when the honest statement is "I don't know."

This library's YAML files keep the distinction visible even though the arithmetic doesn't — `-` for a blank, `~` for a race abstention, `&` for a candidate abstention. All three tabulate as 0 and all three are [reported separately](../../../07_Concepts/topics/ballot_and_terminology_basics.md), so a reader can always see which zeros were opinions and which were silences.

## This ballot, counted

The thirteen ballots in this gallery are also [one election](../../02_Examples/cases/cases_pages/bv2395_cjb9xd_thirteen_styles.md) ([BetterVoting results ↗](https://bettervoting.com/cjb9xd/results)). The ballot pictured above is Iris’s. Mint and Chocolate reach the runoff, and Mint wins 6–1 with 6 Equal Support.

Iris left Chocolate blank and Chocolate became a **finalist**. The blank added 0 to Chocolate’s total. Then it counted against Chocolate in the runoff, as a full vote for Mint, 5 to 0. Iris never said Chocolate was bad, only left the line empty. The ballot did Iris no harm, because Mint won. It shows how much work a blank can do.

## Related

- [Traditional](traditional.md) — the same sparse marks, made as a decision rather than a gap
- [Compressed Middle](compressed_middle.md) — what "I don't know" looks like when you score it instead of skipping it
- [Abstention vs. zero vs. NOTA](../properties_and_limits/abstention_vs_zero_vs_nota.md) — why there's no neutral score to give
