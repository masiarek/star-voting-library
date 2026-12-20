# RCV-IRV reporting, round by round

**Level: 101 · for voters**

**Birch wins with 47 votes. How can that be 61% in a town where 100 people voted?** In this [instant runoff (RCV-IRV)](RCV-IRV-confusing-name.md), 77 ballots still counted for a candidate at the end. The other 23 had run out of choices. The same 47 votes are **61.0% of the final 77** and **47.0% of the original 100**.

[See the street-tree ballots](../cases/cases_pages/street_trees_five_rounds_c6_b100.md) · [Full tabulation](../cases/cases_tabulated/street_trees_five_rounds_c6_b100_tabulated.txt) · [Results file for RCVis](../cases/street_trees_five_rounds_c6_b100_ut.json)

## Which choice counts?

Each active ballot counts once per round for the highest-ranked candidate **still in the race**. If nobody has a majority, this example eliminates the candidate with the fewest votes. A **transfer** moves a ballot to its next available choice. An [exhausted ballot](RCV_IRV_exhausted_ballots.md) has no further choice the rules allow the count to use.

Suppose you rank **A > B > C**. B goes out first. Your vote stays with A. When A goes out, the count skips B and reaches C if C is still running. If you had stopped at A > B, your ballot would now be exhausted. **An eliminated second choice alone does not exhaust your ballot.**

