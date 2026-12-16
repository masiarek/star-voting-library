# STAR Voting Lab · Nine small elections

**[Start with Snacks](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=snacks)** · [Open the teaching guide](https://masiarek.github.io/star-secure-spec/phase1/play.html?guide=scenarios) · [Learn the count](../../01_Learn/STAR_start_here.md)

Can a flavor get the most points and still lose? Use these nine invented food elections to find out. Each starts with at most five ballots, so you can check each step by hand.

In **STAR (Score Then Automatic Runoff)**, give each choice 0 to 5 stars. Add each column to find the two finalists. Each ballot gives one vote to the finalist it rated higher. An equal score gives neither a vote. The finalist with more votes wins.

**For a live demo**, follow the links in order. Ask for a prediction, change one ballot in the Lab and open **Walk through this result**. The first two examples show why both rounds matter. Lunch and Dessert keep the totals fixed. The next three move a tie from one step to another. Finish by changing the finalists and building your own surprise.

**Which rules are you seeing?** The Lab leaves a tie unresolved when it blocks a decision. BetterVoting applies [tie rules](https://docs.bettervoting.com/help/ties.html). Compare Breakfast and Gelato to see where that matters.

**Comparing results.** Each BetterVoting link opens a separate public demonstration. New votes can change the charts. The library reports preserve the original synthetic scores. **Full count** opens the step-by-step report from the Library’s version of Larry Hastings’ [starvote](https://github.com/larryhastings/starvote). **Text report** opens the same example in plain text, including its input and preference matrix. Edits in the Lab stay in your tab.

## Snacks

**1 of 9 · Do different scores always mean disagreement?**

[Full count](cases/cases_pages/bv2298_xwr4m3_lab_snacks.md) · [Try Snacks in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=snacks) · **[BetterVoting results ↗](https://bettervoting.com/xwr4m3/results)** · [Text report](cases/cases_tabulated/bv2298_xwr4m3_lab_snacks_tabulated.txt)

Every ballot puts Popcorn above Pretzels, even the one that scores them 2 and 1. Popcorn leads 14–10 on points and wins the runoff 4–0.

**Try it.** Add one ballot giving Pretzels 5 and both other snacks 0. Pretzels now leads 15–14 on points. Why does Popcorn still win 4–1?

## Ice cream

**2 of 9 · Can one ballot help both finalists?**

[Full count](cases/cases_pages/bv2299_77qq74_lab_ice_cream.md) · [Try Ice cream in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=surprise) · **[BetterVoting results ↗](https://bettervoting.com/77qq74/results)** · [Text report](cases/cases_tabulated/bv2299_77qq74_lab_ice_cream_tabulated.txt)

Chocolate leads 18–15, yet Vanilla wins 3–2. Look at ballots 2 and 3. Each contributes 4 points to Chocolate and 5 to Vanilla, then favors Vanilla in the runoff.

**Try it.** Give Chocolate 5 and the other flavors 0 on a new ballot. Predict what the Lab will show after one such ballot and after two.

## Lunch

**3 of 9 · How much does the size of a preference matter?**

[Full count](cases/cases_pages/bv2300_qdpg77_lab_lunch.md) · [Try Lunch in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=lunch) · **[BetterVoting results ↗](https://bettervoting.com/qdpg77/results)** · [Text report](cases/cases_tabulated/bv2300_qdpg77_lab_lunch_tabulated.txt)

Pizza, Tacos and Soup total 10, 11 and 0. Two ballots prefer Pizza by one star each. The third prefers Tacos by three. Each preference counts once, so Pizza wins 2–1.

**Try it.** Write down the totals. Predict which column will win in Dessert before looking at its ballots.

## Dessert

**4 of 9 · Can the same totals produce a different winner?**

[Full count](cases/cases_pages/bv2301_w4jf67_lab_dessert.md) · [Try Dessert in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=dessert) · **[BetterVoting results ↗](https://bettervoting.com/w4jf67/results)** · [Text report](cases/cases_tabulated/bv2301_w4jf67_lab_dessert_tabulated.txt)

Cake, Pie and Flan also total 10, 11 and 0. Two ballots give both finalists 5. The remaining ballot gives Pie 1 and Cake 0. Pie wins 1–0 with two equal preferences.

**Try it.** Open the advanced report. Pie wins one of three ballots overall but all of the ballots that express a preference. Which denominator answers each question?

## Fruit

**5 of 9 · Do tied leaders prevent a runoff?**

[Full count](cases/cases_pages/bv2302_3wffgk_lab_fruit.md) · [Try Fruit in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=fruit) · **[BetterVoting results ↗](https://bettervoting.com/3wffgk/results)** · [Text report](cases/cases_tabulated/bv2302_3wffgk_lab_fruit_tabulated.txt)

Apple and Mango each have 10 points. There are two places for the two leaders, so both advance. Apple wins 2–1.

**Try it.** Add a ballot giving both finalists 5 and Pear 0. Which totals change? Why does the margin stay the same?

## Breakfast

**6 of 9 · What if two choices tie for one spot?**

[Full count](cases/cases_pages/bv2303_g2vym7_lab_breakfast.md) · [Try Breakfast in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=breakfast) · **[BetterVoting results ↗](https://bettervoting.com/g2vym7/results)** · [Text report](cases/cases_tabulated/bv2303_g2vym7_lab_breakfast_tabulated.txt)

Waffles has 13 points. Toast and Eggs each have 6. The Lab stops before the runoff. BetterVoting must choose a second finalist. One ballot favors Toast, one favors Eggs and one gives them equal scores. Neither has a five-star score. In the original BetterVoting count, the draw selected Toast. Waffles beat Toast 3–0 and would also have beaten Eggs 3–0. The library report replays the recorded draw.

**Try it.** Give Eggs one extra point on a new ballot and both other choices 0. Which decision becomes possible?

## Gelato

**7 of 9 · Can a runoff tie even when the points differ?**

[Full count](cases/cases_pages/bv2304_cbkjwv_lab_gelato.md) · [Try Gelato in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=gelato) · **[BetterVoting results ↗](https://bettervoting.com/cbkjwv/results)** · [Text report](cases/cases_tabulated/bv2304_cbkjwv_lab_gelato_tabulated.txt)

Coffee has 15 points and Pistachio has 12. Each wins two ballots. The Lab stops at 2–2. BetterVoting uses the higher score total to break this runoff tie.

**Try it.** Add the suggested ballot. Coffee still leads 19–17 on points, but Pistachio wins the runoff 3–2.

## Sorbet

**8 of 9 · When must you compare a different pair?**

[Full count](cases/cases_pages/bv2305_rrt23b_lab_sorbet.md) · [Try Sorbet in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=sorbet) · **[BetterVoting results ↗](https://bettervoting.com/rrt23b/results)** · [Text report](cases/cases_tabulated/bv2305_rrt23b_lab_sorbet_tabulated.txt)

Berry leads with 17 points. Lime has 12, while Peach and Coconut have 11 each. Berry beats Lime 3–2.

**Try it.** Add a ballot with 5 for Peach and zeros elsewhere. Peach reaches 16 and replaces Lime. Compare Berry and Peach on every earlier ballot as well as the new one. The Lab now shows 3–3.

## Bakery

**9 of 9 · Can you design a runoff surprise?**

[Try Bakery in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=empty) · **[BetterVoting results ↗](https://bettervoting.com/d96kcr/results)** · [Public election](https://bettervoting.com/d96kcr)

**BV2306 starts with no ballots.** The [original export](cases/bv2306_d96kcr_lab_bakery_bv_export.json) has an empty ballot list. BetterVoting’s results page waits for votes. Its raw export contains a draw at zero votes, which gives no evidence of a preference. There is no winner to teach here.

In the Lab, use **Add ballot** three times. Make Muffin lead on points and Bagel win the runoff. Donut is the third choice.

**One solution to try in the Lab.** Give Bagel 5, 5 and 0 across the three ballots. Give Muffin 3, 3 and 5, and Donut three zeros. Bagel wins 2–1 despite trailing 10–11. Now redistribute Muffin’s 11 points as 5, 5 and 1. Compare the result with Dessert.

[Full count for this three-ballot solution](cases/cases_pages/bakery_worked_example.md) · [Text report](cases/cases_tabulated/bakery_worked_example_tabulated.txt)

These three practice ballots belong only to the worked example. The public Bakery election started empty.
