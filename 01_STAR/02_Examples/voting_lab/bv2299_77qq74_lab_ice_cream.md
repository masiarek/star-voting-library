# Ice cream: when the most stars lose

<!-- case-meta:start — managed by build_yaml_pages.py; edit the YAML, not these lines -->
**Method:** [STAR (single winner)](../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla · [full count →](cases/cases_pages/bv2299_77qq74_lab_ice_cream.md)
<!-- case-meta:end -->

**Level: 101 → 201 · for voters**

Chocolate gets 18 stars and Vanilla gets 15. Vanilla wins. It's one of the first questions people ask about STAR. Is it a mistake? And who is the better winner?

[See the count step by step ↗](https://masiarek.github.io/star-secure-spec/phase1/report-style.html#title=Ice+cream+%C2%B7+Runoff+surprise&rows=500.541.541.052.052&choice=Vanilla&choice=Chocolate&choice=Mint&draw=1.2.0&bv=77qq74) · [Try it in the Lab ↗](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=surprise) · [Watch the video ↗](https://youtu.be/WQz2uB_4zmo) · [BetterVoting results ↗](https://bettervoting.com/77qq74/results)

| Voter | Vanilla | Chocolate | Mint | Runoff vote |
|---|---|---|---|---|
| Abby | 5 | 0 | 0 | Vanilla |
| Ben | 5 | 4 | 1 | Vanilla |
| Cara | 5 | 4 | 1 | Vanilla |
| Dan | 0 | 5 | 2 | Chocolate |
| Ella | 0 | 5 | 2 | Chocolate |
| **Total stars** | **15** | **18** | **6** | **Vanilla 3, Chocolate 2** |

## Where Chocolate's lead comes from

Dan and Ella give Chocolate 10 stars. The other 8 come from Ben and Cara, who like Vanilla better. They were generous to their second choice, and that put it in front.

So the stars don't say that most friends prefer Chocolate. Three of the five prefer Vanilla. Only two prefer Chocolate.

## The two rounds ask two questions

- **The scoring round asks how much support each flavor has.** Chocolate has the most, with Vanilla second. Both go on.
- **The runoff asks which of the two more people prefer.** Nobody votes again. Each ballot already says which one it scored higher. Vanilla wins 3–2.

Ben's ballot does both jobs. It gives Chocolate 4 stars, which helps Chocolate reach the runoff. Then it gives its one vote to Vanilla.

## What would happen without the runoff?

Chocolate would win on stars. Then Ben has a problem. If he had given Chocolate 0 instead of 4, Chocolate would have 14 stars and his favorite would win 15–14. His honest 4 stars would have cost him the election.

That is a main reason for the second round. With it, Ben can show that he likes Chocolate too, and his vote between the two still goes to Vanilla. This protection has a limit. It works once both flavors are in the runoff. [Love or hate](bv2380_2gv4by_lab_love_or_hate.md) shows a favorite that never gets there.

## Who should win?

| | Vanilla | Chocolate |
|---|---|---|
| One on one | 3 votes | 2 votes |
| First choice of | 3 friends | 2 friends |
| Total stars | 15 | 18 |
| Scored 4 or 5 by | 3 friends | 4 friends |
| Scored 0 by | 2 friends | 1 friend |
| Elected by | STAR, Plurality, RCV-IRV, Ranked Robin | Adding up the stars, Approval if 3 or more stars mean yes |

**The case for Vanilla.** Three of five friends prefer it, and every one of them put it first. Most people would call that a majority win.

**The case for Chocolate.** Go from Vanilla to Chocolate friend by friend. Ben and Cara give up one star each. Abby gives up five. Dan and Ella gain five each. The group gains three stars, and only one friend is left with a flavor scored 0.

**My reading.** For a vote, I'd accept Vanilla. Two flavors had strong support, and more people preferred Vanilla. For one tub that five friends have to share, the case for Chocolate is real, and it's fair to say so. STAR has to pick one rule for both situations. It lets the stars choose the finalists and the majority choose the winner.

## Your turn

- Lower Ben's and Cara's scores for Chocolate to 0. Who wins now, and did their runoff votes change?
- A sixth friend gives Chocolate 5 stars and everything else 0. What decides the winner?

**More like this.** [Lunch](bv2300_qdpg77_lab_lunch.md), where the two preferences are as small as they can be · [Questions about the second round](../../01_Learn/the_count/STAR_second_round_FAQ.md) · [All the Lab's scenarios](README.md)
