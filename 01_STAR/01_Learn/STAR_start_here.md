# Welcome to STAR Voting 👋

**Level: 101 · for voters**

**New here? You're in exactly the right place.** No background needed, about five minutes, and nothing partisan. By the end you'll know what STAR Voting is — and *feel* why it picks winners people actually like.

And here's the whole thing on paper — one voter's finished STAR ballot:

<img src="../../07_Concepts/img/star_ballot_example.png" width="460" alt="A filled-in STAR ballot: five candidates scored 0–5 stars — Andre 5, Blake 1, Carmen 4, David 4, Ella 0. Instructions at top: give your favorite(s) five stars, your last choice(s) zero, equal scores allowed, blanks receive zero.">

*Score every candidate 0 to 5 — order **and** strength, at a glance. That's the ballot; the rest of this page is what happens to it.*

*Rather watch? [Seven short videos](video_lessons.md) cover the same ground, one question at a time.*

Here's the plan: a small, familiar problem, then that ballot's two rules, then the count — and at the end, for contrast, what the *usual* way of voting does with the very same five people. That's it. Ready?

---

## The problem: the team lunch

Five coworkers are picking lunch. Two of them love **Sushi**, two love **Tacos**, one likes **Pizza** best — and everyone, every single person, is perfectly happy with Pizza.

Who should win? Hold that question for a minute — because the answer turns out to depend almost entirely on what the ballot lets people *say*.

## Meet STAR — in one breath

STAR asks for a little more, using two things you already know:

