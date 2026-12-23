# Do the results hold up?

**The two methods still part ways as the field grows after we change the scoring scale, the electorate size and the treatment of equal scores.** With seven candidates and voters who share a political map, equal scores change who wins many simulated RCV-IRV counts, yet they explain little of how often the two methods disagree.

The [main study](README.md) compares [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html) with [RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html) on 1,000 synthetic elections per setting. A [review of the pilot](https://github.com/masiarek/star-voting-research-topics/blob/master/reviews/star_irv_study_review.md) listed assumptions that might drive its results. Here we change them one at a time, with a [second program](src/bin/robustness.rs) that has its own counting code and random seed.

Unless a table says otherwise, each row has 101 voters and 10,000 elections. That gives each rate a 95% simulation interval of about one percentage point either way or less. The [full table](data/robustness.csv) covers 2 to 10, 15 and 20 candidates.

## What if instant runoff counted equal ranks?

RCV-IRV needs a strict ranking. Elections in the United States generally treat two candidates marked at the same rank as an overvote, and we know of no public election that counts them as a tie. So this section does not describe a method voters use today. It uses two rules from research to measure how much of the disagreement comes from forcing an order on candidates a voter scored equally.

[Delemazure and Peters](https://arxiv.org/abs/2404.11407) define both rules. When a ballot ties several remaining candidates for its top place, **Approval-IRV** gives each of them a full vote. **Split-IRV** divides one vote equally among them. Here both rules read the star ballot itself, so nobody has to invent an order.

| STAR’s winner differs from | RCV-IRV | Split-IRV | Approval-IRV |
|---|---:|---:|---:|
| 3 candidates, tighter groups | 15.8% | 8.0% | 4.1% |
| 3 candidates, overlapping groups | 16.1% | 8.3% | 3.6% |
| 3 candidates, one line | 22.2% | 15.1% | 7.7% |
| 3 candidates, independent | 23.0% | 9.2% | 8.8% |
| 7 candidates, tighter groups | 49.5% | 39.2% | 17.1% |
| 7 candidates, overlapping groups | 50.9% | 40.3% | 14.1% |
| 7 candidates, one line | 59.6% | 55.1% | 38.9% |
| 7 candidates, independent | 42.5% | 27.3% | 25.5% |

Moving to Approval-IRV cuts disagreement in every row. In the group models with seven candidates it falls from about half of all elections to 14–17%. Splitting the vote helps less. Much of the gap between STAR and the RCV-IRV used in elections goes away when a ballot can support several candidates at once.

## Let voters use the whole scale

The main study turns each preference value into stars on one fixed scale. A voter who finds everybody tolerable gives only middling scores. Advice for STAR voters says to give a favorite five stars and a least favorite zero. We stretched each ballot that way.

| Methods disagree | Fixed scale | Stretched ballots |
|---|---:|---:|
| 3 candidates, tighter groups | 15.8% | 10.5% |
| 3 candidates, overlapping groups | 16.1% | 12.1% |
| 3 candidates, one line | 22.2% | 23.3% |
| 3 candidates, independent | 23.0% | 16.7% |
| 7 candidates, tighter groups | 49.5% | 49.6% |
| 7 candidates, overlapping groups | 50.9% | 49.4% |
| 7 candidates, one line | 59.6% | 60.9% |
| 7 candidates, independent | 42.5% | 39.9% |

With three candidates, stretching lowers disagreement in three of the four models by 4 to 6 points. With seven it moves no rate by more than 2.6 points. With two candidates, every stretched ballot gives one candidate 5 and the other 0, so the methods always agree.

## Give voters a finer scale

With 0 to 100 points, voters rarely give two candidates the same score. If equal scores caused the disagreement, a finer scale should remove it.

| Methods disagree | 0 to 2 | 0 to 5 | 0 to 10 | 0 to 100 |
|---|---:|---:|---:|---:|
| 3 candidates, tighter groups | 29.4% | 15.8% | 13.9% | 11.2% |
| 3 candidates, overlapping groups | 20.8% | 16.1% | 14.3% | 12.1% |
| 3 candidates, one line | 27.9% | 22.2% | 21.4% | 20.2% |
| 3 candidates, independent | 30.9% | 23.0% | 19.5% | 12.9% |
| 7 candidates, tighter groups | 39.9% | 49.5% | 49.9% | 49.6% |
| 7 candidates, overlapping groups | 52.3% | 50.9% | 50.2% | 49.1% |
| 7 candidates, one line | 63.5% | 59.6% | 59.3% | 58.3% |
| 7 candidates, independent | 48.7% | 42.5% | 39.2% | 35.1% |

The next table asks how much guesswork remains. Take one set of score ballots, complete the equal scores twice at random and count RCV-IRV both times. How often do the two counts elect different people?

| Two shuffles disagree | 0 to 2 | 0 to 5 | 0 to 10 | 0 to 100 |
|---|---:|---:|---:|---:|
| 3 candidates, tighter groups | 26.8% | 13.8% | 8.3% | 1.6% |
| 3 candidates, overlapping groups | 31.0% | 17.6% | 11.0% | 2.4% |
| 3 candidates, one line | 30.1% | 16.8% | 10.0% | 1.4% |
| 3 candidates, independent | 40.9% | 29.1% | 21.7% | 5.6% |
| 7 candidates, tighter groups | 53.1% | 35.2% | 25.0% | 6.2% |
| 7 candidates, overlapping groups | 56.2% | 46.8% | 34.7% | 9.5% |
| 7 candidates, one line | 58.5% | 46.2% | 34.8% | 7.9% |
| 7 candidates, independent | 59.9% | 48.1% | 39.2% | 13.6% |

Look at seven candidates in the three models where voters share a map. Going from 0–5 to 0–100 cuts the guesswork from 35–47% to 6–10%. Disagreement between the methods moves by less than two points. **There the two methods disagree because they count differently.** In the independent model the finer scale lowers disagreement by more than seven points, so missing information is part of the story.

A finer scale also pulls Approval-IRV away from STAR.

| STAR and Approval-IRV disagree | 0 to 2 | 0 to 5 | 0 to 10 | 0 to 100 |
|---|---:|---:|---:|---:|
| 3 candidates, tighter groups | 1.5% | 4.1% | 6.7% | 10.5% |
| 3 candidates, overlapping groups | 2.0% | 3.6% | 6.5% | 11.2% |
| 3 candidates, one line | 0.6% | 7.7% | 13.7% | 19.4% |
| 3 candidates, independent | 6.0% | 8.8% | 10.3% | 11.7% |
| 7 candidates, tighter groups | 3.4% | 17.1% | 30.0% | 48.1% |
| 7 candidates, overlapping groups | 4.2% | 14.1% | 31.8% | 47.6% |
| 7 candidates, one line | 1.1% | 38.9% | 53.1% | 57.8% |
| 7 candidates, independent | 13.9% | 25.5% | 29.4% | 33.5% |

At 0 to 100 there are few equal scores left to share, so Approval-IRV acts almost like RCV-IRV. **The two rules come close on a coarse ballot because Approval-IRV can count a voter’s equal scores.** STAR also credits every candidate a voter scored well.

The scale also changes STAR’s own result. With seven candidates, STAR on 0 to 5 and STAR on 0 to 100 elected different people in 15% to 25% of elections.

## Add more voters

These columns use 10,000 elections at 17 and 101 voters, 2,000 at 1,001 voters and 1,000 at 10,001 voters. Intervals in the last two columns reach about 2 and 3 points either way.

| Methods disagree | 17 voters | 101 voters | 1,001 voters | 10,001 voters |
|---|---:|---:|---:|---:|
| 3 candidates, tighter groups | 19.8% | 15.8% | 14.1% | 10.6% |
| 3 candidates, overlapping groups | 21.5% | 16.1% | 13.3% | 11.5% |
| 3 candidates, one line | 23.4% | 22.2% | 19.6% | 21.0% |
| 3 candidates, independent | 22.9% | 23.0% | 23.2% | 23.9% |
| 7 candidates, tighter groups | 46.0% | 49.5% | 48.2% | 47.7% |
| 7 candidates, overlapping groups | 50.6% | 50.9% | 48.5% | 50.4% |
| 7 candidates, one line | 54.3% | 59.6% | 60.3% | 61.1% |
| 7 candidates, independent | 42.2% | 42.5% | 41.0% | 42.7% |

| Two shuffles disagree | 17 voters | 101 voters | 1,001 voters | 10,001 voters |
|---|---:|---:|---:|---:|
| 3 candidates, tighter groups | 23.5% | 13.8% | 5.2% | 1.5% |
| 3 candidates, overlapping groups | 27.3% | 17.6% | 7.5% | 2.2% |
| 3 candidates, one line | 23.5% | 16.8% | 7.1% | 2.3% |
| 3 candidates, independent | 27.3% | 29.1% | 28.6% | 29.0% |
| 7 candidates, tighter groups | 46.0% | 35.2% | 17.5% | 7.5% |
| 7 candidates, overlapping groups | 52.6% | 46.8% | 32.1% | 17.2% |
| 7 candidates, one line | 48.0% | 46.2% | 33.3% | 18.3% |
| 7 candidates, independent | 46.3% | 48.1% | 47.2% | 47.2% |

When voters share a map, a larger electorate settles which candidate a random completion elects. It does not bring the methods together at seven candidates. In the independent model neither rate falls. Every candidate has the same expected support there, so each election is close however many people vote. The [proofs page](theory.md#3-more-voters-remove-the-guesswork-when-support-differs) explains why.

## When the winners differ, whom does the majority prefer?

Take the elections where the methods chose different people. Compare those two on the original rankings, one against the other. Separately, look for a [Condorcet winner](../../../07_Concepts/topics/condorcet/README.md), who beats every rival one on one.

| 101 voters | Majority prefers STAR’s winner | Condorcet winner exists | STAR elects them | RCV-IRV elects them |
|---|---:|---:|---:|---:|
| 3 candidates, tighter groups | 43.1% | 98.3% | 89.9% | 91.3% |
| 3 candidates, overlapping groups | 56.9% | 99.5% | 91.8% | 89.3% |
| 3 candidates, one line | 76.0% | 100.0% | 92.0% | 80.3% |
| 3 candidates, independent | 16.9% | 91.1% | 81.5% | 96.6% |
| 7 candidates, tighter groups | 80.7% | 92.2% | 81.5% | 52.0% |
| 7 candidates, overlapping groups | 84.6% | 97.1% | 84.9% | 52.1% |
| 7 candidates, one line | 87.8% | 100.0% | 77.7% | 42.3% |
| 7 candidates, independent | 40.5% | 62.9% | 78.4% | 84.6% |

The models give opposite answers. With seven candidates on a shared map, most voters preferred STAR’s winner in 81–88% of the disagreements, and STAR elected the Condorcet winner more often. With independent preferences, or with three candidates in the tighter groups, RCV-IRV came out ahead on both measures. Quoting any one row as the general result would mislead.

## Do the two programs agree?

They use different random draws, so their rates should differ only by chance. Of the 88 settings they share, 6 differ at the 95% level. Chance alone would give about 4. The new STAR count also matches the [pinned STAR tabulator](https://github.com/masiarek/star-tabulation/tree/40ef9c387138b923dd7a38f0b6a46416f75f9077) on 40,000 small elections full of ties. A third set of counts, [written in Python](robustness.py), matches all four rules on 2,400 more.

## What this cannot tell us

- **Every ballot here is invented.** The rates are far from those in public elections. [Calia and colleagues](https://sites.temple.edu/sivek/files/2023/10/DocRanPrefElections.pdf) compared the methods on documented ranked ballots. Instant runoff matched the Condorcet winner in about 98% of single-seat political elections. Ballots on which the same people both scored and ranked real candidates would test the claim properly.
- **Voters here are sincere.** Nobody changes a ballot to help a favorite, and the ballot type does not change what voters report.
- **The four models are examples.** They show that an answer can depend on the model. They do not say which model fits an election.

## Repeat the checks

Run these in the [study folder](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/study.zip). The quick check takes seconds after the program is built. The complete check regenerates the whole table and keeps every processor core busy for several minutes.

```sh
python3 robustness.py --quick
python3 robustness.py
```
