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
