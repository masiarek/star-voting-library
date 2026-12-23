# What can be proved

Simulations show what happened in the elections we drew. A proof covers every election that meets its conditions. These three results explain patterns in the [main study](README.md) and the [robustness checks](robustness.md). The arguments are short and we do not claim they are new.

**Setup.** Every voter has a preference value for each candidate, with no two values equal. A voter’s ranking lists candidates from the highest value to the lowest. A voter’s stars never contradict the ranking. A candidate with more stars is always ranked higher. Candidates with equal stars can come in either order. The *original* ranking uses the preference values. A *shuffled* ranking keeps the stars and orders each group of equal scores uniformly at random, separately for each voter.

## 1. Only close finals can split the methods

**Proposition 1.** Suppose the same two candidates are the STAR finalists and the last two in the RCV-IRV count. Let *T* be the number of voters who gave both the same stars. If the winning margin in the last RCV-IRV round is greater than *T*, STAR elects the same person.

**Proof.** Call the finalists A and B. Each voter who scored them differently supports the same one in both finals. The other *T* voters are missing from the STAR runoff. In RCV-IRV each adds one vote to A or to B, so together they move the margin by at most *T*. A margin above *T* therefore keeps its sign when we remove them. ∎

**Two consequences.** With two candidates, an odd number of voters and no equal scores, *T* is 0 and the methods must agree. With more candidates, a disagreement needs a different pair of finalists or a final decided by no more than *T* votes. If RCV-IRV stops early because someone has a majority, keep eliminating until two remain before using the result.

## 2. When shuffling cannot change the average

**Proposition 2.** Suppose voters’ preferences are independent of one another. Suppose each voter’s preference values are *exchangeable*, which means that relabeling the candidates leaves their joint distribution the same. Let the scoring rule treat all candidates alike. Then, given everyone’s stars, the original rankings have the same distribution as the shuffled rankings.

**Proof.** Take one voter with stars *s*. Let π be any reordering that only swaps candidates with equal stars. Apply π to the preference values. By exchangeability the new list is as likely as the old one. The scoring rule treats candidates alike, so the new list earns the stars π(*s*), and that is *s* again. Every order that fits *s* can be turned into any other by such a π, so given *s* they are all equally likely. That is how a shuffle is drawn. Voters are independent, so the same holds for all ballots together. ∎

Voters may differ from one another. The scale may be fixed or stretched to each voter’s own range. The independent model in the study meets the conditions. The two group models and the line model do not. There, voters share the candidates’ positions, which link one voter’s order to another’s.

**The average agreement stays the same.** Take any method that reads only the stars and any method that reads rankings. They agree equally often, on average, with original and with shuffled rankings. Individual winners can still change. Across all 103 settings of the independent model in our [table](data/robustness.csv), shuffling changed the disagreement rate by −0.10 percentage points on average.

**The rate of changed winners has a formula.** Fix the stars and let *p* be a candidate’s chance of winning RCV-IRV after a shuffle. The original winner and a shuffled winner differ with the same probability as two shuffled winners, which is 1 − Σ *p*². The sum runs over the candidates.

**Reading only the stars has a ceiling.** Anyone who must name the RCV-IRV winner from the stars alone does best by naming the candidate with the largest *p*. In the independent model with seven candidates, 101 voters and 0–5 stars, that guess is right about 62–65% of the time. STAR matches RCV-IRV 57.5% of the time. They differ in 42.5% of all elections, and even the best rule that reads only the stars would differ in about 35–38%. The range reflects 32 shuffles per election. The low end comes from guessing with 16 shuffles and testing on the other 16.

**Where the conditions fail, the average can move.** In the tighter groups with 101 voters and 4 to 10 candidates, shuffling lowered disagreement by 2.9 to 4.3 points at every field size.

## 3. More voters remove the guesswork when support differs

**Proposition 3.** Fix the number of candidates and let voters be independent draws from one population. Count RCV-IRV on the population itself, dividing each group of equal scores evenly among its possible orders. Suppose no elimination in that count has a tie for last place, and the final has no tie. Then the probability that two shuffles of the same stars elect different candidates goes to 0 as the number of voters grows.

**Proof.** There are finitely many sets of remaining candidates. For each set, the law of large numbers takes every candidate’s share of first choices to its population share. The population count compares finitely many shares, all with strict inequalities. With enough voters, the sample count gets every one of those comparisons right with probability as close to 1 as we like. Then both shuffles eliminate in the same order and elect the same person. Stopping early at a majority does not change the winner. ∎

In the group and line models, fix the candidates’ positions first. Then voters are independent draws from one population, and ties in the population count are exceptional. In the independent model every candidate has exactly the same expected support, so the population count is tied from the start and the result does not apply.

**What happens instead with two candidates.** Let *p* be the chance that a voter gives both candidates the same stars. For independent preferences and 0–5 stars, *p* = 0.18. By the central limit theorem the two margins approach a pair of normal variables. The correlation is √(1 − *p*) between STAR and RCV-IRV, and 1 − *p* between two shuffles. Normal variables with correlation *r* have opposite signs with probability arccos(*r*) / π.

| Two candidates, independent model | 101 voters, exact | Limit |
|---|---:|---:|
| STAR and RCV-IRV elect different candidates | 13.881% | 13.947% |
| Two shuffles elect different candidates | 19.167% | 19.397% |

The [exact calculation](controls.py) uses fractions, without simulation. More voters do not make these rates fall.

## What is still open

- **A bound for three or more candidates.** Proposition 1 needs the same final pair. How often do the pairs differ in a given model?
- **The large-electorate limit with shared positions.** The rate should settle at the share of candidate layouts where the two population counts elect different people. Computing that share for three candidates on a line would replace a simulation with a formula.
- **An exact test for one election.** For a small field, list every RCV-IRV winner that some completion of the equal scores can produce. If STAR’s winner is not on the list, no choice of order could have made the methods agree. This is the *possible winner* question in the research literature.
