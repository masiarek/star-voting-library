# The STAR Ballot — and every legal way to fill it out

[Try one score](#how-many-stars-should-i-give) · [See a filled ballot](#what-the-ballot-looks-like) · [Browse 13 voting styles](#the-style-gallery-thirteen-voters-thirteen-legal-ballots)

## How many stars should I give?

Score each choice from **0 to 5**. Give 5 to a favorite, 0 to a choice you don’t support and a score in between to show how much you like the others. You can use a score more than once.

**Open [Snacks in the STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=snacks&report=steps).** On the first ballot, leave Popcorn at 5 and Chips at 1. Change only Pretzels. What happens in the **Runoff vote** column?

| Pretzels on ballot 1 | Pretzels total | Ballot 1 prefers |
|---|---:|---|
| 4 stars to start | 10 | Popcorn |
| 1 star | 7 | Popcorn |
| 5 stars | 11 | Equal |

**Why does Popcorn get one vote either way?** The stars help decide which two choices reach the [automatic runoff](../the_count/STAR_Automatic_Runoff.md). Here Popcorn has 14 stars and Chips has 3, so Popcorn and Pretzels advance every time. The first ballot counts once for Popcorn whenever it scores Popcorn higher.

At **5 and 5**, both finalists get five stars. That ballot gives neither a runoff vote. The result changes from 4–0 to 3–0 with one ballot showing **Equal Support**. Use **Undo** to go back one change.

The Lab shows a number for every choice. In the paper examples below, an empty row counts as zero.

## What the ballot looks like

The sample ballots on this page all score the same five ice cream flavors. Here Chocolate gets 5 stars and Lemon gets 0. Mint and Strawberry both get 4. If those two face each other in the runoff, this voter has given them equal support.

<img src="img/sample_ballot.png" width="460" alt="A filled-in STAR ballot: five ice cream flavors scored 0–5 stars — Chocolate 5, Vanilla 1, Mint 4, Strawberry 4, Lemon 0. Instructions at top: give your favorite(s) five stars, your last choice(s) zero, equal scores allowed, blanks receive zero. Footer: the two highest-scoring candidates are finalists and your full vote goes to the finalist you prefer.">

You can give two choices the same score even if they both deserve a 5. If you prefer one, scoring it higher shows which one you would back in a runoff between the two. For paper instructions, see [running a paper-ballot demo](../hands_on/running_a_paper_ballot_demo.md).

## The style gallery — thirteen voters, thirteen legal ballots

Start with [a strong second choice](decent_backup.md) and [a slight preference](not_much_of_a_backup.md). Both voters give Mint 5. One gives Lemon 4 and the other gives it 1. Choose any style name below to see how that ballot counts.

| Ballot | Style | What the voter is saying |
|---|---|---|
| <img src="img/style_traditional.png" width="190" alt="Traditional-style ballot: Mint 5, everything else blank"> | **[Traditional](traditional.md)** | "Mint. Period." — the familiar single-choice vote, transplanted. |
| <img src="img/style_partial_ballot.png" width="190" alt="Partial ballot: Mint 5 and Strawberry 3, with Chocolate, Vanilla, and Lemon left blank"> | **[Partial Ballot](partial_ballot.md)** | "I've tried these two. I don't know the other three." |
| <img src="img/style_decent_backup.png" width="190" alt="Decent-backup ballot: Mint 5, Lemon 4, rest blank"> | **[Decent Backup](decent_backup.md)** | "Mint — and if not Mint, Lemon is nearly as good." |
| <img src="img/style_not_much_of_a_backup.png" width="190" alt="Weak-backup ballot: Mint 5, Lemon 1, rest blank"> | **[Not Much of a Backup](not_much_of_a_backup.md)** | "Mint — and Lemon only over the rest, reluctantly." |
| <img src="img/style_exaggerated_compromise.png" width="190" alt="Exaggerated-compromise ballot: Mint 5 and Chocolate also 5, Strawberry 2, Vanilla 1, Lemon 0"> | **[Exaggerated Compromise](exaggerated_compromise.md)** | "Mint's my favorite — but the front-runner gets a 5 too, just in case." |
| <img src="img/style_partisan.png" width="190" alt="Partisan ballot: Chocolate, Mint, and Strawberry all 5, rest blank"> | **[Partisan](partisan.md)** | "My side's three, full support; nothing else." |
| <img src="img/style_approval_style.png" width="190" alt="Approval-style ballot: Chocolate, Mint, and Strawberry scored 5; Vanilla and Lemon scored 0"> | **[Approval-style](approval_style.md)** | "These three are acceptable; those two aren't." — only 0s and 5s, no middle. |
| <img src="img/style_ranked.png" width="190" alt="Ranked-style ballot: each score used once — Mint 5, Vanilla 4, Strawberry 3, Chocolate 2, Lemon 1"> | **[Ranked](ranked.md)** | "I'll use each score once, like a ranking: Mint > Vanilla > Strawberry > Chocolate > Lemon." |
| <img src="img/style_nuanced.png" width="190" alt="Nuanced ballot: Mint 5, Vanilla and Lemon both 4, Chocolate 1, Strawberry blank"> | **[Nuanced](nuanced.md)** | "Full range — and Vanilla = Lemon because I truly can't split them." |
| <img src="img/style_compressed_middle.png" width="190" alt="Compressed-middle ballot: every score a 2 or a 3, no 5s and no 0s"> | **[Compressed Middle](compressed_middle.md)** | "They're all roughly fine — mild preferences, nothing extreme." |
| <img src="img/style_same_score_for_all.png" width="190" alt="Same-score-for-all ballot: every flavor scored 3"> | **[Same Score for All](same_score_for_all.md)** | "I like them all the same." Valid and counted, but it can’t help one flavor beat another. |
| <img src="img/style_anyone_but.png" width="190" alt="Anyone-but ballot: everything 5 except Vanilla, which is left blank"> | **[Anyone But…](anyone_but.md)** | "Anything but Vanilla." |
| <img src="img/style_protest_vote.png" width="190" alt="Protest ballot: Vanilla 1, everything else blank"> | **[Protest Vote](protest_vote.md)** | "I dislike them all; Vanilla is the least bad." |

**Can a backup score change who wins?** Yes. Giving Lemon 4 leaves Mint’s 5 intact. It can help Lemon reach the runoff, where other voters may prefer it to Mint. If they both advance, your 5 for Mint still gives Mint your runoff vote. See [how a second choice can affect the result](../properties_and_limits/STAR_honest_limits.md).

**What if every score is the same?** Each choice gains the same number of stars and the ballot expresses no preference between any pair. A blank row in these examples gives that choice 0. See [how blanks are recorded](#blanks-and-what-they-mean).

## All thirteen ballots in one election

Thirteen friends each cast one of the ballots above. That is a whole election, and you can count it: [full count](../../02_Examples/cases/cases_pages/bv2395_cjb9xd_thirteen_styles.md) · [BetterVoting results ↗](https://bettervoting.com/cjb9xd/results) (Test ID BV2395). A “–” is a line left blank, and it counts as 0.

| Voter | Style | Chocolate | Vanilla | Mint | Strawberry | Lemon | Runoff vote |
|---|---|--:|--:|--:|--:|--:|---|
| Abby | [Nuanced](nuanced.md) | 1 | 4 | 5 | – | 4 | Mint |
| Ben | [Decent Backup](decent_backup.md) | – | – | 5 | – | 4 | Mint |
| Cara | [Not Much of a Backup](not_much_of_a_backup.md) | – | – | 5 | – | 1 | Mint |
| Dan | [Anyone But…](anyone_but.md) | 5 | – | 5 | 5 | 5 | Equal Support |
| Ella | [Traditional](traditional.md) | – | – | 5 | – | – | Mint |
| Finn | [Ranked](ranked.md) | 2 | 4 | 5 | 3 | 1 | Mint |
| Gwen | [Compressed Middle](compressed_middle.md) | 3 | 3 | 2 | 2 | 2 | Chocolate |
| Hugo | [Same Score for All](same_score_for_all.md) | 3 | 3 | 3 | 3 | 3 | Equal Support |
| Iris | [Partial Ballot](partial_ballot.md) | – | – | 5 | 3 | – | Mint |
| Jack | [Partisan](partisan.md) | 5 | – | 5 | 5 | – | Equal Support |
| Kim | [Approval-style](approval_style.md) | 5 | 0 | 5 | 5 | 0 | Equal Support |
| Leo | [Exaggerated Compromise](exaggerated_compromise.md) | 5 | 1 | 5 | 2 | 0 | Equal Support |
| Mia | [Protest Vote](protest_vote.md) | – | 1 | – | – | – | Equal Support |
| **Total stars** | | **29** | **16** | **55** | **28** | **20** | **Mint 6, Chocolate 1** |

**Mint wins the runoff 6–1.** The other six ballots show [Equal Support](../../../07_Concepts/GLOSSARY.md), and there are three reasons:

- **Dan, Jack, Kim and Leo** gave both finalists 5 stars.
- **Hugo** gave every flavor the same score.
- **Mia** gave both finalists 0.

<!-- report:bv2395_cjb9xd_thirteen_styles -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 13 ballots.
Chocolate,Vanilla,Mint,Strawberry,Lemon
        1,      4,   5,         -,    4
        -,      -,   5,         -,    4
        -,      -,   5,         -,    1
        5,      -,   5,         5,    5
        -,      -,   5,         -,    -
        2,      4,   5,         3,    1
        3,      3,   2,         2,    2
        3,      3,   3,         3,    3
        -,      -,   5,         3,    -
        5,      -,   5,         5,    -
        5,      0,   5,         5,    0
        5,      1,   5,         2,    0
        -,      1,   -,         -,    -
  ('-' = left blank / abstained; '0' = scored zero — both count as 0 stars.)

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Mint          -- 55 -- First place
   Chocolate     -- 29 -- Second place
   Strawberry    -- 28
   Lemon         -- 20
   Vanilla       -- 16
 Mint and Chocolate advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Mint          -- 6 -- First place
   Chocolate     -- 1
   Equal Support -- 6
 Mint wins.
   Runoff math:
     13  ballots cast
   −  6  Equal Support (no preference between the two finalists)
     ──
      7  voters with a preference  (majority = 4)
           Mint 6 (86%)  ·  Chocolate 1 (14%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Mint
```
<!-- /report -->

**BetterVoting’s totals are 3 stars lower for each flavor.** It treats Hugo’s ballot as an abstention and leaves it out. The finalists, the winner and the 6–1 runoff are the same, with 5 Equal Support. See [Same Score for All](same_score_for_all.md).

**Meet eight of these friends in the Lab.** In [Voting styles](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=styles) they keep the same styles and choose different flavors. Choose a voter’s name to read the ballot in words.

## Is that all of them?

The 13 styles are examples. Five choices with six possible scores each give **6⁵ = 7,776** filled ballots.

For an optional counting puzzle, group ballots by the **gaps between scores**. Subtract the lowest score on a ballot from every score. This leaves at least one zero and preserves every point difference and every head-to-head preference. There are **6⁵ − 5⁵ = 4,651** patterns with at least one zero. Set aside the [all-equal pattern](same_score_for_all.md) and **4,650** patterns express some preference.

**Keep the original scores for a count.** Shifting 5 and 4 down to 4 and 3 keeps the one-star gap but removes a five-star rating. That can matter under a [five-star tiebreak](../Tie_Breaking_STAR/tie_breaking.md#the-tie-steps-in-both-rounds).

```python
from itertools import product
ballots = list(product(range(6), repeat=5))            # 7776
distinct = {tuple(s - min(b) for s in b) for b in ballots}
print(len(ballots), len(distinct), len(distinct) - 1)  # 7776 4651 4650
```

The same marks can reflect different reasons. [Partisan](partisan.md) and [Approval-style](approval_style.md) voters may both give the same three choices 5 stars. One supports a team and the other finds all three acceptable. You can read the scores from a ballot, but only the voter knows why they chose them.

## Blanks, and what they mean

Leaving a candidate's line blank counts as **0** — always, with no penalty to the rest of the ballot. In this library's YAML files a blank is written `-`, and there are markers for the other real-world cases (race abstention `~`, candidate abstention `&`, invalid line `!`, spoiled `?`, spoiled-and-reissued `%`) — all tabulate as 0 but are reported honestly. See [Ballot & Terminology Basics](../../../07_Concepts/topics/ballot_and_terminology_basics.md) and the [GLOSSARY](../../../07_Concepts/GLOSSARY.md).

Contrast RCV-IRV: skipped or repeated rankings are, in many jurisdictions, ballot *errors* — one reason reported spoilage runs roughly **4–9% for ranked ballots vs. 0–2% for rated ballots** (and 1–4% for the familiar single-mark ballot).[^spoilage] A scored ballot is harder to spoil, but people can still make mistakes on paper: [see eleven of them and how each one counts](../hands_on/star_ballots_with_mistakes.md).

[^spoilage]: ../Ranges as summarized by [rangevoting.org — Ballot spoilage rate summary](https://www.rangevoting.org/SPRatesSumm.html) and [BTernaryTau, *Why I like STAR voting: the 5-star ballot*](https://bternarytau.github.io/2021/06/06/why-i-like-star-voting-the-5-star-ballot). **Disclose the lean:** both are STAR/score-advocacy sources, so treat these as *directional* — the rated < ranked spoilage gap is well-attested (an overvote spoils a whole ranked ballot but only one score on a rated one), but the exact percentages vary by jurisdiction, ballot design, and how "spoiled" is defined, and no neutral meta-analysis pins them down. Cite the ordering, not the decimals.

## Why the 5-star ballot earns its keep

**Expressive.** A choose-one ballot carries one bit of your opinion; an approval ballot, one yes/no per candidate; a ranked ballot, order but never strength. The 0–5 ballot carries order *and* strength — "Mint by a mile" and "Mint by a hair" are finally different votes. Six levels (0–5) sits near the sweet spot: enough resolution to matter, few enough that every step means something.

**Accurate.** Research comparing **ratings and rankings** finds ratings have superior validity — forced full rankings capture *noise*, differences voters don't actually feel. (*"Ratings"* is the measurement literature's term for what STAR calls **scores** — a 0–5 rating *is* a score; we keep the research word here because that's how the studies name it.) Equal scores let voters express exactly the distinctions that matter to them and no more. (The deep dive: [Scores vs. Ranks](../../../07_Concepts/scores_and_ranks/scores_vs_ranks.md).)

**Equal.** Any way you fill out your ballot, someone else can fill theirs out in the equal and opposite way — no style has secret extra weight. That's the [Equally Weighted Vote](../properties_and_limits/equally_weighted_vote.md), and it's why the gallery above is safe to publish as a how-to: there is no trick style to teach.

## Related concepts in this library

- [Scores vs. Ranks](../../../07_Concepts/scores_and_ranks/scores_vs_ranks.md) — the ballot-design distinction underneath this whole page
- [The Score Ballot](../../../07_Concepts/scores_and_ranks/score_ballot.md) — this ballot in its family · [one voter, three ballot formats](../../../07_Concepts/topics/ballot_styles.md)
- [STAR's Automatic Runoff](../the_count/STAR_Automatic_Runoff.md) — where Equal Support ballots land
- [Equally Weighted Vote](../properties_and_limits/equally_weighted_vote.md) — why no style out-muscles another
- [STAR's honest limits](../properties_and_limits/STAR_honest_limits.md) — what a backup score does and doesn't risk
- [Curriculum 101.3 — How you're allowed to vote](../../../07_Concepts/CURRICULUM.md) — this page's slot in the learning path
- Small demos: [`03a` bullet vote](../../02_Examples/cases/03a_c3_b3_style-bullet-vote.yaml) · [`03b` protest vote](../../02_Examples/cases/03b_c3_b3_1_style-protest-vote.yaml) · two older galleries with people as candidates, [eight styles](../../02_Examples/cases/cases_pages/03c_c6_b8_style-gallery.md) and [five more](../../02_Examples/cases/cases_pages/03d_c5_b5_style-gallery-five-more.md)

## Learn more

- [Equal Vote Coalition — STAR Voting](https://www.equal.vote/star) — the official ballot design and marking rules
- [Voting Scenarios — traditional, partisan, "ranked" — ballot examples](https://docs.google.com/document/d/1jrRYt7NhCKEBqnBZCzjx_9eTVBlENfIHl8bahjH8g4k/edit?tab=t.0) (Adam's source notes for this page)
- [Why I like STAR voting: the 5-star ballot](https://bternarytau.github.io/2021/06/06/why-i-like-star-voting-the-5-star-ballot) — BTernaryTau, *Technically Exists* (spoilage rates, ratings validity, expressiveness)
- [Ballot spoilage rate summary](https://www.rangevoting.org/SPRatesSumm.html) — rangevoting.org
- Back to the five-minute intro: [Welcome to STAR Voting](../STAR_start_here.md)
