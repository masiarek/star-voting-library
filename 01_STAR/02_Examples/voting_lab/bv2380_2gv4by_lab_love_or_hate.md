# Love or hate: when a majority's favorite loses

<!-- case-meta:start — managed by build_yaml_pages.py; edit the YAML, not these lines -->
**Method:** [STAR (single winner)](../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla · [full count →](cases/cases_pages/bv2380_2gv4by_lab_love_or_hate.md)
<!-- case-meta:end -->

**Level: 101 → 201 · for voters**

Nine friends buy one tub of ice cream. Five of them put Chocolate first. STAR elects Vanilla, and Chocolate doesn't even reach the runoff. Is that a good result?

[See the count step by step ↗](https://masiarek.github.io/star-secure-spec/phase1/report-style.html#title=Love+or+hate+%C2%B7+Majority+favorite&rows=543.542.543.543.543.054.054.053.054&choice=Chocolate&choice=Vanilla&choice=Mint&draw=0.1.2&bv=2gv4by) · [Try it in the Lab ↗](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=love) · [Watch the video ↗](https://youtu.be/dHplANGoapM) · [BetterVoting results ↗](https://bettervoting.com/2gv4by/results) · [The same nine friends, five voting methods ↗](https://bettervoting.com/rwmmxr/results)

| Voter | Chocolate | Vanilla | Mint |
|---|---|---|---|
| Abby | 5 | 4 | 3 |
| Ben | 5 | 4 | 2 |
| Cara | 5 | 4 | 3 |
| Dan | 5 | 4 | 3 |
| Ella | 5 | 4 | 3 |
| Finn | 0 | 5 | 4 |
| Gwen | 0 | 5 | 4 |
| Hugo | 0 | 5 | 3 |
| Iris | 0 | 5 | 4 |
| **Total stars** | **25** | **40** | **29** |

The first five friends are the Chocolate fans. The other four give it 0.

## The close race was for second place

Vanilla has 40 stars, Mint has 29 and Chocolate has 25. Vanilla is safe. Mint and Chocolate are four stars apart, and only one of them can join Vanilla in the runoff.

Where did Mint's 29 stars come from? Finn, Gwen, Hugo and Iris gave it 15. The other 14 came from the Chocolate fans. Mint is nobody's first choice, and it still took Chocolate's place.

## The 9–0 isn't about Chocolate

Vanilla wins the runoff 9–0. That looks like a landslide, but a runoff compares only the two finalists. All nine friends like Vanilla better than Mint. The 9–0 doesn't say how many like it better than Chocolate.

That answer is in the ballots too. Chocolate beats Vanilla 5–4 and beats Mint 5–4, so it is the [Condorcet winner](../../../07_Concepts/topics/condorcet/README.md), the choice that beats every other one on one. STAR never holds the Chocolate and Vanilla runoff, because Chocolate is third in stars.

## Two fans could have changed it

- **One fan can't.** Every fan already gives Chocolate the most stars there are, so the only way to help is to take stars from Mint. No fan gave Mint more than 3. Take those away and Mint still has 26, one more than Chocolate.
- **Two fans can.** Abby and Cara give Mint 0 instead of 3. Mint drops to 23 stars, Chocolate reaches the runoff and beats Vanilla 5–4. [See that count ↗](https://masiarek.github.io/star-secure-spec/phase1/report-style.html#title=Love+or+hate%2C+Abby+and+Cara+give+Mint+0&rows=540.542.540.543.543.054.054.053.054&choice=Chocolate&choice=Vanilla&choice=Mint&draw=0.1.2)
- **It took stars for two flavors.** If all five fans give Mint 0 and keep their stars for Vanilla, Chocolate wins. If they give Vanilla 0 and keep their stars for Mint, Chocolate wins too.

So the fans' honest stars for Mint hurt their favorite. A method where that can never happen has [later-no-harm](../../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md). RCV-IRV has it. STAR doesn't.

## Who should win?

| | Chocolate | Vanilla |
|---|---|---|
| First choice of | 5 friends | 4 friends |
| One on one | 5 votes | 4 votes |
| Total stars | 25 | 40 |
| Lowest score | 0, from four friends | 4 |
| Elected by | Choose-one voting, RCV-IRV, Ranked Robin | STAR, adding up the stars, Approval if 3 or more stars mean yes |

See all five counts [side by side](../../../method_comparisons/love_or_hate_five_methods/README.md).

**The case for Chocolate.** It is the first choice of more than half the group. Many people expect that to settle an election, and the [majority criterion](../../../07_Concepts/topics/majority_criterion/README.md) says it must. STAR doesn't promise that.

**The case for Vanilla.** Compare the two tubs friend by friend. With Vanilla, each Chocolate fan gives up one star, 5 in all. Each of the other four gains five stars, 20 in all. Nobody gets a flavor they scored below 4.

**A caution about the stars.** They show how big each gap is on that friend's own ballot. They can't prove that one friend's five stars mean the same as another's.

**My reading.** STAR did what it is built to do here. It looked for broad support first and asked about preference second. For one tub that nine people share, I'd buy Vanilla. If your group wants a majority's first choice to win every time, STAR is the wrong method. RCV-IRV and Ranked Robin both guarantee it, and [Ranked Robin](../../../05_Ranked_Robin/01_Learn/ranked_robin.md) also elects any choice that beats every other one on one.

## Is this common?

This election was made up to show the limit. In the Library's simulations, when one candidate was the first choice of more than half the voters, STAR elected that candidate at least 95% of the time with voters spread over two issues or gathered in three groups. With voters on a single issue and five candidates, it was 86%. [See how we measured it](../../../method_comparisons/winner_tests/README.md#where-rcv-irv-has-the-edge).

## Your turn

- A tenth friend gives Chocolate 5 stars and everything else 0. Who reaches the runoff, and who wins? Predict it, then add the ballot in the Lab.
- Which tub would you buy for these nine friends? Would you change your mind if it were a vote for mayor?

**More like this.** [Ice cream](bv2299_77qq74_lab_ice_cream.md), where the majority's favorite does reach the runoff · [A five-voter pair](../../03_Criteria/majority_criterion/README.md) where the favorite survives one rival and loses to two · [Where STAR falls short](../../01_Learn/properties_and_limits/STAR_honest_limits.md) · [All the Lab's scenarios](README.md)
