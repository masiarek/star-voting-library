# Reading the Runoff Percentages — Two Denominators, One Winner

**Level: 201 · deep dive**

**One line:** in the Automatic Runoff, the *same* vote count is shown as **two different percentages** — out of **all** voters, and out of only the voters who **expressed a preference** between the two finalists. The winner needs a majority of the second group, not the first. The gap between the two numbers is the **Equal Support** voters, who scored both finalists the same.

→ Part of [The Automatic Runoff Round](STAR_Automatic_Runoff.md) (the round this percentage summarizes). The no-preference bucket is [`Equal Support`](../../../07_Concepts/GLOSSARY.md); why those ballots still count is [Are equal-score votes discounted?](../reference/are_equal_score_votes_discounted.md). Reading the whole report: [How to read a STAR report](../../../07_Concepts/tabulation_engines/LH_starvote/reading_a_star_report.md).

---

## The short version: percent of whom?

Five friends vote on ice cream, and Strawberry and Chocolate reach the runoff.

- Ben, Cara and Dan scored Strawberry higher. That is **3 votes** for Strawberry.
- Abby scored Chocolate higher. That is **1 vote** for Chocolate.
- Ella gave both 4 stars. That is **Equal Support**, so neither finalist gets a vote from her.

<img src="../img/runoff_same_votes_two_pies.svg" width="640" alt="The same runoff drawn as two pies. All 5 ballots: Strawberry 60%, Chocolate 20%, Equal Support 20%. Only the 4 ballots with a preference: Strawberry 75%, Chocolate 25%.">

| In the runoff | Votes | Of all 5 ballots | Of the 4 with a preference |
|---|--:|--:|--:|
| **Strawberry** (winner) | 3 | 60% | **75%** |
| Chocolate | 1 | 20% | 25% |
| **Equal Support** | 1 | 20% | not in this group |

**The votes never change. Only the group does.** Each pie answers its own question:

- **All the ballots:** what did everyone say? Ella has a slice here.
- **Only the ballots with a preference:** of the friends who prefer one finalist, how many prefer Strawberry? This is the share that shows a majority.

Both pies always have the same winner, because 3 votes are more than 1 in either group. So when you see a runoff percentage, ask **"percent of whom?"**

