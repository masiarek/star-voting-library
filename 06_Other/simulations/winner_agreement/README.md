# When do STAR and RCV-IRV agree?

**Changing the order of equally scored candidates can change many individual winners while leaving the overall agreement rate almost the same.** Try it with the same simulated voters, candidates and star scores.

[**Explore the charts and Yee diagrams**](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/explore.html) · [Download the study](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/study.zip) · [Code and data on GitHub](https://github.com/masiarek/star-voting-library/tree/master/06_Other/simulations/winner_agreement) · [MIT license](https://github.com/masiarek/star-voting-library/blob/master/06_Other/simulations/winner_agreement/LICENSE)

## What the two methods see

[STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html) means Score Then Automatic Runoff. Each voter gives candidates 0 to 5 stars. The two candidates with the highest total scores advance. Each ballot counts for the finalist it scored higher. A ballot giving the finalists equal scores counts as **Equal Support** and gives neither a runoff vote.

[RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html) is the instant runoff form of ranked choice voting. In this experiment every voter ranks every candidate in strict order. If nobody has a majority of first choices, the candidate with the fewest leaves. Each affected ballot transfers to the highest remaining choice. This repeats until someone has a majority.

**A score records a reported difference. A rank records an order.** Giving three candidates 5, 4 and 0 stars produces the same order as giving them 5, 1 and 0. The first two candidates are one star apart on one ballot and four on the other. The gap can change who reaches the STAR runoff. It does not tell us whether voters use the scale alike.

The converse matters too. With 5, 5 and 0 stars, which five-star candidate should come first? The ballot leaves that question open.

## One experiment, two questions

Start with seven candidates and 101 voters. Give each voter a separate random preference value for each candidate. Use the values to make rankings, then round them to make scores for STAR. For each of 1,000 elections, try 32 alternative sets of rankings. Shuffle candidates only within equal scores, separately for each voter. Keep the counting tiebreak order fixed.

| What happened after the shuffle? | Comparisons |
|---|---:|
| The RCV-IRV winner stayed the same | 16,228 |
| The methods agreed before and differed afterward | 5,652 |
| The methods differed before and agreed afterward | 6,079 |
| RCV-IRV switched between two candidates who both differed from STAR’s winner | 4,041 |
| **Total** | **32,000** |

**How often did the ranked winner change?** In 15,772 comparisons, or 49.29%. **How much did agreement change?** From 56.80% before shuffling to 58.13% afterward. Gains and losses nearly canceled. The estimated change was +1.33 percentage points, with a paired 95% simulation interval of −1.38 to +4.05 points.

There is a [mathematical reason](theory.md#2-when-shuffling-cannot-change-the-average) to expect the same average agreement in this model. When preference values are independent, continuous and identically distributed, all candidate orders inside a score group are equally likely given those scores. A uniform shuffle has the same conditional distribution as the original order. Individual winners can still change. Shared candidate positions can break that symmetry.

## Few candidates and many candidates

With only two candidates, an odd number of voters and no equal scores, both rules [must agree](theory.md#1-only-close-finals-can-split-the-methods). Each voter favors the same person in either count. The same reasoning applies when RCV-IRV reaches the same two finalists as STAR and every voter gives them different scores.

In the tighter group model with 101 voters and three candidates, the rules agreed 845 times in 1,000. Of 563 elections with an immediate ranked majority, STAR elected that same person 518 times. In 18 the majority favorite missed the runoff and in 27 that candidate reached it but lost.

| Candidates | Agreement in tighter groups, 101 voters | RCV-IRV winner changed after shuffling |
|---|---:|---:|
| 2 | 93.5% | 9.3% |
| 3–6 | 71.1% | 23.5% |
| 7–10 | 45.5% | 40.8% |
| 11–20 | 26.0% | 59.1% |

Each candidate count has equal weight within a row. Inspect the individual sizes before drawing conclusions. The change in disagreement from 5 to 6 candidates was +8.8 percentage points. The next two steps were +4.3 and +6.5 points.

**Is seven special?** Seven candidates must share six scores. Repetition is already common at six. Rounding uniform preferences gives the two end scores probabilities of 0.1 each and the four middle scores 0.2 each. The probability of at least one repeat at six candidates is 1 − 6! × 0.1² × 0.2⁴ = 98.848%. The split at eleven is just a way to read the chart.

At 20 candidates, even the most evenly spread scores leave groups of 4, 4, 3, 3, 3 and 3 names. Permuting names within these groups gives 4! × 4! × (3!)⁴ = **746,496 possible rankings of one ballot**. Sampling 32 completions cannot establish that every compatible ranking elects the same winner.

## Voters and candidates

The **Voter model** menu controls how the simulation decides how much each voter likes each candidate. We call that preference value a *utility*. Both voting methods start with the same values. A higher value gives a candidate a higher rank and can earn them more stars.

| Voter model | How it works |
|---|---|
| **Three tighter groups** | Imagine a map with two issues, one on each axis. Voters and candidates cluster around three places on the map. Voters prefer nearby candidates, so neighbors often share favorites. |
| **Three overlapping groups** | Keep the same candidates and group memberships. Spread voters farther from their group centers. A voter may find a candidate from another group closer than anyone in their own. |
| **Voters on one line** | Imagine everyone choosing a position on one issue, such as how much to spend on a park. Each voter prefers candidates whose proposed budget is closest to theirs. |
| **Independent utilities** | Draw a separate random preference value for every voter and candidate. Liking one candidate gives no clue about how much that voter likes another. This gives a baseline without shared groups or issues. |

**Try it.** In the [interactive chart](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/explore.html#fields), keep 101 voters and seven candidates. Switch between the first two models. See how the agreement rate changes when the same groups overlap more.

### How the simulation makes ballots

In the two group models, each voter and candidate independently joins a group with probabilities 50%, 30% and 20%. Group centers are (−0.55, −0.30), (0.55, −0.30) and (0, 0.60). Offsets on the two axes follow independent normal distributions. The standard deviation per axis stays at 0.18 for candidates. For voters it increases from 0.18 to 0.42 along the same directions. Utility is one minus half the straight-line distance.

On one line, voter and candidate positions are independent uniform draws from 0 to 1. Utility is one minus the distance between their positions. In the independent model, each utility is itself a uniform draw from 0 to 1.

For all four models we sort the original values to make rankings. For STAR scores we constrain each value to 0–1, multiply by five and round to the nearest star. For example, utilities of 0.84 and 0.76 give two candidates different ranks but four stars each. For more background, see [Election simulation models](../../../07_Concepts/topics/election_simulation_models.md).

Each trial starts with a pool of 20 candidates. Count the first two, add one and repeat through 20. Keep existing voters, scores and relative rankings fixed. The two electorate sizes are 17 and 101. Each of four models uses 1,000 trials at each electorate size, for 152,000 field counts. Adjacent sizes share their underlying trial.

With 20 candidates and 101 voters, widening the groups moved agreement from 20.1% to 18.7%. The frequency of a changed RCV-IRV winner after shuffling rose from 66.28% to 78.75%. Widening the groups also changes distances and which scores get used. The experiment cannot isolate group overlap from these effects.

## Equal scores and tied counts

**On a ballot**, the study compares the original rankings with 32 independent shuffles within equal scores. A separate stress test gives everyone the same random order within score groups. Actual voters may also be genuinely indifferent.

**In a count**, a preselected random priority resolves remaining ties. STAR first uses head-to-head wins within a tied group for advancement, then five-star counts. A tied runoff uses total stars, then five-star counts. Earlier priority wins a remaining tie. RCV-IRV eliminates one candidate at a time, taking the last in priority among those tied for fewest votes. Eliminating zero-vote candidates in a different order cannot change transfers.

The priority is independent of the ballot shuffles and fixed across field sizes and methods. Repeat every count with a second priority. In the tighter groups at 20 candidates and 101 voters, all 1,000 original RCV-IRV counts encountered a tie at a positive total. Changing the priority changed 95 winners. With the first priority, shuffling equal scores changed 21,209 of 32,000 ranked winners. With the second it changed 21,153.

**Would BetterVoting always give the same STAR result?** With three or more candidates tied for a finalist spot, the Library compares head-to-head wins first. BetterVoting goes directly to five-star ratings. Holding the draw fixed, switching that one rule changed 674 of 152,000 STAR winners (0.44%). Agreement with RCV-IRV moved by just +0.0125 percentage points. See the [three-ballot example and comparison by electorate size](methods.md#when-the-star-tiebreak-changes-the-winner).

## Do the results hold up?

We changed the main assumptions one at a time and counted 10,000 elections per setting at 101 voters, using a separate program. Read [the robustness checks](robustness.md) for every table and [the proofs](theory.md) for the patterns that need no simulation.

- **Finer scores.** With seven candidates in the three models where voters share a map, a scale of 0 to 100 removed most of the guesswork about equal scores. Disagreement between the methods moved by less than two points. There they disagree because they count differently.
- **Stretched ballots.** Letting each voter use the whole star scale lowered disagreement by 4 to 6 points with three candidates in three of the four models. With seven candidates no rate moved by more than 2.6 points.
- **Counting equal ranks.** Approval-IRV is a rule from research that gives every candidate tied at the top of a ballot a full vote. Against STAR it disagreed in 14.1% to 17.1% of elections in the two group models with seven candidates. The RCV-IRV used in elections disagreed in about half. On a 0 to 100 scale, with few equal scores left, Approval-IRV disagreed almost as often as RCV-IRV.
- **Whom the majority prefers.** With seven candidates on a shared map, most voters preferred STAR’s winner in 81% to 88% of the disagreements. With independent preferences they more often preferred RCV-IRV’s winner.

## Two follow-up questions

**How far is the winner from a voter’s favorite?** Subtract the winner’s original preference value from that of the voter’s favorite. In the tighter groups at three candidates and 101 voters, the average gap was 0.119 for STAR and 0.123 for RCV-IRV. The [preference gap table](data/welfare.csv) also gives the mean gap for each winner’s worst-served tenth. Model units depend on the distance and scale assumptions. They do not measure actual happiness.

**What happens when a similar candidate enters?** Start with the same winner under both methods. Add a candidate from that winner’s group. Require some original first-choice supporters to switch to the newcomer and some to stay. In the tighter groups with 101 voters, 2,954 of 18,000 additions met these conditions. A different group then won 3 times under STAR and 38 under RCV-IRV. The [entry table](data/entry.csv) includes other settings and both draws. These are selected transitions within repeated trials. A divided first-choice group alone cannot establish that vote splitting caused the change.

## How to read and repeat the study

This exploratory pilot uses synthetic preferences. Its fixed scoring scale, complete rankings, candidate placement and tiebreak policy are assumptions. The [robustness checks](robustness.md) test some of them. Election frequencies in the model do not predict how often real voters would produce these outcomes. See the [public pilot review](https://github.com/masiarek/star-voting-research-topics/blob/master/reviews/star_irv_study_review.md) for challenges to those assumptions.

The [Yee diagrams](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/explore.html#yee) are a separate illustration. Each point is the center of the same translated group of 101 voters. Fixed candidate positions and the same voter offsets let you compare the two winners point by point. The area of a color has no real-world frequency interpretation without a distribution over centers. See also the [spatial voting guide](../../../07_Concepts/topics/spatial_voting_model.md#yee-diagrams-the-methods-fingerprint).

[Download the code, viewer and synthetic data](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/study.zip) and extract the folder. Open the included HTML file to explore the results offline. To rerun the simulation, use Python 3.10 or newer and Rust with Cargo supporting edition 2024. The first build downloads locked dependencies. Run these commands in the extracted study folder.

```sh
# Check the first five trials per setting and the maps
python3 reproduce.py --quick

# Regenerate and check all results, the extensions and the interactive report.
# This keeps every processor core busy for several minutes.
python3 check_all.py
```

The [Rust simulation](src/main.rs) uses seed 20261222 and the [pinned STAR tabulator](https://github.com/masiarek/star-tabulation/tree/40ef9c387138b923dd7a38f0b6a46416f75f9077). The earlier [Election Search study](https://masiarek.github.io/election-search/candidate-count.html) used a different design. The [two-candidate control](controls.py) checks an independent mathematical prediction. The [data guide](methods.md) explains the saved tables, uncertainty estimates and replication checks.

**Scope and credit.** This is an exploratory software demonstration. OpenAI Codex assisted with simulation design, implementation, checks, analysis and writing. Anthropic’s Claude assisted with the robustness checks and proofs. The code and accompanying materials are available under the [MIT license](https://github.com/masiarek/star-voting-library/blob/master/06_Other/simulations/winner_agreement/LICENSE).
