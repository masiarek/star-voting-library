# Ties the ballots can settle — STAR's tie steps, worked

**Level: 201 · deep dive**

**New to STAR ties?** [Start with the ice cream ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md), one tiny election for each step. Each election in this table ties. The last column names the step to watch. The steps are explained in [The Library's STAR Tie Rule, Step by Step](../../01_Learn/Tie_Breaking_STAR/tie_breaking.md).

In the first three, the Library and BetterVoting agree on the winner and nobody needs the draw. The last two have more than two choices tied for a place, where the rules differ. In the last one that changes the winner.

When the ballots can't settle a tie, the draw decides. See [the dead rung](../tie_break_dead_rung/README.md), where nobody gave a five, and [Flat scores](../../09_Parked/Flat_scores_ties/README.md#case-05), where every step ties.

| Case | Cast | Method | Winner | Ties resolved by |
|---|---|---|---|---|
| [Tied for the second finalist **(BV2276, `qhjyr2`)**](bv2276_qhjyr2_second_finalist_tie.md) | Ana/Ben/Cora/Dev | STAR | Ana | **pairwise** (scoring) — the first rung, on its own |
| [Ice cream ladder **(BV2180, `fp62p2`)**](bv2180_fp62p2_ice_cream_ladder.md) | ice cream | STAR | Strawberry | five-star (scoring), then score (runoff) — lot never reached |
| [No Condorcet winner — top-two tie **(BV830, `vb3xv2`)**](bv830_vb3xv2_no_condorcet_tie_score.md) | A/B/C (abstract) | STAR | B | score (runoff) — a head-to-head tie the Condorcet standard can't break |
| [Matchups won, not preference votes](cases/cases_pages/tie_break_ladder_matchups_eliminate_loser.md) | Ada/Ben/Cara/Doug | STAR | Ada | **matchups won** (scoring) — eliminates the Condorcet loser before the five-star rung can rescue him |
| [Three flavors tie **(BV2382, `xx2f34`)**](cases/cases_pages/bv2382_xx2f34_three_way_tie_rules.md) | ice cream | STAR | Vanilla (BetterVoting: **Mint**) | **matchups lost** (scoring) — BetterVoting skips this rung, so the winner differs ([lesson](../../01_Learn/Tie_Breaking_STAR/three_way_tie_rules.md)) |

Read them in that order: BV2276 is the ladder at its shortest (one rung, done), BV2180 is what happens when that rung *can't* decide and five-star takes over, and BV830 moves the tie from the scoring round into the runoff.

**Live on BetterVoting:** [vote](https://bettervoting.com/qhjyr2) · **[results ↗](https://bettervoting.com/qhjyr2/results)** (BV2276) · [vote](https://bettervoting.com/fp62p2) · **[results ↗](https://bettervoting.com/fp62p2/results)** (BV2180) · [vote](https://bettervoting.com/vb3xv2) · **[results ↗](https://bettervoting.com/vb3xv2/results)** (BV830).

> ⚠️ **BV2276 doubles as a bug fixture.** Its BetterVoting results page currently names *Ben* as the runoff opponent in the Race Details tables while the charts correctly name *Cora* — [issue #1484](https://github.com/Equal-Vote/bettervoting/issues/1484). The tabulation and the winner are unaffected; see [the case page](bv2276_qhjyr2_second_finalist_tie.md#a-live-reporting-bug-preserved-here-on-purpose) for the side-by-side.

## The ice cream set

The smallest election for each step, with the same three flavors. [Ice Cream Ties](../../01_Learn/Tie_Breaking_STAR/ice_cream_ties.md) shows the ballots and compares BetterVoting, this Library and the original starvote. BV2382 above belongs to the set too.

| Case | Cast | Method | Winner | Ties resolved by |
|---|---|---|---|---|
| [One on one picks second place **(BV2383, `x23x27`)**](cases/cases_pages/bv2383_x23x27_ice_cream_one_on_one_second_place.md) | ice cream | STAR | Vanilla | **pairwise** (scoring) |
| [Five-star ratings pick second place **(BV2384, `qbhqy4`)**](cases/cases_pages/bv2384_qbhqy4_ice_cream_five_star_second_place.md) | ice cream | STAR | Chocolate | **five-star** (scoring) |
| [A draw picks second place **(BV2385, `tjdb3d`)**](cases/cases_pages/bv2385_tjdb3d_ice_cream_draw_second_place.md) | ice cream | STAR | Chocolate | **draw** (scoring). Either flavor loses to Chocolate |
| [Total stars pick the winner **(BV2386, `36k7rd`)**](cases/cases_pages/bv2386_36k7rd_ice_cream_total_stars_winner.md) | ice cream | STAR | Chocolate | **score** (runoff) |
| [Five-star ratings pick the winner **(BV2387, `p679mw`)**](cases/cases_pages/bv2387_p679mw_ice_cream_five_star_winner.md) | ice cream | STAR | Chocolate | **five-star** (runoff) |
| [A draw picks the winner **(BV2388, `32drvg`)**](cases/cases_pages/bv2388_32drvg_ice_cream_draw_winner.md) | ice cream | STAR | By draw: Vanilla | **draw** (runoff) |
| [Four ballots, three winners **(BV2389, `k47mvm`)**](cases/cases_pages/bv2389_k47mvm_ice_cream_three_winners.md) | ice cream | STAR | Vanilla (BetterVoting: **Mint**, starvote: **Chocolate**) | **matchups lost** (scoring). The three programs differ here |
| [Every step ties **(BV2390, `m3y2xp`)**](cases/cases_pages/bv2390_m3y2xp_ice_cream_every_step_ties.md) | ice cream | STAR | By draw: Chocolate | **draw** (scoring and runoff). Nothing on the ballots helps |