[FairVote’s explanation of one person, one vote](https://fairvote.org/how_ranked_choice_voting_survives_the_one_person_one_vote_challenge/) emphasizes the final round. FairVote advocates for ranked voting. The precise point is that a ballot contributes at most one vote to the final tally. Earlier rounds decide who reaches it. Even a ballot that later exhausts can help keep a candidate in the race for another round.

[Follow a ballot that skips an eliminated second choice](exhausted_ballots_301.md#2-what-exhausted-actually-conflates-the-taxonomy) or [compare four ballot histories](https://masiarek.github.io/rcv-irv-library/exhaustion.html#red). Check whether each ballot has a vote in the final tally before calling it exhausted.

## Where did the votes go?

Follow the six tree species in this synthetic election. Read across a row to follow one candidate. Read down a column to check one round. A dash means the candidate is already out. The last row gives the smallest whole number of votes above half the active total.

| Candidate or count | Round 1 | Round 2 | Round 3 | Round 4 | Round 5 |
|---|---:|---:|---:|---:|---:|
| Ash | **30** | **30** | 30 | 30 | 30 |
| Birch | 24 | 24 | **32** | **37** | **47** |
| Cedar | 18 | 18 | 18 | 18 | — |
| Dogwood | 12 | 12 | — | — | — |
| Elm | 9 | 13 | 13 | — | — |
| Fir | 7 | — | — | — | — |
| **Active** | **100** | **97** | **93** | **85** | **77** |
| Exhausted so far | 0 | 3 | 7 | 15 | 23 |
| Votes needed to win | 51 | 49 | 47 | 43 | 39 |

**When did Birch take the lead?** In round 3, after eight of Dogwood’s twelve ballots transferred to Birch. The other four had no continuing choice. Ash kept 30 votes throughout. Ash’s share still rose from 30% to 39.0% as the active total fell.

| After round | Eliminated | Transferred | Newly exhausted | Check |
|---|---|---|---:|---|
| 1 | Fir | 4 to Elm | 3 | 4 + 3 = 7 |
| 2 | Dogwood | 8 to Birch | 4 | 8 + 4 = 12 |
| 3 | Elm | 5 to Birch | 8 | 5 + 8 = 13 |
| 4 | Cedar | 10 to Birch | 8 | 10 + 8 = 18 |

Four ballots ranked Fir and then Elm. They transferred once and later exhausted when Elm went out. The report’s **Blank Votes** line includes those ballots. All four voters marked choices. Meanwhile, the 20 ballots ranking Ash above Birch and Cedar stayed with Ash throughout. Their lower choices went unused because Ash was still in the race.

**Check the result two ways.** Birch started with 24 and gained 8 + 5 + 10 = 23. That gives 47. The final tally also accounts for everyone, since 47 for Birch + 30 for Ash + 23 exhausted = 100. An exhausted ballot alone tells us nothing about which finalist that voter would have preferred.

## What can change the count?

The street-tree example has clear rankings, permits short ballots and has a unique last-place candidate each round. For any other election, check the published rules before interpreting a gap or a transfer.

| Question | Why the rule matters |
|---|---|
| Did the voter leave a rank empty? | [Maine’s counting rule](https://legislature.maine.gov/statutes/21-a/title21-Asec723-A.html) allows one gap. Two consecutive skipped ranks before the next continuing choice can stop the transfer, even with a name marked farther down. |
| Did two candidates get the same rank? | This is an **overvote**. [Alaska](https://www.elections.alaska.gov/RCV.php/) stops at that rank. [Multnomah County](https://multco.us/info/ranked-choice-voting-faqs) skips it and looks for the next usable rank. |
| Did one candidate get several ranks? | Multnomah County keeps the highest mark for that candidate. Repeating the name earns no additional votes. |
| Who goes out, and when does counting stop? | Check for a first-round majority, a [tie for last place](../RCV_IRV_tabulation_engine/README.md#known-limitation-elimination-ties), [batch elimination](../../../07_Concepts/topics/ties/batch_elimination.md) of several candidates together, and whether counting continues to a final pair. |

## What makes the report checkable?

A winner’s percentage alone leaves out the size of the majority and how the finalists got there. A useful report gives readers three ways to check the result.

1. **Read the headline.** Look for the winner, runner-up, margin, final active count and starting count. Keep blank contests, invalid marks and ballots exhausted during counting separate.
2. **Balance each round.** Show each candidate’s votes and share of active ballots, the decision, transfers by destination and the newly inactive count. Explain ties. With several eliminations at once, net gains alone cannot tell you how many votes came from each source.
3. **Reproduce the count.** A table can balance even if a ballot went to the wrong candidate. Rechecking the routing takes the rankings and counting rules. The synthetic ballots here are public. Real elections also require ballot secrecy and independent verification.

Small counts can be done [by hand with piles of paper](https://education.aec.gov.au/getvoting/files/instructions-counting-pref.pdf). In a larger contest, [precinct first-choice totals](RCV_IRV_lack_of_summability.md) alone cannot reveal the next choices. Officials need more information, such as the ranking patterns or fresh transfer totals from each precinct after each elimination. This does not require bringing all the paper ballots to one building.

## Visualize the transfers

[Watch a ballot move from A to B](../../../01_STAR/01_Learn/reporting/visual_replay.md). In this five-voter example, B and C each start with two votes. The remaining ballot decides the election when A drops out. Choose **Next example** to redraw the diagram for another set of ballots.

[FairVote’s display guide](https://fairvote.org/how-to-display-rcv-election-results/) uses [RCVis](../../../07_Concepts/tabulation_engines/rcvis.md), a separate project. Its **Sankey diagram** draws a band for each transfer. Wider bands mean more votes. [Explore a different Library election already on RCVis](https://www.rcvis.com/v/best-cycle-breaking-rule-a-society-votes-on-how-to-break-a-cycle-and-cycles).

![Fir sends four votes to Elm. Three more become inactive. Birch overtakes Ash after Dogwood is eliminated and finishes with 47 votes.](../cases/img/street_trees_five_rounds_c6_b100_sankey.png)

For this example, save the **Results file for RCVis** linked above. It contains the five round totals, transfers and outcome in JSON, a machine-readable format. To make a hosted chart, sign in to [RCVis](https://rcvis.com/), upload that file and select the transfer diagram. Look for Fir’s seven votes splitting into four for Elm and three inactive. A chart visualizes the supplied count. An independent recount starts with the ballots.

[Generate another example in Election Search](https://masiarek.github.io/election-search/star-irv.html#finder) to compare the rounds with [STAR Voting](../../../01_STAR/README.md). Those simulated rankings list every candidate, so the exhausted count stays at zero. The street-tree election shows what changes when voters stop ranking early.
