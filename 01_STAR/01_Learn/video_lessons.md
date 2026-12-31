# STAR Voting, step by step · Seven short videos

**Level: 101 · for voters**

**[Watch the playlist](https://www.youtube.com/playlist?list=PLTdLq9UWxGho)** · [Start with lesson 1](https://youtu.be/uRbaVV84XVE) · [Training videos](#training-videos) · [Just for fun: Ice Cream Elections](#ice-cream-elections) · [Open the STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first&report=steps)

A few friends pick one ice cream to share. Each lesson takes one question, shows the count in the [STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html) and changes a ballot to see what happens. The videos run from 1 to 2 minutes and have English captions. Showing them to a group? The [training page](hands_on/star_training.md) lists where to pause and what to ask. Learning on your own? The [guide to the nine levels](hands_on/star_levels.md) puts each video next to a screen where you can try the same idea.

| Lesson | Watch | Then try it yourself |
|---|---|---|
| 1 | [How does STAR Voting work?](https://youtu.be/uRbaVV84XVE) | [Change a score or add a voter](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first&report=steps) |
| 2 | [Why not just choose one?](https://youtu.be/CVU0t2y_YeM) | [Choose One](https://masiarek.github.io/star-voting-library/06_Other/Plurality/voting_lab/play.html?scenario=chocolate), then [the same friends with STAR](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=chocolate&report=steps) |
| 3 | [My favorite lost. Does my vote still count?](https://youtu.be/kHGFIOdkYy4) | [Remove Dan's ballot](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first&report=steps) |
| 4 | [Why have a second round?](https://youtu.be/WQz2uB_4zmo) | [Raise Ben's score for Chocolate to 5](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=surprise&report=steps) |
| 5 | [Can I give two choices the same score?](https://youtu.be/1IhxOR76O8A) | [Add a ballot with two equal scores](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first&report=steps) |
| 6 | [How to read the full count](https://youtu.be/no2Kq9dv7O4) | [Read the same report](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first&report=text) |
| 7 | [Your turn: count a STAR election](https://youtu.be/7GCf8bSUmQ0) | [Count the same six ballots](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=quiz&report=steps) |

The seven lessons show an earlier look of the Lab. The ballots and the counts are the same.

**Extra lessons**

- [What if three choices tie?](https://youtu.be/kToWqOlHixs) Three flavors get six stars each, and only two can go to the runoff. One tie rule elects Vanilla and another elects Mint. Then [try the same ballots](Tie_Breaking_STAR/tie_cases.html#BV2382).
- [Why does one runoff have two percentages?](https://youtu.be/vTPYRq_rFbk) Chocolate won with 60%. Or was it 75%? Both are right, because each percentage counts a different group of ballots. Then [open the same ballots in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=blank&choices=3&hide=text#rows=520.510.405.254.440&choice=Chocolate&choice=Vanilla&choice=Mint&draw=2.1.0).

## Training videos

Pick the style you like, or play them for your group.

| Watch | What it's like | Do it yourself |
|---|---|---|
| [STAR Voting training in 3 minutes](https://youtu.be/EK88QREmYvk) | One short video to send to a friend: how to vote, how the votes are counted, and why there's a runoff. | [Score a practice ballot](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=1) |
| [STAR Voting training: four websites](https://www.youtube.com/playlist?list=PLHImOKjmWsX0) | A trainer goes through one website at a time: [score a ballot](https://youtu.be/b6YcPmr5YI4), [change the winner](https://youtu.be/bh9Zteq0d1s), [make a real poll](https://youtu.be/kYg_opP6UlM), [learn more and teach](https://youtu.be/Qtyw5f8i_f0). Pause and try each step. 2 to 3 minutes each. | [The presenter's script](hands_on/website_training.md) |
| [STAR training on a video call](https://youtu.be/RtZ8GvupI6E) | A rehearsed call where guests vote on their phones and ask hard questions. 9 minutes. | [The 45-minute plan](hands_on/video_call_training.md) |

## Ice Cream Elections

Three short comedies in which the ice cream does the talking. They show the Lab as it looks now.

| Watch | What happens | Then try it yourself |
|---|---|---|
| [Can you guess the winner?](https://youtu.be/DZ4yhuEjYaY) | A game with six ballots. The winner changes after every one. | [Play Guess the winner](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=guess) |
| [Nobody's favorite won. Why?](https://youtu.be/Kysz5xxQXJQ) | Eight friends buy one tub. Three ways to count give three winners. | [Open the Ice cream party](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=party) |
| [Chocolate demands a recount](https://youtu.be/dHplANGoapM) | Five of nine friends love Chocolate, and Vanilla wins. | [Open Love or hate](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=love) |

**Playing with a group?** Pause *Can you guess the winner?* before each new ballot is counted. Everyone holds up a card or calls out a flavor, and each right guess earns a star, five at most.

**Question to discuss.** In the third video, which winner is fairer: the favorite of five friends, or the flavor all nine gave 4 or 5 stars?

**Keep reading.** [All six ballots of the game](../02_Examples/voting_lab/README.md#guess-the-winner) · [Ice cream party](../02_Examples/voting_lab/README.md#ice-cream-party) · [Love or hate](../02_Examples/voting_lab/README.md#love-or-hate) · [Later-no-harm](../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md)

## 1. How does STAR Voting work?

**[Watch lesson 1](https://youtu.be/uRbaVV84XVE)**

Five friends score three flavors. Lesson 1 explains the words you need for the rest: *score*, *finalist*, *automatic runoff*, *preference*, *majority* and *equal support*.

**Question to discuss.** Dan gives Mint five stars and Mint comes last. Does Dan's ballot still matter?

**Keep reading.** [The full count](../02_Examples/voting_lab/cases/cases_pages/bv2370_37w3yf_lab_first_count.md) · [BetterVoting results](https://bettervoting.com/37w3yf/results) · [Welcome to STAR Voting](STAR_start_here.md)

## 2. Why not just choose one?

**[Watch lesson 2](https://youtu.be/CVU0t2y_YeM)**

Four of seven friends want chocolate, and they get vanilla. Two similar choices split the vote when everyone may choose only one. With STAR, the chocolate fans can support both.

**Question to discuss.** Have you ever skipped your favorite because you were worried about splitting the vote?

**Keep reading.** [The spoiler effect](../../07_Concepts/topics/spoiler_effect.md) · [Choose One, also called plurality](../../07_Concepts/topics/plurality.md) · [BetterVoting results, race 2](https://bettervoting.com/9cff2d/results)

## 3. My favorite lost. Does my vote still count?

**[Watch lesson 3](https://youtu.be/kHGFIOdkYy4)**

Dan's favorite is out, so Dan's runoff vote goes to the finalist Dan scored higher. Take Dan's ballot away and the runoff ties 2–2, so Vanilla wins on total stars, 14 to 13. If Dan scores only Mint, the ballot gives neither finalist a runoff vote.

**Question to discuss.** Would you score your second choice? Why, or why not?

**Keep reading.** [Wasted votes](../../07_Concepts/topics/wasted_votes.md) · [Common misunderstandings](getting_started/common_misunderstandings.md)

## 4. Why have a second round?

**[Watch lesson 4](https://youtu.be/WQz2uB_4zmo)**

Chocolate gets the most stars, 18 to 15, and Vanilla wins the runoff 3–2. The stars find the two strongest choices. The runoff then picks the finalist more voters prefer.

**Question to discuss.** Should the winner be the choice with the most stars, or the choice more voters prefer?

**Keep reading.** [The Automatic Runoff](the_count/STAR_Automatic_Runoff.md) · [Second-round FAQ](the_count/STAR_second_round_FAQ.md) · [The full count](../02_Examples/voting_lab/cases/cases_pages/bv2299_77qq74_lab_ice_cream.md) · [BetterVoting results](https://bettervoting.com/77qq74/results)

## 5. Can I give two choices the same score?

**[Watch lesson 5](https://youtu.be/1IhxOR76O8A)**

Yes. Finn gives both finalists five stars. Both get those stars, and neither gets Finn's runoff vote. That is *equal support*. A difference of one star gives a full vote to the finalist Finn likes more.

**Question to discuss.** When would you give two choices the same score?

**Keep reading.** [Are equal-score votes discounted?](reference/are_equal_score_votes_discounted.md) · [Ways to fill in a STAR ballot](voting_styles/README.md)

## 6. How to read the full count

**[Watch lesson 6](https://youtu.be/no2Kq9dv7O4)**

This lesson reads one text report from top to bottom: the ballots, total stars, the runoff, equal support, the majority and the winner.

**Question to discuss.** Is there a line in the report you would like explained?

**Keep reading.** [Runoff percentages](the_count/runoff_percentages.md) · [STAR glossary](reference/glossary_STAR.md) · [BetterVoting results](https://bettervoting.com/37w3yf/results)

## 7. Your turn: count a STAR election

**[Watch lesson 7](https://youtu.be/7GCf8bSUmQ0)**

Six friends, four flavors and four questions. Pause at each question, write down your answer and then check it.

**Question to discuss.** Gwen joins and loves only Chocolate. Who wins now, and what decides it?

**Keep reading.** [The written version with the answers](../02_Examples/voting_lab/README.md#your-turn) · [BetterVoting results](https://bettervoting.com/9wrtc2/results) · [Count a STAR election by hand](hands_on/count_star_by_hand.md)

## Extra: What if three choices tie?

**[Watch the extra lesson](https://youtu.be/kToWqOlHixs)**

Abby, Ben and Cara give Chocolate, Vanilla and Mint six stars each. Comparing the flavors one on one leaves Chocolate out, and Vanilla wins. Counting the five-star ratings leaves Vanilla out, and Mint wins. Nobody made a mistake: the rules ask different questions.

**Question to discuss.** Which rule would you choose for your group, and when would you tell the voters?

**Keep reading.** [Three flavors tie: which rule decides?](Tie_Breaking_STAR/three_way_tie_rules.md) · [How ties are broken in STAR](Tie_Breaking_STAR/README.md) · [BetterVoting results](https://bettervoting.com/xx2f34/results)

## Extra: Why does one runoff have two percentages?

**[Watch the extra lesson](https://youtu.be/vTPYRq_rFbk)**

Chocolate gets 3 runoff votes, Vanilla gets 1, and Ella shows Equal Support. Of all 5 ballots, Chocolate has 60%. Of the 4 ballots with a preference, Chocolate has 75%. The votes never change. Only the group does.

All of Ella's stars were counted in the scoring round. Without them, Mint would be in the runoff instead of Vanilla.

**Question to discuss.** Which of the two percentages would you show first, and why?

**Keep reading.** [Percent of whom?](the_count/runoff_percentages.md#the-short-version-percent-of-whom)

**With four flavors.** [An earlier version of this lesson](https://youtu.be/gCBYJ9jmSp8) uses a poll with Strawberry. See [the full count](../02_Examples/cases/cases_pages/bv2372_tkp82b_strawberry_joins.md) and the [BetterVoting results](https://bettervoting.com/tkp82b/results).

## Teaching with the videos

Play one lesson, stop before the count and ask everyone to predict the winner. Then open the link next to it and let someone change a score. After lesson 7, [compare STAR with other methods](voting_method_lessons.md), [make your own poll on BetterVoting](bettervoting_lessons.md) or [run a paper-ballot demo](hands_on/running_a_paper_ballot_demo.md).

**More of our videos.** [BetterVoting, step by step](https://www.youtube.com/playlist?list=PLTUYP_CNWz90), four on making a poll and reading the results · [Choosing a voting method](https://www.youtube.com/playlist?list=PLP84PWIXWzJQ), seven on what makes a count good

**From other people.** [How Does STAR Voting Work?](https://www.youtube.com/watch?v=fKg0fRL88zc) by the [Equal Vote Coalition](https://www.equalvote.org/) · [Videos and guides from other sources](reference/STAR_resources.md)

The ballots are made-up practice ballots. The voices in the videos are synthetic.

---

*Up: [STAR concept pages](README.md) · [Welcome to STAR Voting](STAR_start_here.md) · [All practice elections](../02_Examples/voting_lab/README.md)*
