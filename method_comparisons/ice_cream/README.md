# Can a second choice change the winner?

Five friends are choosing ice cream. Three like Vanilla best and two like Chocolate best. Two of the Vanilla fans also give Chocolate 4 out of 5 stars. Watch what happens to those two votes.

[Try the five voters in the lab](https://masiarek.github.io/star-secure-spec/phase1/play.html#compare-icecream) · [Vote on BetterVoting](https://bettervoting.com/qfd68v) · [See live results](https://bettervoting.com/qfd68v/results)

## Five voters, three ways to count

| Method | Winner | What happens to the two votes? | Check the count |
|---|---|---|---|
| STAR | **Vanilla, 3–2** | Both flavors get stars. Chocolate leads with 18, followed by Vanilla with 15 and Mint with 6. In the runoff between the top two, both friends prefer Vanilla, 5 stars to 4. | [STAR count](cases/cases_pages/bv2307_qfd68v_ice_cream_star.md) · [YAML](cases/bv2307_qfd68v_ice_cream_star.yaml) |
| Approval | **Chocolate, 4–3** | Each friend can check several flavors. Here both check Vanilla and Chocolate. Chocolate gets those two checks plus two from its fans. | [Approval count](cases/cases_pages/bv2307_qfd68v_ice_cream_approval.md) · [YAML](cases/bv2307_qfd68v_ice_cream_approval.yaml) |
| Plurality | **Vanilla, 3–2** | Each friend chooses one favorite. Both pick Vanilla. | [Plurality count](cases/cases_pages/bv2307_qfd68v_ice_cream_plurality.md) · [YAML](cases/bv2307_qfd68v_ice_cream_plurality.yaml) |

**What counts as approval?** For this example we assumed everyone would check each flavor they gave at least 3 stars. If everyone checked only 5-star flavors, Vanilla would win 3–2. On an actual Approval ballot, each voter decides which choices to check.

The counts above use the [five original practice ballots from BV2307](cases/bv2307_qfd68v_bv_export.json). Anyone can add a public vote, so live results may change. The stars come from the [original STAR ice cream example](../../01_STAR/02_Examples/voting_lab/cases/cases_pages/bv2299_77qq74_lab_ice_cream.md).
