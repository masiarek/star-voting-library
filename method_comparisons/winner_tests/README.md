# Who picked the better winner?

**Level: 101 · for voters**

Put five voters in a room. One candidate would win a vote against either rival, yet only one person puts that candidate first. Should that single first choice be enough to stay in the race?

[STAR Voting](../../01_STAR/01_Learn/STAR_start_here.md) adds up stars and sends the top two scorers to a head-to-head runoff. [RCV-IRV](../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md) counts each voter’s highest remaining choice and eliminates the last-place candidate when no one has a majority. [Ranked Robin](../../05_Ranked_Robin/01_Learn/ranked_robin.md) compares every pair of candidates. First, try the [same nine rankings under both ranked methods](https://masiarek.github.io/election-search/spatial.html#a-small-example-of-center-squeeze).

## When STAR keeps the compromise

**BV2319.** C has one first choice, but three voters prefer C to A and three prefer C to B. C also earns the most stars, 15. STAR sends C and A to the runoff. C wins 3–2. In RCV-IRV, C goes out first and C’s one ballot moves to A. A wins 3–2 against B.

[![Five voters. STAR elects C. RCV-IRV eliminates C and elects A.](https://masiarek.github.io/election-search/comparisons/strict-stars-3-5-8.svg)](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=8#replay)

[BetterVoting · BV2319](https://bettervoting.com/hmb9bj/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2319_hmb9bj_tabulated.txt) · [Replay trial 8](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=8#replay)

If you want the candidate who beats every rival head-to-head, C is your [Condorcet winner](../../01_STAR/01_Learn/properties_and_limits/STAR_three_winner_notions.md). Counting total stars also points to C.

## When RCV-IRV keeps the head-to-head winner

**BV2318.** This time A leads with 14 stars, C has 13 and B has 11. Three of the five voters prefer B over A. The other two give A a big enough lead in stars to keep B out of the runoff. STAR elects A over C. RCV-IRV eliminates A first and elects B, who beats each rival 3–2.

[![Five different voters. A wins STAR. B beats both rivals and wins RCV-IRV.](https://masiarek.github.io/election-search/comparisons/strict-stars-3-5-3.svg)](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=3#replay)

[BetterVoting · BV2318](https://bettervoting.com/jkq3r2/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2318_jkq3r2_tabulated.txt) · [Replay trial 3](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=3#replay)

Here the two standards disagree. The extra stars measure the gaps the voters marked on this scale. They cannot tell us that one person’s five stars and another’s mean exactly the same thing.

## How often does each one pick the better winner?

**First say what “better” means.** Three common answers favor different methods.

| What you want | Who does better | How we know |
|---|---|---|
| The happiest voters on average | STAR, in every model below | Simulation |
| The candidate more voters prefer, one on one | STAR when voters and candidates share a map of issues, RCV-IRV when preferences are random | Simulation |
| The first choice of more than half the voters | RCV-IRV, which always elects that candidate | It follows from the rule |

To fill in the first two rows, we counted the same simulated elections both ways. Each row below has 4,000 elections with 501 voters. When the two methods elect different people, we ask whose winner gives voters more satisfaction on average, and then whose winner more voters prefer. Every number is a share of all the elections in its row.

| Voters | Candidates | Same winner | Happier with STAR’s winner | Happier with RCV-IRV’s winner | More prefer STAR’s winner | More prefer RCV-IRV’s winner |
|---|---:|---:|---:|---:|---:|---:|
| On one issue | 3 | 83.5% | 14.5% | 1.9% | 13.9% | 2.6% |
| On one issue | 5 | 57.8% | 36.4% | 5.8% | 35.1% | 7.1% |
| On one issue | 7 | 42.7% | 50.1% | 7.2% | 48.8% | 8.5% |
| On two issues | 3 | 95.3% | 3.9% | 0.8% | 3.4% | 1.3% |
| On two issues | 5 | 84.0% | 13.9% | 2.1% | 12.7% | 3.3% |
| On two issues | 7 | 72.7% | 24.7% | 2.6% | 23.6% | 3.7% |
| In three groups | 3 | 93.8% | 4.6% | 1.6% | 5.1% | 1.1% |
| In three groups | 5 | 81.2% | 15.2% | 3.5% | 14.4% | 4.3% |
| In three groups | 7 | 70.3% | 25.2% | 4.5% | 22.9% | 6.8% |
| Random preferences | 3 | 82.7% | 11.3% | 6.0% | 5.4% | 11.9% |
| Random preferences | 5 | 69.1% | 22.2% | 8.7% | 12.2% | 18.7% |
| Random preferences | 7 | 60.1% | 29.9% | 10.0% | 17.5% | 22.4% |

**Read one row.** With five candidates on two issues, the methods agreed in 84.0% of elections. Voters were happier on average with STAR’s winner in 13.9% and with RCV-IRV’s winner in 2.1%.

**How often is RCV-IRV’s winner the better one?** In the first nine rows, 0.8% to 8.5% of all elections. That is 10% to 28% of the disagreements. In the random rows more voters preferred RCV-IRV’s winner in over half of the disagreements. Small electorates can also tip the balance. With 51 voters and three candidates on two issues, more voters preferred RCV-IRV’s winner in 3.4% of elections and STAR’s in 2.9%.

**Real elections show far fewer misses.** A [study of 182 American RCV-IRV elections](https://arxiv.org/abs/2301.12075) took only races without a first-round majority. Someone beat every rival in 181 of them, and RCV-IRV missed that candidate in two: [Burlington 2009](../burlington_2009/README.md) and [Alaska’s August 2022 special election](../alaska_2022/README.md).

### Where RCV-IRV has the edge

- **A majority’s first choice always wins.** STAR has no such guarantee. In the runs above it elected that candidate at least 95% of the time in the two-issue and three-group rows. On one issue it was 99% with three candidates and 86% with five. [Why it can happen](../../07_Concepts/topics/majority_criterion/README.md)
- **A backup choice never hurts your favorite.** In STAR, stars for a second choice can help that candidate beat your first. [Try both questions on one ballot](../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md)

If you like ranking and want the candidate who beats every rival, keep the ranked ballot and change the count. [Ranked Robin](../../05_Ranked_Robin/01_Learn/ranked_robin.md) elects that candidate every time there is one.

### Four claims to check before you repeat them

- **“STAR is right 91–98% of the time, RCV-IRV 80–91%.”** Those are voter satisfaction scores. They say how much of the possible gain over a random winner a method achieves, and they don’t count correct winners. [A method can score 80% and never pick the best flavor](../../07_Concepts/topics/what_makes_a_good_winner.md#what-does-a-score-of-80-mean). The [2017 summary](https://github.com/electionscience/vse-sim/blob/2a2f21486198f6a412815e6488f5b9d48f62dec9/docs/VSEbasic.md) gives STAR 91% to 98%, and RCV-IRV 92% with honest voters down to 79% when everyone is strategic. The site [recalculated RCV-IRV in 2026](https://electionscience.github.io/vse-sim/irv-simulation) as 87% down to 60%. We [repeated that run](https://masiarek.github.io/election-search/vse.html) and found a polling error. With the error fixed, the low end is 77%.
- **“RCV-IRV misses the head-to-head winner in one close three-way race out of five.”** The rate depends on the model. With three candidates we measured [3% to 13%](../../07_Concepts/topics/condorcet/condorcet_efficiency_measured.md#the-measured-table) in four models and [34%](https://masiarek.github.io/election-search/spatial.html) in another. Ask which voters were simulated.
- **“RCV-IRV is immune to burying.”** Ranking a rival last can’t help your own favorite. A group of voters with different favorites can still [sink the candidate who beats everyone](../../07_Concepts/topics/burial/README.md).
- **“Equal scores mean fewer people decide STAR’s runoff.”** True, and RCV-IRV has the same issue. Voters may leave candidates unranked, and a ballot with no remaining choice [stops counting](../../06_Other/RCV_IRV/concepts/RCV_IRV_exhausted_ballots.md). In four local elections that was 9.6% to 27.1% of ballots.

Run the table yourself:

```bash
uv run 06_Other/simulations/condorcet_efficiency_simulation.py --paired --voters 501
```

## What does Schulze add?

[Schulze](../../05_Ranked_Robin/01_Learn/cycle_resolution.md) follows chains of head-to-head victories. Whenever a Condorcet winner exists, Schulze must choose that candidate. A second check of the arithmetic is useful. Agreement in those cases follows from the rule itself.

**BV2330.** Eleven voters produce a circle of victories. A beats C 7–4, C beats B 7–4, and B beats A 6–5. Follow the arrows from A through C to B. Both wins have seven votes. B’s strongest way back to A has only six. Under Schulze’s winning-votes rule, the weakest win along a path sets its strength. A wins the comparison of paths.

[![Eleven voters. A scores 31 stars, B scores 30 and C scores 27. B wins STAR and C wins RCV-IRV.](https://masiarek.github.io/election-search/comparisons/strict-stars-3-11-1274.svg)](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=11&trial=1274#replay)

[BetterVoting · BV2330](https://bettervoting.com/dbtr8y/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2330_dbtr8y_tabulated.txt) · [Replay trial 1274](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=11&trial=1274#replay)

A leads on stars, yet **B** wins the STAR runoff against A, 6–5. When RCV-IRV eliminates A, all three votes move to **C**, who wins 7–4. **A** is the separate Schulze result calculated from the same preferences. BetterVoting hosts the STAR and RCV-IRV races. [See the three comparisons and the calculation](https://masiarek.github.io/election-search/best.html#when-no-one-beats-every-rival).

## Equal stars can change the question

**BV2324.** Two voters give A and B equal scores. STAR counts both voters’ stars and records no preference between those finalists. A wins the runoff 2–1. RCV-IRV needs an order for this demonstration. Put B first on both tied ballots and B has three first choices. Put A first on both and A has three. Compare races 2 and 3 in the report.

[![Same scores. STAR elects A, the seeded ranking elects B and left-to-right ranking elects A.](https://masiarek.github.io/election-search/comparisons/seeded-stars-3-5-16.svg)](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&model=seeded-stars&trial=16#replay)

[BetterVoting · BV2324](https://bettervoting.com/vbdjwp/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2324_vbdjwp_tabulated.txt) · [Replay trial 16](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&model=seeded-stars&trial=16#replay)

The software supplies those extra preferences. More than six candidates guarantee a repeated score on a whole-star ballot with scores from 0 through 5. Repeating a score is possible even with just two candidates. [How the simulator handles equal stars](https://masiarek.github.io/election-search/tied-scores.html).

## Six candidates and six scores

[Try the six-candidate comparison](https://masiarek.github.io/election-search/six-candidates.html). When each voter uses every score from 0 to 5 exactly once, a ranking determines all six scores. This is a condition of the experiment. STAR normally lets voters give two candidates equal scores.

- **BV2332.** D has three of five first choices. The other two voters give D one and zero stars. D finishes third in stars and never reaches the runoff. RCV-IRV elects D.
- **BV2333.** B has just one of 17 first choices but beats every rival. RCV-IRV eliminates B first. STAR elects B over F, 9–8.

## Seven to ten candidates

With seven candidates, someone must share a score. In [the illustrated comparisons above six](https://masiarek.github.io/election-search/above-six.html), open the eight- and nine-candidate counts side by side. In BV2335, giving the earlier ballot column priority gives B four first choices. When we shuffle only the equal scores for each voter, H gets three first choices. In BV2336, that same change moves the RCV-IRV win from A to F. STAR keeps the original scores throughout.

Start with the [three-, four- and five-candidate examples](https://masiarek.github.io/election-search/field-examples.html) to see a runoff reversal without any tied scores.

## Reference elections

Each row links the published results to one report with all the ballots, Larry Hastings’s STAR count and each RCV-IRV round. Open a method in the last column to see its individual count. For three-race cases, compare the two ranked counts. One uses a reproducible shuffle inside equal scores and one uses column order. Follow the race labels for the order used in each count.

| What to look for | Results and recount | Individual counts |
|---|---|---|
| [A leads in stars, B wins both matchups](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=3#replay) | [BetterVoting · BV2318](https://bettervoting.com/jkq3r2/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2318_jkq3r2_tabulated.txt) | [STAR](cases/cases_pages/bv2318_jkq3r2_star.md) · [RCV-IRV](cases/cases_pages/bv2318_jkq3r2_irv.md) |
| [C beats both rivals with one first choice](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=8#replay) | [BetterVoting · BV2319](https://bettervoting.com/hmb9bj/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2319_hmb9bj_tabulated.txt) | [STAR](cases/cases_pages/bv2319_hmb9bj_star.md) · [RCV-IRV](cases/cases_pages/bv2319_hmb9bj_irv.md) |
| [A has three first choices and misses the STAR runoff](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=182#replay) | [BetterVoting · BV2320](https://bettervoting.com/y8mtpb/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2320_y8mtpb_tabulated.txt) | [STAR](cases/cases_pages/bv2320_y8mtpb_star.md) · [RCV-IRV](cases/cases_pages/bv2320_y8mtpb_irv.md) |
| [Three 3–2 victories form a cycle](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=5#replay) | [BetterVoting · BV2321](https://bettervoting.com/8w38g2/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2321_8w38g2_tabulated.txt) | [STAR](cases/cases_pages/bv2321_8w38g2_star.md) · [RCV-IRV](cases/cases_pages/bv2321_8w38g2_irv.md) |
| [One tied ballot changes the RCV-IRV winner](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&model=seeded-stars&trial=116#replay) | [BetterVoting · BV2322](https://bettervoting.com/qgbbk3/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2322_qgbbk3_tabulated.txt) | [STAR](cases/cases_pages/bv2322_qgbbk3_star.md) · [RCV-IRV](cases/cases_pages/bv2322_qgbbk3_irv.md) · [Left to right](cases/cases_pages/bv2322_qgbbk3_irv_left.md) |
| [One tied ballot leaves the RCV-IRV winner unchanged](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&model=seeded-stars&trial=99#replay) | [BetterVoting · BV2323](https://bettervoting.com/txd83f/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2323_txd83f_tabulated.txt) | [STAR](cases/cases_pages/bv2323_txd83f_star.md) · [RCV-IRV](cases/cases_pages/bv2323_txd83f_irv.md) · [Left to right](cases/cases_pages/bv2323_txd83f_irv_left.md) |
| [Two ties on two ballots give B a first-choice majority](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&model=seeded-stars&trial=16#replay) | [BetterVoting · BV2324](https://bettervoting.com/vbdjwp/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2324_vbdjwp_tabulated.txt) | [STAR](cases/cases_pages/bv2324_vbdjwp_star.md) · [RCV-IRV](cases/cases_pages/bv2324_vbdjwp_irv.md) · [Left to right](cases/cases_pages/bv2324_vbdjwp_irv_left.md) |
| [A leads in stars and loses the runoff to C](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=45#replay) | [BetterVoting · BV2325](https://bettervoting.com/kw384x/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2325_kw384x_tabulated.txt) | [STAR](cases/cases_pages/bv2325_kw384x_star.md) · [RCV-IRV](cases/cases_pages/bv2325_kw384x_irv.md) |
| [Two voters prefer C and three score the finalists equally](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&model=left-to-right&trial=6#replay) | [BetterVoting · BV2326](https://bettervoting.com/vtbtpv/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2326_vtbtpv_tabulated.txt) | [STAR](cases/cases_pages/bv2326_vtbtpv_star.md) · [RCV-IRV](cases/cases_pages/bv2326_vtbtpv_irv.md) |
| [Seven candidates share six possible star scores](https://masiarek.github.io/election-search/star-irv.html?candidates=7&voters=5&model=left-to-right&trial=9#replay) | [BetterVoting · BV2327](https://bettervoting.com/89ycdc/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2327_89ycdc_tabulated.txt) | [STAR](cases/cases_pages/bv2327_89ycdc_star.md) · [RCV-IRV](cases/cases_pages/bv2327_89ycdc_irv.md) |
| [Ten candidates and a majority from column order](https://masiarek.github.io/election-search/star-irv.html?candidates=10&voters=5&model=left-to-right&trial=37#replay) | [BetterVoting · BV2328](https://bettervoting.com/t3md6d/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2328_t3md6d_tabulated.txt) | [STAR](cases/cases_pages/bv2328_t3md6d_star.md) · [RCV-IRV](cases/cases_pages/bv2328_t3md6d_irv.md) |
| [Four candidates and three rounds of RCV-IRV](https://masiarek.github.io/election-search/star-irv.html?candidates=4&voters=9&trial=8#replay) | [BetterVoting · BV2329](https://bettervoting.com/mfrmc9/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2329_mfrmc9_tabulated.txt) | [STAR](cases/cases_pages/bv2329_mfrmc9_star.md) · [RCV-IRV](cases/cases_pages/bv2329_mfrmc9_irv.md) |
| [A wins by strongest paths, B by STAR, C by RCV-IRV](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=11&trial=1274#replay) | [BetterVoting · BV2330](https://bettervoting.com/dbtr8y/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2330_dbtr8y_tabulated.txt) | [STAR](cases/cases_pages/bv2330_dbtr8y_star.md) · [RCV-IRV](cases/cases_pages/bv2330_dbtr8y_irv.md) |
| [Reading a large field from A to Z](https://masiarek.github.io/election-search/reporting.html#large-fields) | [BetterVoting · BV2331](https://bettervoting.com/qb6m82/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2331_qb6m82_tabulated.txt) | [STAR](cases/cases_pages/bv2331_qb6m82_star.md) · [RCV-IRV](cases/cases_pages/bv2331_qb6m82_irv.md) |
| [Six candidates — D wins a majority but misses the STAR runoff](https://masiarek.github.io/election-search/star-irv.html?candidates=6&voters=5&trial=2202#replay) | [BetterVoting · BV2332](https://bettervoting.com/g6hjr9/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2332_g6hjr9_tabulated.txt) | [STAR](cases/cases_pages/bv2332_g6hjr9_star.md) · [RCV-IRV](cases/cases_pages/bv2332_g6hjr9_irv.md) |
| [Six candidates — B beats every rival and leaves first in RCV-IRV](https://masiarek.github.io/election-search/star-irv.html?candidates=6&voters=17&trial=1517#replay) | [BetterVoting · BV2333](https://bettervoting.com/9pbccx/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2333_9pbccx_tabulated.txt) | [STAR](cases/cases_pages/bv2333_9pbccx_star.md) · [RCV-IRV](cases/cases_pages/bv2333_9pbccx_irv.md) |
| [Five candidates — D overturns a three-star lead](https://masiarek.github.io/election-search/star-irv.html?candidates=5&voters=11&trial=11#replay) | [BetterVoting · BV2334](https://bettervoting.com/jrxdwf/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2334_jrxdwf_tabulated.txt) | [STAR](cases/cases_pages/bv2334_jrxdwf_star.md) · [RCV-IRV](cases/cases_pages/bv2334_jrxdwf_irv.md) |
| [Eight candidates — B or H depending on the order within ties](https://masiarek.github.io/election-search/star-irv.html?candidates=8&voters=5&model=seeded-stars&trial=1372#replay) | [BetterVoting · BV2335](https://bettervoting.com/chx6wp/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2335_chx6wp_tabulated.txt) | [STAR](cases/cases_pages/bv2335_chx6wp_star.md) · [RCV-IRV](cases/cases_pages/bv2335_chx6wp_irv.md) · [Left to right](cases/cases_pages/bv2335_chx6wp_irv_left.md) |
| [Nine candidates — A or F depending on the order within ties](https://masiarek.github.io/election-search/star-irv.html?candidates=9&voters=5&model=left-to-right&trial=1695#replay) | [BetterVoting · BV2336](https://bettervoting.com/f9gtmw/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2336_f9gtmw_tabulated.txt) | [STAR](cases/cases_pages/bv2336_f9gtmw_star.md) · [RCV-IRV](cases/cases_pages/bv2336_f9gtmw_irv.md) · [Seeded](cases/cases_pages/bv2336_f9gtmw_irv_seeded.md) |

## Explore more

We chose the reference elections because each shows a particular result. Their number says nothing about frequency. For that, see [how often each method picks the better winner](#how-often-does-each-one-pick-the-better-winner). [Compare the winner standards](https://masiarek.github.io/election-search/best.html), [vary the number of candidates](https://masiarek.github.io/election-search/candidate-count.html) or [use the recording guide](https://masiarek.github.io/election-search/walkthrough.html).

[Compare seven ways to present STAR results](../../01_STAR/01_Learn/reporting/report_styles.html) · [Watch the two methods count the same ballots](../../01_STAR/01_Learn/reporting/visual_replay.md) · [View BV2318–BV2336 in the spreadsheet](https://docs.google.com/spreadsheets/d/1EXQsABY2qEu8kKQJGQdyQHn-C89hbCnNqZoGxKXZJNE/edit?gid=0#gid=0&range=A483:T501)
