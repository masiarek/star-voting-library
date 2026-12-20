# Watch the same five ballots elect two winners

**Level: 101 · for voters**

One ballot makes the difference. It gives A five stars, B two and C one. In [STAR Voting](../STAR_start_here.md), it helps A win the runoff. In [RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md) (instant runoff), it starts with A and ends up electing B.

Press **Play** to follow the count, or step through at your own pace. **Next example** finds another disagreement. Election Search runs both counts in your browser on synthetic ballots.

<iframe title="Play the STAR scoring round, runoff and RCV-IRV transfers" src="https://masiarek.github.io/election-search/watch.html" loading="lazy" width="100%" height="740" style="border:0;display:block;border-radius:12px"></iframe>

[BetterVoting · BV2318](https://bettervoting.com/jkq3r2/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2318_jkq3r2_tabulated.txt)

[Open Trial 3 in Election Search](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=3#replay) · [Full tabulation](https://masiarek.github.io/election-search/comparisons/strict-stars-3-5-3_tabulated.txt)

## Read the opening example

**STAR counts stars, then people.** A earns 14 stars, C earns 13 and B earns 11. The two highest totals put A and C in the runoff. Three voters score A higher than C and two score C higher than A. The first voter contributes five stars to A’s total and one vote to A’s runoff tally. Its two stars for B and one for C still count in their score totals.

**RCV-IRV follows each ballot’s highest remaining choice.** A starts with one vote. B and C each have two. A leaves the race, so the first voter’s ballot moves to B. B wins 3–2. The width of a band tells you how many ballots follow that path. [Read a round report with transfers and exhausted ballots](../../../06_Other/RCV_IRV/concepts/RCV_IRV_reporting.md#visualize-the-transfers).

## Which winner looks better?

It depends on the test. **Head-to-head** asks whether the winner beats every rival one-on-one. **Most stars** asks whether the winner has the highest star total. Here the two tests pick different candidates.

**B wins every one-on-one comparison.** Three voters prefer B to A and three prefer B to C. That makes B the [Condorcet winner](../properties_and_limits/STAR_three_winner_notions.md). **A earns the most stars.** A leads B 14 to 11.

**How can both be true?** The two voters who prefer A give A a three-star lead over B each (5 to 2 and 3 to 0). The three voters who prefer B give B a one-star lead each (4 to 3, 4 to 3 and 1 to 0). A gains six stars and B gains three, so A leads by three stars. But a three-star gap and a one-star gap each count as one preference in a head-to-head comparison, so B wins it 3–2.

Try the [RCV-IRV winner](https://masiarek.github.io/election-search/star-irv.html?favor=irv&test=all#finder) or the [STAR winner](https://masiarek.github.io/election-search/star-irv.html?favor=star&test=all#finder) beating every rival. [What does “better” measure?](https://masiarek.github.io/election-search/star-irv.html#what-does-better-mean) Each search selects examples to illustrate a particular result. It cannot tell you how often that result occurs.

## When both tests favor C

In this second election, C leads with 15 stars and beats each rival 3–2. Only one voter ranks C first. RCV-IRV eliminates C, and that voter’s ballot gives A the win over B. STAR takes C to the runoff against A, where C wins.

![Five voters in Trial 8. STAR elects C over A, 3–2. C’s single first choice transfers to A, who wins RCV-IRV over B, 3–2.](https://masiarek.github.io/election-search/comparisons/strict-stars-3-5-8.svg)

[BetterVoting · BV2319](https://bettervoting.com/hmb9bj/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2319_hmb9bj_tabulated.txt)

[Play Trial 8](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=8#replay) · [Full tabulation](https://masiarek.github.io/election-search/comparisons/strict-stars-3-5-8_tabulated.txt)

[See all 19 reference elections](../../../method_comparisons/winner_tests/README.md) · [Compare seven STAR reporting styles](report_styles.html)

The diagrams use Election Search’s Rust counts. The saved reports include the original scores, Larry Hastings’s independent STAR tabulation and every RCV-IRV round. [See all seven illustrated examples](https://masiarek.github.io/election-search/star-irv.html#standard-examples).
