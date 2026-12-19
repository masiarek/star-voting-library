# RCV-IRV Fails the Equal Vote (Equality) Criterion

**Two voters can rank every candidate in opposite order and still change the winner together.** The reason is visible in the first round. The two candidates at the ends each gain one vote. The candidate in the middle gains none.

[Back to the RCV-IRV review](RCV_IRV_review.md#can-two-opposite-ballots-cancel) · [Try opposite scores in STAR Voting](../../../01_STAR/03_Criteria/equal_and_opposite/README.md)

## The test it fails

The [Equal Vote Coalition](https://www.equalvote.org/equalvote), a STAR Voting advocacy group, proposes a **Test of Balance**. For each possible ballot, is there one other ballot that will cancel its effect when both are added to any election? Keep the candidates, counting rules and any tie order fixed. More people have voted, but the winner should stay the same.

## Why RCV-IRV fails — one active ranking at a time

Instant runoff counts each ballot for its highest-ranked remaining candidate. A second choice helps a candidate only if that candidate survives long enough to receive the transfer.

### A worked scenario

Take a ballot ranking Ada first, Bruno second and Cyrus third. Its reverse puts Cyrus first, Bruno second and Ada third. The voters disagree about every pair. Yet both put Bruno behind someone else. In a close first round, both can help eliminate him.

If adding one pair always left the winner unchanged, adding three pairs in succession would also leave the winner unchanged. The following example shows why that guarantee fails.

### The same failure, counted — balanced ballots flip the winner

These are the nine starting ballots. The number on the left tells how many voters chose each order.

```
4: Bruno > Ada  > Cyrus
3: Ada   > Bruno > Cyrus
2: Cyrus > Bruno > Ada
```

**Before.** Cyrus has the fewest first choices. His two ballots transfer to Bruno, who beats Ada **6–3**. Bruno also beats Cyrus 7–2 head-to-head.

**Add three pairs.** Three new voters rank Ada above Bruno above Cyrus. Three more reverse that order.

| Instant runoff | Nine ballots | Fifteen ballots |
|---|---|---|
| First choices | Bruno 4, Ada 3, Cyrus 2 | Ada 6, Cyrus 5, Bruno 4 |
| Eliminated | Cyrus | Bruno |
| Final | **Bruno** 6–3 over Ada | **Ada** 10–5 over Cyrus |

Under [Ranked Robin](../../../05_Ranked_Robin/01_Learn/ranked_robin.md), every pair adds one vote to each side of every matchup. Bruno’s totals change to 9–6 against Ada and 10–5 against Cyrus. His leads stay at three and five votes. He wins both times. [Compare both elections](../equal_vote_balance/README.md).

<details markdown="1">
<summary>Could a different ballot cancel the original in every election?</summary>

To offset **every** head-to-head preference, the other ballot has to put Cyrus above Bruno and Bruno above Ada. Listing Cyrus then Bruno and leaving Ada blank has the same effect here. Any other set of preferences leaves at least one matchup with a net gain of one or two votes for one side.

Imagine that matchup starts 20–19 against the side that gains, with all 39 voters placing the third candidate last. Add two copies of the proposed pair. The third candidate can have at most four first choices and cannot reach the final. The side that trailed by one gains at least two votes in the margin and wins. Even if someone wins outright in the first round, that majority also wins the matchup.

So every other proposed opposite fails for some two-finalist contest. The nine-voter example shows why reversing all the preferences fails too, even if Ada is left blank on the Cyrus-first ballots. Cyrus stays in the race and those ballots never transfer.

</details>

## Vote-splitting and exhaustion, precisely

The switch above comes entirely from [center squeeze](RCV_IRV_center_squeeze.md). All 15 voters rank everyone, so no ballot runs out of choices. [Ballot exhaustion](RCV_IRV_exhausted_ballots.md) is a separate issue.

## The other side, fairly stated

Every active ballot contributes one vote per round. When a choice drops out, the ballot can move to a backup. That is an important improvement over a choose-one ballot for voters who want to support a less popular favorite. [The case for instant runoff](why_rcv_irv.md) explains the benefits.

## Is this a fair criticism? (the honest version)

The example shows a specific failure of cancellation. It does not show that some voters got extra ballots or that election officials counted anyone’s ballot incorrectly. Whether cancellation matters more than other goals, such as the freedom to add a backup without hurting a favorite, is a value judgment.

## Keep the scope precise

With two candidates, opposite votes cancel in the head-to-head count. With three or more, the elimination order matters. Ranked Robin handles the same complete rankings differently. STAR uses scores, so an opposite ballot replaces each score with five minus that score. This preserves score differences and runoff margins. A [five-star tiebreak](../../../01_STAR/03_Criteria/equal_and_opposite/README.md#what-if-a-tiebreak-is-needed) can still change.

## Sources

- The Equal Vote Coalition explains [its Test of Balance](https://www.equalvote.org/equalvote).
- The community-edited voting methods wiki [defines the Equal Vote Criterion](https://electowiki.org/wiki/Equal_Vote_Criterion)
- FairVote, an advocate for instant runoff, explains [its view of one person, one vote](https://fairvote.org/how_ranked_choice_voting_survives_the_one_person_one_vote_challenge/)
- The Library explores [equally weighted votes in STAR Voting](../../../01_STAR/01_Learn/properties_and_limits/equally_weighted_vote.md)
