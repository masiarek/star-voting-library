# Ice cream party: three counts, three winners

<!-- case-meta:start — managed by build_yaml_pages.py; edit the YAML, not these lines -->
**Method:** [STAR (single winner)](../../01_Learn/README.md) · **1 seat** · **Expected winner:** Chocolate Chip · [full count →](cases/cases_pages/bv2379_2j69cf_lab_ice_cream_party.md)
<!-- case-meta:end -->

**Level: 101 → 201 · for voters**

Eight friends, seven flavors and one tub. Plurality elects Vanilla. RCV-IRV elects Dark Chocolate. STAR elects Chocolate Chip, which is nobody's favorite. Can nobody's favorite be the best winner?

[See the count step by step ↗](https://masiarek.github.io/star-secure-spec/phase1/report-style.html#title=Ice+cream+party+%C2%B7+Seven+flavors&rows=5321400.2531401.1352410.3520410.0325410.1001352.0100453.1002453&choice=Milk+Chocolate&choice=Dark+Chocolate&choice=Chocolate+Fudge&choice=Chocolate+Mint&choice=Chocolate+Chip&choice=Vanilla&choice=Strawberry&draw=5.0.6.3.1.2.4&bv=2j69cf) · [Try it in the Lab ↗](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=party) · [Watch the video ↗](https://youtu.be/Kysz5xxQXJQ) · [BetterVoting results ↗](https://bettervoting.com/2j69cf/results)

All eight ballots are [on the scenario page](README.md#ice-cream-party). These are the three flavors that win something.

| Voter | Favorite | Dark Chocolate | Chocolate Chip | Vanilla |
|---|---|---|---|---|
| Abby | Milk Chocolate | 3 | 4 | 0 |
| Ben | Dark Chocolate | 5 | 4 | 0 |
| Cara | Chocolate Fudge | 3 | 4 | 1 |
| Dan | Dark Chocolate | 5 | 4 | 1 |
| Ella | Chocolate Mint | 3 | 4 | 1 |
| Finn | Vanilla | 0 | 3 | 5 |
| Gwen | Vanilla | 1 | 4 | 5 |
| Hugo | Vanilla | 0 | 4 | 5 |
| **Total stars** | | **20** | **31** | **18** |

## What each count looked at

- **Plurality asked for one name.** Vanilla got three. The five chocolate fans named four different flavors, so none got more than two. Vanilla wins, and five of the eight gave it 0 or 1.
- **RCV-IRV asked for a ranking.** Chocolate Chip is nobody's first choice, so it drops out at the start. The chocolate votes come together behind Dark Chocolate, which beats Vanilla 5–3. That's better for the five chocolate fans. But Finn, Gwen and Hugo are left with a flavor they gave 0 or 1.
- **STAR asked about every flavor.** All eight friends gave Chocolate Chip 3 or 4. It has the most stars and beats Dark Chocolate 6–2 in the runoff.

## Who should win?

| | Chocolate Chip | Dark Chocolate | Vanilla |
|---|---|---|---|
| Against Chocolate Chip | | loses 2–6 | loses 3–5 |
| First choice of | nobody | 2 friends | 3 friends |
| Total stars | 31 | 20 | 18 |
| Lowest score | 3 | 0 | 0 |

**The case for Vanilla.** It has the biggest group of fans. That's all. Dark Chocolate and Chocolate Chip would each beat it 5–3.

**The case for Dark Chocolate.** A majority wanted chocolate, and this is the chocolate with the most first choices.

**The case for Chocolate Chip.** It beats all six other flavors one on one. It has the most stars by far, and it's the only tub that nobody would refuse.

**My reading.** Chocolate Chip, and it isn't close. "Nobody's favorite" sounds like a weakness, but it only means that each friend likes one other flavor a little better. They don't agree on which one. Every friend scored Chocolate Chip one or two stars below their favorite.

## Why the long list matters

With seven flavors, first choices are spread thin. Four kinds of chocolate share five fans. The more choices look alike, the less a count of first choices can tell you about the group.

If you like ranking, [Ranked Robin](../../../05_Ranked_Robin/01_Learn/ranked_robin.md) elects Chocolate Chip from the same rankings, because it compares every pair.

## Your turn

- Take Chocolate Chip off the list. Who wins in STAR now?
- If you were Finn, which of the three winners would you be happy with?

**More like this.** [Nine friends](../../../method_comparisons/center_squeeze/bv2337_7223mh_center_squeeze_ice_cream.md), the same problem with three flavors · [Vote splitting](../../../method_comparisons/split_voting/README.md) · [All the Lab's scenarios](README.md)
