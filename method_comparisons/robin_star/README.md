# Ranked Robin, Copeland and STAR

[**Compare 15 voting criteria →**](compare.html) · [Edit the 100 rankings](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=schulze) · [Try STAR with the same preferences](https://masiarek.github.io/star-secure-spec/phase1/play.html#compare-cycle)

## Is Ranked Robin the same as Copeland?

**They agree on the initial standings in this Library.** Each candidate faces every other candidate once. In a matchup, each ballot backs whichever candidate it ranks higher. Equal ranks give neither side a vote. A draw happens when the two sides finish with equal counts.

| Rule | Win | Draw | Loss | If several candidates lead |
|---|---:|---:|---:|---|
| [Condorcet.Vote’s Copeland](https://condorcet.vote/en/condorcet-ranking/copeland-method) | +1 | 0 | −1 | Share first place. |
| [Library Ranked Robin](../../05_Ranked_Robin/README.md) | 1 | ½ | 0 | Add each leader’s margins against tied leaders. If still tied, use overall margins. |
| [Schulze, winning votes](https://docs.condorcet.io/gh/VotingMethods#schulze-winning) | Use votes for the winner | No winning path directly | No winning path directly | Compare the strongest paths both ways. Several candidates can remain tied. |

A **margin** is votes for a candidate minus votes against that candidate in one matchup. The [Ranked Robin Lab](../../05_Ranked_Robin/02_Examples/voting_lab/play.html) uses a recorded order or a practice column order if both margin checks tie. The [STAR comparison](https://masiarek.github.io/star-secure-spec/phase1/play.html#compare) leaves that last tie open.

The [Equal Vote Coalition](https://www.equalvote.org/ranked_robin), which advocates Ranked Robin, uses the name broadly. The common requirement is to elect the candidate who beats every rival head-to-head when one exists. This candidate is called the **Condorcet winner**. Always check [which tiebreak is in use](../../05_Ranked_Robin/01_Learn/rr_tiebreak_lh_vs_bv.md).

### Why the two scoring scales agree

Against three opponents, one win and two draws earn 2 points here and +1 on Condorcet.Vote. Two wins and one loss give exactly the same two scores. Counting only wins would split that tie.

With W wins, D draws and L losses, everyone plays the same number of matchups, M = W + D + L. Double the Library score and subtract M.

**2 × (W + D/2) − M = W − L**

Every score moves by the same formula. It preserves every tie and the order of every pair. It requires the same candidates, ballot interpretation and opponents. See the [Copeland API](https://docs.condorcet.io/gh/VotingMethods#copeland) and the [13-voter example](../../05_Ranked_Robin/README.md#compare-the-count-with-condorcet-php).

## A cycle where three rules give three answers

These [Condorcet.Vote teaching rankings](https://condorcet.vote/en/condorcet-ranking) put the favorite first. The symbol › means “preferred to”.

| Voters | Ranking |
|---:|---|
| 40 | Camille › Adèle › Sophie |
| 35 | Adèle › Sophie › Camille |
| 25 | Sophie › Camille › Adèle |

**Follow one pair.** Camille beats Adèle with the first and third groups, 40 + 25 = 65 votes. Adèle beats Sophie 75–25. Sophie beats Camille 60–40. Following those three wins brings us back to Camille. This is a **cycle**.

| Candidate | Win | Loss | Copeland | RR points | Sum of margins |
|---|---|---|---:|---:|---:|
| Adèle | 75–25 | 35–65 | 0 | 1 | +50 − 30 = **+20** |
| Camille | 65–35 | 40–60 | 0 | 1 | +30 − 20 = +10 |
| Sophie | 60–40 | 25–75 | 0 | 1 | +20 − 50 = −30 |

- **Copeland shares first place.** Each candidate has one win and one loss.
- **Ranked Robin elects Adèle.** The largest total margin among the three tied leaders is +20.
- **Schulze elects Camille.** A path is a chain of wins. Its strength is the smallest winning vote count along it. Camille → Adèle → Sophie has strength 65, the smaller of 65 and 75. Sophie’s direct victory over Camille has strength 60. Camille also beats Adèle directly at 65, stronger than Adèle → Sophie → Camille at 60.

**Can the methods agree without anyone changing favorites?** In the [editable exercise](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=schulze), use the button below the ballots to switch second and third for Sophie’s 25 voters. Adèle now beats Camille 60–40 and Sophie 75–25. All three methods choose Adèle.

### Where STAR enters

[STAR Voting](../../01_STAR/01_Learn/the_count/STAR_Automatic_Runoff.md) asks for scores. Rankings alone leave out the distance between choices. In the cycle, suppose each voter gives 5, 3 and 1 stars in order. Adèle gets 320 stars, Camille 310 and Sophie 270. The top two advance. Camille wins 65–35 because 65 people score Camille higher than Adèle. That agreement with Schulze depends on the example.

## Local independence

**If the last-place candidate withdraws, should everyone else keep the same finishing order?** The [comparison table](compare.html#local-independence) tests this version of local independence when just one candidate finishes last. Keep the other candidates in the same order on every ballot and count again.

In the eight-ballot example, B finishes last. C beats B 6–2 and B beats D 5–3. The table shows one point for a win, zero for a draw and minus one for a loss.

| Candidate | Wins minus losses with B | After B leaves | What changes |
|---|---:|---:|---|
| A | 0 | −1 | Loses a win |
| B | −1 | — | Withdraws |
| C | +1 | 0 | Loses a win |
| D | 0 | +1 | No longer loses to B |

C and D tie 4–4 against each other in both counts. Yet **the winner changes from C to D** under both Copeland and Ranked Robin. The matchups against B made the difference. The version of STAR here names a winner without assigning the whole field a finishing order, so the comparison leaves this test unrated for STAR.

[Independence of clones](../../05_Ranked_Robin/03_Criteria/clone_independence/README.md) asks a different question about adding or removing a near-copy of a candidate.

## Resolvability

**As the number of voters grows, does the chance of a tie for first approach zero?** The answer depends on how the ballots are generated and where counting stops. Here we stop before a draw to pick a winner.

In the [Resolvability row](compare.html#resolvability), each voter independently chooses one of the six ways to rank three candidates, all equally likely. For STAR, the same voter gives 5 stars to their first choice, 3 to their second and 1 to their third.

- **Copeland can tie without a single tied matchup.** In a [three-way cycle](#a-cycle-where-three-rules-give-three-answers), each candidate beats one rival and loses to the other. Everyone finishes on zero. Even with many voters, cycles retain a positive chance under this model.
- **Ranked Robin compares margins.** A margin is the difference in votes between two candidates. In the 100-ballot example the three net margins are +20, +10 and −30. Those margins put Adèle first. Two leading net margins would have to match exactly.
- **STAR compares stars, then runoff votes.** An unresolved result needs an exact tie at the finalist cutoff or in the runoff. As the electorate grows in this model, these exact ties, like tied matchups and tied net margins, become increasingly unlikely.

For evidence and limits, see [how often Copeland ties in simulations](../../07_Concepts/topics/ties/how_often_condorcet_methods_tie.md#why-copeland-and-not-the-others) and [how voter models differ](../../07_Concepts/topics/election_simulation_models.md).

## Fast computation

**How much more counting is needed if we double the number of candidates?** The [Fast computation row](compare.html#fast-computation) tests for **polynomial time**. That means a fixed power of the input size puts a bound on how fast the work grows. Here, doubling the voters doubles the ballot work. Doubling the candidates roughly quadruples the number of pairs or doubles the number of scores.

| Candidates | Pairs for Copeland or Ranked Robin | Scores to add for STAR |
|---:|---:|---:|
| 3 | 3 | 3 |
| 10 | 45 | 10 |
| 20 | 190 | 20 |

With **n candidates**, each faces **n − 1** opponents. Divide by two to count A against B just once. Both ranked methods can tally **n × (n − 1) / 2** pairs per ballot, then use the totals for wins and margins. STAR can add **n** scores per ballot, select two finalists and make one more comparison per ballot.

All three counts meet this test. Actual running time also depends on the software. [Summability](../../07_Concepts/topics/summability/README.md) asks a separate practical question about which totals can be combined across precincts.

[Return to all 15 criteria](compare.html)

## What counts as a mark?

[Condorcet PHP](https://github.com/julien-boudry/Condorcet) has separate optional checks for [a complete ranking](https://github.com/julien-boudry/Condorcet/blob/e86a1fd8e03215ab72541fdccac8966c3f74c162/src/Constraints/CompleteRanking.php) and [at least one rank](https://github.com/julien-boudry/Condorcet/blob/e86a1fd8e03215ab72541fdccac8966c3f74c162/src/Constraints/NoBlankVote.php). Check the original marks before giving [omitted candidates a shared last place](../../05_Ranked_Robin/01_Learn/rr_blank_means_last.md).

| Raw ranking with three candidates | At least one mark | Complete | If omissions tie for last |
|---|---|---|---|
| Blank | No | No | No pair gets a vote |
| A only | Yes | No | A above both B and C |
| A = B › C | Yes | Yes | A and B each beat C on this ballot |
| A = B = C | Yes | Yes | No pair gets a vote |

For STAR, a marked zero is an explicit score. Three marked zeros pass both analogous checks yet express no preference. Keep an unmarked field distinct until the applicable ballot rules are known. These comparisons leave both Labs’ rules unchanged.

## How the browser checks the result

The Labs compute [Schulze winning votes](https://github.com/julien-boudry/Condorcet/blob/e86a1fd8e03215ab72541fdccac8966c3f74c162/src/Algo/Methods/Schulze/SchulzeWinning.php) locally, using a [JavaScript adaptation](../../05_Ranked_Robin/02_Examples/voting_lab/schulze.mjs) of [Condorcet PHP’s strongest paths calculation](https://github.com/julien-boudry/Condorcet/blob/e86a1fd8e03215ab72541fdccac8966c3f74c162/src/Algo/Methods/Schulze/SchulzeCore.php). They compare winners on the same matchups. “Different winners” means no shared winner. A tie including the other method’s winner is shown separately. The comparison never overrides either result.

[Further reading on criteria](../../07_Concepts/topics/criteria_at_a_glance.md) · [Why the names vary](../../05_Ranked_Robin/01_Learn/condorcet_naming_decoder.md)
