# Favorite Betrayal and Later-No-Harm

**Level: 101 → 201 · for voters**

You like **Cato best**, **Bess second** and **Amir least**. You are holding a ballot. Two questions sound almost the same.

| Your question | What changes on the ballot? | What to watch |
|---|---|---|
| **Could adding my backup cost my favorite the election?** | Keep Cato first. Add Bess below. | Did Cato go from winning to losing? That would violate **Later-No-Harm**. |
| **Could I have to put Bess ahead of Cato to avoid Amir?** | Try every way of keeping Cato at the top. Then try moving Cato down. | Can you get a winner you like better **only** by giving up the top spot? That would violate the **Favorite Betrayal Criterion**. |

The word **later** means *farther down your ballot*. It has nothing to do with when you voted. **Betrayal** describes a difference between your private preference and your ballot. It says nothing about your character.

In the [Later-no-harm row of the comparison](../../method_comparisons/robin_star/compare.html#later-no-harm), one voter keeps C at 5 stars and raises B from 0 to 3. B overtakes A for the second runoff place and beats C 5–4. The voter kept C first throughout.

## One voter, three ballots

Nine people are choosing among Amir, Bess and Cato. In [RCV-IRV](../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md), or instant runoff voting, each ballot counts for the highest choice still in the race. The candidate with the fewest votes leaves. Count again until someone has a majority of active votes.

You are one of Cato’s supporters. The **other eight** ballots stay put. Four list Amir then Bess, two list Bess then Amir, and two list Cato then Bess. Try the three ways to cast your vote in order. Watch who leaves first.

<div id="cato-ballot"></div>

| Your ballot | First choices for Amir, Bess, Cato | Who leaves? | Where do those votes go? | Result for you |
|---|---|---|---|---|
| Cato only | 4, 2, 3 | Bess | Both to Amir | Amir wins 6–3. Your last choice. |
| Cato → Bess | 4, 2, 3 | Bess | Both to Amir | Amir wins 6–3. Still your last choice. |
| Bess → Cato | 4, 3, 2 | Cato | Both to Bess | Bess wins 5–4. Your second choice. |

**Compare the first two rows.** Adding Bess second changes nothing. Your vote stays with Cato through the final. Bess leaves before that backup could be used. Cato loses, but your ballot counted. An [exhausted ballot](https://masiarek.github.io/rcv-irv-library/exhaustion.html) has no valid choice left while counting continues.

**Compare the last two rows.** You still like Cato best. Switching the top two marks changes who is eliminated. You get Bess instead of Amir. That is an incentive to betray your favorite.

**Could another Cato-first ballot do just as well?** No. Every ballot with Cato first gives the same 4, 2, 3 count. Bess always leaves first. Both Bess ballots then go to Amir, who wins. Even listing all three names cannot change this. You really do have to move Cato down to get a better result here.

### Why a backup is safe under this counting rule

While Cato remains, a lower choice cannot take your vote away from Cato. The same candidates have the same totals and leave in the same order. Once Cato is out, Cato has already lost. This reasoning protects each earlier choice when you append a valid lower rank, assuming ties are settled independently of the added ranks. This is **Later-No-Harm**. It says nothing about what happens when you change first place.

## The same nine people use stars

Now take the seat of **one of the four Amir supporters**. You like Amir best and Bess second. In [STAR Voting](../../01_STAR/01_Learn/STAR_start_here.md), you give each candidate 0 to 5 stars. The two highest totals reach the runoff. Each voter then has one vote for the finalist they scored higher. Equal scores give neither finalist a vote.

Here is a possible set of scores. A [ranking alone cannot tell us the scores](../scores_and_ranks/ranking_does_not_determine_scores.md).

| Voters | Amir | Bess | Cato |
|---|---:|---:|---:|
| **You** | **5** | **0 or 3** | **0** |
| 3 others who prefer Amir | 5 | 0 | 0 |
| 2 who prefer Bess | 2 | 5 | 0 |
| 3 who prefer Cato | 0 | 1 | 5 |

**Predict the result.** Your five stars for Amir stay put. Can giving Bess just three stars cost Amir the win?

<div id="amir-ballot"></div>

1. **Give Bess zero.** Amir has 24 stars, Cato 15 and Bess 13. Amir faces Cato. The four Amir supporters and the two Bess supporters prefer Amir to Cato. **Amir wins 6–3.**
2. **Give Bess three.** Bess moves from 13 to 16, one ahead of Cato. Amir still leads with 24. Now Amir faces Bess. All three Cato supporters prefer Bess to Amir, as do Bess’s two supporters. **Bess wins 5–4.**

**Your runoff vote still goes to Amir.** The three stars changed *who faced Amir*. That is how a later choice can hurt an earlier one in STAR. You kept your favorite at the maximum throughout, so this change tests Later-No-Harm.

### Does that make Bess a worse winner?

From your point of view Amir was better. Five of the nine people prefer Bess to Amir. If all four Amir supporters give Bess three stars, Bess has 25 and also beats Cato 6–3 head-to-head. A candidate who beats each rival separately is called a [Condorcet winner](condorcet/README.md). A test about your ballot and a test about majority preference answer different questions.

## Can STAR also create an incentive to betray a favorite?

Yes. STAR lets you give two candidates five stars. It is important to test that option before concluding you had to lower your favorite. Try this separate flower election. You prefer **Aster**, then **Bluebell**, then **Clover**.

The other 56 voters give Aster 65 stars, Bluebell 64 and Clover 72. In a runoff, 18 prefer Clover to Aster, 14 prefer Aster and 24 score them equally.

<div id="aster-ballot"></div>

- **Keep Aster at five.** Aster reaches 70. Even at five, Bluebell reaches only 69. Clover has at least 72. Clover always faces Aster and wins, because your one vote can bring Aster only to 15 against 18. This covers **all 36** ways to choose Bluebell’s and Clover’s scores while giving Aster five.
- **Try Aster 3, Bluebell 5, Clover 0.** The totals are 68, 69 and 72. Bluebell takes Aster’s place and beats Clover 33–18, with 6 ballots showing equal support. You get your second choice.

The need to lower Aster is what makes this a Favorite Betrayal example. Simply finding a ballot that beats your first attempt would leave open the possibility that some other ballot keeping Aster at five works just as well.

## What each method guarantees

| Method | Can I always get my best available result while giving my favorite top support? | Is adding a lower choice always safe for earlier choices? |
|---|---|---|
| RCV-IRV | No. Cato’s voter can prefer the result of putting Bess first. | Yes, under the valid-ranking rule above. |
| STAR | No. See the flower election. | No. Adding three stars for Bess changes Amir’s opponent. |
| [Score voting](../../06_Other/Range/concepts/range_voting.md) | Yes. Giving your favorite more points can only move that favorite up in the totals. | No. A backup can overtake your favorite on total points. |

A method can fail both tests. So knowing the answer to one does not give you the answer to the other. On scores we use maximum stars for the first test and keep the earlier score fixed while adding a strictly lower score for the second. On rankings we use first place and appending a lower choice. Every comparison here avoids ties that would need a tiebreaker.

## Check your understanding

<details>
<summary>You keep your favorite first and add a backup. The favorite still loses. Did the backup hurt?</summary>
<p>A loss alone tells you very little. Count the same ballots without that backup. If the favorite already lost, the new mark did not turn a win into a loss.</p>
</details>

<details>
<summary>You give both your favorite and a compromise five stars. Is that betrayal?</summary>
<p>No under the maximum-support test. You gave your favorite the maximum. Equal scores do mean your ballot cannot distinguish these two candidates if they meet in the runoff.</p>
</details>

<details>
<summary>Your favorite loses and your second choice wins. Does that show either failure?</summary>
<p>No. You need a second count with a specific change. For Later-No-Harm, remove just the later mark. For Favorite Betrayal, compare the best outcome available with your favorite at the top with the best available without that restriction.</p>
</details>

## How often would this matter?

These examples settle what *can* happen. For a frequency, first choose a model for generating voters. Then decide whether to count voters or whole elections. A single voter who could benefit makes one election count, even if everyone else had no incentive.

- **Opportunity.** With the other ballots known, can any ballot help more than every ballot keeping the favorite at the top?
- **Risk to a favorite.** Among ballots where the earlier choice would win, how often does adding a specified lower choice cost that win?
- **Practical advice.** With only a poll, how often does a specific tactic help, hurt or leave the voter equally satisfied? How large are the changes?

[Wolk, Quinn and Ogren’s paper](../../01_STAR/01_Learn/reference/wolk_quinn_ogren_2023.md#favorite-betrayal-and-later-no-harm) argues for measuring incentives. The [Election Search strategy experiment](https://masiarek.github.io/election-search/strategy.html) asks a broader question about changing one ballot. It allows changes that keep the favorite on top.

## Ballots and full counts

These are synthetic elections. The first two are the endpoints of [Exercise 10](../../01_STAR/05_Practice/ex10_later_no_harm.md). The one-voter experiments change a single ballot from the relevant starting count.

- Amir supporters give Bess zero. [BetterVoting · BV2195](https://bettervoting.com/g6q42v/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2195_g6q42v_tabulated.txt)
- All four give Bess three. [BetterVoting · BV2196](https://bettervoting.com/yyhj9x/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2196_yyhj9x_tabulated.txt) · [RCV-IRV rounds](../../01_STAR/05_Practice/cases/cases_tabulated/ex10_generous_RCV-IRV_tabulated.txt)
- One Amir voter adds Bess, then one Cato voter tries two different rankings in separate races. Compare the middle ranking, Cato → Bess, with race 2 of BV2196. [BetterVoting · BV2338](https://bettervoting.com/vch6mr/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2338_vch6mr_tabulated.txt)
- One Aster voter changes five stars to three. [BetterVoting · BV2339](https://bettervoting.com/6q238g/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2339_6q238g_tabulated.txt)

The [original flower pair](../../01_STAR/03_Criteria/favorite_betrayal/README.md) changes nine ballots together. [Another ranked example](../../method_comparisons/favorite_betrayal_irv/README.md) changes two. The individual tests above isolate what one person can do.

<link rel="stylesheet" href="ballot_changes.css">
<script defer src="ballot_changes.js"></script>