**Try it.** [Open these five ballots in the STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=blank&choices=4&hide=text#rows=5203.2105.3045.1354.4204&choice=Chocolate&choice=Vanilla&choice=Mint&choice=Strawberry&draw=2.1.0.3) and press **E** to switch between the two pies.

**Watch it.** [Why does one runoff have two percentages?](https://youtu.be/vTPYRq_rFbk) explains it in 80 seconds, with three flavors and [five other ballots](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=blank&choices=3&hide=text#rows=520.510.405.254.440&choice=Chocolate&choice=Vanilla&choice=Mint&draw=2.1.0). [An earlier version](https://youtu.be/gCBYJ9jmSp8) shows the five ballots on this page. [How do I read the results?](https://youtu.be/N2P2y3Dboo0?t=33) explains the same runoff on BetterVoting. The poll is [public](https://bettervoting.com/tkp82b/results), and so is [its full count](../../02_Examples/cases/cases_pages/bv2372_tkp82b_strawberry_joins.md).

## The example (the Dog/Cat race, 455 voters)

Seven candidates, Dog wins. The Scoring Round adds every star and takes the top two — **Dog (1798)** and **Cat (1741)** — as Finalists. The Automatic Runoff then compares *only those two*, giving each ballot's full vote to whichever of Dog/Cat it scored higher. (Live, interactive version of the screenshots below: [bettervoting.com/pet/results](https://bettervoting.com/pet/results).)

![BetterVoting result for the pets race: the Scoring Round bar chart (Dog 1798, Cat 1741, Bird 969, Rabbit 954, Fish 854, Rat 580, Python 440) beside the Automatic Runoff bar chart (Dog 190, Cat 173, Equal Support 92) with a dashed majority-threshold line that only Dog's bar crosses](../img/pets_rounds_bars.png)

The runoff result is the same numbers no matter how you slice it:

| In the runoff | Votes | of **all 455** | of the **363 with a preference** |
|---------------|------:|---------------:|---------------------------------:|
| **Dog** (winner) | 190 | 42% | **52%** |
| Cat | 173 | 38% | 48% |
| **Equal Support** | 92 | 20% | — |
| Total | 455 | 100% | 100% |

That table is exactly BetterVoting's **Race Details** — the two percent columns are "% Runoff Votes" (out of all 455) and "% Between Finalists" (out of the 363 with a preference):

![BetterVoting Race Details: a Scores Table (Dog 1798 … Python 440) and a Runoff Table showing Dog 190 / 42% / 52%, Cat 173 / 38% / 48%, Equal Support 92 / 20%, Total 455 / 100% / 100%](../img/pets_race_details_tables.png)

And the result card has two **chart views** (the toggle in its corner) — same runoff, two ways of slicing it. The **bar view** above uses the all-voters numbers (42 / 38 / 20) with the dashed *majority threshold*; the **pie view** drops Equal Support and shows just the two finalists (52 / 48), footnoting the no-preference share:

![BetterVoting pie view of the runoff: Dog 52% vs Cat 48%, with the footnote "20.2% of voters expressed no preference between the two finalists"](../img/pets_rounds_pie.png)

*(One wording wrinkle, so it doesn't trip you: the pie's footnote says "expressed **no preference**," while the Race Details table calls the very same bucket **Equal Support** — one concept, two labels on one screen. Equal Support is the term this library and current Equal Vote materials standardize on; we've asked BetterVoting to unify the results page's wording: [Equal-Vote/bettervoting#1457](https://github.com/Equal-Vote/bettervoting/issues/1457).)*

## Percent or raw counts? The toggle

The bar view has one more switch: clicking the chart flips its labels between **percentages and raw vote counts**. Same bars, same dashed threshold — two labelings. Here it is on a *different, deliberately tiny* election — the [five-voter team lunch](../STAR_start_here.md) (`fyy886`), Pizza vs Sushi in the runoff:

<img src="../../../07_Concepts/tabulation_engines/BV/img/fyy886_runoff_bars_percent.png" width="420" alt="BetterVoting runoff bar view for the team lunch in percent mode: Pizza 60%, Sushi 40%, an empty Equal Support row, and the dashed majority-threshold line just past Pizza's bar.">

<img src="../../../07_Concepts/tabulation_engines/BV/img/fyy886_runoff_bars_counts.png" width="420" alt="The same runoff bar view toggled to raw counts: Pizza 3, Sushi 2 — the dashed majority line crosses Pizza's bar at two and a half votes.">

Which labeling reads better depends on the size of the electorate. At 455 voters, "52%" carries more meaning than "190." At **five** voters it flips: **Pizza 3, Sushi 2** is the whole story told in its own units, while "60% vs 40%" dresses five people up as a statistic — and the counts view is quietly satisfying here, because half of the 5 voters with a preference is 2.5 and you can *see* Pizza's third vote cross the line. Small teaching elections in this library lean on the counts view for exactly this reason.

## The two denominators

This is the whole lesson. **190 votes for Dog is both 42% and 52%** — nothing changed but what you divide by.

- **% of all voters** = `190 / 455 = 42%`. Useful for one thing: it shows how big the no-preference group is. Here **20%** of voters scored Dog and Cat equally, so they had no say in *this* head-to-head. The three numbers add to 100%.
- **% between finalists** = `190 / 363 = 52%`. This is the number that **decides the race**. The Equal Support voters are set aside (they declined to pick between these two), leaving `455 − 92 = 363` voters with a preference. Of those, more chose Dog. Dog and Cat's two numbers add to 100%; Equal Support has no entry here — it's the group that was removed to form the denominator.

## Why the winner isn't "majority of everyone"

Notice Dog wins with **42% of all ballots** — *less* than half of everyone. That is not a flaw, and it's why the bar chart's threshold line is labelled **"½ of voters with preference,"** not ½ of all voters.

A runoff asks one question: *of the two finalists, which do more voters prefer?* A voter who scored Dog and Cat the same has answered "neither — they're equal to me," so counting them against either finalist would be putting words in their mouth. The majority bar is therefore half of the **363** who actually expressed a preference: `363 / 2 = 181.5`. Dog's **190 clears it**; Cat's 173 doesn't. Dog is the true majority choice *of the voters who had a preference* — a real majority, honestly earned.

## Equal Support is not "discarded"

The 92 Equal Support voters counted **fully in the Scoring Round** — their stars are *inside* Dog's 1798 and Cat's 1741, and helped make both of them finalists. They simply didn't break the Dog-vs-Cat tie, **because their own ballots said the two were tied**. They're excluded from the runoff *percentage* only, and only because they asked to be. Nothing was thrown away; the voters chose to sit out one specific comparison. (Contrast this with an IRV *exhausted* ballot, which stops counting because the method ran out of ranks — a method-caused loss, not a voter's choice. See [exhausted ballots](../../../06_Other/RCV_IRV/concepts/RCV_IRV_exhausted_ballots.md).)

## The same number in the LH engine

The `starvote` engine prints this decisive percentage on two lines — with the denominator **named**, so there's no second column to misread. It's part of the default on-screen report (`show_runoff_percent`, on by default), and the always-full `_tabulated` copy carries it too:

```
Automatic Runoff Round
   Dog           -- 190 -- First place
   Cat           -- 173
   Equal Support -- 98
 Dog wins.
   Voters with a preference: 363 of 461 (98 Equal Support).
   Dog 190 (52%) vs Cat 173 (48%); majority = 182.
```

Those two lines are the **% Between Finalists** column, spelled out — and they now *self-reconcile*: **363 of 461** voters had a preference, the other **98 are Equal Support**, Dog's 190 is 52% of the 363, and a strict majority needs 182, which Dog clears. (In the saved `_tabulated` copy this expands into a "Runoff math" funnel that shows `461 − 98 = 363` explicitly.)

**Why 98 here but 92 in the BetterVoting table above (and 461 vs 455)?** Same ballots, one classification difference: BetterVoting files 6 *flat* "no-preference" ballots — including a voter who scored every candidate **5** — under *abstention* and tallies 455; the LH engine counts all 461 cast ballots, so those 6 stay in Equal Support (`92 + 6 = 98`) and only the 1 truly-blank ballot is an abstention. The **363 decided voters and the winner are identical** either way. Full reconciliation: [BetterVoting and the LH engine](../../../07_Concepts/tabulation_engines/bettervoting_and_the_engine.md#when-the-two-reports-differ-abstentions-vs-equal-support) and the frozen evidence in [BetterVoting result — frozen snapshot (pet race)](../../04_Real_Elections/pet_real_bv_election/BV_result_snapshot.md). (See [reading a STAR report](../../../07_Concepts/tabulation_engines/LH_starvote/reading_a_star_report.md) for the rest of the engine output.)

The BetterVoting screenshots above and this engine line are **two reports of the same election** — why there are two, and how every piece maps between them, is [BetterVoting and the LH engine](../../../07_Concepts/tabulation_engines/bettervoting_and_the_engine.md). The full election file and complete report for this pets race are in the worked lesson [A real BetterVoting election, end to end](../../04_Real_Elections/pet_real_bv_election/README.md) — or jump straight to the [full LH report](../../04_Real_Elections/pet_real_bv_election/cases/cases_pages/best_pet_c7_b461.md) (preference matrix, Condorcet, score distribution) for this 461-ballot election.

## The one-sentence version

> The runoff winner needs a majority of the voters **who expressed a preference** between the two finalists — Dog's 190 is 52% of those 363, so Dog wins; the other 20% scored the two finalists equally and counted in the score round but not in this head-to-head.
