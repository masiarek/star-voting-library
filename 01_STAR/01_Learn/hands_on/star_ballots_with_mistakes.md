# STAR ballots with mistakes

**Level: 101 · for voters**

It's hard to spoil a STAR ballot, but people do make mistakes on paper. Here are eleven ballots. Some only look wrong, some have a mistake you can still read, one is unclear, and two have a mistake nobody can see.

**Read each line by itself.** If the Mint line is unclear, the scores for Chocolate and Vanilla still count. On a choose-one ballot, two marks usually spoil the whole vote.

The rule numbers come from the [STAR Voting technical specifications](https://www.starvoting.org/technical_specifications), version 1.3, written by the people who promote STAR. Section 5 is about mistakes.

[Looks wrong, but it's fine](#looks-wrong-but-its-fine) · [Blank, or a real vote?](#blank-or-a-real-vote) · [You can still read it](#a-mistake-you-can-still-read) · [Unclear](#unclear) · [Can one line decide it?](#can-one-unclear-line-change-the-winner) · [Nobody can see it](#mistakes-nobody-can-see) · [Test yourself](#test-yourself)

## Looks wrong, but it's fine

| Ballot | How it counts |
|:--|:--|
| <img src="img/mistake_equal_scores.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Abby: two equal scores: Chocolate 5, Vanilla 5, Mint 2."> | **5, 5 and 2.** Equal scores are allowed. |
| <img src="img/mistake_blanks.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ben: two blank lines: Chocolate 4, Vanilla left blank (counts as 0), Mint left blank (counts as 0)."> | **4, 0 and 0.** A blank line counts as 0. |
| <img src="img/mistake_no_five.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Cara: no 5 and no 0: Chocolate 3, Vanilla 1, Mint 2."> | **3, 1 and 2.** You don't have to use 5 or 0. Chocolate gets 3 stars here, not 5. |

## Blank, or a real vote?

| Ballot | How it counts |
|:--|:--|
| <img src="img/mistake_all_blank.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Jade: every line blank: Chocolate left blank (counts as 0), Vanilla left blank (counts as 0), Mint left blank (counts as 0)."> | **An abstention.** Jade turned in a ballot and gave no opinion. |
| <img src="img/mistake_all_zeros.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Kai: 0 for every flavor: Chocolate 0, Vanilla 0, Mint 0."> | **0, 0 and 0.** Kai marked every line, and says no to all three. |

Neither ballot changes who wins, because each one treats every flavor the same. The report should still say which is which.

**A blank line isn't an abstention.** Ben left two lines blank, and they simply count as 0. A standard STAR ballot has no way to abstain on one flavor. (Our practice [STAR Voting Room](../../02_Examples/voting_lab/room.html#abstentions) can switch that on, so a class can compare rules.) An unclear line isn't an abstention either: Gina, below, did try to score Mint.

**People disagree about all zeros.** This Library counts Kai's ballot as a real vote. The specification says that when a ballot has several races, a race with only zeros or blanks doesn't count as a vote in that race (rule 1.p). BetterVoting goes further: it reports any ballot with the [same score for everyone](../voting_styles/same_score_for_all.md) as an abstention, even 5, 5 and 5. [See an election where every ballot is like that](../voting_styles/same_score_for_all.md#when-every-ballot-is-same-score-for-all), or read more about [abstentions, zeros and None of the Above](../properties_and_limits/abstention_vs_zero_vs_nota.md).

## A mistake you can still read

| Ballot | How it counts |
|:--|:--|
| <img src="img/mistake_filled_up_to_three.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Dan: 1, 2 and 3 filled. Chocolate 5 filled; Vanilla 1 filled, 2 filled, 3 filled; Mint 0 filled."> | **5, 3 and 0.** Dan filled the bubbles from the bottom up, like stars in a review. The highest one counts (rule 5.c). |
| <img src="img/mistake_crossed_out.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ella: 4 crossed out. Chocolate 5 filled; Vanilla 2 filled; Mint 1 filled, 4 filled and crossed out."> | **5, 2 and 1.** The X says “ignore this one” (rule 5.b). |
| <img src="img/mistake_check_marks.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Finn: check marks. Chocolate 0 with a check mark; Vanilla 3 with a check mark; Mint 5 with a check mark."> | **0, 3 and 5.** The meaning is clear, so it counts (rule 5.a). A scanner might miss the check marks, so a person should look. |

## Unclear

| Ballot | How it counts |
|:--|:--|
| <img src="img/mistake_one_and_four.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Gina: 1 and 4 filled. Chocolate 5 filled; Vanilla 2 filled; Mint 1 filled, 4 filled."> | **5, 2 and an invalid line.** Is Mint a 1 or a 4? With a 4, this ballot prefers Mint to Vanilla. With a 1, it prefers Vanilla. |

1. Look for another mark that shows which one Gina meant (rule 5.b).
2. If there isn't one, let the voter fix it, if your rules allow it and you can still tell whose ballot it is (rule 5.d). With a secret ballot in the box, you usually can't.
3. If nobody can ask, use the rule you agreed on before the count. The specification doesn't give one. [Our paper demo](running_a_paper_ballot_demo.md) writes 0 for that line and makes a note.

Chocolate's 5 and Vanilla's 2 count either way.

## Can one unclear line change the winner?

Yes, in a close election. Here are Gina's ballot and two more:

| | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| Leo | 0 | 5 | 1 |
| Mia | 0 | 1 | 5 |
| Gina | 5 | 2 | 1 and 4 filled |

Vanilla and Mint are the finalists however you read Gina's line.

- Read it as **0 or 1**, and Vanilla wins the runoff 2–1.
- Read it as **4**, and Mint wins 2–1.

So agree on the rule before anyone counts. If you choose after you know the result, people will ask why.

[Full count](../../02_Examples/cases/cases_pages/bv2394_6pd6rk_one_unclear_line.md) · [BetterVoting result](https://bettervoting.com/6pd6rk/results). BetterVoting takes one score per line, so Gina's Mint line is blank there.

## Mistakes nobody can see

| Ballot | How it counts |
|:--|:--|
| <img src="img/mistake_wrong_line.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Hugo: wrong line: Chocolate 0, Vanilla 5, Mint left blank (counts as 0)."> | **0, 5 and 0.** Hugo loves Mint, but the 5 is on the Vanilla line. |
| <img src="img/mistake_scale_reversed.png" width="330" style="min-width:330px" alt="A 0–5 STAR ballot — Ivy: 1 for first choice: Chocolate 2, Vanilla 3, Mint 1."> | **2, 3 and 1.** Mint is Ivy's first choice, so Ivy marked 1, as you would when ranking. Vanilla, Ivy's last choice, gets the most stars. |

Both ballots look perfect, so they're counted as marked. Only the voter could catch these, before turning the ballot in.

## How often does this happen?

We don't know. We haven't found a study of STAR ballots on paper.

The closest one we found is an online experiment with more than 6,000 people in the USA in 2020. People got a choose-one ballot, a ranked ballot, or a ballot that grades each candidate from 0 to 4. The ranked and graded ballots had more small mistakes than the choose-one ballot, but they weren't more likely to be impossible to count. The study put a ballot with the same grade for everyone in that last group, and we wouldn't. [J. S. Maloy and Matthew Ward, 2021](https://doi.org/10.17645/pag.v9i2.3938).

## What helps

- Print “Fill in one bubble on each line” above the scores.
- Keep the words Worst and Best above the numbers. They're there for Ivy.
- Tell voters: if you make a mistake, ask for a new ballot.
- Agree on the rules before the count starts, and write them down.
- Keep a list of every ballot a person had to judge.

Online, BetterVoting takes one score per line, so what happened to Dan, Ella, Finn and Gina can't happen there. Hugo's and Ivy's mistakes still can.

## How to write it in a file

Voters never see these characters. They're for our [election files](../../../YAML_library/README.md), so the record says what was on the paper. All of them add 0 stars.

| What was on the paper | One line | The whole ballot |
|---|:-:|:-:|
| Nothing marked | `-` | `-` on every line |
| The voter chose to skip the race | | `~` on every line |
| Marks you can't read as one score | `!` | `?` on every line |
| Spoiled, and the voter got a new ballot | | `%` on every line |

Our reports list spoiled ballots apart from abstentions. If a ballot has no line anyone can read, the whole ballot is spoiled.

There's also `&`, for practice rules that let a voter abstain on one choice.

## Still open

The specification doesn't say what to do with 3 and 4 filled on one line, or with 1 and 4 when there's no other mark and nobody to ask. Anyone who builds a STAR scanner will need an answer: see [question 2 for election officials](../../../07_Concepts/tabulation_engines/certifying_star_software.md#the-questions-to-ask-first-and-who-can-answer-them).

## Test yourself

1. On the Mint line, 2 and 5 are filled, with an X over the 5. What's the score?
2. On the Vanilla line, 1, 2, 3 and 4 are filled. What's the score?
3. On the Chocolate line, 2 and 5 are filled, with no other mark. What's the score?
4. A ballot gives 3 stars to every flavor. Is it an abstention?

<details>
<summary>Open the answers</summary>
<p>1. 2 stars. The X takes back the 5.</p>
<p>2. 4 stars. The bubbles are filled from the bottom up, so the highest one counts.</p>
<p>3. It's unclear. Look for another mark, ask the voter if you can, and otherwise use the rule you agreed on before the count.</p>
<p>4. No. It's a real vote that shows no preference.</p>
</details>

**Next:** [Count a STAR election by hand](count_star_by_hand.md) · [Vote and count on paper](running_a_paper_ballot_demo.md) · [Thirteen ways to fill in a STAR ballot](../voting_styles/README.md)
