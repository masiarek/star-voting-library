# Favorite Betrayal — Does *Only* RCV-IRV Avoid It?

**[Start with the interactive nine-voter lesson](../../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md)** · [Read the paper discussion](../reference/wolk_quinn_ogren_2023.md#favorite-betrayal-and-later-no-harm)

<a id="voting-301-advanced-the-deep-dive-behind-the-you-never-have-to-betray-your-favorite-slide"></a>
<a id="1-the-context-what-was-actually-challenged"></a>

## Can I safely rank my favorite first?

Imagine you prefer Cato to Bess and Bess to Amir. Someone says, “You can safely add Bess second.” That tells you what happens when you **add Bess below Cato**. You might still wonder whether you would be better off **putting Bess ahead of Cato**.

Under [RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md), a backup waits its turn. It cannot take your vote away from a higher choice. Yet the backup might be eliminated before your ballot can reach it. If putting the backup first could prevent an outcome you like less, you have a different strategic question to ask.

<a id="2-two-promises-that-sound-identical-but-arent"></a>

## How to test the two guarantees

<a id="promise-a-favorite-betrayal-criterion-fbc"></a>

### Favorite Betrayal Criterion

Hold everyone else’s ballots fixed. Write down the voter’s true preferences separately. Compare two searches.

1. What is the best winner the voter can get **while keeping the favorite at the top**? For a strict ranking, try every legal ranking with that person first. For STAR, try all ballots giving the favorite five stars, including five stars for a second person.
2. What is the best winner the voter can get with **any legal ballot**?

If the second search gives a strictly better result, the voter has an incentive to betray the favorite. The criterion fails for the method. A profitable change from one sincere ballot is insufficient by itself. Another top-preserving ballot might work just as well.

<a id="promise-b-later-no-harm-lnh"></a>

### Later-No-Harm

Start with a ballot whose earlier choice wins. Add a preference below the listed choices, leaving those earlier marks alone. Does an earlier winner lose? A single such case violates the guarantee. For the score version used here, a voter gives a previously unsupported candidate a positive score strictly below the earlier score. State that convention when comparing ranked and scored methods.

<a id="the-crucial-difference"></a>
<a id="3-why-everyone-conflates-them"></a>

### Try to predict the elimination

| Your ballot | Amir | Bess | Cato | First out | Final result |
| --- | ---: | ---: | ---: | --- | --- |
| Cato | 4 | 2 | 3 | Bess | Amir 6–3 |
| Cato then Bess | 4 | 2 | 3 | Bess | Amir 6–3 |
| Bess then Cato | 4 | 3 | 2 | Cato | Bess 5–4 |

In every Cato-first version, Bess leaves immediately. Both Bess ballots go to Amir. Your lower rankings can never affect the result while Cato stays in. Putting Bess first instead keeps Bess in the race, and two Cato ballots transfer to Bess. This establishes why you **need** to move Cato down to get a better winner in this example.

<a id="4-worked-example-rcv-irv-fails-favorite-betrayal-alaska-2022"></a>

## What about real elections?

[Alaska in 2022](../../../method_comparisons/alaska_2022/README.md) illustrates why the elimination order matters. In the special House election, Begich was eliminated before the final contest between Peltola and Palin. Try the counterfactual of moving enough Palin supporters who preferred Begich to Peltola to Begich first. The identity of the first eliminated candidate can change.

A change by a group raises a coordination question. It cannot establish that any **one** voter could reverse the result. Nor can a public ballot tell us how that voter would have voted under another rule. [Burlington in 2009](../../../method_comparisons/burlington_2009/README.md) offers another way to study elimination and head-to-head preferences.

<a id="5-but-you-admit-star-fails-fbc-too-yes-and-heres-the-honest-difference"></a>

## Can STAR also reward moving a favorite down?

Yes. STAR lets two candidates share five stars. That option must be included in the comparison. [Change one flower ballot](../../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md#can-star-also-create-an-incentive-to-betray-a-favorite).

One voter prefers Aster to Bluebell to Clover. The other 56 voters give the three flowers 65, 64 and 72 stars. With Aster at five, Aster has 70. Bluebell can reach only 69. Clover already has 72. The only possible runoff is Clover against Aster. Clover already leads that contest 18–14, so one voter cannot reverse it.

All 36 choices for the other two scores lead to Clover. Giving Aster three, Bluebell five and Clover zero puts Bluebell into the runoff. Bluebell wins 33–18 with six equal scores. The voter gets a preferable winner, and every five-star ballot for Aster has been ruled out.

<a id="6-the-theorem-that-ends-the-argument-you-cant-have-both"></a>

## Can the two guarantees coexist?

[Wolk, Quinn and Ogren](../reference/wolk_quinn_ogren_2023.md#favorite-betrayal-and-later-no-harm) discuss the difficulty of satisfying both. An observation about methods proposed to date cannot establish a universal impossibility result. Any such theorem needs explicit assumptions about the ballot domain, sincerity, ties and the rules under consideration.

| Rule and assumptions | Later-No-Harm | Favorite Betrayal |
| --- | --- | --- |
| RCV-IRV with valid strict rankings and tie decisions independent of unused ranks | Yes. The backup waits. | Can fail when the compromise leaves first. |
| Score, using total stars with a fixed tie order | Can fail. Extra stars can lift the backup above the leader. | Raising the favorite to five can only keep the winner or elect the favorite. |
| STAR, with the score convention above | Can fail when the runoff opponent changes. | Can fail when lowering a favorite changes the finalists. |

<a id="7-the-debate-an-rcv-advocate-vs-a-star-advocate"></a>

## What does a simulation count?

The [earlier simulation](../../../06_Other/simulations/fbc_simulation.py) starts from a sincere ballot and searches deviations placing someone above the favorite. That is a useful screening question. For the stricter **necessity** test, also find the best ballot with the favorite at the top.

A tally of all winner-changing deviations gives more weight to elections with many such deviations. A voter choosing one tactic using a noisy poll faces a different problem. For that question, specify the information available and the choice rule **before** counting outcomes. Include unchanged winners and unresolved ties separately. [See the simulation notes](../../../06_Other/simulations/README.md).

<a id="8-how-to-deploy-it"></a>

## Explain it in one minute

Ask someone to compare rows one and two of the table. The backup cannot cost Cato the win. Now compare rows two and three. Moving the backup **ahead** can save Bess from elimination. Finally, give one Amir voter the chance to put three stars beside Bess in [Exercise 10](../../05_Practice/ex10_later_no_harm.md). The support for Amir is unchanged, but the runoff opponent changes.

<a id="9-a-mental-model-to-hold-onto"></a>

## Two questions to remember

- **Can a lower mark hurt an earlier choice?** That is Later-No-Harm.
- **Must I put someone above my favorite to do better?** That is Favorite Betrayal.

## Cross-references

- [The original coordinated change by nine voters](../../03_Criteria/favorite_betrayal/README.md)
- [The slide and its context](../../../07_Concepts/topics/Why_STAR_Voting.md) · [Source notes](../../../07_Concepts/LINKS.md)
- [Equal scores in the runoff](../reference/are_equal_score_votes_discounted.md) · [Residual vote splitting](residual_vote_splitting.md)
