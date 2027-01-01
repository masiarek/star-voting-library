# Lunch: two small preferences against one big one

<!-- case-meta:start — managed by build_yaml_pages.py; edit the YAML, not these lines -->
**Method:** [STAR (single winner)](../../01_Learn/README.md) · **1 seat** · **Expected winner:** Pizza · [full count →](cases/cases_pages/bv2300_qdpg77_lab_lunch.md)
<!-- case-meta:end -->

**Level: 101 → 201 · for voters**

Two friends like Pizza one star better than Tacos. The third gives Pizza 0. STAR elects Pizza. Should a small preference count as much as a big one?

[See the count step by step ↗](https://masiarek.github.io/star-secure-spec/phase1/report-style.html#title=Lunch+%C2%B7+A+one-star+lead&rows=540.540.030&choice=Pizza&choice=Tacos&choice=Soup&draw=0.2.1&bv=qdpg77) · [Try it in the Lab ↗](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=lunch) · [BetterVoting results ↗](https://bettervoting.com/qdpg77/results)

| Voter | Pizza | Tacos | Soup | Runoff vote |
|---|---|---|---|---|
| Abby | 5 | 4 | 0 | Pizza |
| Ben | 5 | 4 | 0 | Pizza |
| Cara | 0 | 3 | 0 | Tacos |
| **Total stars** | **10** | **11** | **0** | **Pizza 2, Tacos 1** |

## One ballot, one vote

Tacos leads 11–10 in the scoring round. Then each ballot becomes one vote for the finalist it scored higher. Abby's one-star preference is one vote. Cara's three-star preference is one vote too. Pizza wins 2–1.

This is on purpose. If a bigger gap counted for more in the runoff, people would have a reason to stretch their scores. With one vote each, a voter gains nothing in the runoff by turning a 4 into a 0.

## Who should win?

| | Pizza | Tacos |
|---|---|---|
| One on one | 2 votes | 1 vote |
| First choice of | 2 friends | 1 friend |
| Total stars | 10 | 11 |
| Lowest score | 0, from Cara | 3, from Cara |
| Elected by | STAR, Plurality, RCV-IRV, Ranked Robin | Adding up the stars, Approval if 3 or more stars mean yes |

**The case for Pizza.** Two of three friends prefer it, and both put it first. In most elections that settles it.

**The case for Tacos.** With Tacos, Abby and Ben give up one star each. With Pizza, Cara gives up three. Nobody scores Tacos below 3.

**My reading.** As an election, Pizza is the right answer. At a real lunch I'd ask Cara why Pizza gets 0. If she doesn't feel like pizza, she was outvoted, and it may be her turn next time. If she can't eat it, Pizza shouldn't have been on the list. A 0 on a ballot can't tell you which one it is, and no voting method can.

## STAR doesn't promise a compromise

In [Love or hate](bv2380_2gv4by_lab_love_or_hate.md), STAR elects the flavor that everyone likes, and the majority's favorite loses. Here it's the other way around. Why?

- **In Love or hate there are three serious choices.** The majority's favorite comes third in stars, so it isn't in the runoff.
- **At lunch there are only two.** Nobody wants Soup. Pizza and Tacos both reach the runoff, and the majority decides between them.

So STAR makes a narrower promise. The two choices with the most stars meet, and the one that more voters prefer wins.

## Your turn

- Cara raises Tacos from 3 to 5. Does the winner change? Why not?
- [Dessert](README.md#dessert) has the same three totals: 10, 11 and 0. Guess the winner before you open it.

**More like this.** [Ice cream](bv2299_77qq74_lab_ice_cream.md), where the most stars lose by three · [Do small preferences count too much?](../../01_Learn/the_count/STAR_second_round_FAQ.md) · [All the Lab's scenarios](README.md)
