# 05_Ranked_Robin / 02_Examples — the worked intro

**This folder holds the starting cases — the intro election, taught on the [Ranked Robin front door](../README.md), and the tiny ballot-reading case behind [a blank is ranked last](../01_Learn/rr_blank_means_last.md).** In the intro election the consensus candidate that **plurality** overlooks wins the round-robin outright, because RR compares every pair head-to-head instead of counting only first choices. Its walkthrough lives on the front door (ballots, every matchup, the Copeland record, and the honest RCV-IRV footnote); here are the runnable files and their full reports.

**[Start the Ranked Robin Lab](voting_lab/play.html)**. 1 is best, equal ranks are fine, and a blank ranks last.

1. [Five friends](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=friends) rank ice cream, and Vanilla wins every matchup. Add a Chocolate fan to see what a draw is worth.
2. [Chocolate](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=chocolate) has two chocolates against Vanilla. They don't split the vote. Then see what happens when the Dark fans leave Milk blank.
3. [Council](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=nine) adds two ballots. The RCV-IRV winner changes, the Ranked Robin winner doesn't.
4. [Cycle](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=schulze) has 100 ballots where every choice beats another one. Ranked Robin and Schulze pick different winners.
5. [Circle](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=circle) and [Trees](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=trees) show how ties are broken.
6. The [blank grid](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=blank) is for your own group. Type or paste the ranks.

The yellow box takes you through each example. Press the down arrow for its next step, the up arrow to undo, and M for the next matchup. **Full report** has every number as a YAML file.

| Case (page) | What it shows | src |
|---|---|:--:|
| [the consensus center wins](cases/cases_pages/ranked_robin_consensus_center.md) | RR elects the broadly-preferred center (3–0 head-to-head) over the two poles that hold more first choices | [`.yaml`](cases/ranked_robin_consensus_center.yaml) |
| [a blank is ranked last](cases/cases_pages/rr_blank_is_last_c4_b3.md) | RR reads only the preference order, never the rank number: a candidate ranked explicitly last and the same candidate left blank count identically (Dan loses every matchup 3–0 either way) | [`.yaml`](cases/rr_blank_is_last_c4_b3.yaml) |
| [the smallest round-robin](cases/cases_pages/ranked_robin_intro_c3_b7.md) | 3 candidates, 7 ballots — the first-choice leader (Ada, 3 of 7) finishes last and Ben wins 2–0; small enough that the whole report fits on a screen, which is why the [lesson](../01_Learn/ranked_robin.md) embeds it rather than pasting one | [`.yaml`](cases/ranked_robin_intro_c3_b7.yaml) |
| [three friends in a circle](cases/cases_pages/bv2375_2cyyxj_1_three_flavors_circle.md) | Chocolate beats Vanilla, Vanilla beats Mint and Mint beats Chocolate, each 2–1. A three-way tie that only a draw can settle | [`.yaml`](cases/bv2375_2cyyxj_1_three_flavors_circle.yaml) |
| [Vanilla is off the menu](cases/cases_pages/bv2375_2cyyxj_2_vanilla_off_the_menu.md) | the same three friends without Vanilla: Mint beats Chocolate 2–1 | [`.yaml`](cases/bv2375_2cyyxj_2_vanilla_off_the_menu.yaml) |

Up: [05_Ranked_Robin — Ranked Robin (RCV-RR / Copeland)](../README.md) · the method taught: [Ranked Robin (RCV-RR)](../01_Learn/ranked_robin.md) · where RR and IRV genuinely part ways: [rr_vs_irv_plurality](rr_vs_irv_plurality/README.md) (the Tennessee center squeeze)

# file: README.md
