# Exhausted (Inactive) Ballots in RCV-IRV

In [RCV-IRV](RCV-IRV-confusing-name.md), or instant runoff voting, your ballot counts for the highest valid choice still in the race. When that candidate leaves, look farther down the ballot for the next continuing choice. If counting continues and the ballot has no usable choice left, it is **exhausted** for that contest. Earlier votes stay in the earlier tallies.

**If you ranked everyone correctly, your ballot stays active.** If you filled every space on a limited ballot, you might still have omitted both finalists.

[See the diagram and four ballot histories](exhausted_ballots_301.md#2-what-exhausted-actually-conflates-the-taxonomy) · [Follow the count, round by round](RCV_IRV_reporting.md) · [Try the three-rank examples](https://masiarek.github.io/rcv-irv-library/exhaustion.html#red)

## Did the ballot stop counting? { #two-distinct-failures-often-lumped-together }

- **Exhausted.** You rank Cam, Dee and Eli. All three leave before the final. Neither remaining candidate can receive your vote. If Ava had been your third choice and remained in the race, your vote could have skipped Dee and reached Ava.
- **Active with an unused ranking.** You rank Ben over Cam over Ava. Ben loses the final to Ava. Your vote counts for Ben. Cam never receives it. A question worth asking is whether the method should have compared Cam with Ava directly.

### The second case, worked

Consider this 27-voter [center-squeeze](RCV_IRV_center_squeeze.md) profile — every voter ranked all three candidates, so **not one ballot exhausts**:

<!-- ballots:center_squeeze_irv -->
Each row is one voter's ranking, most-preferred first (`N:` prefix = N identical ballots).

```text
12:Left>Center>Right
9:Right>Center>Left
6:Center>Left>Right
```
<!-- /ballots -->

Center has the fewest first choices. All six Center ballots transfer to Left, who wins 18–9. The nine Right voters all count for Right in the final. Together with the twelve Left voters, they give Center **21 second places** that never become active votes. Center beats Left 15–12 and Right 18–9 in direct comparisons. This illustrates center squeeze with **zero** exhausted ballots.

Run it: [`center_squeeze_irv.md`](../../../method_comparisons/center_squeeze/cases/cases_pages/center_squeeze_irv.md) (Left wins) beside [`center_squeeze_star.md`](../../../method_comparisons/center_squeeze/cases/cases_pages/center_squeeze_star.md) (same 27 voters, STAR elects Center).

## How exhaustion happens

- A voter may stop after one choice or several. If even one survives to the final, that ballot can still count.
- A [ranking limit](forced_vs_voluntary_exhaustion.md) can leave a voter without space for a backup. A limit matters only when it prevents the voter from expressing a choice they would otherwise make.
- [Local rules for overvotes and skips](https://masiarek.github.io/rcv-irv-library/rules.html) determine whether a later mark is usable. Keep separate categories where the official report does.

[View the ballot diagram](inactive_ballot_taxonomy.svg)

## Why it matters

The final percentage uses the **active votes in that round**. In a 9–8 final with one exhausted ballot, the winner has 9 of 17 active votes and 9 of 18 starting votes. Adding one vote for the runner-up produces a tie. Even if there are more exhausted ballots than the margin, a reversal depends on who those voters would have backed and which candidates survive.

### How common is it? (real elections)

[Burnett and Kogan’s study of four local elections, Table 3](https://bpb-us-w2.wpmucdn.com/u.osu.edu/dist/e/1083/files/2014/12/ElectoralStudies-2fupfhd.pdf#page=7) reports exhaustion from 9.6% to 27.1% in those contests. Different ranking limits and candidates can give different rates. [Reconcile the official 2022 Alaska totals](exhausted_ballots_301.md#4-the-manufactured-majority-majority-of-remaining-ballots).

[See an intentionally extreme two-rank example](../../../method_comparisons/paradoxes_and_whoops/bv2183_dfw8rj_forced_exhaustion_ceiling.md). Of 50 ballots, 21 run out and 29 remain. Ada wins 15–14. [BetterVoting · BV2183](https://bettervoting.com/dfw8rj/results) · [Full tabulation](../../../method_comparisons/paradoxes_and_whoops/cases/cases_tabulated/bv2183_dfw8rj_forced_exhaustion_ceiling_tabulated.txt)

## A claim to state precisely

“If my first choice is eliminated, my vote goes to my **highest valid choice still in the race**, if I have one and counting continues.” The next candidate in the count can be your third or fourth choice.

## Why count only the highest continuing choice? { #for-balance-the-proponents-view-fairly-stated }

One reason to favor this rule is that a backup cannot take support away from a favorite who is still running. One reason to question it is that a candidate preferred to every rival can lose before that support becomes relevant. A [pairwise count](../../../05_Ranked_Robin/01_Learn/ranked_robin.md) asks those direct questions. [STAR](../../../01_STAR/01_Learn/STAR_start_here.md) chooses two finalists by total stars and counts equal scores for them as equal support in the runoff.

## Related concept pages

- [Is IRV "just plurality"?](RCV_IRV_and_plurality.md) — round-by-round elimination is what creates exhaustion
- [Strict vs. weak ranks](../../../07_Concepts/scores_and_ranks/strict_vs_weak_ranks.md) — ranking limits and forbidden equal ranks feed exhaustion
- [Center squeeze](RCV_IRV_center_squeeze.md) — the related way IRV discards a broadly-liked candidate
- [Monotonicity](RCV_IRV_non_monotonicity.md) — why "your lower choices can't hurt you" isn't an absolute guarantee
- [Tabulation, step by step](../../../07_Concepts/topics/tabulation_star_vs_irv.md)

## Learn more — in this library

- [Exhausted Ballots — main](https://docs.google.com/document/d/1ASC5BS10rCfAYZWGeCyS7dKdKc4p5wwI6DHs4F7ScGc/edit)
- [Exhausted Ballots (slide deck) — RCV-IRV exhaustion vs. STAR "no-preference"](https://docs.google.com/presentation/d/1ipof9WSSy0GenVKWfKLu_jlYwUIT0TU0WVSAap0VZ5Q/edit)
- [Commentary — exhausted ballots (Electowiki, with proponent/critic framing)](https://docs.google.com/document/d/1-iim_UdVhbZpuIGzo4idBr3glCW6pRGB_AUWu5-mdUs/edit)
- [Exhausted Ballot — definitions](https://docs.google.com/document/d/1cZa8RdDeTZF25tfQ3zvLN8QQGhctNUAM-Hnr82ePxWg/edit)
- [Ballot truncation — prevalence and consequences (Kilgour, Grégoire & Foley, 2019)](https://docs.google.com/document/d/1NLudb3YSlupSFvGT12NHHLrq0y8vmlK-AwAJ_gM2poU/edit)
- [Involuntary ballot truncation](https://docs.google.com/document/d/1umfB-BgeIRjzbCZ_H212FiUIbpv1_iIv3NnC1SE-7Y4/edit)

## Learn more — external

- [STAR Voting — Wasted Votes](https://www.starvoting.org/wasted_votes)
