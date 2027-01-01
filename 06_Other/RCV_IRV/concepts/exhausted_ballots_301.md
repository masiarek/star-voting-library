---
title: "Exhausted ballots and unused rankings"
---

<a id="exhausted-ballots-what-fairvotes-word-actually-hides"></a>

# Exhausted ballots and unused rankings

<a id="voting-301-advanced-an-rcv-irv-misconceptions-reference"></a>

**Does an eliminated second choice end your vote?** Suppose you rank Cam, Dee, then Ava. Dee is out already. When Cam leaves, **your vote goes to Ava** if she is still running and that ranking is valid.

In [RCV-IRV](RCV-IRV-confusing-name.md), the instant runoff version of ranked choice voting, **a ballot is exhausted when the count continues and the ballot has no usable choice left**. A ballot can help a finalist all the way to the end while some rankings never receive a vote.

[Follow four ballots through the rounds](https://masiarek.github.io/rcv-irv-library/exhaustion.html#red) · [Read a round report](RCV_IRV_reporting.md) · [Check the majority calculation](#4-the-manufactured-majority-majority-of-remaining-ballots)

<a id="1-precision-first-exhaustion-is-an-irv-thing-not-a-ranked-ballot-thing"></a>

## 1. What counts in a round?

Each active ballot gives one vote to its highest valid choice still in the race. In this example we remove one last-place candidate at a time. When that candidate leaves and another round is needed, look down each affected ballot. Skip any candidates already out. A choice farther down can still receive the vote.

**Could a complete ranking run out?** With a valid ranking of every candidate, each continuing candidate appears somewhere on the ballot. As long as one remains, there is a highest remaining name. Exhaustion from running out of names is impossible under this rule.

**What if I filled every space?** Five candidates and three spaces allow a voter to follow every instruction and still omit two candidates. If those two become the finalists, all three names on that ballot are out. The ballot counted earlier and contributes to neither finalist.

This is a property of how votes transfer. [Ranked Robin](../../../05_Ranked_Robin/01_Learn/ranked_robin.md) uses rankings in separate one-on-one comparisons. In that method there is no sequence of transfers.

<a id="2-what-exhausted-actually-conflates-the-taxonomy"></a>

## 2. Follow the ballot before assigning a cause

In the [four illustrated elections](https://masiarek.github.io/rcv-irv-library/exhaustion.html), Ava and Ben reach the final. Each example has 18 voters. Follow the highlighted ballot. The colors identify the examples. The first row changes one name on the red ballot.

[![Cam then Dee then Ava transfers to Ava. Ben then Cam then Ava counts for Ben. Cam then Dee then Eli and Eli then Dee then Cam both run out of names.](inactive_ballot_taxonomy.svg)](inactive_ballot_taxonomy.svg)

[Open the diagram for slides](inactive_ballot_taxonomy.svg)

| Follow a ballot | What happened? | In the final tally |
|---|---|---|
| [Transfer](https://masiarek.github.io/rcv-irv-library/exhaustion.html#one-ballot-two-endings) · Cam → Dee → Ava | When Cam leaves, Dee is already out. Skip Dee and reach Ava. | **Active** for Ava |
| [Blue](https://masiarek.github.io/rcv-irv-library/exhaustion.html#blue) · Ben → Cam → Ava | Ben stays through the final and loses. His supporters have no later round in which to transfer. | **Active** for Ben |
| [Red](https://masiarek.github.io/rcv-irv-library/exhaustion.html#red) · Cam → Dee → Eli | Eli and Dee leave before Cam. Cam then leaves. | **Exhausted** |
| [Yellow](https://masiarek.github.io/rcv-irv-library/exhaustion.html#yellow) · Eli → Dee → Cam | The vote transfers twice. All three spaces were used. The example assumes the voter wanted to add Ben. | **Exhausted** |
| [Green](https://masiarek.github.io/rcv-irv-library/exhaustion.html#green) · Eli only | Eli leaves first. A voter who listed only Ben would have stayed active. | **Exhausted** |

The red and yellow descriptions can apply to the **same** ballot. One describes the order of elimination. The other describes a limit on what the voter could mark. Count an inactive ballot once. The marks alone cannot establish whom the voter would have added.

**What about errors?** Marking two candidates at the same rank is an overvote. Leaving a rank empty is a skip. [Maine’s statute, section 723-A(1)(D)](https://web.mainelegislature.org/statutes/21-A/title21-Asec723-A.html) specifies how an overvote at the highest continuing rank or two or more consecutive skipped ranks before it can exhaust a ballot. A single skip by itself does not do that under this rule. [Compare local rules](https://masiarek.github.io/rcv-irv-library/rules.html) before interpreting a report.

<a id="3-the-false-claim-that-the-vague-word-protects"></a>

## 3. What does “your next choice counts” promise?

The shorthand can sound like a guarantee for rank two. Here is the rule for the examples on this page.

> If the candidate your ballot supports is eliminated and counting continues, your vote moves to your highest valid choice still in the race. If you have none left, the ballot becomes inactive for this contest.

The [FairVote FAQ](https://fairvote.org/ranked-choice-voting-faq/?section=what-are-exhausted-ballots) describes exhaustion in terms of the final matchup. Its [glossary](https://fairvote.org/resources/glossary/) defines inactivity by round and discusses several causes. A vote for the losing finalist counts in the final matchup. Losing that matchup is different from elimination before a further round.

<a id="a-concrete-example-which-ranks-irv-threw-away"></a>

### What if nobody exhausts and the winner still changes?

Start with 27 voters. Every voter ranks everyone.

| Voters | Ranking | First vote | Final vote |
|---:|---|---|---|
| 12 | Left → Center → Right | Left | Left |
| 9 | Right → Center → Left | Right | Right |
| 6 | Center → Left → Right | Center | Left |

Center leaves with six first choices. All six transfer to Left. **Left wins 18–9. All 27 ballots are active.** Center was second on 21 ballots. Neither group needed to transfer to Center.

Now compare Center directly with each rival. Against Left, Center gets the nine Right voters plus the six Center voters and wins **15–12**. Against Right, Center gets the twelve Left voters plus the six Center voters and wins **18–9**. A candidate who beats every rival this way is the **Condorcet winner**. Losing that candidate early is an example of [center squeeze](RCV_IRV_center_squeeze.md). It can happen with zero exhausted ballots.

[Count the 27 rankings](../../../method_comparisons/center_squeeze/cases/cases_pages/center_squeeze_irv.md) · [Compare one possible set of STAR scores](../../../method_comparisons/center_squeeze/cases/cases_pages/center_squeeze_star.md)

For a smaller example, [watch nine ballots](https://masiarek.github.io/election-search/spatial.html#a-small-example-of-center-squeeze) elect A by instant runoff and B by Ranked Robin. [BetterVoting · BV2317](https://bettervoting.com/322jt2/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2317_322jt2_tabulated.txt)

<a id="4-the-manufactured-majority-majority-of-remaining-ballots"></a>

## 4. Which ballots make up the majority?

In the red example, Ava wins **9–8**. Her nine votes are **52.9% of the 17 active votes** and **50% of the 18 that started**. A majority means strictly more than half. Always name the denominator.

The [Alaska Division of Elections detailed report, page 2](https://www.elections.alaska.gov/results/22SSPG/RcvDetailedReport.pdf#page=2) for the 2022 special U.S. House election records the following change.

| Count | Ballots |
|---|---:|
| Continuing in round one | 188,582 |
| Newly exhausted | −11,243 |
| Additional overvotes, reported separately | −47 |
| Continuing in the final round | 177,292 |

Peltola’s 91,266 votes were **51.48%** of final continuing votes and **48.40%** of first-round continuing votes. The report separately lists blanks and earlier overvotes. [Follow Alaska’s transfers](https://masiarek.github.io/rcv-irv-library/alaska.html).

**How common is exhaustion?** [Burnett and Kogan, Table 3](https://bpb-us-w2.wpmucdn.com/u.osu.edu/dist/e/1083/files/2014/12/ElectoralStudies-2fupfhd.pdf#page=7) reported 11.6% in Oakland, 10.2% in Pierce County, Washington, 27.1% in San Francisco and 9.6% in San Leandro. Their Oakland study election was in 2010. These four results describe particular contests with ranking limits. They cannot establish a general rate.

<a id="5-the-honest-steelman-and-the-precise-response"></a>

## 5. Could the missing rankings have changed the winner?

Keep the finalists and all existing votes fixed. In a 9–8 final, giving one extra vote to Ben would produce a tie. Giving it to Ava would make the result 10–8. With enough additional preferences a reversal can be possible. The number of exhausted ballots alone cannot tell us how voters would have used additional ranks. Changing the ballots earlier could also change who reached the final.

<a id="6-the-star-contrast-the-payoff"></a>

## 6. What does STAR do with equal scores?

[STAR Voting](../../../01_STAR/01_Learn/STAR_start_here.md) totals stars to choose two finalists. Each ballot then supports the finalist with the higher score on that ballot. [Equal scores](https://www.starvoting.org/equal_preference) add one to the equal-support count and zero votes to either finalist. There is no transfer to a third candidate.

For example, **BV2335** has five voters. B wins the runoff over F by **3–1, with one equal**. B received 75% of the four ballots expressing a preference and 60% of all five ballots. Equal marks tell us how to count that ballot. They cannot prove what the voter privately preferred.

[Play the example](https://masiarek.github.io/election-search/star-irv.html?candidates=8&voters=5&model=seeded-stars&trial=1372#replay) · [BetterVoting · BV2335](https://bettervoting.com/chx6wp/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2335_chx6wp_tabulated.txt)

The [Election Search comparison](https://masiarek.github.io/election-search/star-irv.html) generates complete rankings. Even when the simulator must order equal stars, every ballot ranks everyone. It can show disagreement between methods and unused backups. To study exhaustion, use [examples with shorter rankings](https://masiarek.github.io/rcv-irv-library/exhaustion.html).

<a id="7-the-debate-an-rcv-advocate-vs-a-star-advocate"></a>

## 7. A discussion for two readers

**Reader:** My ballot counted for Ben in the final. Why didn’t Cam get my second choice?

**Counter:** Ben stayed in the race. Your vote helped Ben against Ava. Would you also like the report to show how Cam would have done against Ava?

**Reader:** Yes. Can we check that without inventing any more rankings?

**Counter:** We can compare the candidates wherever the ballots express a preference. Keep the head-to-head table separate from the transfer count. If neither finalist is ranked on a ballot, say what the rule does with that ballot.

<a id="8-how-to-deploy-it"></a>

## 8. How to present the result

1. Show the Cam → Dee → Ava ballot. Cross off Dee before Cam and ask where the vote goes.
2. Change the last name to Eli, who is already out. Show the difference between 10–8 and 9–8.
3. Show the Ben ballot and point to the eight votes that include it. No transfer is needed to count a vote in the final.
4. Finish with the 27 complete rankings. Ask whether a method should also compare Center with each opponent.

## Where this fits in the overall teaching

[Short introduction](RCV_IRV_exhausted_ballots.md) · [Round-by-round reporting](RCV_IRV_reporting.md) · [Claims to check](rcv_irv_false_claims.md) · [Equal support in STAR](../../../01_STAR/01_Learn/reference/are_equal_score_votes_discounted.md) · [Source documents and slides](../../../07_Concepts/LINKS.md)

# file: exhausted_ballots_301.md