- **Score every option 0 to 5 stars** — exactly like a star rating on Yelp or Amazon. (Give your favorite 5, something you can't stand 0, and everything else wherever it honestly lands.)
- **Then the two highest-scoring options have a final runoff** — head-to-head, like a championship.

That's the name: **S**core **T**hen **A**utomatic **R**unoff. One ballot; the "runoff" happens automatically in the count.

**Two sound-alike words — keep them straight: here you *rate*, you don't *rank*.** Rating and **scoring** are the same thing (that's the "Score" in STAR's name — and it's the word this library uses): each option judged on its own, so two favorites can honestly both earn a 5. A ranking only lines options up, 1st-2nd-3rd, and says nothing about *how much* you like any of them. People swap the words all the time, but the ballots behave very differently → [Scores vs. ranks — don't confuse them](../../07_Concepts/scores_and_ranks/scores_vs_ranks.md).

The official [Equal Vote Coalition](https://www.equal.vote/star) rules — the instructions printed on the ballot up top, in plain language:

- Give your **favorite** **5 stars**.
- Give your **last choice 0** (or just leave it blank).
- **Equal scores are allowed** — you're never forced to invent a preference you don't feel.
- **Score everyone else** wherever they honestly land, 0 to 5.

→ Every legal way to fill it out — bullet votes, backups, equal scores, "anyone but…", protest votes, eight styles with a worked election: [The STAR ballot & voting styles](voting_styles/README.md).

## Watch STAR count the lunch

Same five people, same feelings — now each of them **scores all three** (5 = love it, 3 = fine, 0 = no):

Run it yourself: [`bv2184_fyy886_lunch_vote.yaml`](../02_Examples/cases/bv2184_fyy886_lunch_vote.yaml) · [reader page](../02_Examples/cases/cases_pages/bv2184_fyy886_lunch_vote.md) · **[see it live on BetterVoting ↗](https://bettervoting.com/fyy886/results)**.

```
                  Sushi   Tacos   Pizza
  Sushi-lover       5       0       3
  Sushi-lover       5       0       3
  Taco-lover        0       5       3
  Taco-lover        0       5       3
  Pizza-fan         3       1       5

  Round 1 — add the stars:  Pizza 17 · Sushi 13 · Tacos 11   → Pizza & Sushi advance
  Round 2 — the final two:  Pizza 3  vs  Sushi 2             → Pizza wins
```

Here's that exact election counted on real software — the same two rounds, live on BetterVoting:

<img src="img/fyy886_lunch_results.png" width="640" alt="BetterVoting results for the team lunch vote. Left panel, Scoring Round: bars showing Pizza 17, Sushi 13, Tacos 11 — 'add the stars from all the ballots; the two highest scoring candidates are the finalists.' Right panel, Automatic Runoff Round: Pizza 60% vs Sushi 40% with a dashed majority-threshold line just past Pizza's bar — 'each vote goes to the voter's preferred finalist; finalist with most votes wins.' Pizza is starred as the winner.">

*(The runoff bars read **60% vs 40%** — that's the same **3 of the 5 people vs 2** from Round 2, just shown as a share. BetterVoting can flip those bars to raw counts, a pie, or audit tables — the tour of the runoff's displays, and which to reach for when, is [Reading the Runoff Percentages](the_count/runoff_percentages.md).)*

In plain English:

- **Round 1 just adds up the stars.** Pizza collects 17 (a 3 or a 5 from *everyone*), the most — so Pizza and Sushi become the two finalists, and Tacos is out.
- **Round 2 is a simple head-to-head between those two finalists.** Each person's ballot counts as **one vote**, for whichever finalist they scored higher. **Three** people scored Pizza above Sushi; **two** scored Sushi above Pizza. So **Pizza wins the final, 3 to 2** — an actual majority.

**Pizza wins** — the option *everyone* was happy with. It was only one person's outright favorite; because STAR reads the *whole* ballot, that broad, quiet support shows up anyway. Nobody had to vote strategically, and nobody's stuck with a 0.

## The one idea worth pausing on: why *two* rounds?

Because the two rounds measure two different things:

- **The Scoring Round measures *how much* support** — add up the stars, and the two strongest options become finalists.
- **The Automatic Runoff measures *how many* supporters** — each ballot goes to whichever finalist it scored higher; the finalist more people preferred wins.

> Strength of support finds the real contenders → number of supporters decides between them.

The part that takes a moment to click is what happens to *your* ballot in the second round. Follow one voter's ballot all the way through — Sofia, one of the two Sushi-lovers from the lunch:

<img src="img/runoff_one_ballot_two_rounds.svg" width="640" alt="One ballot, two rounds. Sofia's ballot scores Sushi 5, Tacos 0, Pizza 3. Round 1 (Scoring Round): her stars are added to each option's total — Sushi +5, Pizza +3, Tacos +0 — and the two highest overall, Pizza and Sushi, become the finalists. Round 2 (Automatic Runoff): only the two finalists matter; she scored Sushi higher than Pizza (5 &gt; 3), so her whole ballot becomes a single vote for Sushi. In the runoff her 5 and 3 collapse to one vote, for whichever finalist she preferred.">

So your scores do two jobs: their *size* helps pick the two finalists, and then, in the runoff, they shrink to a single **vote for whichever finalist you scored higher**. A 5-vs-3 and a 5-vs-0 count exactly the same in that final step — one vote each. Once that lands, STAR makes sense.

And notice how Sofia's story ends: her runoff vote went to Sushi, and Sushi still lost the final, 2 to 3. She wasn't cheated — she was **outvoted**, fair and square. Meanwhile the 3 stars she gave Pizza had already done real work in Round 1, helping the option she was happy with reach the final at all. That's an honest ballot doing exactly what it should: full say in who the finalists are, one equal vote between them.

Why not just add up the stars and stop? Because then you'd be tempted to game it — give your favorite 5 and everyone else 0, so your ballot "shouts" loudest. The runoff quietly removes that temptation: in the final, your big scores and small scores count the same (one vote for whichever finalist you preferred). So **an honest score is also the smart score** — you never have to exaggerate or hold back.

One nuance you can now name: if you score the **two finalists** the *same*, your ballot counts as **"no preference"** between them (this tool calls it **Equal Support**) — a 5/5 means "either is great," a 0/0 means "I dislike both equally." Either way your scores still counted fully in Round 1, where they helped choose the finalists.

## So why not just pick one?

Now the promised contrast. Same five coworkers, same feelings — but the usual ballot, the one you've filled out your whole life: **name a single favorite.**

```
                  Sushi   Tacos   Pizza
  Sushi-lover       X       -       -
  Sushi-lover       X       -       -
  Taco-lover        -       X       -
  Taco-lover        -       X       -
  Pizza-fan         -       -       X

  Count the marks:  Sushi 2 · Tacos 2 · Pizza 1
```

The two adventurous camps *split*, so lunch comes down to a coin flip between Sushi and Tacos — and **Pizza, the one option nobody objected to, finishes last.** Half the team ends up with something they didn't want. Nothing changed but the ballot.

That method has a name — **[Choose-One, also called plurality or First-Past-The-Post](../../07_Concepts/topics/plurality.md)** — and so does its failure: **vote splitting**, whose better-known cousin is the **[spoiler effect](../../07_Concepts/topics/spoiler_effect.md)**, where an option that can't win still decides who does. It's the same machinery that pushes people toward the "lesser evil" instead of who they actually like.

The trouble isn't the voters. It's the *ballot*: "pick one" throws away everything except your single favorite — **every dash in that grid is a real opinion the ballot never asked about.** STAR asked about all of them, which is the whole difference.

*(And it isn't only Choose-One: [RCV-IRV](../../06_Other/RCV_IRV/concepts/README.md) picks Sushi here too, for its own reasons. Same voters, same feelings — the method decides.)*

## What this means for you

- **You can be honest.** Score your favorite a 5 *and* a backup a 4 — you never split your own vote.
- **No ["wasted" votes](../../07_Concepts/topics/wasted_votes.md).** Supporting someone who can't win no longer helps elect someone you dislike — the [spoiler effect](../../07_Concepts/topics/spoiler_effect.md), gone.
- **It's one ballot**, not a separate primary and general election.

→ Sold already? The quick, exciting wins: [The benefits of STAR Voting](getting_started/STAR_benefits.md).

*Thinking "wait, but isn't it just averaging? / a wasted 0? / a second election?"* — the honest, plain-language answers: [Common misunderstandings](getting_started/common_misunderstandings.md).

## Where to go next

You've seen the two rounds turn once. Now watch them on more elections, smallest first:

| Step | Read in order | What you'll see |
|---|---|---|
| **Three candidates** | [one ballot](../02_Examples/cases/cases_pages/02a_c3_b1_three-candidates.md) · [two ballots](../02_Examples/cases/cases_pages/02b_c3_b2_three-candidates.md) | A third option, and the winner becomes the broad compromise — the lunch, formalized in the smallest possible way. |
| **Ways to vote** | [the eight-style gallery](../02_Examples/cases/cases_pages/03c_c6_b8_style-gallery.md) · [five more](../02_Examples/cases/cases_pages/03d_c5_b5_style-gallery-five-more.md) | Bullet votes, equal scores, "anyone but…" — then the awkward ones: approval-style, a partial ballot, and a ballot that says nothing. |
| **The classic** | [Tennessee capital](../02_Examples/cases/cases_pages/09_c4_b100_tennessee-capital.md) | The textbook example, with the same shape as the lunch. |
| **Do it yourself** | [Count a STAR election by hand](hands_on/count_star_by_hand.md) | Tally the lunch with pencil and paper — proof that STAR is genuinely simple to count. |

Then, when you're ready: **the two rounds in depth** ([Scoring Round](the_count/STAR_Scoring_Round.md) · [Automatic Runoff](the_count/STAR_Automatic_Runoff.md)), the [full learning path (101 / 201 / 301)](../../07_Concepts/CURRICULUM.md), and — if you want the *political* case — [two-party dominance](../../07_Concepts/topics/two_party_dominance.md) and [Why STAR Voting](../../07_Concepts/topics/Why_STAR_Voting.md).

**Try it for real:** cast a STAR ballot or run your own election at [bettervoting.com](https://bettervoting.com). [BetterVoting, step by step](bettervoting_lessons.md) shows how to make a poll, share it and read the results, in four short videos.

## Sources

- Equal Vote Coalition — [STAR Voting overview](https://www.equal.vote/star)
- [STAR Voting, step by step](video_lessons.md) (seven short videos)
- [BetterVoting, step by step](bettervoting_lessons.md) (four short videos)
- [Choosing a voting method, step by step](voting_method_lessons.md) (seven short videos)
- ["How Does STAR Voting Work?" (short video)](https://www.youtube.com/watch?v=fKg0fRL88zc)
- [bettervoting.com](https://bettervoting.com) · [help, FAQ & hand-count guides](https://docs.bettervoting.com)
- **More explainers, videos & guides:** [STAR Voting — resources & further watching](reference/STAR_resources.md)

---

*Up: [Start Here](../../07_Concepts/00_START_HERE.md) (all methods, method-neutral) · [more STAR concept pages](README.md).*
