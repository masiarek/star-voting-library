# Choosing a voting method, step by step · Seven short videos

**Level: 101 · for voters**

**[Watch the playlist](https://www.youtube.com/playlist?list=PLP84PWIXWzJQ)** · [Start with lesson 1](https://youtu.be/JQq6F_ViJUQ) · [Compare the methods yourself](../../method_comparisons/README.md) · [STAR Voting Hub](https://masiarek.github.io/star-voting-library/hub/)

Nine friends pick one ice cream. Their ballots stay the same and the winner changes with the count. So what makes one way of counting better than another? Each lesson takes one question and has a place to stop and decide. The videos run from 1 to 2 minutes and have English captions, and every lesson is written out below.

New to STAR Voting? [Start with the count](STAR_start_here.md) or [watch seven short videos](video_lessons.md).

**Who is talking?** We like STAR Voting. The five questions below come from the [Equal Vote Coalition](https://www.equalvote.org/criteria), which promotes STAR. The authors of the study in lesson 4 support STAR too. Lesson 7 makes the case against it.

| Lesson | Watch | Then try it yourself |
|---|---|---|
| 1 | [What makes a voting method good?](https://youtu.be/JQq6F_ViJUQ) | [Open the nine ballots](https://bettervoting.com/7223mh/results) |
| 2 | [What does an accurate result look like?](https://youtu.be/-HbYFVx1IP0) | [Change a score in the STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first&report=steps) |
| 3 | [Why can't a method pass every test?](https://youtu.be/kjbtZo0B4SY) | [Read the tests side by side](../../07_Concepts/topics/criteria_at_a_glance.md) |
| 4 | [Can you measure a voting method?](https://youtu.be/KKuyxzE7sLE) | [Run your own simulated elections](https://masiarek.github.io/election-search/simulate.html) |
| 5 | [Why was STAR Voting invented?](https://youtu.be/D_oTy1p3S6I) | [Fill in a practice ballot](https://masiarek.github.io/star-secure-spec/practice.html) |
| 6 | [Can you follow the count?](https://youtu.be/Njx44GX0pqk) | [Count an election by hand](hands_on/count_star_by_hand.md) |
| 7 | [What's the catch?](https://youtu.be/FjhNGZgJM0I) | [Run a poll with your friends](https://bettervoting.com) |

## 1. What makes a voting method good?

**[Watch lesson 1](https://youtu.be/JQq6F_ViJUQ)**

| Friend | Chocolate | Vanilla | Mint |
|---|:---:|:---:|:---:|
| Anna, Ben, Carla, Dan | 5 | 3 | 0 |
| Emma, Frank, Grace | 0 | 3 | 5 |
| Hugo, Ivy | 3 | 5 | 1 |

If everyone names one favorite, Chocolate wins with 4 votes. Mint gets 3 and Vanilla gets 2. With STAR Voting, Vanilla gets 31 stars, Chocolate 26 and Mint 17. Vanilla then wins the runoff 5–4. Nobody changed their mind between the two counts.

Equal Vote asks five questions about any voting method:

- **Equal.** Does every vote have the same weight?
- **Honest.** Is an honest vote your best vote?
- **Accurate.** Does the winner represent the voters?
- **Expressive.** Can you show how much you like each choice?
- **Simple.** Can people understand it and check the count?

**Question to discuss.** Would you add a question, or take one away?

**Keep reading.** [All the counts for these nine ballots](../../method_comparisons/center_squeeze/cases/cases_pages/bv2337_7223mh_center_squeeze_ice_cream.md) · [Choose One, also called plurality](../../07_Concepts/topics/plurality.md)

## 2. What does an accurate result look like?

**[Watch lesson 2](https://youtu.be/-HbYFVx1IP0)**

Ask how each friend feels about the winner.

| If the winner is | Gave it 5 | Gave it 3 | Gave it 0 | Total stars |
|---|:---:|:---:|:---:|:---:|
| Chocolate | 4 friends | 2 friends | 3 friends | 26 |
| Vanilla | 2 friends | 7 friends | nobody | 31 |

Vanilla also wins when you ask everyone "Chocolate or Vanilla?", 5–4. First choices alone would never show this, because Vanilla comes last there.

So an accurate winner represents as many voters as possible, as well as possible. That is close to how the [2023 study](reference/wolk_quinn_ogren_2023.md) describes an ideal winner.

**The two answers can disagree.** Sometimes the choice with the most stars is not the one more voters prefer. Fair people disagree about who should win then. Try it with [The Black Curtain](../../method_comparisons/black_curtain/README.md). In its first election all five voters give B 8 out of 9, but three of them like C a little more. STAR picks C, and simply adding the scores picks B. Who should win?

**Question to discuss.** Which matters more to you, the total stars or the one-on-one vote?

**Keep reading.** [Three notions of "winner"](properties_and_limits/STAR_three_winner_notions.md) · [Why STAR has a second round](the_count/STAR_second_round_FAQ.md)

## 3. Why can't a method pass every test?

**[Watch lesson 3](https://youtu.be/kjbtZo0B4SY)**

| Friend | First | Second | Third |
|---|---|---|---|
| Abby | Chocolate | Vanilla | Mint |
| Ben | Vanilla | Mint | Chocolate |
| Cara | Mint | Chocolate | Vanilla |

Chocolate beats Vanilla 2–1. Vanilla beats Mint 2–1. And Mint beats Chocolate 2–1 ([see it on BetterVoting](https://bettervoting.com/2cyyxj/results)). The group goes in a circle, so whoever wins, two of the three friends would rather have something else.

Say Chocolate wins. Take Vanilla off the menu and Mint beats Chocolate 2–1. A flavor that lost would change the winner. BetterVoting has to draw a winner at random here, so look at the one-on-one votes and not at who won.

In 1950 [Kenneth Arrow](../../07_Concepts/topics/arrow_theorem_and_star.md) proved that with three or more choices, no method based on rankings can always keep three promises that sound fair:

1. If everyone prefers one choice to another, the result agrees.
2. A third choice never changes the order of the other two.
3. No single voter decides everything.

Star ballots say more than rankings, so his proof doesn't cover them. A [later proof](../../07_Concepts/topics/gibbard_satterthwaite_theorem.md) does: every fair method sometimes rewards voters for strategy.

Here are three famous tests. There are many more, and STAR passes some of the others.

| Test | Instant runoff | Approval | Ranked Robin | STAR |
|---|:---:|:---:|:---:|:---:|
| A backup can never hurt your favorite | ✓ | ✗ | ✗ | ✗ |
| Your favorite can always get your top score or rank | ✗ | ✓ | ✗ | ✗ |
| A choice that beats every rival one-on-one always wins | ✗ | ✗ | ✓ | ✗ |

A checklist can't tell you if a problem is common or one in a thousand. So ask how often a method goes wrong, and how badly.

**Question to discuss.** Which of the three tests would you want a method to pass?

**Keep reading.** [The three ballots, counted](../../05_Ranked_Robin/02_Examples/cases/cases_pages/bv2375_2cyyxj_1_three_flavors_circle.md) · [Every test, side by side](../../07_Concepts/topics/criteria_at_a_glance.md) · [Backups and favorites](../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md)

## 4. Can you measure a voting method?

**[Watch lesson 4](https://youtu.be/KKuyxzE7sLE)**

A computer can invent thousands of groups of voters. It knows what each voter thinks, so it knows which choice is best for the whole group. Then it runs the election and checks how close the winner comes. A method that always finds the best winner scores 100%. Picking at random scores 0%. A score of 80% doesn’t mean the best choice wins 80% of the time. [See why, with ice cream](../../07_Concepts/topics/what_makes_a_good_winner.md#what-does-a-score-of-80-mean).

Researchers have done this since the 1980s. These numbers come from a [study published in 2023](https://link.springer.com/article/10.1007/s10602-022-09389-3) with 10,000 simulated elections and six candidates in each. We read them from its Figure 3, so take them as "about".

| Method | Voters just vote honestly | Voters think about who can win |
|---|:---:|:---:|
| Choose One | 70% | 85% |
| Instant runoff | 92% | 92% |
| Approval | 94% | 98% |
| STAR | 98% | 99% |
| Smith/Minimax, a ranked method | 99% | 97% |

**Two warnings.** These voters are made up. And the authors support STAR Voting. Their code is public, so other people can check it.

**Question to discuss.** What would convince you that simulated voters are close enough to real ones?

**Keep reading.** [What the 2023 study did](reference/wolk_quinn_ogren_2023.md) · [How these simulations work](../../07_Concepts/topics/vse_sim.md) · [Which model you pick matters](../../07_Concepts/topics/election_simulation_models.md)

## 5. Why was STAR Voting invented?

**[Watch lesson 5](https://youtu.be/D_oTy1p3S6I)**

Give every flavor zero to five stars, and the most stars wins. That simple rule is called [Score Voting](../../06_Other/Range/README.md). Abby gives Chocolate 5 and Vanilla 4. That's honest, but those four stars could help Vanilla beat Chocolate. So Abby is tempted to give Vanilla 0.

In 2014 Mark Frohnmayer, in Oregon, suggested a second step. Add the stars, and the top two go on. Then your ballot is one full vote for the finalist you scored higher. Abby can give Vanilla four stars and still vote for Chocolate if those two meet.

How does STAR do on the five questions?

- **Equal.** Take Abby's ballot, 5, 4, 0, and give the next voter the exact opposite, 0, 1, 5. Every flavor gets five stars and the two runoff votes cancel out.
- **Honest.** In the 2023 study, scoring your favorite lower did more harm than good on average.
- **Accurate.** It scored near the top.
- **Expressive.** You can score every choice.
- **Simple.** You add, and then you compare two.

**Question to discuss.** Would you give your second choice 4 stars, or fewer?

**Keep reading.** [A short history of STAR Voting](STAR_history.md) · [An equally weighted vote](properties_and_limits/equally_weighted_vote.md)

## 6. Can you follow the count?

**[Watch lesson 6](https://youtu.be/Njx44GX0pqk)**

**Can you explain it in one breath?**

- **Choose One.** The most votes wins.
- **Approval.** Check every choice you like. The most checks wins.
- **STAR.** Add the stars. Then the top two go head to head.
- **Instant runoff.** Drop the last choice and move its ballots to the next one. Repeat until someone has more than half.

**Can you count it close to home?** The nine friends sit at two tables, and each table counts its own ballots. Anna, Ben, Carla, Emma and Hugo are at table 1.

| | Table 1 | Table 2 | Together |
|---|:---:|:---:|:---:|
| Chocolate, stars | 18 | 8 | 26 |
| Vanilla, stars | 17 | 14 | 31 |
| Mint, stars | 6 | 11 | 17 |
| Prefer Vanilla to Chocolate | 2 | 3 | 5 |
| Prefer Chocolate to Vanilla | 3 | 1 | 4 |

Every table can post its numbers, and anyone can add them up. A table doesn't know yet who the finalists are, so it writes down the one-on-one votes for every pair.

Now try instant runoff. The first choices add up to Chocolate 4, Mint 3 and Vanilla 2, so Vanilla is out. Where do its two ballots go next? The totals can't tell you. Someone has to look at the ballots again, after hearing from every table. That's why the ballots, or copies of them, often go to one central place.

**To be fair.** Choose One and Approval are easier to add up than STAR. They need one number for each choice.

**Question to discuss.** Who would you want to count your ballot, and where?

**Keep reading.** [Central tabulation and local counting](../../07_Concepts/topics/central_tabulation.md) · [Adding up a STAR election](properties_and_limits/STAR_summability.md)

## 7. What's the catch?

**[Watch lesson 7](https://youtu.be/FjhNGZgJM0I)**

1. **Some tests are promises.** With instant runoff, a backup choice can never hurt your favorite. STAR can't promise that. If that promise matters most to you, being accurate on average won't replace it.
2. **Simulated voters aren't real voters.** Change how they behave and the numbers move. In the same study a ranked method did just as well as STAR.
3. **Look at who is talking.** The five questions and the study come from people who promote STAR. So do these lessons.
4. **STAR is young.** Parties and clubs use it. Voters turned it down in Lane County, Oregon, in 2018 and in Eugene and Oakridge in 2024. Instant runoff has been used in Australia for more than a hundred years.

We still like STAR because we think it does well on all five questions. It isn't perfect on any of them.

**Your answer can lead somewhere else.** If simple matters most, you might like [Approval](../../04_Approval/01_Learn/approval_voting.md). If beating every rival one-on-one matters most, look at [Ranked Robin](../../05_Ranked_Robin/README.md).

**Question to discuss.** Which of the five questions matters most to you?

**Keep reading.** [STAR's honest limits](properties_and_limits/STAR_honest_limits.md) · [The tests STAR fails](properties_and_limits/star_criteria_failures.md) · [STAR for skeptics](getting_started/star_for_skeptics.md)

---

The friends and their ballots are made up. The voice in the videos is synthetic.

**Teaching with these lessons?** [The approach, topics and full video scripts](voting_method_scripts.md)

*Up: [STAR concept pages](README.md) · [Welcome to STAR Voting](STAR_start_here.md) · [STAR Voting, step by step](video_lessons.md)*
