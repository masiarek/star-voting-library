# The Post-it RCV example — Equal Vote's whiteboard demo, live (BV2176 / BV2177 / BV2178)

Watch [Equal Vote’s original Post-it video](https://www.youtube.com/watch?v=Vte4nly_Neg) and [the two-minute follow-up](https://masiarek.github.io/rcv-irv-library/post-it-follow-up.html#watch). Both use colors as candidate names. In [RCV-IRV](../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md), an eliminated choice is skipped. A ballot runs out only when it has no usable choice still in the race.

**Check the starting piles.** In the video, Purple starts with 7, Blue 5, Green 5 and Pink 3. The older BV2176 example below starts with Purple 7, Blue 4, Green 6 and Pink 3. Both finish 9–8 for Purple. Keep the two examples separate when following the transfers.

**Start here → [Is the video fair and balanced?](postit_video_fair_and_balanced.md)** — the claim-check lesson: what the video gets right (the count; the ignored 10–9 head-to-head), where a critic pushes back (the electorate is a Condorcet cycle with *no* rightful winner; the 0–5 scores are invented — order-consistent with the ranks, verified, but the *gap sizes* decide STAR's answer: generous 5/4/3 → Blue, stingy 5/2/1 → Purple), and five portable lessons.

**▶ Live on BetterVoting:**

- **BV2176** (a variation on the video, 3 races) — [vote](https://bettervoting.com/p8dp28) · **[results ↗](https://bettervoting.com/p8dp28/results)** (election `p8dp28`)
- **BV2177** (all seven BV methods, 7 races) — [vote](https://bettervoting.com/v8r66y) · **[results ↗](https://bettervoting.com/v8r66y/results)** (election `v8r66y`)
- **BV2178** (the round-2 switch, made real, 4 races) — [vote](https://bettervoting.com/8kg698) · **[results ↗](https://bettervoting.com/8kg698/results)** (election `8kg698`)

| Case page (read these) | What it shows |
|---|---|
| [BV2176 — the Post-it RCV example](bv2176_p8dp28_postit_rcv_example.md) | A variation · RCV-IRV → Purple (7/6/4/3 → 8/7/4 → 9–8); STAR → Blue (44–44 finalist tie breaks head-to-head, runoff 10–9 — a Runoff Reversal); Ranked Robin → **Green**, on a two-way Copeland tie settled by the [1st Degree](../../05_Ranked_Robin/03_Criteria/rr_tiebreaks/degrees_of_ties.md) (one of four live elections where the LH engine's missing rung showed — it said Blue until 2026-08-19) |
| [BV2177 — the single-winner methods, side by side](bv2177_v8r66y_seven_methods.md) | The same 20 ballots under STAR, Ranked Robin, Approval, RCV-IRV and Choose-One: **all four candidates win somewhere** — incl. Approval's threshold trap (approve ≥1/≥4/=5 → Pink/Blue/Purple). (STV and STAR-PR also run at 1 seat as completeness footnotes: STV(1) = IRV; STAR-PR(1) = Score voting, no runoff.) |
| [BV2178 — the switch, made real](bv2178_8kg698_switch_made_real.md) | Two of six Green>Blue>Pink voters flip their top two → IRV really does eliminate Green in round 2 and lands the video's exact hypothetical (Blue 10, Purple 9); Blue becomes a clean 3–0 Condorcet winner; only Choose-One still says Purple |

## Two color replays

**What if every voter used three spaces?** In the original four-color example, one ballot lists Pink alone and two list Blue then Pink. All three have space left. We cannot infer what their voters wanted. [Fill the spaces two different ways](https://masiarek.github.io/rcv-irv-library/post-its.html#fill-every-space). Adding Purple next gives Purple a 12–8 win. Adding Green next gives Green an 11–9 win. Both are hypothetical completions.

[BetterVoting · BV2341](https://bettervoting.com/vbqj9g/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2341_vbqj9g_tabulated.txt)

- [Add Purple](cases/cases_pages/bv2341_vbqj9g_add_purple.md) · [YAML](cases/bv2341_vbqj9g_add_purple.yaml)
- [Add Green](cases/cases_pages/bv2341_vbqj9g_add_green.md) · [YAML](cases/bv2341_vbqj9g_add_green.yaml)

**What if the ballot ran out of space?** A separate, five-color election has 18 voters. Blue, Pink and Gold all leave. [Add Purple fourth on one ballot](https://masiarek.github.io/rcv-irv-library/post-it-follow-up.html#change-one-ballot). Purple’s final count changes from 9–8 with one inactive ballot to 10–8 with all ballots active. A ballot for the losing finalist stays active.

[BetterVoting · BV2340](https://bettervoting.com/373gyv/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2340_373gyv_tabulated.txt)

- [Gold third](cases/cases_pages/bv2340_373gyv_gold_third.md) · [YAML](cases/bv2340_373gyv_gold_third.yaml)
- [Purple fourth](cases/cases_pages/bv2340_373gyv_purple_fourth.md) · [YAML](cases/bv2340_373gyv_purple_fourth.yaml)

## Races and sources

| Race | Page | src | LH winner | BV winner |
|---|---|:--:|:--:|:--:|
| BV2176/77 — STAR | [page](cases/cases_pages/bv2176_p8dp28_star.md) | [`.yaml`](cases/bv2176_p8dp28_star.yaml) | Blue | Blue |
| BV2176/77 — RCV-IRV (& STV 1-seat) | [page](cases/cases_pages/bv2176_p8dp28_irv.md) | [`.yaml`](cases/bv2176_p8dp28_irv.yaml) | Purple | Purple |
| BV2176/77 — Ranked Robin | [page](cases/cases_pages/bv2176_p8dp28_ranked_robin.md) | [`.yaml`](cases/bv2176_p8dp28_ranked_robin.yaml) | **Green** | **Green** |
| BV2177 — Approval (any support) | [page](cases/cases_pages/bv2177_v8r66y_approval.md) | [`.yaml`](cases/bv2177_v8r66y_approval.yaml) | Pink | Pink |
| BV2177 — Choose-One | [page](cases/cases_pages/bv2177_v8r66y_plurality.md) | [`.yaml`](cases/bv2177_v8r66y_plurality.yaml) | Purple | Purple |
| BV2177 — STAR-PR, 1 seat | (BV-only: LH's allocated needs ≥ 2 seats) | — | — | Purple |
| BV2178 — STAR | [page](cases/cases_pages/bv2178_8kg698_star.md) | [`.yaml`](cases/bv2178_8kg698_star.yaml) | Blue | Blue |
| BV2178 — RCV-IRV | [page](cases/cases_pages/bv2178_8kg698_irv.md) | [`.yaml`](cases/bv2178_8kg698_irv.yaml) | Blue | Blue |
| BV2178 — Ranked Robin | [page](cases/cases_pages/bv2178_8kg698_ranked_robin.md) | [`.yaml`](cases/bv2178_8kg698_ranked_robin.yaml) | Blue | Blue |
| BV2178 — Choose-One | (in the STAR mirror's divergence block) | — | Purple | Purple |

Related: [degrees of ties — how a Ranked Robin tie is supposed to break](../../05_Ranked_Robin/03_Criteria/rr_tiebreaks/degrees_of_ties.md) · [center squeeze](../center_squeeze/README.md) (the same "eliminated the head-to-head winner" mechanic with a clean Condorcet winner) · up: [method_comparisons — same ballots, different methods](../README.md)

# file: README.md
