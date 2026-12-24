# Choosing a voting method · Approach, topics and scripts

**Level: 101 · for presenters**

[Watch the playlist](https://www.youtube.com/playlist?list=PLP84PWIXWzJQ) · [Read the seven lessons](voting_method_lessons.md) · [Jump to the scripts](#video-1) · [STAR Voting Hub](https://masiarek.github.io/star-voting-library/hub/)

This is the plan behind seven short videos, with every script in full. The videos are a first version. Change a script here first, then we record it again.

## The idea

What does it mean for a voting method to be accurate and representative? For a long time people answered with lists of tests a method passes or fails. Arrow's theorem shows that no method based on rankings can pass them all. Computer simulations ask something else: how close does each method come to the best winner? STAR Voting is much younger, and [simulations helped shape it](STAR_history.md).

Videos 1 to 5 tell that story. Video 6 adds a question that numbers alone don't answer: can people follow the count and check it close to home? Video 7 argues against STAR.

| Video | Title | Topic | Length | Link |
|---|---|---|---|---|
| 1 | [What makes a voting method good?](#video-1) | Five questions to ask about any voting method | 1:20 | [Watch](https://youtu.be/JQq6F_ViJUQ) |
| 2 | [What does an accurate result look like?](#video-2) | Accurate and representative | 1:13 | [Watch](https://youtu.be/-HbYFVx1IP0) |
| 3 | [Why can't a method pass every test?](#video-3) | Voting criteria and Arrow's theorem | 1:40 | [Watch](https://youtu.be/kjbtZo0B4SY) |
| 4 | [Can you measure a voting method?](#video-4) | Statistical analysis | 1:33 | [Watch](https://youtu.be/KKuyxzE7sLE) |
| 5 | [Why was STAR Voting invented?](#video-5) | How STAR Voting came about | 1:33 | [Watch](https://youtu.be/D_oTy1p3S6I) |
| 6 | [Can you follow the count?](#video-6) | Simple counts, and counting close to home | 1:47 | [Watch](https://youtu.be/Njx44GX0pqk) |
| 7 | [What's the catch?](#video-7) | The case against STAR | 1:33 | [Watch](https://youtu.be/FjhNGZgJM0I) |

## The approach

- **One small story.** Nine friends choose one ice cream. Their ballots stay the same in videos 1, 2 and 6, so people only learn them once. Video 3 has its own three voters, because three are enough to make a circle.
- **One question per video.** Each one stops for a few seconds and asks the viewer to decide before the answer appears.
- **One narrator.** The narrator talks straight to the viewer. A version with two voices, a teacher and a student who asks questions, is possible.
- **Five questions hold it together.** Equal, honest, accurate, expressive and simple, from the [Equal Vote Coalition](https://www.equalvote.org/criteria). They appear in video 1 and come back in 5 and 7.
- **Say who is talking.** Videos 1, 4 and 7 tell viewers that the questions, the study and the series come from people who support STAR.
- **Every number can be checked.** The [nine friends](https://bettervoting.com/7223mh/results) and the [circle of three](https://bettervoting.com/2cyyxj/results) are on BetterVoting, and the study is [free to read](https://link.springer.com/article/10.1007/s10602-022-09389-3).

## What we were careful about

- **Arrow's theorem.** It covers methods based on rankings, so star ballots fall outside it. That doesn't make STAR perfect. A [later proof](../../07_Concepts/topics/gibbard_satterthwaite_theorem.md) says every fair method sometimes rewards strategy, and video 3 says so.
- **"This held voting reform back for decades."** The video says only that people can argue about tests "for a very long time". The [2023 study](reference/wolk_quinn_ogren_2023.md) goes further. It says that comparing methods has mostly meant pass-or-fail tests, and calls that habit "more divisive than constructive". That's the view of authors who support STAR, and it doesn't put a number of years on it. With a second source, video 3 could say more.
- **The study's numbers.** They are read from a chart and rounded. The study's authors support STAR, and a ranked method scored just as well. The videos say both.
- **Simplicity.** Choose One and Approval are easier to add up than STAR. Video 6 says it.

## Using the videos with a group

Play one video and pause at the question. Let people answer out loud before you go on. Videos 1, 2 and 5 work on their own in ten minutes. With half an hour, play 1 to 5 and leave 6 and 7 for people who ask "yes, but". There is also a [training with a script](hands_on/star_training.md) for teaching the STAR count itself.

<a id="video-1"></a>

## 1. What makes a voting method good?

**Topic.** Five questions to ask about any voting method.

**What people should remember.** Counting rules matter. The same ballots can give two winners.

**On screen.** The nine ballots, then two counts side by side, then the five questions one at a time.

### Script for video 1

Nine friends vote on ice cream. One way of counting picks Chocolate. Another way picks Vanilla. So which one is right?

Here are the nine ballots. Everyone gave each flavor zero to five stars. Four friends love Chocolate. Three love Mint, and two love Vanilla. But look at the Vanilla column. Nobody gave it less than three.

If everyone names just one favorite, Chocolate wins with four votes. With STAR Voting, Vanilla gets the most stars, and wins the runoff five to four.

Nobody changed their mind. Only the counting changed.

So what would you want from a voting method?

**Pause and decide, 4 seconds.**

The Equal Vote Coalition asks five questions. Is it equal? Does every vote have the same weight? Is it honest? Is an honest vote your best vote? Is it accurate? Does the winner represent the voters? Is it expressive? Can you show how much you like each choice? And is it simple? Can people understand it, and check the count?

One thing to know. Equal Vote promotes STAR Voting, and so do we. So don't just take our word for it.

Let's start with accurate. Next, what does an accurate result look like?

<a id="video-2"></a>

## 2. What does an accurate result look like?

**Topic.** Accurate and representative.

**What people should remember.** A good winner represents the whole group, not only its biggest part.

**On screen.** Each friend's stars for the winner, first with Chocolate and then with Vanilla.

### Script for video 2

Chocolate has the biggest group of fans. Does that make it the right winner?

Here are our nine friends. If Chocolate wins, how does each one feel? Four of them get their favorite. Hugo and Ivy are fine with it. But Emma, Frank and Grace get a flavor they gave zero.

Now try Vanilla. Hugo and Ivy get their favorite, and everyone else gets a flavor they gave three stars. Which winner represents all nine better?

**Pause and decide, 4 seconds.**

One way to answer is to add up the stars. Vanilla has thirty-one, and Chocolate has twenty-six. Another way is to ask each friend, Chocolate or Vanilla? Vanilla wins that too, five to four.

First choices alone would never show it. There, Vanilla comes last.

So an accurate winner represents as many voters as possible, as well as possible.

Not just the biggest group. The whole group.

Sometimes the most stars and the one-on-one winner are different, and fair people disagree about who should win.

So could one method get it right every time? That's next.

<a id="video-3"></a>

## 3. Why can't a method pass every test?

**Topic.** Voting criteria and Arrow's theorem.

**What people should remember.** No method is perfect. Ask how often it goes wrong, and how badly.

**On screen.** Three rankings, a circle of arrows, Arrow's three promises and a table of three famous tests.

### Script for video 3

Could a voting method ever be perfect? Three friends and three flavors are enough to find out.

Abby, Ben and Cara each rank the flavors, from best to worst. Chocolate or Vanilla? Abby and Cara prefer Chocolate.

Vanilla or Mint? Abby and Ben prefer Vanilla.

So Chocolate should beat Mint, right?

**Pause and decide, 4 seconds.**

No! Ben and Cara prefer Mint.

The group goes around in a circle. Whoever wins, two of the three would rather have something else.

Say we pick Chocolate. Now take Vanilla off the menu. Mint beats Chocolate, two to one. A flavor that lost would change the winner.

In 1950, the economist Kenneth Arrow proved how deep this goes. He wrote down a few promises that sound fair. You'd want a good method to keep all of them. But with three or more choices, no method based on rankings always can.

Stars say more than rankings, so his proof doesn't cover them. But later proofs show that every fair method sometimes rewards voters for strategy.

So people wrote checklists. Here are three famous tests. Instant runoff passes the first, Approval the second, and Ranked Robin the third. STAR passes none of these three.

But a checklist can't tell you if a problem is common, or one in a thousand. People can argue about whose tests matter most for a very long time.

So here's another question. How often does a method go wrong, and how badly?

Can you measure that? You can, and that's next.

<a id="video-4"></a>

## 4. Can you measure a voting method?

**Topic.** Statistical analysis.

**What people should remember.** You can measure how close a method comes to the best winner.

**On screen.** A map of made-up voters that changes again and again, then a bar chart from the 2023 study.

### Script for video 4

Nobody can hold ten thousand real elections just to test a voting method. But a computer can.

This is a map of tastes. Each dot is a voter, and the closer a flavor is, the more they like it. The computer knows what every voter really thinks. So it can find the flavor that's best for the whole group.

Then it runs the election. Did the method find that flavor?

Now try again with new voters. And again, and again. Researchers have done this since the 1980s. Today it only takes a laptop.

A method that always finds the best winner scores one hundred percent. Picking at random scores zero.

A study from 2023 did this ten thousand times. Which method scored lowest?

**Pause and decide, 4 seconds.**

Choose One, with about seventy percent. Instant runoff scored about ninety-two, and Approval ninety-four. STAR scored about ninety-eight. And a ranked method, called Smith Minimax, scored ninety-nine.

What if voters think about who can win? That's the orange line. Choose One moves a lot, and STAR barely moves.

That changes the question. Not, can this ever go wrong? But how often, and how much?

Two warnings. These voters are made up, and the authors support STAR Voting. The code is public, so other people can check it.

So, two methods came out on top. Where did STAR come from? That's next.

<a id="video-5"></a>

## 5. Why was STAR Voting invented?

**Topic.** How STAR Voting came about.

**What people should remember.** The stars show what you think. The runoff gives everyone one equal vote.

**On screen.** Abby's ballot with a second choice changed to 0 and back to 4, then the two steps of STAR.

### Script for video 5

Abby loves Chocolate, and likes Vanilla too. So why would Abby hide it?

Picture a simple rule. Give every flavor zero to five stars, and the most stars wins. That's called Score Voting. Abby gives Chocolate five, and Vanilla four. That's honest. But those four stars could help Vanilla beat Chocolate.

So Abby is tempted to change that four to a zero.

If everyone does that, we're back to choosing just one. How would you fix it?

**Pause and decide, 4 seconds.**

In 2014, Mark Frohnmayer, in Oregon, suggested a second step. First, add the stars, and the top two go on.

Then comes an automatic runoff. Your ballot is one full vote for the finalist you scored higher.

So Abby can give Vanilla four stars. And if it's Chocolate against Vanilla, Abby's vote still goes to Chocolate.

So how does STAR do on our five questions? Is it equal? Here's a test. Take Abby's ballot, and give the next voter the exact opposite.

Every flavor gets five stars, and the runoff votes cancel too. So both votes weigh the same.

Is it honest? In that same study, scoring your favorite lower did more harm than good, on average.

Accurate? It scored near the top. Expressive? You can score every choice.

And simple? You add, and then you compare two.

But is it simple enough to explain to a neighbor? Let's try that next.

<a id="video-6"></a>

## 6. Can you follow the count?

**Topic.** Simple counts, and counting close to home.

**What people should remember.** A good count is one you can explain and check yourself.

**On screen.** Four methods in one line each, then two tables that count their own ballots and add up.

### Script for video 6

A voting method can be very accurate. But if people can't follow the count, will they trust it?

Here's the first test. Can you explain it in one breath? Choose One. The most votes wins. You can't get simpler than that. Approval. Check every choice you like, and the most checks wins. STAR. Add the stars, then the top two go head to head. Instant runoff. Drop the last choice, move its ballots to the next one, and repeat until someone has more than half.

The second test is where you can count. Our nine friends sit at two tables, and each table counts its own ballots.

Table one has seventeen stars for Vanilla. Table two has fourteen. So how many does Vanilla have in all?

**Pause and decide, 4 seconds.**

Thirty-one. You just added up two precincts.

The runoff adds up too. Each table writes down who prefers which finalist, and Vanilla wins, five to four.

So every precinct can count its own ballots and post its numbers, and anyone can add them up.

Now try instant runoff with the same ballots. The first choices add up fine, and Vanilla is out. But where do its two ballots go next?

The totals can't tell you. Someone has to look at the ballots again, after hearing from every table.

That's why instant runoff ballots, or copies of them, often go to one central place to be counted.

To be fair, Choose One and Approval are easier to add up than STAR. It's one number for each choice. STAR also needs a small table for the runoff,

and instant runoff needs the most.

So STAR isn't the simplest method, and it isn't perfect. Next, what's the catch?

<a id="video-7"></a>

## 7. What's the catch?

**Topic.** The case against STAR.

**What people should remember.** Decide what matters most to you, then test it.

**On screen.** Four numbered objections, then the five questions again.

### Script for video 7

We like STAR Voting. So let's argue against it. What's the catch?

Catch number one. Some tests are promises. With instant runoff, a backup choice can never hurt your favorite. STAR can't promise that. If that promise matters most to you, being accurate on average won't replace it.

Number two. Simulated voters aren't real voters. Change how they behave, and the numbers move. And in the same study, a ranked method did just as well as STAR.

Number three. Look at who's talking. The five questions and that study come from people who promote STAR. This video does too.

Number four. STAR is young. Parties and clubs use it, but voters in two Oregon cities turned it down in 2024.

Instant runoff has been used in Australia for more than a hundred years.

So why do we still like STAR?

Because we think it does well on all five questions. It isn't perfect on any of them.

Now it's your turn. Which of the five matters most to you?

**Pause and decide, 6 seconds.**

If it's simple above all, you might like Approval. If it's beating every rival one-on-one, look at Ranked Robin.

No method is perfect. But some go wrong a lot more often than others, and that you can check.

So don't take our word for it. Run a poll with your friends, and count it more than one way. Then tell us which count you'd trust.

---

The friends and their ballots are made up. The voice in the videos is synthetic.

*Up: [Choosing a voting method, step by step](voting_method_lessons.md) · [STAR concept pages](README.md)*
