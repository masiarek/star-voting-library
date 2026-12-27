# STAR Voting Lab · Practice scenarios

**[Start with one ballot](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=one&report=steps)** · [See five friends counted](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first) · [Open the teaching guide](https://masiarek.github.io/star-secure-spec/phase1/play.html?guide=scenarios) · [Learn the count](../../01_Learn/STAR_start_here.md)

**Prefer to watch first?** [Seven short videos](../../01_Learn/video_lessons.md) use four of these elections, one question at a time. Three more, the [Ice Cream Elections](../../01_Learn/video_lessons.md#ice-cream-elections), are short comedies.

**Practicing together?** [Start or join a STAR Voting Room](https://star-voting-room.mobileoleander3.chatgpt.site/) to share one ice cream poll. Use the [Room guide](room.html) to close voting or check a saved count.

**More than one winner?** Choose **Bloc STAR** in the Lab's Method menu or [open the Bloc STAR Lab](../../../02_STAR_Bloc/02_Examples/voting_lab/play.html). It starts with the same five friends, who now buy two ice creams. Remove the first winner and count all the ballots again for the next seat.

**Prefer a checklist?** [Try Approval Voting](../../../04_Approval/02_Examples/voting_lab/play.html). Each check gives that choice one vote, and the highest total wins.

Can a flavor get the most stars and still lose? Use these invented elections to find out. Most start with at most six ballots, so you can check each step by hand.

In **STAR (Score Then Automatic Runoff)**, give each choice 0 to 5 stars. Add each column to find the two finalists. Each ballot gives one vote to the finalist it rated higher. An equal score gives neither a vote. The finalist with more votes wins.

**Start with the basics.** Predict the winner, change one ballot and follow the text report and the bars. Start here follows one ballot and adds four friends. Five friends shows the complete count. Ice cream shows why the second round matters, and Chocolate shows what choosing one leaves out. In Guess the winner, six friends vote one at a time and the winner changes every time. Then count Your turn alone.

**Go further when a question comes up.** In Nine friends, a flavor that few put first wins. Six flavors has more choices, so more favorites miss the runoff. Ice cream party splits the chocolate fans between four favorites. In Love or hate, STAR misses the majority's favorite. Lunch and Dessert keep the totals fixed. Puzzle asks you to build your own surprise. Fruit, Breakfast and Gelato move a tie from one step to another. The last three, Snacks, Sorbet and Pets, are extra practice. They’re no longer in the Lab’s menu, but their links here still open them.

**What breaks a tie?** The Lab follows the [Library’s tiebreaks](../../01_Learn/Tie_Breaking_STAR/tie_breaking.md). A tie for a finalist spot starts with head-to-head comparisons. A runoff tie starts with total stars. If a tie remains, count five-star ratings, then use the recorded draw if needed. The Lab keeps each example’s original draw order when you edit scores. BetterVoting has its own [tie rules](https://docs.bettervoting.com/help/ties.html).

**Comparing results.** In the Lab, open **More** and look under **This example** to check the starting ballots. The BetterVoting results here come from closed examples. For Pets, use the saved Library count. **Full count** opens the step-by-step report from the Library’s version of Larry Hastings’ [starvote](https://github.com/larryhastings/starvote). **Text report** opens the same example in plain text, including its input and preference matrix. Edits in the Lab stay in your tab.

## Start here

**What does one ballot do?**

[Try Start here in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=one&report=steps) · [Use it in a 10-minute talk](../../01_Learn/hands_on/star_training.md)

Abby gives Chocolate 5 stars, Vanilla 2 and Mint 0. The stars go into each flavor's total. Then the ballot becomes one vote for the finalist with the higher score, so Chocolate gets Abby's vote.

Add Ben, Cara, Dan and Ella one at a time. The runoff goes 1–0, 2–0, 2–1, 3–1 and 3–2. These are the same five ballots as Five friends below.

**Try it.** When everyone is in, change Abby's scores to your own. The other four split 2–2. Can you change the winner?

## Five friends

**How does STAR Voting work?**

[Full count](cases/cases_pages/bv2370_37w3yf_lab_first_count.md) · [Try Five friends in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first) · [Watch the video](https://youtu.be/uRbaVV84XVE) · **[BetterVoting results ↗](https://bettervoting.com/37w3yf/results)** · [Text report](cases/cases_tabulated/bv2370_37w3yf_lab_first_count_tabulated.txt)

Abby, Ben, Cara, Dan and Ella pick one ice cream to share. Their ballots are in that order.

| Voter | Chocolate | Vanilla | Mint | Runoff vote |
|---|---|---|---|---|
| Abby | 5 | 2 | 0 | Chocolate |
| Ben | 5 | 2 | 1 | Chocolate |
| Cara | 1 | 5 | 2 | Vanilla |
| Dan | 4 | 1 | 5 | Chocolate |
| Ella | 2 | 5 | 0 | Vanilla |
| **Total stars** | **17** | **15** | **8** | **Chocolate 3, Vanilla 2** |

Chocolate and Vanilla have the most stars, so they go to the runoff. Chocolate wins 3–2.

**Did Dan's ballot count?** Mint is Dan's favorite and misses the runoff. Dan gave Chocolate 4 stars and Vanilla 1, so Dan's vote goes to Chocolate. Without Dan's ballot the runoff would tie 2–2.

**Try it.** Add a sixth ballot that gives Chocolate and Vanilla 5 stars each and Mint 0. Which numbers change? Who gets the new runoff vote?

## Ice cream

**Can one ballot help both finalists?**

[Full count](cases/cases_pages/bv2299_77qq74_lab_ice_cream.md) · [Try Ice cream in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=surprise) · [Watch the video](https://youtu.be/WQz2uB_4zmo) · **[BetterVoting results ↗](https://bettervoting.com/77qq74/results)** · [Text report](cases/cases_tabulated/bv2299_77qq74_lab_ice_cream_tabulated.txt)

Chocolate leads 18–15, yet Vanilla wins 3–2. Look at ballots 2 and 3. Each contributes 4 points to Chocolate and 5 to Vanilla, then favors Vanilla in the runoff.

**Try it.** Give Chocolate 5 and the other flavors 0 on a new ballot. Predict what the Lab will show after one such ballot and after two.

## Chocolate

**Can two similar choices split the vote?**

[Try Chocolate in STAR](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=chocolate) · [Watch the video](https://youtu.be/CVU0t2y_YeM) · [Try Plurality](../../../06_Other/Plurality/voting_lab/play.html) · [Full count](../../../method_comparisons/split_voting/_main/_main_pages/08b_smallest_spoiler_star.md) · [BetterVoting results, race 2](https://bettervoting.com/9cff2d/results)

In Plurality, each person picks one favorite. Vanilla wins 3–2–2. The separate STAR ratings show why that matters. All four chocolate fans prefer **both** Milk Chocolate and Dark Chocolate to Vanilla. The chocolates get 20 and 18 stars to Vanilla’s 15. Two Vanilla voters prefer Milk to Dark and one rates them equally. Milk wins 4–2.

**Try it.** Add a ballot giving Vanilla 5 and both chocolates 0. Milk and Vanilla now tie at 20 stars and tie again 4–4 in the runoff. Vanilla wins on five-star ratings, 4–2.

**Go bigger.** [100 voters and three chocolates](../../../method_comparisons/split_voting/_main/_main_pages/02_icecream_chocolate_split.md) splits 66 chocolate fans 24–22–20, so Vanilla wins Plurality with 34. See [vote splitting](../../../method_comparisons/split_voting/README.md) for smaller and larger examples.

## Guess the winner

**Can one ballot change everything?**

[Full count](cases/cases_pages/bv2381_y2qtch_lab_guess_the_winner.md) · [Try Guess the winner in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=guess) · [Watch the video](https://youtu.be/DZ4yhuEjYaY) · **[BetterVoting results ↗](https://bettervoting.com/y2qtch/results)** · [Text report](cases/cases_tabulated/bv2381_y2qtch_lab_guess_the_winner_tabulated.txt)

Six friends vote one at a time. Read the new ballot, guess the winner out loud, then add it. In this example, every ballot changes the winner.

| New ballot | Chocolate | Vanilla | Mint | Total stars so far (C · V · M) | Winner now |
|---|---|---|---|---|---|
| Abby | 5 | 4 | 1 | 5 · 4 · 1 | Chocolate 1–0 |
| Ben | 0 | 5 | 5 | 5 · 9 · 6 | Vanilla 1–0 |
| Cara | 5 | 2 | 3 | 10 · 11 · 9 | Chocolate 2–1 |
| Dan | 2 | 4 | 5 | 12 · 15 · 14 | Mint 2–1 |
| Ella | 5 | 3 | 0 | 17 · 18 · 14 | Chocolate 3–2 |
| Finn | 1 | 3 | 5 | 18 · 21 · 19 | Mint 3–2 |

After Ella's ballot the totals are Vanilla 18, Chocolate 17 and Mint 14, so Mint is out. Finn gives Mint 5 stars and Chocolate only 1. Mint now has 19 stars to Chocolate's 18, and it takes the second place in the runoff.

In the final runoff, Cara, Dan and Finn prefer Mint, and Abby and Ella prefer Vanilla. Ben gave both 5 stars, which shows equal support, so that ballot counts for neither. Mint wins 3–2.

**What stays the same?** Vanilla reaches the runoff after every ballot, but it wins only once. The most stars get a flavor into the runoff. The runoff picks the winner.

**Try it.** Add a seventh friend. Can you make Vanilla win?

## Your turn

**Can you count one yourself?**

[Full count](cases/cases_pages/bv2371_9wrtc2_lab_your_turn.md) · [Try Your turn in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=quiz) · [Watch the video](https://youtu.be/7GCf8bSUmQ0) · **[BetterVoting results ↗](https://bettervoting.com/9wrtc2/results)** · [Text report](cases/cases_tabulated/bv2371_9wrtc2_lab_your_turn_tabulated.txt)

Six friends pick one ice cream to share. Find the two finalists, count the runoff votes and name the winner before you open the answer.

| Voter | Chocolate | Vanilla | Mint | Strawberry |
|---|---|---|---|---|
| Abby | 5 | 3 | 0 | 1 |
| Ben | 5 | 1 | 0 | 2 |
| Cara | 2 | 0 | 4 | 5 |
| Dan | 2 | 1 | 5 | 3 |
| Ella | 3 | 0 | 5 | 4 |
| Finn | 5 | 4 | 0 | 5 |

<details markdown="1">
<summary>Check your count</summary>

Chocolate has 22 stars, Strawberry 20, Mint 14 and Vanilla 9. Chocolate and Strawberry go to the runoff. Abby and Ben prefer Chocolate. Cara, Dan and Ella prefer Strawberry. Finn rates them equally, so neither gets Finn’s runoff vote. **Strawberry wins 3–2.**

</details>

**Try it.** Add one more Chocolate fan who gives Chocolate 5 and the others 0. The runoff ties 3–3. Chocolate has 27 stars to Strawberry’s 20, so Chocolate wins the tiebreak.

## Nine friends

**Can everyone's second choice win?**

[Full count](../../../method_comparisons/center_squeeze/cases/cases_pages/bv2337_7223mh_center_squeeze_ice_cream.md) · [Try Nine friends in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=second) · **[BetterVoting results ↗](https://bettervoting.com/7223mh/results)** · [Text report](../../../method_comparisons/center_squeeze/cases/cases_tabulated/bv2337_7223mh_center_squeeze_ice_cream_tabulated.txt)

Four friends like Chocolate best, three like Mint and only two like Vanilla. But all nine give Vanilla at least 3 stars, so it has the most, 31 to Chocolate's 26. Mint misses the runoff. Its three fans all scored Vanilla higher than Chocolate, and Vanilla wins 5–4.

Plurality counts only the favorites, so Chocolate wins it 4–3–2. RCV-IRV drops Vanilla first and elects Chocolate 6–3. See [the center squeeze](../../../method_comparisons/center_squeeze/README.md) for why.

**Try it.** Add one more Chocolate fan who gives Chocolate 5, Vanilla 3 and Mint 0. The runoff ties 5–5. Vanilla has 34 stars to Chocolate's 31, so Vanilla still wins.

## Six flavors

**Does a ballot still count when its favorite is out?**

[Full count](cases/cases_pages/bv2378_8wbwxg_lab_six_flavors.md) · [Try Six flavors in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=six) · **[BetterVoting results ↗](https://bettervoting.com/8wbwxg/results)** · [Text report](cases/cases_tabulated/bv2378_8wbwxg_lab_six_flavors_tabulated.txt)

Seven friends score six flavors. Only the two with the most stars reach the runoff, so more favorites miss it.

| Voter | Chocolate | Vanilla | Mint | Strawberry | Coffee | Peach | Runoff vote |
|---|---|---|---|---|---|---|---|
| Abby | 5 | 2 | 0 | 1 | 3 | 0 | Chocolate |
| Ben | 1 | 4 | 5 | 0 | 2 | 3 | Vanilla |
| Cara | 3 | 3 | 0 | 5 | 1 | 2 | Equal Support |
| Dan | 2 | 3 | 0 | 1 | 5 | 0 | Vanilla |
| Ella | 1 | 4 | 2 | 3 | 0 | 5 | Vanilla |
| Finn | 5 | 3 | 1 | 4 | 0 | 0 | Chocolate |
| Gwen | 2 | 5 | 3 | 0 | 1 | 0 | Vanilla |
| **Total stars** | **19** | **24** | **11** | **14** | **12** | **10** | **Vanilla 4, Chocolate 2** |

Ben, Cara, Dan and Ella each love a flavor that is out. Ben, Dan and Ella scored Vanilla higher than Chocolate, so they still help Vanilla win. Cara gave both finalists 3 stars, so neither gets Cara's vote.

**Try it.** Add a friend who gives Mint 5 stars and everything else 0. Mint is still out. What does that ballot do in the runoff?

## Ice cream party

**What happens when many choices are alike?**

[Full count](cases/cases_pages/bv2379_2j69cf_lab_ice_cream_party.md) · [Try Ice cream party in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=party) · [Watch the video](https://youtu.be/Kysz5xxQXJQ) · **[BetterVoting results ↗](https://bettervoting.com/2j69cf/results)** · [Text report](cases/cases_tabulated/bv2379_2j69cf_lab_ice_cream_party_tabulated.txt)

Eight friends share one tub of ice cream. Abby, Ben, Cara, Dan and Ella want chocolate, but they split between four favorites. Finn, Gwen and Hugo all want Vanilla.

| Voter | Milk Chocolate | Dark Chocolate | Chocolate Fudge | Chocolate Mint | Chocolate Chip | Vanilla | Strawberry | Runoff vote |
|---|---|---|---|---|---|---|---|---|
| Abby | 5 | 3 | 2 | 1 | 4 | 0 | 0 | Chocolate Chip |
| Ben | 2 | 5 | 3 | 1 | 4 | 0 | 1 | Dark Chocolate |
| Cara | 1 | 3 | 5 | 2 | 4 | 1 | 0 | Chocolate Chip |
| Dan | 3 | 5 | 2 | 0 | 4 | 1 | 0 | Dark Chocolate |
| Ella | 0 | 3 | 2 | 5 | 4 | 1 | 0 | Chocolate Chip |
| Finn | 1 | 0 | 0 | 1 | 3 | 5 | 2 | Chocolate Chip |
| Gwen | 0 | 1 | 0 | 0 | 4 | 5 | 3 | Chocolate Chip |
| Hugo | 1 | 0 | 0 | 2 | 4 | 5 | 3 | Chocolate Chip |
| **Total stars** | **13** | **20** | **14** | **12** | **31** | **18** | **9** | **Chocolate Chip 6, Dark Chocolate 2** |

**Three ways to count, three winners.**

- **Choose one (Plurality)** counts only the favorites. Vanilla has three and no chocolate has more than two, so Vanilla wins with 3 of 8.
- **RCV-IRV** drops Chocolate Chip early, because it is nobody's favorite. The chocolate votes then move to Dark Chocolate, which beats Vanilla 5–3.
- **STAR** counts every star. Chocolate Chip has the most, 31 to Dark Chocolate's 20, and wins the runoff 6–2.

Chocolate Chip is everyone's second choice, and it beats every other flavor one on one. See [vote splitting](../../../method_comparisons/split_voting/README.md) for more examples.

**Try it.** Add a sixth chocolate fan. Vanilla still has the most first choices, three to two. What happens in STAR?

## Love or hate

**Can STAR miss the majority's favorite?**

[Full count](cases/cases_pages/bv2380_2gv4by_lab_love_or_hate.md) · [Try Love or hate in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=love) · [Watch the video](https://youtu.be/dHplANGoapM) · **[BetterVoting results ↗](https://bettervoting.com/2gv4by/results)** · [Text report](cases/cases_tabulated/bv2380_2gv4by_lab_love_or_hate_tabulated.txt)

Nine friends share one tub of ice cream. Five love Chocolate and four can't stand it. Everyone likes Vanilla.

| Voter | Chocolate | Vanilla | Mint | Runoff vote |
|---|---|---|---|---|
| Abby | 5 | 4 | 3 | Vanilla |
| Ben | 5 | 4 | 2 | Vanilla |
| Cara | 5 | 4 | 3 | Vanilla |
| Dan | 5 | 4 | 3 | Vanilla |
| Ella | 5 | 4 | 3 | Vanilla |
| Finn | 0 | 5 | 4 | Vanilla |
| Gwen | 0 | 5 | 4 | Vanilla |
| Hugo | 0 | 5 | 3 | Vanilla |
| Iris | 0 | 5 | 4 | Vanilla |
| **Total stars** | **25** | **40** | **29** | **Vanilla 9, Mint 0** |

In Ice cream party, STAR picks the flavor that beats every other one on one, and RCV-IRV misses it. Here it is the other way around. Chocolate beats both Vanilla and Mint 5–4 one on one, and RCV-IRV and Plurality elect it. In STAR it has the fewest stars, so it misses the runoff.

**Which winner is fairer?** One side can say that five of nine is a majority, and the majority should decide. The other can say that everyone gave Vanilla 4 or 5 stars, while four friends can't stand Chocolate. See [the majority criterion](../../03_Criteria/majority_criterion/README.md).

**What is later-no-harm?** It means that support for a lower choice can never hurt your favorite. RCV-IRV has it and STAR doesn't. Here, the Chocolate fans also gave Mint 2 or 3 stars, and that put Mint in the runoff instead of Chocolate. If two of the fans who gave Mint 3 had given it 0, Chocolate would reach the runoff and win 5–4. [Learn more about later-no-harm](../../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md).

**Try it.** Add a friend who gives Chocolate 5 stars and everything else 0. Chocolate now has 30 stars to Mint's 29. Who wins the runoff?

## Lunch

**How much does the size of a preference matter?**

[Full count](cases/cases_pages/bv2300_qdpg77_lab_lunch.md) · [Try Lunch in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=lunch) · **[BetterVoting results ↗](https://bettervoting.com/qdpg77/results)** · [Text report](cases/cases_tabulated/bv2300_qdpg77_lab_lunch_tabulated.txt)

Pizza earns 10 stars, Tacos 11 and Soup 0. The columns in Dessert have the same totals. Here, two ballots favor Pizza 5–4 and one favors Tacos 3–0. Each preference counts once, so Pizza wins 2–1.

**Try it.** Compare Lunch and Dessert column by column. Which ratings change while the totals stay the same?

**Try a perfect tie.** In [Lunch with just two ballots](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=lunch&example=tie), Pizza and Tacos each earn 9 stars, one runoff vote and one five-star rating. The recorded draw puts Pizza first. Lower Pizza’s second rating from 4 to 3. The runoff stays 1–1. Which choice now has more stars?

## Dessert

**Can the same star totals produce a different winner?**

[Full count](cases/cases_pages/bv2301_w4jf67_lab_dessert.md) · [Try Dessert in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=dessert) · **[BetterVoting results ↗](https://bettervoting.com/w4jf67/results)** · [Text report](cases/cases_tabulated/bv2301_w4jf67_lab_dessert_tabulated.txt)

Cake matches Pizza at 10 stars, Pie matches Tacos at 11 and Flan matches Soup at 0. The first two ballots give both finalists 5. Only the third favors a finalist, so Pie wins 1–0.

**Try it.** Open the text report. Pie wins one of three ballots overall but all of the ballots that express a preference. Which denominator answers each question?

## Puzzle

**Can you design a runoff surprise?**

[Try Puzzle in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=empty) · [One solution, counted](cases/cases_pages/bakery_worked_example.md) · [Text report](cases/cases_tabulated/bakery_worked_example_tabulated.txt)

Abby and Ben both give Chocolate 5 stars, Vanilla 3 and Mint 0. Chocolate leads 10–6 on stars and wins the runoff 2–0.

**Your turn.** Add Cara's ballot so that Vanilla has the most stars and Chocolate still wins.

**One solution.** Cara gives Vanilla 5 and Chocolate 0. Vanilla leads 11–10 on stars, but Abby and Ben prefer Chocolate, so Chocolate wins 2–1. Now redistribute Vanilla's 11 stars as 5, 5 and 1. Compare the result with Dessert.

**Why there's no BetterVoting link.** An earlier version of this puzzle opened with no ballots. Its public election, [BV2306](https://bettervoting.com/d96kcr/results), closed empty ([original export](cases/bv2306_d96kcr_lab_bakery_bv_export.json)), so it has no count to compare.

## Fruit

**Do tied leaders prevent a runoff?**

[Full count](cases/cases_pages/bv2302_3wffgk_lab_fruit.md) · [Try Fruit in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=fruit) · **[BetterVoting results ↗](https://bettervoting.com/3wffgk/results)** · [Text report](cases/cases_tabulated/bv2302_3wffgk_lab_fruit_tabulated.txt)

Apple and Mango each have 10 points. There are two places for the two leaders, so both advance. Apple wins 2–1.

**Try it.** Add a ballot giving both finalists 5 and Pear 0. Which totals change? Why does the margin stay the same?

## Breakfast

**What if two choices tie for one spot?**

[Full count](cases/cases_pages/bv2303_g2vym7_lab_breakfast.md) · [Try Breakfast in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=breakfast) · [See the checks one at a time](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=3&part=2) · **[BetterVoting results ↗](https://bettervoting.com/g2vym7/results)** · [Text report](cases/cases_tabulated/bv2303_g2vym7_lab_breakfast_tabulated.txt)

Waffles earns 13 stars. Toast and Eggs each earn 6. One ballot favors Toast, one favors Eggs and one scores them equally. Neither gets a 5. The Lab and the Library replay the original BetterVoting draw, which gives Toast the second spot. Waffles beats Toast 3–0.

**Try it.** Add one ballot with 1 star for Eggs and 0 for both other choices. Who advances now? Does the draw still matter?

## Gelato

**Can a runoff tie when the star totals differ?**

[Full count](cases/cases_pages/bv2304_cbkjwv_lab_gelato.md) · [Try Gelato in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=gelato) · **[BetterVoting results ↗](https://bettervoting.com/cbkjwv/results)** · [Text report](cases/cases_tabulated/bv2304_cbkjwv_lab_gelato_tabulated.txt)

Coffee and Pistachio each win two ballots. The Lab breaks the 2–2 tie using total stars, just as BetterVoting did in the original count. Coffee wins with 15 stars to Pistachio’s 12.

**Try it.** Add the suggested ballot. Coffee still leads 19–17 on stars, but Pistachio wins the runoff 3–2.

## Snacks

**Do different scores always mean disagreement?**

[Full count](cases/cases_pages/bv2298_xwr4m3_lab_snacks.md) · [Try Snacks in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=snacks) · **[BetterVoting results ↗](https://bettervoting.com/xwr4m3/results)** · [Text report](cases/cases_tabulated/bv2298_xwr4m3_lab_snacks_tabulated.txt)

Every ballot puts Popcorn above Pretzels, even the one that scores them 2 and 1. Popcorn leads 14–10 on points and wins the runoff 4–0.

**Try it.** Add one ballot giving Pretzels 5 and both other snacks 0. Pretzels now leads 15–14 on points. Why does Popcorn still win 4–1?

**Extra challenge.** In [Snacks with 16 practice ballots](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=snacks&example=tie), Pretzels and Chips both earn 37 stars. Six ballots prefer each and four score them equally. Which one gets more five-star ratings? Check ballots 7, 9 and 15.

## Sorbet

**When must you compare a different pair?**

[Full count](cases/cases_pages/bv2305_rrt23b_lab_sorbet.md) · [Try Sorbet in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=sorbet) · **[BetterVoting results ↗](https://bettervoting.com/rrt23b/results)** · [Text report](cases/cases_tabulated/bv2305_rrt23b_lab_sorbet_tabulated.txt)

Berry leads with 17 stars. Lime has 12, while Peach and Coconut have 11 each. Berry beats Lime 3–2.

**Try it.** Add a ballot with 5 for Peach and zeros elsewhere. Peach reaches 16 and replaces Lime. Compare Berry and Peach on every ballot. The runoff ties 3–3, so Berry wins on total stars, 17–16.

## Pets

**Can nine Dog fans decide between Cat and Fish?**

[Try Pets in STAR](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=pets) · [Try Pets in Plurality](https://masiarek.github.io/star-voting-library/06_Other/Plurality/voting_lab/play.html?scenario=pets) · [Full count](../../../method_comparisons/pet_poll_four_methods/cases/cases_pages/bv2132_ykjjhy_pet_star.md)

Dog wins Plurality with nine votes to Fish’s seven and Cat’s six. In STAR, Cat earns 78 stars, Fish 62 and Dog 45. All nine Dog voters prefer Cat to Fish. Cat wins 15–7.

**Try it.** Add a ballot giving Dog 5 and the others 0. Dog reaches 50 stars. The new voter rates the finalists equally, so the runoff stays 15–7.
