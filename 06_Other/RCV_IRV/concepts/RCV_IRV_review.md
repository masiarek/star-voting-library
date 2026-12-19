# RCV-IRV in review — when does your second choice count?

Suppose you ranked Sarah Palin first, Nick Begich second and Mary Peltola third. In Alaska’s August 2022 U.S. House special election, **your ballot counted for Palin in both rounds. Your preference for Begich over Peltola never came into play.** Begich was already out when Palin and Peltola met in the final.

The strongest objection to instant runoff is that **it can eliminate the candidate who would beat every rival one-on-one**. The same rule protects your favorite. You can safely add a backup because the count only turns to that backup once your favorite is out.

[Alaska’s count](#what-happened-in-alaska) · [Ranked Robin](#what-if-alaska-had-used-ranked-robin) · [STAR Voting](#what-if-alaska-had-used-star-voting) · [Opposite ballots](#can-two-opposite-ballots-cancel)

## What the ballot lets you say

The name “ranked choice voting” can hide a decision about how to count. This Library uses [RCV-IRV](RCV-IRV-confusing-name.md) for ranked ballots counted by instant runoff. Ranked Robin also uses rankings. STAR Voting asks for scores.

- **Order.** A ranking puts three candidates in order. It cannot tell whether your second choice is almost as good as your favorite or barely better than your last choice. In stars, those opinions could be **5, 4, 0** and **5, 1, 0**. Both give the same order.
- **Equal support.** If you like two candidates equally, standard IRV makes you choose which to put first. Under [Alaska’s 2022 rules, page 16](https://www.elections.alaska.gov/doc/mp/2022/2022Primary%26SpecialGeneral.pdf#page=16), marking two names at the same rank stopped the count at that rank. Earlier valid ranks still counted. [Equal-rank variants](variants/RCV-IRV-equal-rank.md) need a rule for sharing support.
- **Long ballots.** A full ranking can put seven candidates in seven different positions. STAR has six levels, from zero to five stars. At least two of seven must share a score. See the [Library’s comparison of ballot expressiveness](../../../07_Concepts/scores_and_ranks/ballot_expressiveness_measured.md).

## What happened in Alaska?

IRV counts your highest-ranked candidate still in the race. Anyone with more than half the active votes wins. Otherwise, the candidate with the fewest votes drops out. Each ballot for that candidate moves to its next available choice, if it has one.

In the [official count, page 2](https://www.elections.alaska.gov/results/22SSPG/RcvDetailedReport.pdf#page=2), Peltola started with 75,799 votes, Palin with 58,973 and Begich with 53,810. **Begich was eliminated.** Of his ballots, 27,053 went to Palin, 15,467 went to Peltola and 11,290 stopped counting.

**Peltola won 91,266 to 86,026.** That is 51.48% of the 177,292 votes in the final round and 48.40% of the 188,582 active in the first. [Ballots can run out of choices](RCV_IRV_exhausted_ballots.md), so it matters which total a “majority” refers to.

## What if Alaska had used Ranked Robin?

[Ranked Robin](../../../05_Ranked_Robin/01_Learn/ranked_robin.md) compares every pair and counts how many matchups each candidate wins. Now the opening ballot counts for Palin over each rival **and** for Begich over Peltola. An equal first rank for Palin and Begich would support both over Peltola and express no preference between the two.

The table shows the three matchups from [Graham-Squire and McCune’s reconstruction, Table 1](https://arxiv.org/pdf/2209.04764#page=2). It leaves out write-ins, puts listed candidates ahead of omitted ones and counts two omissions as a tie. Alaska held only the Peltola–Palin runoff.

| More votes | Fewer votes | Lead |
|---|---|---:|
| **Begich** 87,859 | Peltola 79,451 | 8,408 |
| **Begich** 101,217 | Palin 63,618 | 37,599 |
| **Peltola** 91,266 | Palin 86,026 | 5,240 |

**Ranked Robin elects Begich on these rankings.** He is the [Condorcet winner](../../../07_Concepts/topics/condorcet/README.md), the candidate who beats every rival head-to-head. His early elimination is called [center squeeze](RCV_IRV_center_squeeze.md). The change in counting rule is enough to elect Begich here. Allowing equal ranks is a separate improvement for voters who want to express a tie.

Two more problems show up when we change one thing at a time.

- **A losing candidate could change the winner.** Remove Palin from the rankings and keep the other preferences fixed. Begich beats Peltola by 8,408. Transfers can reduce [vote splitting](../../../07_Concepts/topics/spoiler_effect.md), yet a spoiler can still change the outcome.
- **More support could have cost Peltola the election.** In the researchers’ [hypothetical recount](https://arxiv.org/pdf/2209.04764#page=3), 6,000 Palin-only voters put Peltola first and Palin second. Now Palin drops out and Begich beats Peltola 87,859 to 85,451. This reversal is called [non-monotonicity](RCV_IRV_non_monotonicity.md).

**How often did IRV miss the head-to-head winner?** In a [study of 182 U.S. elections from 2004 through 2022 (Table 7)](https://arxiv.org/pdf/2301.12075#page=12), 181 had a Condorcet winner. IRV elected someone else in **two** of those 181. In Alaska’s [November general election](../../../method_comparisons/alaska_2022_general/README.md), Peltola won both the instant runoff and every head-to-head comparison.

## What if Alaska had used STAR Voting?

**The rankings alone cannot tell us who would have won.** In [STAR Voting](../../../01_STAR/01_Learn/STAR_start_here.md) (Score Then Automatic Runoff), you give each candidate zero to five stars. The two highest star totals advance. Your ballot counts once for the finalist you scored higher. If you scored them equally, your ballot counts as **Equal Support** and leaves the margin unchanged.

Try two hypothetical sets of scores for the same Alaska rankings. Give first choices 5 stars and third or omitted choices 0. Give Peltola and Palin 4 stars whenever they come second. Vary only the score for Begich when he comes second.

| Begich when second | His total | Runoff result |
|---|---:|---|
| 1 star | 350,506 | **Peltola** beats Palin |
| 2 stars | 431,962 | **Begich** beats Peltola |

Every ranking and every head-to-head margin stays the same. Giving Begich one more star on each of 81,456 ballots moves him past Palin into the runoff. **STAR lets voters show how much support they want to give a compromise candidate. It can also leave the head-to-head winner out of the final.**

<details markdown="1">
<summary>Check the star totals by hand</summary>

The totals come from the nine groups in the researchers’ Table 1. A ballot naming only one candidate gives that candidate 5 stars and both others 0.

- Peltola gets 75,799 × 5 + 19,119 × 4 = **455,471** stars.
- Palin gets 58,973 × 5 + 31,698 × 4 = **421,657** stars.
- Begich gets 53,810 × 5 = **269,050** stars from first choices. Another 34,049 Palin voters and 47,407 Peltola voters rank him second. Add 81,456 stars in the first example or 162,912 in the second.

The head-to-head table gives the runoff totals for each pair. These examples hold the rankings fixed. Voters might have made different choices under different rules.

</details>

## Can two opposite ballots cancel?

The [Equal Vote Coalition’s Test of Balance](https://www.equalvote.org/equalvote) asks whether every ballot has a fixed opposite that leaves the result unchanged when the two are added together. This is an advocacy group’s test of voting methods. It asks a different question from whether every voter gets one ballot.

**Try it on the Alaska reconstruction.** Add two hypothetical ballots. One ranks Begich first, Palin second and Peltola third. The other ranks Peltola first, Palin second and Begich third. They disagree on every pair. Yet each gives a first choice to one of Palin’s rivals.

If the ballots always canceled, repeating the pair would also leave the winner unchanged. Palin started 5,163 votes ahead of Begich. **Add 5,164 such pairs** and Begich has 58,974 first choices to Palin’s 58,973. Now Palin goes out and Begich wins the instant runoff. [See the same problem with just 15 ballots](RCV_IRV_equal_vote.md).

Ranked Robin still elects Begich. Every pair adds one vote to each side of every matchup, preserving his leads. With STAR, [opposite scores](../../../01_STAR/03_Criteria/equal_and_opposite/README.md) such as 5, 4, 0 and 0, 1, 5 add five stars to everyone and preserve every runoff margin. A separate tiebreak that counts five-star ratings can still change.

## Which rule fits the goal?

- **RCV-IRV** protects your earlier choices when you add a backup. This is [later-no-harm](why_rcv_irv.md). Neither alternative below guarantees that protection.
- **Ranked Robin** is the strongest fit of these three if you want to keep rankings and always elect a candidate who beats every rival. Sometimes the comparisons [form a cycle](../../../05_Ranked_Robin/01_Learn/cycle_resolution.md). If three candidates each beat one rival and lose to the other, [tie rules](../../../05_Ranked_Robin/03_Criteria/rr_tiebreaks/degrees_of_ties.md) decide the outcome.
- **STAR Voting** gives you equal scores and a way to distinguish a close second from a distant one. Giving a backup more stars can [change who advances and cost your favorite the win](../../../01_STAR/05_Practice/ex10_later_no_harm.md).

This Library teaches STAR Voting. The Alaska evidence makes the clearest case for comparing every pair. The case for switching to stars rests on what else voters should be able to say.

## Explore the evidence

[FairVote’s FAQ](https://fairvote.org/ranked-choice-voting-faq/) makes the case for instant runoff. The Equal Vote Coalition, which advocates for STAR, offers an [interactive Alaska walkthrough](https://realrcv.equal.vote/?/alaska22) using 200 simulated voters.

The [Alaska 2022 working notes](https://docs.google.com/document/d/1BYbs8TSo0_MgxD-9K1DUXacahTI4_ogSMPBpzUU4iSU/edit?tab=t.0) collect examples and further reading. The Library’s [four-method exercise](../../../method_comparisons/alaska_2022/README.md) also uses a reduced model. The calculations above use the full counts in the cited paper.
