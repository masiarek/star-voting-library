# Reporting a single-winner STAR result · one election, eight views

**Level: 101 → 201 · for voters**

Six friends scored four ice cream flavors. **Strawberry won.** This page reports that one result eight ways, from a single sentence to the full ballots, and shows who each view is for.

[Which view when?](#which-view-when) · [The eight views](#the-eight-views) · [Traps](#traps) · [Checklist](#before-you-share-a-result) · [Your turn](#your-turn)

For a result decided by a draw, [follow six ballots through a 0–0 runoff](draw_and_close_seat.md#star-standard). For a committee, [read all three seats in one table](draw_and_close_seat.md#bloc-standard).

## Which view when?

Start from the question people are asking.

| Someone asks | Show | Good for |
|---|---|---|
| Who won? | [1 · One sentence](#1-one-sentence) | Announcements, social posts, news |
| How did it win? | [2 · A picture](#2-a-picture) | Slides, handouts, a room of newcomers |
| How does the count work? | [3 · Step by step](#3-step-by-step) | Classes, first-time voters |
| Can I paste it somewhere? | [4 · A text record](#4-a-text-record) | Email, chat, meeting minutes |
| How close was it? | [5 · The runoff numbers](#5-the-runoff-numbers) | Reporters, debates |
| Would it beat the others too? | [6 · Head-to-head](#6-head-to-head) | People comparing voting methods |
| Was the winner widely liked? | [7 · Score distribution](#7-score-distribution) | The candidates, analysts |
| Can I check it? | [8 · The ballots and the full count](#8-the-ballots-and-the-full-count) | Auditors, officials, the curious |

**Most people need views 1 and 2.** Put them first and link to the rest. Everyone gets the answer straight away, and nobody who wants the details is left out.

**Where to find them.** In the [STAR Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=quiz&report=steps), the bars give you view 2 and the text report covers views 3 and 5. Its **Step by step** link opens views 3 and 5 to 8 for the ballots on your screen, including scores you changed. A BetterVoting results page shows views 2 and 5. The Library's full count pages have views 5 to 8.

## The eight views

### 1 · One sentence

> **Strawberry wins, beating Chocolate 3–2 in the automatic runoff.** One voter scored them equally. Chocolate had the most stars.

Name the winner first, then the runoff count. Add the voters who scored both finalists equally, if there are any. If another choice had the most stars, say so, because someone will notice.

### 2 · A picture

<img src="../../02_Examples/voting_lab/cases/img/bv2371_9wrtc2_lab_your_turn_star.svg" width="380" alt="STAR. Total stars Chocolate 22, Vanilla 9, Mint 14, Strawberry 20. Chocolate and Strawberry advance. Runoff Chocolate 2, Strawberry 3, equal support 1. Strawberry wins.">

The bars add up the stars. The tiles below show the runoff, one tile per ballot. Every number is printed, so the picture still works on paper or in a screenshot.

### 3 · Step by step

| Voter | Chocolate | Vanilla | Mint | Strawberry | Runoff vote |
|---|:-:|:-:|:-:|:-:|---|
| Abby | 5 | 3 | 0 | 1 | Chocolate |
| Ben | 5 | 1 | 0 | 2 | Chocolate |
| Cara | 2 | 0 | 4 | 5 | Strawberry |
| Dan | 2 | 1 | 5 | 3 | Strawberry |
| Ella | 3 | 0 | 5 | 4 | Strawberry |
| Finn | 5 | 4 | 0 | 5 | Equal Support |
| **Total stars** | **22** | **9** | **14** | **20** | |

1. **Add the stars.** Chocolate 22, Strawberry 20, Mint 14, Vanilla 9.
2. **The top two advance.** Chocolate and Strawberry are the finalists.
3. **Look at each ballot again.** It gives one vote to the finalist it scored higher. Finn scored them equally, so that ballot adds a vote to neither.
4. **Count those votes.** Strawberry 3, Chocolate 2. Strawberry wins.

Follow one voter to make it stick. Dan's favorite was Mint, which didn't advance. Dan's ballot still counted in the runoff, for Strawberry. You can [change these ballots in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=quiz&report=steps) and watch the count move.

### 4 · A text record

```text
STAR RESULT · Six friends and four flavors
Winner: Strawberry
Ballots: 6 · Status: final, voting closed
Stars: Chocolate 22 · Strawberry 20 · Mint 14 · Vanilla 9
Runoff: Strawberry 3 · Chocolate 2 · Equal Support 1
```

Plain text survives copying, and a screen reader can read it. Always keep the number of ballots and the status.

### 5 · The runoff numbers

| Runoff | Votes | Of all 6 ballots | Of the 5 with a preference |
|---|:-:|:-:|:-:|
| **Strawberry** | **3** | 50% | **60%** |
| Chocolate | 2 | 33% | 40% |
| Equal Support | 1 | 17% | |

The same three votes are 50% or 60%. Both are right, and **the last column decides the winner**. BetterVoting calls these columns *% Runoff Votes* and *% Between Finalists*. [Why there are two percentages](../the_count/runoff_percentages.md).

### 6 · Head-to-head

| Strawberry against | Prefer Strawberry | Prefer the other | Equal |
|---|:-:|:-:|:-:|
| Chocolate | 3 | 2 | 1 |
| Vanilla | 5 | 1 | 0 |
| Mint | 4 | 2 | 0 |

Strawberry beats every rival one-on-one, which makes it the [Condorcet winner](../properties_and_limits/STAR_three_winner_notions.md). Only the Chocolate row decided this election. The others answer "what if?", so keep them out of a short report. [Read the full matrix](reporting_LH/matrix.md).

### 7 · Score distribution

| Flavor | 5 | 4 | 3 | 2 | 1 | 0 | Stars | Average |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Chocolate | 3 | 0 | 1 | 2 | 0 | 0 | 22 | 3.7 |
| Strawberry | 2 | 1 | 1 | 1 | 1 | 0 | 20 | 3.3 |
| Mint | 2 | 1 | 0 | 0 | 0 | 3 | 14 | 2.3 |
| Vanilla | 0 | 1 | 1 | 0 | 2 | 2 | 9 | 1.5 |

Each cell counts ballots. **Mint divides the group:** three voters gave it 4 or 5 stars and three gave it 0. Totals and averages hide that. [Read a score distribution](reporting_LH/score_distribution.md) · [Which average?](score_averages.md)

### 8 · The ballots and the full count

Someone who wants to check the result needs the ballots without names, the rules for ties and a count to compare with. This election has all three.

- [BetterVoting results](https://bettervoting.com/9wrtc2/results), with a download of the ballots
- [The Library's full count](../../02_Examples/voting_lab/cases/cases_pages/bv2371_9wrtc2_lab_your_turn.md), from a separate program
- [How to read that report](../../../07_Concepts/tabulation_engines/LH_starvote/reading_a_star_report.md), line by line

Two independent counts that agree are worth more than one long report. If their totals differ, check [how each one treats a ballot with equal scores](reporting_diff_BV_LH.md) first.

## Traps

**Calling stars votes.** Chocolate got 22 *stars*, not 22 votes. Stars choose the finalists. Votes choose the winner.

**A percentage with nothing behind it.** "Strawberry won with 50%" sounds like a tie. Say "3 of the 5 voters with a preference (60%)".

**Calling Equal Support an abstention.** Finn gave both finalists 5 stars. That added 10 stars to the scoring round. Finn simply had no preference between those two.

**Leading with the star leader.** "Chocolate came first but lost" makes the count sound broken. Start with the winner, then explain: more voters preferred Strawberry when it came down to two.

**Reporting an open poll as final.** Say "so far", with the time and the number of ballots. BetterVoting writes *Preliminary results* until voting closes, then *Official results*.

**Hiding a tie.** Say that it was a tie and which rule broke it. If every voter scored the finalists equally, there is no percentage to give. BetterVoting then shows [`NaN%`](https://github.com/Equal-Vote/bettervoting/issues/1035), a computer's way of saying it can't divide zero by zero. Write "no voter preferred one finalist to the other". [How ties are reported](reporting_ties.md).

**Percentages for a handful of people.** With 5 or 6 voters, "3–2" is clearer than "60% to 40%". With hundreds, lead with the percentage and print the count beside it.

## Before you share a result

[Choose a file format and check the evidence](reporting_formats.md) · [Try these six ballots in the audit view](report_styles.html#case=six-friends&style=audit)

- The winner is named first.
- Stars and votes are never mixed up.
- Every percentage says what it is out of.
- Equal Support is shown if it isn't zero.
- A tie, or a winner without the most stars, is explained in one sentence.
- The number of ballots and the status are there: still open, or final.
- There is a link to the full count.

## Your turn

### Write the sentence

Five friends scored three flavors. Chocolate got 18 stars, Vanilla 15 and Mint 6. In the runoff, three voters preferred Vanilla, two preferred Chocolate and nobody scored them equally. Report the result in one or two sentences.

<details markdown="1">
<summary>Answer</summary>

"Vanilla wins, beating Chocolate 3–2 in the automatic runoff. Chocolate had the most stars." There is no Equal Support to mention. This is the [ice cream case](../../02_Examples/voting_lab/cases/cases_pages/bv2299_77qq74_lab_ice_cream.md).

</details>

### Fix the report

"Chocolate got 22 votes but Strawberry won with only 50%." Find three problems.

<details markdown="1">
<summary>Answer</summary>

The 22 are stars, not votes. The 50% doesn't say what it is out of, and among voters with a preference it is 60%. The winner should come first. Better: "Strawberry wins, beating Chocolate 3–2 in the runoff. One voter scored them equally, and Chocolate had the most stars."

</details>

### Report a tie

A poll has just opened. The only ballot gives Milk Chocolate and Dark Chocolate 5 stars each and everything else less. BetterVoting's random order picks Milk. What do you report?

<details markdown="1">
<summary>Answer</summary>

"One vote so far. Milk and Dark Chocolate are tied, and a random draw puts Milk first for now." No percentages: nobody has preferred one to the other yet. Better still, wait for more votes.

</details>

## Where this advice comes from

The [Center for Civic Design](https://civicdesign.org/reports/research-for-media-reporting-on-rcv-elections/) tested ways of showing ranked choice results with people on the street in New York. They looked at the visuals first, then the header, then the text. They called their favorite displays simple, and found displays with many sets of data too complex. A [follow-up article](https://civicdesign.org/design-and-text-can-work-together-to-make-rcv-election-status-and-results-clear/) says many voters can't tell whether results are final. Those studies were about ranked choice voting in the news. We haven't found one that tests STAR results, so treat the order on this page as a good starting point and try it on a friend.

**Go further:** [Compare seven report designs](report_styles.html) on nine elections of different sizes · [Read a BetterVoting results page](../../../07_Concepts/tabulation_engines/BV/reading_a_bv_results_page.md) · [All reporting pages](README.md)
