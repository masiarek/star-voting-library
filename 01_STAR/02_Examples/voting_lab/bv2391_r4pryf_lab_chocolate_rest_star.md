# Chocolate against the rest: the biggest group isn't a majority

<!-- case-meta:start — managed by build_yaml_pages.py; edit the YAML, not these lines -->
**Method:** [STAR (single winner)](../../01_Learn/README.md) · **1 seat** · **Expected winner:** Vanilla · [full count →](cases/cases_pages/bv2391_r4pryf_lab_chocolate_rest_star.md)
<!-- case-meta:end -->

**Level: 101 → 201 · for voters**

Three of seven friends love Chocolate. No other flavor has more than one fan. With one vote each, Chocolate wins. With stars, Vanilla wins. Did STAR take the win away from the biggest group?

[See the count step by step ↗](https://masiarek.github.io/star-secure-spec/phase1/report-style.html#title=Chocolate+against+the+rest&rows=51020.52100.50102.05431.04512.14250.04125&choice=Chocolate&choice=Vanilla&choice=Mint&choice=Strawberry&choice=Coffee&draw=2.1.3.0.4&bv=r4pryf) · [Try it in the Lab ↗](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=rest) · [BetterVoting results ↗](https://bettervoting.com/r4pryf/results)

| Voter | Chocolate | Vanilla | Mint | Strawberry | Coffee |
|---|---|---|---|---|---|
| Abby | **5** | 1 | 0 | 2 | 0 |
| Ben | **5** | 2 | 1 | 0 | 0 |
| Cara | **5** | 0 | 1 | 0 | 2 |
| Dan | 0 | **5** | 4 | 3 | 1 |
| Ella | 0 | 4 | **5** | 1 | 2 |
| Finn | 1 | 4 | 2 | **5** | 0 |
| Gwen | 0 | 4 | 1 | 2 | **5** |
| **Total stars** | **16** | **20** | **14** | **13** | **10** |

## Three is the biggest group, and four is the majority

Plurality sees five piles: 3, 1, 1, 1 and 1. Chocolate has the tallest pile. But four of the seven friends gave Chocolate 0 or 1. They agree that they don't want it, and with one vote each they have no way to say so.

STAR asks them about every flavor. Dan, Ella, Finn and Gwen all give Vanilla 4 or 5 stars. Vanilla reaches the runoff against Chocolate, gets all four of their votes and wins 4–3.

## Who should win?

| | Chocolate | Vanilla |
|---|---|---|
| First choice of | 3 friends | 1 friend |
| One on one | 3 votes | 4 votes |
| Total stars | 16 | 20 |
| Scored 4 or 5 by | 3 friends | 4 friends |
| Scored 0 by | 3 friends | 1 friend |

**The case for Chocolate.** More friends love it than any other flavor. Three people would be delighted, and only Dan is delighted with Vanilla.

**The case for Vanilla.** Four of seven prefer it to Chocolate. It also beats Mint 5–2, Strawberry 4–2 and Coffee 5–2, so no other flavor has a better claim.

**My reading.** Vanilla is the better winner. Its lead is small, and three friends gave it 2 stars or fewer, so nobody should call it a landslide. But if Chocolate wins, a majority can say, "We'd all rather have Vanilla." If Vanilla wins, no majority can say that about any other flavor.

## It only works if people use the stars

The four friends got this result because each of them supported more than a favorite. If they score only their favorite, Chocolate wins again. [See that count ↗](https://masiarek.github.io/star-secure-spec/phase1/report-style.html#title=Chocolate+against+the+rest%2C+only+favorites&rows=51020.52100.50102.05000.00500.00050.00005&choice=Chocolate&choice=Vanilla&choice=Mint&choice=Strawberry&choice=Coffee&draw=2.1.3.0.4)

Ella, Finn and Gwen would score both finalists 0. Their ballots would count as Equal Support in the runoff, and Chocolate would beat Vanilla 3–1. A ballot with room for second choices can't help if people leave them out.

## Your turn

- Add a fourth Chocolate fan who gives 5 stars to Chocolate and 0 to the rest. What decides the winner?
- Is it ever fair for the biggest group to win when most people prefer something else?

**More like this.** [Vote splitting](../../../method_comparisons/split_voting/README.md), where the larger side loses because it splits · [Ice cream party](bv2379_2j69cf_lab_ice_cream_party.md), with seven flavors · [All the Lab's scenarios](README.md)
