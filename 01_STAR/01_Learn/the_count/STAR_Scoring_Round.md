# The Scoring Round

**Level: 201 · deep dive**

**One line:** STAR's **first** step. Add up every candidate's stars across all ballots; the **two highest-scoring candidates become the Finalists** and advance to the [Automatic Runoff](STAR_Automatic_Runoff.md). That's the whole first round — simple addition. The scoring round measures *how much* support each candidate has; the runoff then decides *how many* voters prefer each finalist (**S**core **T**hen **A**utomatic **R**unoff).

→ Round 2: [The Automatic Runoff](STAR_Automatic_Runoff.md) · the whole report: [Reading a STAR report](../../../07_Concepts/tabulation_engines/LH_starvote/reading_a_star_report.md) · the two-step count vs IRV: [Tabulation, step by step](../../../07_Concepts/topics/tabulation_star_vs_irv.md).

---

## What the round does

1. On each ballot, every candidate has a score from **0 to 5** (equal scores allowed; a blank counts as 0).
2. **Add up each candidate's scores** across all ballots. That is plain addition.
3. The **two highest totals** are the **Finalists**, and they go on to the runoff. Everyone else is out.

### Five ballots, added up

Five friends pick an ice cream. Each row is one ballot. Add up each column:

| Voter | Chocolate | Vanilla | Mint |
|---|--:|--:|--:|
| Abby | 5 | 2 | 0 |
| Ben | 5 | 2 | 1 |
| Cara | 1 | 5 | 2 |
| Dan | 4 | 1 | 5 |
| Ella | 2 | 5 | 0 |
| **Total stars** | **17** | **15** | **8** |
| Average | 3.4 | 3.0 | 1.6 |
| **Result** | **1st, advances** | **2nd, advances** | out |

The report prints the same totals:

```text title="Abridged for the lesson — not verbatim engine output"
[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Chocolate     -- 17 -- First place
   Vanilla       -- 15 -- Second place
   Mint          --  8
 Chocolate and Vanilla advance.
```

Chocolate then wins the runoff 3–2. [See the full count](../../02_Examples/voting_lab/cases/cases_pages/bv2370_37w3yf_lab_first_count.md), [change a ballot in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first), or [compare BetterVoting's results](https://bettervoting.com/37w3yf/results).

### Broad support adds up

This is *utilitarian aggregation*: it rewards **total** support. A candidate with a solid 4 from almost everyone can out-total one with 5s from a passionate group and 0s from the rest. [Love or hate](../../02_Examples/voting_lab/README.md#love-or-hate) shows it with nine ballots:

| Flavor | Scores it received | Total stars | Result |
|---|---|--:|---|
| Vanilla | 4 or 5 from all nine voters | **40** | 1st, advances |
| Mint | 2, 3 or 4 from all nine voters | **29** | 2nd, advances |
| Chocolate | 5 from five voters, 0 from the other four | **25** | out |

Here the passionate group is even a majority, and its favorite still misses the runoff. That is a real trade-off, and STAR's [honest limits](../properties_and_limits/STAR_honest_limits.md#8-fails-the-strict-majority-criterion) discuss it. Whether the candidate with the most stars actually *wins* is the runoff's job, not the scoring round's.

### Precincts can add their own totals

Because this round is plain addition, each precinct can publish its own totals, and anyone can add them up to check the two finalists. The runoff adds up the same way, from a table of one-on-one counts. → [STAR is summable](../properties_and_limits/STAR_summability.md).

[RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV_IRV_lack_of_summability.md) is different. First choices add up across precincts, but who is eliminated next depends on all the precincts together. So they must report again after each elimination, or send in the full rankings. The ranked ballot isn't the cause: [Ranked Robin](../../../05_Ranked_Robin/01_Learn/ranked_robin.md) counts the same ballots one on one, and its counts do add up.

## Totals decide — averages are just for reading

**The total ranks the candidates and picks the finalists.** The average is a reading aid: about how many stars per ballot. The report prints totals in the Scoring Round, and averages in a separate [Score Distribution table](../reporting/score_distribution_and_averages.md).

Product reviews leave out everyone who skipped an item, so a few happy buyers can give it a high average. STAR counts a blank as **0**. Every candidate's total is then divided by the same number, all the ballots, so the total and this average always put the candidates in the same order.

If some ballots have blanks, the table adds a second average, `Avg rated`, which does leave the blanks out. It can give a different order, and it decides nothing. → [Which denominator, and why](../reporting/score_averages.md).

<a id="equal-scores-are-allowed-and-honest-scoring-is-safe"></a>

## Equal scores are allowed — and they resist vote-splitting

You may give two or more candidates the **same** score; you are never forced to invent a preference you don't feel ([equal ranks / weak orders are a ranked-ballot problem STAR doesn't have](../../../07_Concepts/scores_and_ranks/scores_vs_ranks.md)). If two candidates you scored the same both reach the runoff, your ballot counts as [Equal Support](../reference/are_equal_score_votes_discounted.md) between them.

This is also what makes the scoring round **resist vote-splitting**. You can give two similar candidates *both* a 5, so an ally who joins the race doesn't take support away from your favorite, as would happen under choose-one. → [the spoiler effect](../../../07_Concepts/topics/spoiler_effect.md) · a narrow limit: [residual vote-splitting](../properties_and_limits/residual_vote_splitting.md).

