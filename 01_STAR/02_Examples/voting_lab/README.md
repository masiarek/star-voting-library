# STAR Voting Lab · Practice scenarios

**[Start with one ballot](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=one&report=steps)** · [See five friends counted](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first) · [Open the teaching guide](https://masiarek.github.io/star-secure-spec/phase1/play.html?guide=scenarios) · [Learn the count](../../01_Learn/STAR_start_here.md)

Can a flavor get the most stars and still lose? Use these invented elections to find out. Most start with at most six ballots, so you can check each step by hand.

**How to use this page.** Each scenario has a part for students, or anyone learning alone, which asks the questions. The part for teachers is folded, because it has the answers. Guess first, then open it. In the Lab, press **A** or choose **About this scenario** in the yellow box to open the section for the scenario on your screen.

- **First steps.** [Start here](#start-here) · [Voting styles](#voting-styles) · [Five friends](#five-friends) · [Ice cream](#ice-cream) · [Chocolate](#chocolate) · [Chocolate against the rest](#chocolate-against-the-rest) · [Guess the winner](#guess-the-winner) · [Your turn](#your-turn)
- **When a question comes up.** [Nine friends](#nine-friends) · [Six flavors](#six-flavors) · [Ice cream party](#ice-cream-party) · [Love or hate](#love-or-hate) · [Lunch](#lunch) · [Dessert](#dessert) · [Puzzle](#puzzle)
- **Ties, one step at a time.** [Fruit](#fruit) · [Second place 1](#second-place-1) · [Second place 2](#second-place-2) · [Second place 3](#second-place-3) · [Runoff tie 1](#runoff-tie-1) · [Runoff tie 2](#runoff-tie-2) · [Runoff tie 3](#runoff-tie-3) · [Three-way tie 1](#three-way-tie-1) · [Three-way tie 2](#three-way-tie-2) · [Worst case](#worst-case)
- **Extra practice (no longer in the Lab’s menu).** [Breakfast](#breakfast) · [Gelato](#gelato) · [Snacks](#snacks) · [Sorbet](#sorbet) · [Pets](#pets)

The rest of this introduction is [at the end of the page](#about-these-scenarios): videos, other methods, the tie rule and where the results come from.

## Start here

**What does one ballot do?**

**[Try Start here in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=one&report=steps)** · [Use it in a 10-minute talk](../../01_Learn/hands_on/star_training.md)

<img src="img/start_here_abby_ballot.png" width="440" alt="Abby’s ballot. Chocolate 5, Vanilla 2, Mint 0. In the runoff, this ballot is one vote for Chocolate.">

**For students**

- **What you see.** Abby gives Chocolate 5 stars, Vanilla 2 and Mint 0. The stars go into each flavor's total. Then the ballot becomes one vote for the finalist with the higher score.
- **Guess first.** Add Ben, Cara, Dan and Ella one at a time. Before each one, say who will win.
- **Try it.** When everyone is in, change Abby's scores to your own. Can you change the winner?
- **No wrong way to fill it in.** Score only your favorite, give two flavors the same score or leave one blank. [Voting styles](#voting-styles), the next scenario, explains eight ballots in plain words. [Level 2](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=2) ends with nine voting styles to flip through, and the [gallery](../../01_Learn/voting_styles/README.md) has all thirteen.

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** One ballot shows both jobs, the stars and the runoff vote, with nothing else to explain.
- **Ask.** "Where do the stars go, and where does the one vote go?" Abby's vote goes to Chocolate.
- **What happens.** The runoff goes 1–0, 2–0, 2–1, 3–1 and 3–2. These are the same five ballots as Five friends below.
- **In Abby's place.** The other four split 2–2. If Chocolate and Vanilla are the finalists, the one you score higher wins. If you score them the same, Vanilla wins on total stars.

</details>

## Voting styles

**What can one ballot say?**

**[Try Voting styles in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=styles)** · [Full count](cases/cases_pages/bv2392_khdkhp_lab_voting_styles.md) · [BetterVoting results ↗](https://bettervoting.com/khdkhp/results) · [All thirteen styles](../../01_Learn/voting_styles/README.md)

Eight friends score the same five flavors, each in a different way. All eight ballots are allowed. The Lab hides the text report and the graph here, and explains the open ballot in plain words.

| Voter | Chocolate | Vanilla | Mint | Strawberry | Coffee | Voting style |
|---|:--:|:--:|:--:|:--:|:--:|---|
| Abby | 5 | 4 | 0 | 4 | 1 | [Nuanced](../../01_Learn/voting_styles/nuanced.md) |
| Ben | 4 | 5 | 0 | 0 | 0 | [Decent Backup](../../01_Learn/voting_styles/decent_backup.md) |
| Cara | 0 | 1 | 5 | 0 | 0 | [Not Much of a Backup](../../01_Learn/voting_styles/not_much_of_a_backup.md) |
| Dan | 5 | 5 | 0 | 5 | 5 | [Anyone But…](../../01_Learn/voting_styles/anyone_but.md) |
| Ella | 0 | 0 | 0 | 5 | 0 | [Traditional](../../01_Learn/voting_styles/traditional.md) |
| Finn | 3 | 4 | 1 | 2 | 5 | [Ranked](../../01_Learn/voting_styles/ranked.md) |
| Gwen | 2 | 3 | 3 | 2 | 3 | [Compressed Middle](../../01_Learn/voting_styles/compressed_middle.md) |
| Hugo | 3 | 3 | 3 | 3 | 3 | [Same Score for All](../../01_Learn/voting_styles/same_score_for_all.md) |

**For students**

- **Look for.** What does Abby like best? What does Abby like least? Which two flavors does Abby support equally?
- **Try it.** Press the down arrow to go from voter to voter. Look at the ballot first and say it in your own words. Then read the explanation.
- **Your turn.** After Hugo comes a blank ballot. Score the flavors your way. Which style is it?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** People should be able to read a ballot before they watch a count. There is nothing to add up here.
- **Abby's ballot.** Abby likes Chocolate best and Mint least. Vanilla and Strawberry have the same score, 4.
- **Ask.** "Who has a favorite, and who doesn't?" Gwen gives three flavors the same top score, and Hugo gives every flavor the same.
- **Allowed is not the same as recommended.** Ella has nothing to say if Strawberry misses the runoff, and Hugo's ballot can't change who wins the runoff. Each style's page says what it gains and what it gives up.
- **The scores don't show why.** Ella may dislike the other four flavors or may not know them. Ask people before you guess.
- **When you want the count.** Press **T** and **G** to bring back the text report and the graph. Vanilla has 25 stars and Chocolate has 22, and Vanilla wins the runoff 4–1 with three ballots of Equal Support.
- **If you compare with BetterVoting.** It counts Hugo's ballot as an abstention and leaves it out, so its totals are 3 stars lower. [Why they differ](../../../07_Concepts/tabulation_engines/bettervoting_and_the_engine.md). The winner is the same.

</details>

## Five friends

**How does STAR Voting work?**

**[Try Five friends in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first)** · [Watch the video](https://youtu.be/uRbaVV84XVE) · [Full count](cases/cases_pages/bv2370_37w3yf_lab_first_count.md) · [Text report](cases/cases_tabulated/bv2370_37w3yf_lab_first_count_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/37w3yf/results)

Abby, Ben, Cara, Dan and Ella pick one ice cream to share. Their ballots are in that order.

| Voter | Chocolate | Vanilla | Mint | Runoff vote |
|---|---|---|---|---|
| Abby | 5 | 2 | 0 | Chocolate |
| Ben | 5 | 2 | 1 | Chocolate |
| Cara | 1 | 5 | 2 | Vanilla |
| Dan | 4 | 1 | 5 | Chocolate |
| Ella | 2 | 5 | 0 | Vanilla |
| **Total stars** | **17** | **15** | **8** | **Chocolate 3, Vanilla 2** |

<img src="img/five_friends_dan_ballot.png" width="440" alt="Dan’s ballot. Chocolate 4, Vanilla 1, Mint 5.">

**For students**

- **Look for.** Mint is Dan's favorite, and it misses the runoff. Click Dan's name. Did Dan's ballot count?
- **Try it.** Add a sixth ballot that gives Chocolate and Vanilla 5 stars each and Mint 0. Which numbers change? Who gets the new runoff vote?
- **Then.** What if the new voter gives Vanilla only 4 stars?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** You can add five ballots in your head, and there's no tie to explain. Read [why the friends have these scores](../../01_Learn/hands_on/star_levels.md#five-friends-which-two-advance).
- **Why all five ballots are already in.** Start here added the same five one at a time, so people have watched the count grow. Now they see the finished count at once, and Mint is out. That raises the question about Dan. For a group that hasn't seen Start here, open that one first.
- **Ask.** "Dan's favorite is out. Did Dan's ballot count?" Yes. Dan gave Chocolate 4 stars and Vanilla 1, so Dan's vote goes to Chocolate, which wins 3–2. Without Dan, the runoff ties 2–2 and Vanilla wins on total stars, 14 to 13.
- **Answers.** The sixth ballot takes the finalists to 22 and 20 stars. It shows Equal Support, so neither gets its vote and the runoff stays 3–2. With only 4 stars for Vanilla, the vote goes to Chocolate, which wins 4–2.

</details>

## Ice cream

**Can one ballot help both finalists?**

**[Try Ice cream in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=surprise)** · [Watch the video](https://youtu.be/WQz2uB_4zmo) · [Full count](cases/cases_pages/bv2299_77qq74_lab_ice_cream.md) · [Text report](cases/cases_tabulated/bv2299_77qq74_lab_ice_cream_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/77qq74/results)

<img src="img/ice_cream_ben_ballot.png" width="440" alt="Ben’s ballot. Vanilla 5, Chocolate 4, Mint 1. Cara’s ballot is the same.">

**For students**

- **Look for.** Chocolate has 18 stars and Vanilla 15, yet Vanilla wins 3–2. Click Ben's and Cara's names. Which finalists get their stars, and which one gets their votes?
- **Try it.** On a new ballot, give Chocolate 5 and the other flavors 0. Predict what the Lab will show after one such ballot and after two.
- **After you decide.** Read the [commentary](bv2299_77qq74_lab_ice_cream.md). It explains why the most stars can lose and makes the case for each flavor.

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** It shows why STAR has a second round.
- **Ask.** "Chocolate has more stars. Is this a mistake?" No. Ben and Cara each give Chocolate 4 stars and Vanilla 5. Their stars help both finalists, and their votes go to Vanilla.
- **Answers.** One new ballot ties the runoff 3–3, and Chocolate wins on total stars, 23 to 15. With two, Chocolate wins the runoff 4–3 and there's no tie to break.

</details>

## Chocolate

**Can two similar choices split the vote?**

**[Try Chocolate in STAR](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=chocolate)** · [Try Plurality](../../../06_Other/Plurality/voting_lab/play.html) · [Watch the video](https://youtu.be/CVU0t2y_YeM) · [Full count](../../../method_comparisons/split_voting/_main/_main_pages/08b_smallest_spoiler_star.md) · [BetterVoting results, race 2](https://bettervoting.com/9cff2d/results)

**For students**

- **Look for.** Four of the seven friends want chocolate, but they split between Milk and Dark. If each person could name only one flavor, which would win? Then read the STAR count.
- **Try it.** Add a ballot that gives Vanilla 5 and both chocolates 0. Who reaches the runoff now? What does one more do?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** The same seven friends vote both ways, so you can see what naming one favorite leaves out.
- **Ask.** "Why doesn't Vanilla win?" With one choice each, it does, 3–2–2. With stars, Milk gets 20, Dark 18 and Vanilla 15, because all four chocolate fans score both chocolates above Vanilla. Two Vanilla fans prefer Milk to Dark and one scores them equally, so Milk wins 4–2.
- **Answers.** After one new ballot, Milk and Vanilla tie at 20 stars and tie again 4–4 in the runoff. Vanilla wins on five-star ratings, 4–2. After two, Vanilla wins the runoff 5–4.
- **Go bigger.** [100 voters and three chocolates](../../../method_comparisons/split_voting/_main/_main_pages/02_icecream_chocolate_split.md) splits 66 chocolate fans 24–22–20, so Vanilla wins Plurality with 34. See [vote splitting](../../../method_comparisons/split_voting/README.md) for smaller and larger examples.

</details>

## Chocolate against the rest

**Can the biggest group win against a majority?**

**[Try it in STAR](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=rest)** · [Try it in Plurality](https://masiarek.github.io/star-voting-library/06_Other/Plurality/voting_lab/play.html?scenario=rest) · [Full STAR count](cases/cases_pages/bv2391_r4pryf_lab_chocolate_rest_star.md) · [Full Plurality count](../../../06_Other/Plurality/cases/cases_pages/bv2391_r4pryf_lab_chocolate_rest_plurality.md) · [BetterVoting results, both races](https://bettervoting.com/r4pryf/results)

The same seven friends vote both ways. Each one's 5 stars are that friend's vote in Plurality.

| Voter | Chocolate | Vanilla | Mint | Strawberry | Coffee | Plurality vote | STAR runoff vote |
|---|:--:|:--:|:--:|:--:|:--:|---|---|
| Abby | **5** | 1 | 0 | 2 | 0 | Chocolate | Chocolate |
| Ben | **5** | 2 | 1 | 0 | 0 | Chocolate | Chocolate |
| Cara | **5** | 0 | 1 | 0 | 2 | Chocolate | Chocolate |
| Dan | 0 | **5** | 4 | 3 | 1 | Vanilla | Vanilla |
| Ella | 0 | 4 | **5** | 1 | 2 | Mint | Vanilla |
| Finn | 1 | 4 | 2 | **5** | 0 | Strawberry | Vanilla |
| Gwen | 0 | 4 | 1 | 2 | **5** | Coffee | Vanilla |
| **Total** | 16 | 20 | 14 | 13 | 10 | Chocolate wins 3–1–1–1–1 | Vanilla wins 4–3 |

**For students**

- **Look for.** Three friends love Chocolate, and four would rather have something else. Who wins with one vote each? Who wins with stars?
- **Try it.** Add a fourth Chocolate fan, then a fifth. When does Chocolate win, and why?
- **After you decide.** Read the [commentary](bv2391_r4pryf_lab_chocolate_rest_star.md). It asks whether the biggest group should win and makes the case for each flavor.

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** Four of the seven friends agree that they'd rather not have Chocolate, but they don't agree on a favorite. With one vote each, they split 1–1–1–1 and Chocolate wins with 3 of 7. This is vote splitting.
- **Ask.** "What did the four friends do differently in STAR?" They didn't give up their favorites. They also gave Vanilla 4 stars, so Vanilla reached the runoff and got all four of their votes.
- **Is Vanilla a fluke?** No. Vanilla beats every other flavor one on one: Chocolate 4–3, Mint 5–2, Strawberry 4–2 and Coffee 5–2.
- **The limit.** STAR reduces vote splitting only when people score more than their favorite. [Open the ballots with the four friends scoring only one flavor each](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=rest#rows=51020.52100.50102.05000.00500.00050.00005&choice=Chocolate&choice=Vanilla&choice=Mint&choice=Strawberry&choice=Coffee&draw=2.1.3.0.4). Chocolate wins again, 3–1. Ella, Finn and Gwen scored both finalists 0, so their ballots count as Equal Support.
- **Answers.** After one new ballot, the runoff ties 4–4 and Chocolate wins on total stars, 21–20. After two, Chocolate has a majority and wins 5–4. It would win with Plurality too.

</details>

## Guess the winner

**Can one ballot change everything?**

**[Try Guess the winner in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=guess)** · [Watch the video](https://youtu.be/DZ4yhuEjYaY) · [Full count](cases/cases_pages/bv2381_y2qtch_lab_guess_the_winner.md) · [Text report](cases/cases_tabulated/bv2381_y2qtch_lab_guess_the_winner_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/y2qtch/results)

**For students**

- **Play it.** Six friends vote one at a time. Read the scores on the button, guess the winner out loud, then add the ballot. You get five guesses, one star each.
- **Try it.** Add a seventh friend. Can you make Vanilla win?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** People count both rounds again after every ballot, and it feels like a game. These ballots were chosen so that each one changes the winner. Most elections are calmer.
- **Ask.** "Who wins after this ballot?" Read each ballot aloud and take a show of hands before you add it.
- **Point out.** Vanilla reaches the runoff after every ballot, but it wins only once. The most stars get a flavor into the runoff. The runoff picks the winner.
- **One answer for the seventh friend.** Give Vanilla 5, Chocolate 4 and Mint 0. Vanilla then beats Chocolate 4–3.

| New ballot | Chocolate | Vanilla | Mint | Total stars so far (C · V · M) | Winner now |
|---|---|---|---|---|---|
| Abby | 5 | 4 | 1 | 5 · 4 · 1 | Chocolate 1–0 |
| Ben | 0 | 5 | 5 | 5 · 9 · 6 | Vanilla 1–0 |
| Cara | 5 | 2 | 3 | 10 · 11 · 9 | Chocolate 2–1 |
| Dan | 2 | 4 | 5 | 12 · 15 · 14 | Mint 2–1 |
| Ella | 5 | 3 | 0 | 17 · 18 · 14 | Chocolate 3–2 |
| Finn | 1 | 3 | 5 | 18 · 21 · 19 | Mint 3–2 |

After Ella's ballot the totals are Vanilla 18, Chocolate 17 and Mint 14, so Mint is out. Finn gives Mint 5 stars and Chocolate only 1. Mint now has 19 stars to Chocolate's 18, and it takes the second place in the runoff.

In the final runoff, Cara, Dan and Finn prefer Mint, and Abby and Ella prefer Vanilla. Ben gave both 5 stars, which shows Equal Support, so neither gets Ben's vote. Mint wins 3–2.

</details>

## Your turn

**Can you count one yourself?**

**[Try Your turn in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=quiz)** · [Watch the video](https://youtu.be/7GCf8bSUmQ0) · [Full count](cases/cases_pages/bv2371_9wrtc2_lab_your_turn.md) · [Text report](cases/cases_tabulated/bv2371_9wrtc2_lab_your_turn_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/9wrtc2/results)

Six friends pick one ice cream to share.

| Voter | Chocolate | Vanilla | Mint | Strawberry |
|---|---|---|---|---|
| Abby | 5 | 3 | 0 | 1 |
| Ben | 5 | 1 | 0 | 2 |
| Cara | 2 | 0 | 4 | 5 |
| Dan | 2 | 1 | 5 | 3 |
| Ella | 3 | 0 | 5 | 4 |
| Finn | 5 | 4 | 0 | 5 |

**For students**

- **Count it yourself.** Find the two finalists, count the runoff votes and name the winner before you open the answer.
- **Try it.** Add one more Chocolate fan who gives Chocolate 5 and the others 0. What decides the winner now?

<details markdown="1">
<summary>Check your count</summary>

Chocolate has 22 stars, Strawberry 20, Mint 14 and Vanilla 9. Chocolate and Strawberry go to the runoff. Abby and Ben prefer Chocolate. Cara, Dan and Ella prefer Strawberry. Finn scores them equally, so neither gets Finn’s runoff vote. **Strawberry wins 3–2.**

</details>

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** It has one more flavor and one more voter than Five friends, and nobody walks you through the count.
- **Count first, then check.** [Level 5](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=5) counts these six ballots one at a time, so it gives away the answer. Open it after people have counted.
- **Ask.** "Whose ballot helps neither finalist in the runoff?" Finn's. Finn gave both 5 stars.
- **Answer.** With one more Chocolate fan, the runoff ties 3–3. Chocolate has 27 stars to Strawberry's 20, so Chocolate wins the tiebreak.

</details>

## Nine friends

**Can everyone's second choice win?**

**[Try Nine friends in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=second)** · [Full count](../../../method_comparisons/center_squeeze/cases/cases_pages/bv2337_7223mh_center_squeeze_ice_cream.md) · [Text report](../../../method_comparisons/center_squeeze/cases/cases_tabulated/bv2337_7223mh_center_squeeze_ice_cream_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/7223mh/results)

<img src="img/nine_friends_ella_ballot.png" width="440" alt="Ella’s ballot. Chocolate 0, Vanilla 3, Mint 5. Finn’s and Gwen’s ballots are the same.">

**For students**

- **Look for.** Four friends like Chocolate best, three like Mint and only two like Vanilla. Which flavor has the most stars? Mint is out, so who gets the votes of Ella, Finn and Gwen?
- **Try it.** Add one more Chocolate fan who gives Chocolate 5, Vanilla 3 and Mint 0. Is that enough for Chocolate?
- **After you decide.** Read the [commentary](../../../method_comparisons/center_squeeze/bv2337_7223mh_center_squeeze_ice_cream.md). It compares the STAR and RCV-IRV winners and says which one is better, and why.

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** Few people put Vanilla first, and it still wins.
- **Ask.** "How can Vanilla win?" All nine give it at least 3 stars, so it has the most, 31 to Chocolate's 26. The three Mint fans all scored Vanilla higher than Chocolate, and Vanilla wins 5–4.
- **Other methods.** Plurality counts only the favorites, so Chocolate wins it 4–3–2. RCV-IRV drops Vanilla first and elects Chocolate 6–3. See [the center squeeze](../../../method_comparisons/center_squeeze/README.md) for why.
- **Answers.** Not yet. The runoff ties 5–5, and Vanilla wins on total stars, 34 to 31. A second Chocolate fan like this one makes it 6–5 for Chocolate.

</details>

## Six flavors

**Does a ballot still count when its favorite is out?**

**[Try Six flavors in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=six)** · [Full count](cases/cases_pages/bv2378_8wbwxg_lab_six_flavors.md) · [Text report](cases/cases_tabulated/bv2378_8wbwxg_lab_six_flavors_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/8wbwxg/results)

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

**For students**

- **Look for.** Ben, Cara, Dan and Ella each love a flavor that is out. Which of them still help pick the winner?
- **Try it.** Add a friend who gives Mint 5 stars and everything else 0. What does that ballot do in the runoff?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** With more choices, more people see their favorite miss the runoff. It answers "Did I waste my vote?"
- **Ask.** "Whose ballots still help?" Ben's, Dan's and Ella's. They scored Vanilla higher than Chocolate. Cara gave both finalists 3 stars, so neither gets Cara's vote.
- **Answers.** Mint has 16 stars and is still out. The new ballot gives both finalists 0, so it shows Equal Support, and Vanilla wins 4–2 as before. A second Mint fan takes Mint past Chocolate, 21 stars to 19, and Vanilla beats Mint 6–3.

</details>

## Ice cream party

**What happens when many choices are alike?**

**[Try Ice cream party in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=party)** · [Watch the video](https://youtu.be/Kysz5xxQXJQ) · [Full count](cases/cases_pages/bv2379_2j69cf_lab_ice_cream_party.md) · [Text report](cases/cases_tabulated/bv2379_2j69cf_lab_ice_cream_party_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/2j69cf/results)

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

**For students**

- **Look for.** Which flavor has the most first choices? Which tub would you buy for this group?
- **Try it.** Use the button to add a sixth chocolate fan. Does Vanilla still have the most first choices? What happens in STAR?
- **After you decide.** Read the [commentary](bv2379_2j69cf_lab_ice_cream_party.md). It compares the three winners and says which one is best, and why.

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** Many choices are alike, so three ways to count give three winners.
    - **Choose one (Plurality)** counts only the favorites. Vanilla has three and no chocolate has more than two, so Vanilla wins with 3 of 8.
    - **RCV-IRV** drops Chocolate Chip early, because it is nobody's favorite. The chocolate votes then move to Dark Chocolate, which beats Vanilla 5–3.
    - **STAR** counts every star. Chocolate Chip has the most, 31 to Dark Chocolate's 20, and wins the runoff 6–2.
- **Ask.** "Why Chocolate Chip?" It's everyone's second choice, and it beats every other flavor one on one. See [vote splitting](../../../method_comparisons/split_voting/README.md) for more examples.
- **Answers.** Vanilla still has the most first choices, three to two. In STAR, Chocolate Chip wins 7–2.

</details>

## Love or hate

**Can STAR miss the majority's favorite?**

**[Try Love or hate in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=love)** · [Watch the video](https://youtu.be/dHplANGoapM) · [Full count](cases/cases_pages/bv2380_2gv4by_lab_love_or_hate.md) · [Text report](cases/cases_tabulated/bv2380_2gv4by_lab_love_or_hate_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/2gv4by/results)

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

**For students**

- **Look for.** Chocolate is the favorite of five out of nine, and it misses the runoff. Which tub would you buy for this group?
- **Try it.** Add a friend who gives Chocolate 5 stars and everything else 0. Who wins now?
- **After you decide.** Read the [commentary](bv2380_2gv4by_lab_love_or_hate.md). It explains what kept Chocolate out and makes the case for each flavor.

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** It shows a limit of STAR. Chocolate beats both Vanilla and Mint 5–4 one on one, and RCV-IRV and Plurality elect it. In STAR it has the fewest stars.
- **Ask.** "Which winner is fairer?" One side can say that five of nine is a majority, and the majority should decide. The other can say that everyone gave Vanilla 4 or 5 stars, while four friends can't stand Chocolate. Let the group argue it out. See [the majority criterion](../../03_Criteria/majority_criterion/README.md).
- **If someone asks about later-no-harm.** It means that support for a lower choice can never hurt your favorite. RCV-IRV has it and STAR doesn't. Here, the Chocolate fans also gave Mint 2 or 3 stars, and that put Mint in the runoff instead of Chocolate. If two of the fans who gave Mint 3 had given it 0, Chocolate would reach the runoff and win 5–4. [Learn more about later-no-harm](../../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md).
- **Answer.** Chocolate has 30 stars to Mint's 29, so it reaches the runoff and beats Vanilla 6–4.

</details>

## Lunch

**How much does the size of a preference matter?**

**[Try Lunch in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=lunch)** · [Full count](cases/cases_pages/bv2300_qdpg77_lab_lunch.md) · [Text report](cases/cases_tabulated/bv2300_qdpg77_lab_lunch_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/qdpg77/results)

<img src="img/lunch_abby_ballot.png" width="335" alt="Abby’s ballot. Pizza 5, Tacos 4, Soup 0. Ben’s ballot is the same.">
<img src="img/lunch_cara_ballot.png" width="335" alt="Cara’s ballot. Pizza 0, Tacos 3, Soup 0.">

**For students**

- **Look for.** Add each column. Pizza gets 10 stars, Tacos 11 and Soup 0. Then open Dessert, which has the same three totals. Which scores changed?
- **Try a perfect tie.** In [Lunch with just two ballots](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=lunch&example=tie), Pizza and Tacos each earn 9 stars, one runoff vote and one five-star rating. The recorded draw puts Pizza first. Lower Pizza's second score from 4 to 3. Which one wins now?
- **After you decide.** Read the [commentary](bv2300_qdpg77_lab_lunch.md). It asks whether a small preference should count as much as a big one.

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** Lunch and Dessert go together. Their totals are the same and their winners are not.
- **Ask.** "Tacos has more stars. Why does Pizza win?" Two ballots favor Pizza 5–4 and one favors Tacos 3–0. Each preference counts once in the runoff, whatever its size, so Pizza wins 2–1.
- **Answer.** The two-ballot runoff stays 1–1. Tacos has 9 stars to Pizza's 8, so Tacos wins and the draw isn't needed.

</details>

## Dessert

**Can the same star totals produce a different winner?**

**[Try Dessert in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=dessert)** · [Full count](cases/cases_pages/bv2301_w4jf67_lab_dessert.md) · [Text report](cases/cases_tabulated/bv2301_w4jf67_lab_dessert_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/w4jf67/results)

<img src="img/dessert_abby_ballot.png" width="335" alt="Abby’s ballot. Cake 5, Pie 5, Flan 0. Ben’s ballot is the same.">
<img src="img/dessert_cara_ballot.png" width="335" alt="Cara’s ballot. Cake 0, Pie 1, Flan 0.">

**For students**

- **Look for.** Cake matches Pizza at 10 stars, Pie matches Tacos at 11 and Flan matches Soup at 0. Pizza won Lunch. Does Cake win here?
- **Try it.** Read the percentages in the text report. How many of the three ballots prefer Pie? How many prefer Cake?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** The totals alone can't tell you who wins. You need each ballot.
- **Ask.** "What changed since Lunch?" The first two ballots now give both finalists 5, so they show Equal Support. Only the third favors a finalist, and Pie wins 1–0.
- **Answer.** One of three ballots prefers Pie and none prefers Cake. Pie has one third of all the ballots, and all of the ballots with a preference. Say which of the two a percentage means.

</details>

## Puzzle

**Can you design a runoff surprise?**

**[Try Puzzle in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=empty)** · [Text report](cases/cases_tabulated/bakery_worked_example_tabulated.txt) · [One solution, counted](cases/cases_pages/bakery_worked_example.md)

Abby and Ben both give Chocolate 5 stars, Vanilla 3 and Mint 0. Chocolate leads 10–6 on stars and wins the runoff 2–0.

**For students**

- **Your turn.** Add Cara's ballot so that Vanilla has the most stars and Chocolate still wins.
- **Then.** Keep the three totals and make Vanilla win. Which scores can you move?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** Building a surprise takes more thought than explaining one.
- **If they get stuck.** The button adds Vanilla 5 and Chocolate 2, which is close. Chocolate still has more stars, 12 to 11. Ask which of Cara's scores has to change.
- **One solution.** Cara gives Vanilla 5 and Chocolate 0. Vanilla leads 11–10 on stars, but Abby and Ben prefer Chocolate, so Chocolate wins 2–1.
- **Second challenge.** Give Vanilla its 11 stars as 5, 5 and 1. Abby and Ben now show Equal Support, and Vanilla wins 1–0, as Pie does in Dessert.
- **Why there's no BetterVoting link.** An earlier version of this puzzle opened with no ballots. Its public election, [BV2306](https://bettervoting.com/d96kcr/results), closed empty ([original export](cases/bv2306_d96kcr_lab_bakery_bv_export.json)), so it has no count to compare.

</details>

## Fruit

**Do tied leaders prevent a runoff?**

**[Try Fruit in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=fruit)** · [Full count](cases/cases_pages/bv2302_3wffgk_lab_fruit.md) · [Text report](cases/cases_tabulated/bv2302_3wffgk_lab_fruit_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/3wffgk/results)

**For students**

- **Look for.** Apple and Mango both have 10 stars. Does somebody have to break the tie?
- **Try it.** Add a ballot that gives both of them 5 and Pear 0. Which numbers change, and which stay the same?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** It's the easiest tie, because nothing has to be done about it.
- **Ask.** "Who goes to the runoff?" Both. There are two places for the two leaders. Apple wins 2–1.
- **Answer.** Both totals grow to 15. The new ballot shows Equal Support, so Apple still wins 2–1. More ballots like this one never change the winner.

</details>

## Second place 1

**Who joins the leader when two tie for second place?**

**[Try Second place 1 in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place1)** · [Full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2383_x23x27_ice_cream_one_on_one_second_place.md) · [BetterVoting results ↗](https://bettervoting.com/x23x27/results) · [All nine ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md)

**For students**

- **Look for.** Chocolate leads with 9 stars. Vanilla and Mint have 6 each. Which of the two do more ballots prefer?
- **Try it.** Add Dan, who gives Mint 1 star and nothing else. Who wins now?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** It's the first check for second place and nothing more. The flavor that gets the place also wins, so the tie matters.
- **Ask.** "Who prefers Vanilla to Mint?" Ben and Cara do, and Abby prefers Mint. Vanilla is in and wins the runoff 2–1.
- **Answer.** Mint has 7 stars and takes the place without a tiebreak. The runoff between Chocolate and Mint ties 1–1, and Chocolate has more stars. One star changed the winner from Vanilla to Chocolate.

</details>

## Second place 2

**What if one on one is a tie too?**

**[Try Second place 2 in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place2)** · [Full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2384_qbhqy4_ice_cream_five_star_second_place.md) · [BetterVoting results ↗](https://bettervoting.com/qbhqy4/results) · [All nine ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md)

**For students**

- **Look for.** Vanilla and Mint have 5 stars each, and each is preferred on one ballot. What else can you count?
- **Try it.** Add Cara, who gives Mint 1 star. Do the five-star ratings still matter?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** Two ballots are enough to need the second check. Vanilla has a five-star rating and Mint doesn't.
- **Ask.** "Mint has a 4 and a 1. Vanilla has a 5 and a 0. Who should go on?" The rule says Vanilla, because it has more five-star ratings. Chocolate wins the runoff 1–0.
- **Answer.** No. Mint has 6 stars to Vanilla's 5, so there is no tie to break. Chocolate wins 2–1.

</details>

## Second place 3

**What if nothing on the ballots can decide?**

**[Try Second place 3 in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=place3)** · [Full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2385_tjdb3d_ice_cream_draw_second_place.md) · [BetterVoting results ↗](https://bettervoting.com/tjdb3d/results) · [All nine ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md)

**For students**

- **Look for.** Vanilla and Mint tie on stars, one on one and on five-star ratings. What is left?
- **Try it.** Add Cara, who gives Vanilla 1 star. Is there still a draw?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** The draw picks second place here, and it can't change the winner. Chocolate beats either flavor 2–0.
- **Ask.** "Does it matter who wins this draw?" Not for the winner. BetterVoting drew Mint, and the Lab uses the same order.
- **Answer.** No. Vanilla has 5 stars to Mint's 4 and takes the place. Chocolate wins 2–1.

</details>

## Runoff tie 1

**Who wins when the runoff is a tie?**

**[Try Runoff tie 1 in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=runoff1)** · [Full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2386_36k7rd_ice_cream_total_stars_winner.md) · [BetterVoting results ↗](https://bettervoting.com/36k7rd/results) · [All nine ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md)

**For students**

- **Look for.** Abby prefers Chocolate and Ben prefers Vanilla. What did we count before the runoff that could help now?
- **Try it.** Add Cara, who gives Vanilla 1 star. Who wins, and do the stars matter?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** It's the first check for a tied runoff, with only two ballots. [Level 8](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=8) opens it too.
- **Ask.** "One vote each. Now what?" Go back to the stars. Chocolate has 7 and Vanilla has 6, so Chocolate wins.
- **Answer.** Vanilla wins 2–1. Both have 7 stars now, and that doesn't matter, because the votes aren't tied.

</details>

## Runoff tie 2

**What if the finalists have the same stars too?**

**[Try Runoff tie 2 in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=runoff2)** · [Full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2387_p679mw_ice_cream_five_star_winner.md) · [BetterVoting results ↗](https://bettervoting.com/p679mw/results) · [All nine ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md)

**For students**

- **Look for.** The runoff is 1–1, and both finalists have 6 stars. Which scores would you count next?
- **Try it.** Add Cara, who gives Chocolate and Vanilla 5 stars each. Does that settle anything?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** The second check decides the winner here. Chocolate has one five-star rating and Vanilla has none.
- **Ask.** "Abby loves Chocolate. Ben only slightly prefers Vanilla. Does that count?" The rule says yes, but only after the votes and the stars have tied.
- **Answer.** No. Cara's ballot shows Equal Support, and both totals grow to 11. Chocolate now has two five-star ratings to Vanilla's one and wins again.

</details>

## Runoff tie 3

**What if the finalists are even at every step?**

**[Try Runoff tie 3 in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=runoff3)** · [Full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2388_32drvg_ice_cream_draw_winner.md) · [BetterVoting results ↗](https://bettervoting.com/32drvg/results) · [All nine ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md)

**For students**

- **Look for.** Compare the votes, the stars and the five-star ratings of Chocolate and Vanilla. Is there any difference?
- **Try it.** Add Cara, who gives Chocolate 1 star. Who wins now?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** Two flavors are left, and the draw picks the winner. BetterVoting drew Vanilla, and the Lab uses the same order.
- **Ask.** "When should people learn the draw order?" Before voting starts, so nobody can say that it was picked to suit a winner.
- **Answer.** Chocolate wins 2–1. One voter with one star replaces the draw.

</details>

## Three-way tie 1

**What if three tie for two places?**

**[Try Three-way tie 1 in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=three1)** · [Full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2382_xx2f34_three_way_tie_rules.md) · [BetterVoting results ↗](https://bettervoting.com/xx2f34/results) · [All nine ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md)

**For students**

- **Look for.** All three flavors have 6 stars, and only two can go on. Compare them one on one. Who loses the most?
- **Try it.** Add Dan, who gives Vanilla 1 star. Do the Library and BetterVoting still pick different winners?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** With three tied, the rules differ. The Library and the Lab drop Chocolate, which loses both matchups, and Vanilla wins. BetterVoting counts five-star ratings, so it drops Vanilla, and Mint wins.
- **Ask.** "Vanilla is nobody's favorite and beats both others one on one. Should it go to the runoff?" Let both sides speak. [The full story](../../01_Learn/Tie_Breaking_STAR/three_way_tie_rules.md) has a short video.
- **Answer.** No. Vanilla leads alone with 7 stars, and only two are left to tie for the other place. The rules are the same for two. Vanilla beats Mint 3–1.

</details>

## Three-way tie 2

**Can three rules elect three winners?**

**[Try Three-way tie 2 in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=three2)** · [Full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2389_k47mvm_ice_cream_three_winners.md) · [BetterVoting results ↗](https://bettervoting.com/k47mvm/results) · [All nine ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md)

**For students**

- **Look for.** All three flavors have 10 stars. The Lab elects Vanilla. Open the BetterVoting results. Who wins there?
- **Try it.** Add Ella, who gives one flavor 1 star. Try all three flavors. Who wins each time?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** With three flavors tied on stars, four ballots are the fewest where three programs elect three winners. The Library elects Vanilla, BetterVoting elects Mint and Larry Hastings' starvote elects Chocolate. No draw is involved.
- **Ask.** "Which winner is right?" Each one is right under its own rule. That's why an election should name its rule before voting starts.
- **Answer.** Whichever flavor gets Ella's star wins. One star at the top turns the three-way tie into a tie for second place, where the rules agree.

</details>

## Worst case

**Can a draw decide everything?**

**[Try Worst case in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=worst)** · [Full count](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2390_m3y2xp_ice_cream_every_step_ties.md) · [BetterVoting results ↗](https://bettervoting.com/m3y2xp/results) · [All nine ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md)

**For students**

- **Look for.** Each friend loves a different flavor. Compare the stars, each pair and the five-star ratings. Can anything on the ballots separate the three?
- **Try it.** Add Dan, who gives Mint 1 star. Does the draw still pick the winner?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** It's the worst case. Every step ties in both rounds, so the draw picks both finalists and then the winner. Use it last, after people have seen each step help.
- **Ask.** "Would another voting method do better?" No. Each flavor has one fan and nothing else. Any method that treats all voters and all flavors alike ends in the same tie.
- **Answer.** No. Mint leads alone with 6 stars. The draw still picks second place, but Mint wins the runoff 2–1 against either flavor.

</details>

## Breakfast

**What if two choices tie for one spot?**

**[Try Breakfast in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=breakfast)** · [See the checks one at a time](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=3&part=2) · [Full count](cases/cases_pages/bv2303_g2vym7_lab_breakfast.md) · [Text report](cases/cases_tabulated/bv2303_g2vym7_lab_breakfast_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/g2vym7/results)

**For students**

- **Look for.** Waffles has 13 stars. Toast and Eggs have 6 each, and only one of them can join Waffles. Read the tiebreak steps in the text report.
- **Try it.** Add a ballot with 1 star for Eggs and 0 for both other choices. Who advances now? Does the draw still matter?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** It has only three ballots, and it needs all three checks. [Level 3 shows them one at a time](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=3&part=2).
- **Ask.** "Who joins Waffles in the runoff?" One ballot favors Toast, one favors Eggs and one scores them equally. Neither has a 5. The Lab and the Library replay the original BetterVoting draw, which put Toast before Eggs. Waffles beats Toast 3–0.
- **Answer.** Eggs has 7 stars to Toast's 6, so Eggs advances and nobody needs the draw. Waffles wins 3–1.

</details>

## Gelato

**Can a runoff tie when the star totals differ?**

**[Try Gelato in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=gelato)** · [Full count](cases/cases_pages/bv2304_cbkjwv_lab_gelato.md) · [Text report](cases/cases_tabulated/bv2304_cbkjwv_lab_gelato_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/cbkjwv/results)

**For students**

- **Look for.** Two ballots prefer Coffee and two prefer Pistachio. What breaks the tie?
- **Try it.** Add a ballot that gives Pistachio 5 and Coffee 4. Can Pistachio win with fewer stars?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** The stars, which picked the finalists, come back to settle a tied runoff.
- **Ask.** "The runoff is 2–2. Who should win?" Coffee wins with 15 stars to Pistachio's 12. BetterVoting broke the tie the same way in the original count.
- **Answer.** Yes. Coffee still leads 19–17 on stars, but Pistachio wins the runoff 3–2. Stars break a tied runoff, and this one isn't tied anymore.

</details>

## Snacks

**Do different scores always mean disagreement?**

**[Try Snacks in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=snacks)** · [Full count](cases/cases_pages/bv2298_xwr4m3_lab_snacks.md) · [Text report](cases/cases_tabulated/bv2298_xwr4m3_lab_snacks_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/xwr4m3/results)

<img src="img/snacks_abby_ballot.png" width="335" alt="Abby’s ballot. Popcorn 5, Pretzels 4, Chips 1.">
<img src="img/snacks_dan_ballot.png" width="335" alt="Dan’s ballot. Popcorn 2, Pretzels 1, Chips 0.">

**For students**

- **Look for.** The four ballots look very different. Do they disagree about Popcorn and Pretzels?
- **Try it.** Add a ballot that gives Pretzels 5 and both other snacks 0. Who has the most stars now? Who wins?
- **Extra challenge.** In [Snacks with 16 practice ballots](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=snacks&example=tie), Pretzels and Chips both earn 37 stars. Six ballots prefer each and four score them equally. Which one gets more five-star ratings? Check ballots 7, 9 and 15.

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** People use the stars differently. A 2 and a 1 can say the same thing as a 5 and a 4.
- **Ask.** "How many ballots prefer Popcorn?" All four, even the one that scores them 2 and 1. Popcorn has 14 stars to Pretzels' 10 and wins 4–0.
- **Answer.** Pretzels leads 15–14 on stars. Four of the five ballots still prefer Popcorn, so it wins 4–1.
- **Extra challenge.** Chips, three to one. Pretzels has a 5 only on ballot 7, and Chips has one on 7, 9 and 15. So Chips joins Popcorn in the runoff.

</details>

## Sorbet

**When must you compare a different pair?**

**[Try Sorbet in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=sorbet)** · [Full count](cases/cases_pages/bv2305_rrt23b_lab_sorbet.md) · [Text report](cases/cases_tabulated/bv2305_rrt23b_lab_sorbet_tabulated.txt) · [BetterVoting results ↗](https://bettervoting.com/rrt23b/results)

**For students**

- **Look for.** Berry has 17 stars and Lime 12. Peach and Coconut have 11 each. How close is Peach to the runoff?
- **Try it.** Add a ballot that gives Peach 5 and everything else 0. Which two flavors are compared now?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** One ballot can change who is in the runoff, so every ballot has to be read again for the new pair.
- **Ask.** "Berry beats Lime 3–2. Can we keep that count?" Not after Peach passes Lime. You have to compare Berry and Peach on every ballot.
- **Answer.** Peach has 16 stars and replaces Lime. The runoff ties 3–3, and Berry wins on total stars, 17 to 16. One more ballot like it, and Peach wins 4–3.

</details>

## Pets

**Can nine Dog fans decide between Cat and Fish?**

**[Try Pets in STAR](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=pets)** · [Try Pets in Plurality](https://masiarek.github.io/star-voting-library/06_Other/Plurality/voting_lab/play.html?scenario=pets) · [Full count](../../../method_comparisons/pet_poll_four_methods/cases/cases_pages/bv2132_ykjjhy_pet_star.md)

**For students**

- **Look for.** Dog is the favorite of nine voters, more than any other pet, and it misses the runoff. Whose ballots put Cat ahead of Fish?
- **Try it.** Add a ballot that gives Dog 5 and the others 0. Does the runoff change?

<details markdown="1">
<summary><strong>For teachers</strong>: why this example, what to ask, and the answers</summary>

- **Why this example.** It has 22 voters, so the bars and the pie start to matter more than single ballots.
- **Ask.** "Do the Dog fans still have a say?" Yes. All nine prefer Cat to Fish, and Cat wins 15–7. The stars are Cat 78, Fish 62 and Dog 45.
- **Another method.** Dog wins Plurality with nine votes to Fish's seven and Cat's six.
- **Answer.** Dog reaches 50 stars and is still third. The new ballot scores the finalists equally, so the runoff stays 15–7.

</details>

## About these scenarios

In **STAR (Score Then Automatic Runoff)**, give each choice 0 to 5 stars. Add each column to find the two finalists. Each ballot gives one vote to the finalist it scored higher. An equal score gives neither a vote. The finalist with more votes wins.

**New to STAR, or teaching a group?** The [levels](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=1) show one step at a time. See [when to use the levels and when to use the Lab](../../01_Learn/hands_on/star_levels.md#the-levels-or-the-lab).

**Why most scenarios open with the ballots already in.** The result raises the question. In Ice cream, for example, the flavor with the most stars loses. Then change or add one ballot to test your answer. Start here and Guess the winner open with a single ballot, because there you watch the count change.

**Prefer to watch first?** [Seven short videos](../../01_Learn/video_lessons.md) use four of these elections, one question at a time. Three more, the [Ice Cream Elections](../../01_Learn/video_lessons.md#ice-cream-elections), are short comedies.

**Practicing together?** [Start or join a STAR Voting Room](https://star-voting-room.mobileoleander3.chatgpt.site/) to share one ice cream poll. Use the [Room guide](room.html) to close voting or check a saved count.

**More than one winner?** Choose **Bloc STAR** in the Lab's Method menu or [open the Bloc STAR Lab](../../../02_STAR_Bloc/02_Examples/voting_lab/play.html). It starts with the same five friends, who now buy two ice creams. Remove the first winner and count all the ballots again for the next seat.

**Prefer a checklist?** [Try Approval Voting](../../../04_Approval/02_Examples/voting_lab/play.html). Each check gives that choice one vote, and the highest total wins.

**Start with the basics.** Predict the winner, change one ballot and follow the text report and the bars. Start here follows one ballot and adds four friends. Voting styles reads eight ballots, one at a time. Five friends shows the complete count. Ice cream shows why the second round matters, and Chocolate shows what choosing one leaves out. In Chocolate against the rest, a majority splits its votes four ways. In Guess the winner, six friends vote one at a time and the winner changes every time. Then count Your turn alone.

**Go further when a question comes up.** In Nine friends, a flavor that few put first wins. Six flavors has more choices, so more favorites miss the runoff. Ice cream party splits the chocolate fans between four favorites. In Love or hate, STAR misses the majority's favorite. Lunch and Dessert keep the totals fixed. Puzzle asks you to build your own surprise. In Fruit, two tied leaders both advance. The nine ice cream ties that follow show each step of the tie rule, and end with the worst case, where every step ties. The last five, Breakfast, Gelato, Snacks, Sorbet and Pets, are extra practice. They’re no longer in the Lab’s menu, but their links here still open them.

**What breaks a tie?** The Lab follows the [Library’s tiebreaks](../../01_Learn/Tie_Breaking_STAR/tie_breaking.md). A tie for a finalist spot starts with head-to-head comparisons. A runoff tie starts with total stars. If a tie remains, count five-star ratings, then use the recorded draw if needed. The Lab keeps each example’s original draw order when you edit scores. BetterVoting has its own [tie rules](https://docs.bettervoting.com/help/ties.html).

**Comparing results.** In the Lab, open **More** and look under **This example** to check the starting ballots. The BetterVoting results here come from closed examples. For Pets, use the saved Library count. **Full count** opens the step-by-step report from the Library’s version of Larry Hastings’ [starvote](https://github.com/larryhastings/starvote). **Text report** opens the same example in plain text, including its input and preference matrix. Edits in the Lab stay in your tab.
