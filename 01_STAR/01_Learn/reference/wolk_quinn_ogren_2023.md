# The foundational STAR paper — Wolk, Quinn & Ogren (2023), claim-checked

[Read the open-access article](https://link.springer.com/article/10.1007/s10602-022-09389-3) · [Try the two ballot questions](../../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md) · [Local PDF](wolk_quinn_ogren_2023_star_vse.pdf)

Sara Wolk, Jameson Quinn and Marcus Ogren, *STAR Voting, equality of voice, and voter satisfaction: considerations for voting method reform*. **Constitutional Political Economy** 34, 310–334 (2023). Published March 20, 2023. [DOI 10.1007/s10602-022-09389-3](https://doi.org/10.1007/s10602-022-09389-3).

**What did Springer correct?** The [December 2023 notice](https://link.springer.com/article/10.1007/s10602-023-09426-9) records the authors’ decision to make the paper open access under CC BY 4.0. Check individual credit lines for exceptions. The notice reports no changes to the simulations, tables or conclusions. Cite the article for the findings and the notice for the licensing history.

## Why this paper matters to the library

A reader can ask whether a voting rule **ever** gives someone a reason to hide a preference. They can also ask **how often** that might happen, and how much the voter would gain or lose. A worked election can settle the first question. The second depends on which voters, candidates and tactics we model.

## What the paper actually claims

The authors advocate [STAR Voting](https://www.starvoting.org/). Voters score each candidate from zero to five stars. The two highest totals advance. Each ballot counts for the finalist it scores higher. Equal scores give neither finalist a vote in that runoff.

The authors compare voting rules under simulated conditions. Two measures answer different questions.

- [Voter Satisfaction Efficiency, section 5](https://link.springer.com/article/10.1007/s10602-022-09389-3#Sec8) asks how much of the **average improvement over a random winner** the rule achieves, relative to selecting the highest total voter utility. Utility means how much a simulated voter values the outcome. For example, with random, actual and best averages of 40, 70 and 80, the fraction is (70 − 40) / (80 − 40) = 75%. That says nothing by itself about the fraction of elections where two methods agree.
- [Pivotal Voter Strategic Incentive, section 6](https://link.springer.com/article/10.1007/s10602-022-09389-3#Sec9) measures the average benefit of a particular tactic. The researchers change ballots within a group and look for the voter whose change first moves the result. The scale uses the improvement from an average candidate to that voter’s favorite. No change contributes zero. A negative average means the losses outweighed the gains. The number alone cannot tell us how many tries went badly. [More on PVSI](../../../07_Concepts/topics/pvsi_strategic_incentive.md).

## Favorite Betrayal and Later-No-Harm

[Section 3](https://link.springer.com/article/10.1007/s10602-022-09389-3#Sec3) compares two promises. Suppose you love Cato, could live with Bess and want to avoid Amir. Start with a ballot that says just Cato.

| Change you try | Question | What would count as evidence? |
| --- | --- | --- |
| Add Bess **below** Cato | [Later-No-Harm](https://link.springer.com/article/10.1007/s10602-022-09389-3#Fn6) | Cato was winning and now loses. In a longer ranking, check each earlier choice. |
| Put Bess **above** Cato | [Favorite Betrayal](https://link.springer.com/article/10.1007/s10602-022-09389-3#Fn5) | You obtain a winner you prefer to every winner you could get while keeping Cato on top, including any permitted equal top. |

[Change one ballot and follow the count](../../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md). In the ranked example, listing Bess second is safe. Bess leaves before that backup can help. Putting Bess first changes who leaves and prevents Amir from winning. In the score example, take the seat of an Amir voter. Amir keeps all 24 stars. Three new stars for Bess give Amir a different opponent, and he loses.

The authors favor measuring both incentives. Their observation about the deterministic proposals known to them for three or more candidates is narrower than a proof covering every possible rule. STAR itself can fail **both** tests. The safeguards are logically different. Testing one does not settle the other.

**What else is being claimed?**

- In [RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md), lower choices wait until higher ones are out. A ballot supporting the losing finalist still counts in the final round. [Exhaustion](../../../06_Other/RCV_IRV/concepts/exhausted_ballots_301.md) means the ballot has no usable remaining choice under the counting rules.
- A spoiler test changes the **field of candidates**. Remove a losing candidate, keep the remaining preferences fixed and recount. A Later-No-Harm test changes a **ballot** in the same field. The paper’s discussion of Dempsey raises a separate question about those tests and their assumptions.
- A [center squeeze](../../../06_Other/RCV_IRV/concepts/RCV_IRV_center_squeeze.md) can eliminate a broadly preferred candidate short on first choices. A Yee diagram maps winners as a simulated electorate moves. Its shapes depend on candidate locations, voter distribution and ballot rules. Claims about polarization, voter trust or party competition also need evidence about real people and institutions.

## The kernel — what's solid (concede it)

The article describes its model, tactics and sensitivity checks. It provides a useful starting point for a replication. To make the comparison concrete, first reproduce a reported result with those assumptions. Then vary one assumption at a time and record which conclusions change.

## Test it — the runnable companions here

| The paper's claim | Run it in this library |
|---|---|
| A clustered spatial electorate — cycles at a realistic rate, neither impartial culture's flood nor a line's zero | [Election Search · Voter models](https://masiarek.github.io/election-search/models.html) — a two-issue version of the paper's model, with measured cycle rates |
| STAR reads strength *and* order — three "winners" can differ | [Three notions of winner](../properties_and_limits/STAR_three_winner_notions.md) |
| IRV's center-squeeze spoiler, on real ballots | [Center squeeze](../../../06_Other/RCV_IRV/concepts/RCV_IRV_center_squeeze.md) · [Alaska 2022](../../../method_comparisons/alaska_2022/README.md) · [Burlington 2009](../../../method_comparisons/burlington_2009/README.md) |
| The FB/LNH tradeoff — and that STAR is *not* FB-proof | [Favorite betrayal](../properties_and_limits/favorite_betrayal_voting_301.md) · [FBC simulation](../../../06_Other/simulations/README.md) |
| STAR ≈ Smith/Minimax at the top → so where do they *disagree*? | [Ranked Robin](../../../05_Ranked_Robin/01_Learn/README.md) · [30 STAR≠RR divergence samples](../../../05_Ranked_Robin/02_Examples/star_vs_rr_divergence/README.md) |
| VSE/PVSI are model-dependent | [Election simulation models](../../../07_Concepts/topics/election_simulation_models.md) · [the simulations](../../../06_Other/simulations/README.md) |

## Read it critically — overreach, and the lean

The authors set out to make the case for STAR. Read the [claim-check guide](../../../method_comparisons/fairvote_star_whitepaper/README.md) alongside their results. Compare the outcomes for STAR and Smith/Minimax in the figures. A strong showing in voter satisfaction does not imply the same ordering on every strategy or guarantee.

**Check the denominator.** A percentage of average gain, a ratio of beneficial to harmful switches, and the share of elections with a possible manipulation can be very different. Label each measure with its population and the ballot changes tested.

## The honest bottom line

The paper supports a case for STAR under the conditions studied. It does not estimate how often STAR and RCV-IRV disagree in a particular city. [Explore a separate disagreement study](https://masiarek.github.io/election-search/candidate-count.html#chart) and check how many trials had a winner under both methods.