## Is the Scoring Round just Range (Score) voting?

Essentially **yes — Round 1 *is* a Range / Score election.** You score every candidate 0–5 and add up the totals, exactly as [Score / Range voting](../../../06_Other/Range/concepts/range_voting.md) does. The difference is what happens *next*:

- **Range voting stops here** and crowns the **highest total**. The scoring round *is* the whole election.
- **STAR doesn't.** The top two totals are only **Finalists**; the [Automatic Runoff](STAR_Automatic_Runoff.md) then elects the majority-preferred one.

That second step isn't a formality — it changes **how you should vote.** In pure Range, your ballot has the most leverage if you give only 5s and 0s, because any middle score helps a rival's total catch yours. So Range rewards **min-max voting** and, if everyone does it, collapses toward [Approval](../../../04_Approval/01_Learn/approval_voting.md).

STAR's runoff takes away much of that reward. It only asks *which finalist you scored higher*, so your honest 3s and 4s still do real work. Some of the pressure remains, because an exaggerated score can still carry more weight in the scoring round ([honest limits](../properties_and_limits/STAR_honest_limits.md#5-strategic-scoring-normalization)). So the scoring round is Range's **expressive half**; the runoff is what lets voters *use* that expressiveness honestly — [STAR's hybrid nature](STAR_hybrid_nature.md).

## Ties in the scoring round

A tie matters here only when more candidates are tied than there are places left in the runoff.

- **Two candidates tie for first.** There is nothing to break. There are two places, so both advance. [Fruit](../Tie_Breaking_STAR/README.md#two-leaders-two-places) shows it with three ballots.
- **Two candidates tie for second.** Only one can advance, so take the tie steps in order and stop at the first one that settles it: **S1** one on one, **S2** five-star ratings, **S3** a draw. [Breakfast](../Tie_Breaking_STAR/README.md#two-choices-one-place) goes through all three.
- **Three or more tie for too few places.** This Library takes the same steps, S1 to S3. BetterVoting skips S1 and starts with five-star ratings, so the two can choose different finalists. [Three ballots, two winners](../Tie_Breaking_STAR/ice_cream_ties.md#three-ballots-two-winners) shows it.

Every step, the draw order, and imported `tieBreakType`: [the Library's STAR tie rule](../Tie_Breaking_STAR/tie_breaking.md).

## What it feeds — and what it can't decide alone

The scoring round only ever produces **two finalists**. It deliberately does **not** crown the highest total, because a big total can come from a passionate minority while most voters scored that candidate low (**[why a second step at all?](STAR_Automatic_Runoff.md#why-a-second-step-at-all)**). The **[Automatic Runoff](STAR_Automatic_Runoff.md)** then asks the majority-protecting question the total can't — *between these two, which do more voters prefer?* When the score leader also wins the runoff (the usual case) the rounds agree; when they don't, that's a [Runoff Reversal](../../02_Examples/runoff_overturns_leader/README.md). The three different "winners" a report can name: [three winner notions](../properties_and_limits/STAR_three_winner_notions.md).

## FAQ

**"Does a blank count as 0, or as 'no opinion'?"** As **0** — the lowest score. A blank is the same as scoring that candidate 0; there's no separate "skip this candidate" that removes them from the total.

**"Should I give my favorite 5 and everyone else 0?"** You *can*, but it usually **forfeits your say in the runoff.** If your favorite misses the top two, your ballot shows no preference between the two who made it. Give the candidates you find acceptable 3s and 4s. → [Bullet voting backfires](../../05_Practice/ex06_bullet_backfire.md) counts the same nine voters twice. When four of them zero their second choice, the winner is the candidate those four scored **0**.

**"Does a candidate need a majority to advance?"** No. The **two highest totals** advance, full stop — majority only matters in the runoff.

**"Does scoring my second choice hurt my favorite?"** In the *scoring round*, it can — and STAR accepts this **by design.** Giving a second choice a positive score adds to *their* total, which could help them out-total your favorite. That means STAR is **not** [Later-No-Harm](../properties_and_limits/STAR_honest_limits.md#3-gives-up-later-no-harm-by-design) compliant (RCV-IRV is; STAR trades it away). In return, if your favorite *doesn't* reach the top two, that honest support keeps you a **voice** in the runoff.

**"Is it ever better to score someone above my true favorite?"** In rare cases, yes, so STAR does not strictly pass the [Favorite Betrayal Criterion](../properties_and_limits/favorite_betrayal_voting_301.md). Neither does RCV-IRV. STAR does strongly resist it: you can give your favorite and a compromise a 5 each, which a choose-one or RCV-IRV ballot doesn't let you do.

## At a glance

| | Scoring Round (Round 1) | Automatic Runoff (Round 2) |
|---|---|---|
| **Question** | *how much* total support? | *how many* prefer each finalist? |
| **Math** | add every candidate's stars | one vote per ballot, to the higher-scored finalist |
| **Output** | the **two finalists** | the **winner** |
| **Ties** | tie for a slot → [tie-break ladder](../Tie_Breaking_STAR/tie_breaking.md) | even split → [tie-break ladder](../Tie_Breaking_STAR/tie_breaking.md) |
| **Character** | utilitarian (total support) | majoritarian (majority preference) |

# file: STAR_Scoring_Round.md
