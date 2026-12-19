# Three Notions of "Winner" — Condorcet, Score, and Runoff

**Level: 201 · deep dive**

Five voters give Ann a majority of first choices, Carl the most stars and Bob the win under STAR Voting. **Nobody puts Bob first.** How can all three results come from the same ballots?

## The three notions

- A [**Condorcet winner**](../../../07_Concepts/GLOSSARY.md#properties-criteria) beats every rival head-to-head. For each pair, count how many voters prefer each candidate. The candidate with more votes wins that matchup.
- The **Score winner** has the most stars when all the ballots are added up.
- The **STAR winner** wins a comparison between the two highest scorers. STAR stands for **Score Then Automatic Runoff**. The [Scoring Round](../the_count/STAR_Scoring_Round.md) selects the finalists. In the [Automatic Runoff](../the_count/STAR_Automatic_Runoff.md), each ballot gives one vote to the finalist it scores higher. Equal scores give neither finalist a vote.

## One election, three winners

Five voters score each candidate from 0 to 5 stars. The first three voters give Ann 5 stars each. The other two give her 0. Read each row in that same order.

| Name | Stars from both groups | Total |
| --- | --- | ---: |
| Ann | 3 × 5 + 2 × 0 | **15** |
| Bob | 3 × 4 + 2 × 3 | **18** |
| Carl | 3 × 3 + 2 × 5 | **19** |

**Ann is the Condorcet winner.** Voters 1–3 prefer Ann to Carl and also prefer Ann to Bob. Voters 4–5 prefer either rival to Ann. She wins both matchups **3–2**.

**Carl wins on total stars.** How does he finish four stars ahead of Ann when more people prefer her? Each of Ann’s three supporters gives her a two-star advantage over Carl, for a total advantage of six. Carl’s two supporters each give him a five-star advantage over Ann, for a total of ten. That leaves Carl ahead by **10 − 6 = 4 stars**.

**Bob wins under STAR.** Carl and Bob advance with 19 and 18 stars. The three Ann voters each give Bob 4 stars and Carl 3. The other two prefer Carl. Bob wins **3–2** even though all five voters put him second.

[Check the five marked ballots and the full count](../../02_Examples/cases/cases_pages/three_winners_cw_score_runoff.md) or [download the election data](../../02_Examples/cases/three_winners_cw_score_runoff.yaml).

## Can a Condorcet winner have zero first choices?

**Yes.** Imagine three voters choosing among four candidates. Each voter has a different favorite. All three put the fourth candidate second. Who would win if that shared second choice faced each favorite in turn?

| Rival | Voters who prefer the shared second choice | Result |
| --- | --- | --- |
| Voter 1’s favorite | 2 and 3 | Win 2–1 |
| Voter 2’s favorite | 1 and 3 | Win 2–1 |
| Voter 3’s favorite | 1 and 2 | Win 2–1 |

**The majority changes with the opponent.** Each voter backs their own favorite once and the shared second choice twice. The shared candidate wins all three matchups with **zero first choices**.

Why four candidates? With just three candidates, if everyone ranks the same candidate second, the other two split all the first choices. At least one would have half or more, so the shared second choice could at best tie that rival. In the five-voter example above, Bob beats Carl but loses to Ann.

## What does a head-to-head count leave out?

Compare two ways to express “I prefer Ann to Bob.” Giving Ann 5 stars and Bob 4 gives Ann **one vote** against Bob. Giving Ann 5 stars and Bob 0 also gives her **one vote**. The scoring round records a one-star advantage in the first case and a five-star advantage in the second.

The **Condorcet criterion** says to elect the candidate who wins every matchup whenever one exists. Counting each preference once gives both voters equal weight in that comparison. The tradeoff is that a narrow preference and a strong one count alike. Even a landslide in one matchup tells us **how many** voters agreed, while leaving open **how strongly** each felt.

Stars let voters express the size of a gap on the ballot. People can use the scale differently, so a five-star gap needn’t mean someone cares five times as much as a voter who marked a one-star gap. See [Preference vs. Support](../../../07_Concepts/scores_and_ranks/preference_vs_support.md) and [two STAR counts with exactly the same rankings](../../../method_comparisons/preference_vs_support/README.md).

## Why isn't this a bug?

[Ranked Robin](../../../05_Ranked_Robin/01_Learn/README.md) compares every pair and elects Ann here. STAR uses total stars to select finalists, then counts one preference per ballot that distinguishes them. Ann finishes third in stars, so she never faces Bob in the automatic runoff.

**If a Condorcet winner reaches STAR’s runoff, that candidate wins.** By definition, they beat whoever the other finalist is. The two methods can part ways when the Condorcet winner misses the top two in stars. When no one wins every matchup, the Condorcet criterion alone leaves the choice open.

## The takeaway for a debate

Ask **“Preferred to whom?”** Three voters prefer Bob to Carl. Those same three prefer Ann to Bob. Both majorities are real. The choice of which matchup decides the election changes the winner.

For more worked counts, see [Runoff Reversal](../../02_Examples/runoff_overturns_leader/README.md), [STAR and Ranked Robin examples](../../../05_Ranked_Robin/02_Examples/star_vs_rr_divergence/README.md) and [criteria STAR can fail](star_criteria_failures.md). The [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/voting-methods/#ElecCondWinn) discusses the case for electing a Condorcet winner and the objections.
