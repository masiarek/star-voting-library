# Nine friends: when the second choice wins

<!-- case-meta:start — managed by build_yaml_pages.py; edit the YAML, not these lines -->
**Method:** [STAR (single winner)](../../01_STAR/01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla · [full count →](cases/cases_pages/bv2337_7223mh_center_squeeze_ice_cream.md)
<!-- case-meta:end -->

**Level: 101 → 201 · for voters**

Only two of nine friends put Vanilla first. STAR elects it anyway. RCV-IRV throws it out first and elects Chocolate. Which count got it right?

[See the count step by step ↗](https://masiarek.github.io/star-secure-spec/phase1/report-style.html#title=Nine+friends+%C2%B7+Second+choice&rows=530.530.530.530.035.035.035.351.351&choice=Chocolate&choice=Vanilla&choice=Mint&draw=0.1.2&bv=7223mh) · [Try it in the Lab ↗](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=second) · [BetterVoting results ↗](https://bettervoting.com/7223mh/results)

| Voter | Chocolate | Vanilla | Mint | STAR runoff vote |
|---|---|---|---|---|
| Abby, Ben, Cara, Dan | 5 each | 3 each | 0 | Chocolate |
| Ella, Finn, Gwen | 0 | 3 each | 5 each | Vanilla |
| Hugo, Iris | 3 each | 5 each | 1 each | Vanilla |
| **Total stars** | **26** | **31** | **17** | **Vanilla 5, Chocolate 4** |

## The same ballots, counted by RCV-IRV

RCV-IRV reads the scores as a ranking and looks only at each ballot's first choice. Chocolate has four, Mint three and Vanilla two. Vanilla has the fewest, so it is out. Hugo and Iris like Chocolate second, so their votes move there. Chocolate beats Mint 6–3.

**What the count never looked at.** Every Chocolate fan and every Mint fan put Vanilla second. Seven of the nine ballots say so. RCV-IRV reads a second choice only after the first choice is out, and by then Vanilla was gone. This is called the [center squeeze](README.md).

## Who should win?

| | Vanilla | Chocolate |
|---|---|---|
| One on one | 5 votes | 4 votes |
| Against Mint | wins 6–3 | wins 6–3 |
| First choice of | 2 friends | 4 friends |
| Total stars | 31 | 26 |
| Lowest score | 3 | 0, from three friends |
| Elected by | STAR, Ranked Robin, Approval if 3 or more stars mean yes | Plurality, RCV-IRV |

**The case for Chocolate.** It has the most first choices, and its four fans love it. Vanilla is a 3 for most of the group. Some people would rather have a winner that somebody is excited about.

**The case for Vanilla.** Put the two side by side, and five of the nine prefer Vanilla. It beats Mint too, so it beats every other flavor one on one. It also has the most stars, and nobody gave it less than 3.

**My reading.** Vanilla is the better winner. In Love or hate, the stars and the one-on-one votes point to different flavors, and you have to choose what matters more. Here they agree. If RCV-IRV elects Chocolate, five of nine friends can say, "We all preferred Vanilla to this," and they're right.

## What could the Mint fans do?

With RCV-IRV, ranking Mint first gives Ella, Finn and Gwen their last choice. If they rank Vanilla first instead, Vanilla has five first choices and wins. To get a better result, they have to hide their favorite. In STAR they give Mint 5 stars, Vanilla 3, and their votes still go to Vanilla in the runoff.

**You can keep the ranked ballot.** The problem is the count. [Ranked Robin](../../05_Ranked_Robin/01_Learn/ranked_robin.md) uses the same rankings, compares every pair and elects Vanilla.

## Is this common?

It needs a popular second choice with few first choices, between two bigger groups. In real RCV-IRV elections it is rare. [See how often it was found, and where](../winner_tests/README.md#how-often-does-each-one-pick-the-better-winner).

## Your turn

- Give Mint's three fans a 0 for Vanilla. Who wins now, and is that what they wanted?
- Would you rather have a winner that four people love, or one that all nine can live with?

**More like this.** [Ice cream party](../../01_STAR/02_Examples/voting_lab/bv2379_2j69cf_lab_ice_cream_party.md), where nobody's favorite wins · [Love or hate](../../01_STAR/02_Examples/voting_lab/bv2380_2gv4by_lab_love_or_hate.md), where RCV-IRV has the better argument · [All the Lab's scenarios](../../01_STAR/02_Examples/voting_lab/README.md)
