# 01_STAR / 02_Examples — the STAR teaching progression

The core single-winner STAR sequence: the smallest examples that introduce one idea at a time, from the team-lunch example up through vote-splitting and quorum. Read the reader-friendly **pages** (`cases/cases_pages/`); the `.yaml` beside each is the tabulatable source, and the always-full audit copy is in `cases/cases_tabulated/`.

Then the headline lesson, as its own set: **[Runoff Reversal — top scorer ≠ winner](runoff_overturns_leader/README.md)**, where the Automatic Runoff overturns the Scoring-Round leader.

**[STAR Voting Lab · Fourteen practice scenarios](voting_lab/README.md)** — Predict a result, edit a ballot and see how the two rounds change. Start with one ice cream ballot, add four friends and finish with a puzzle: one more ballot, and the choice with the most stars loses.

## The arc

Each link goes to the reader-friendly page; the tabulatable `.yaml` sits beside it in this folder under the filename shown on the page.

**⭐ The running example — the team lunch.** The one a newcomer meets first: five coworkers, three lunches, and the compromise everyone likes wins. Live on BetterVoting.

- **[The team lunch vote](cases/cases_pages/bv2184_fyy886_lunch_vote.md)** — *the* beginner example (paired with [STAR — start here](../01_Learn/STAR_start_here.md)) · **[live ↗](https://bettervoting.com/fyy886/results)**

**The canonical mechanics demo.** The exact election quoted in the [root README](../../readme.md) and the authoring docs — three voters, three candidates, both rounds doing visible work, no twist on purpose.

- [Ann, Bob, Cal — the canonical leading example](cases/cases_pages/bv2187_qrw6wb_ann-bob-cal.md) · **[live ↗](https://bettervoting.com/qrw6wb/results)** — reuse rules & the full canonical set: [TIPS — Canonical Elections](../../07_Concepts/tips/TIPS_canonical_elections.md)

**Intros — three candidates (101).** How a STAR ballot is scored and read, where the third option makes the two rounds matter.

- [Three candidates, one ballot](cases/cases_pages/02a_c3_b1_three-candidates.md) · [Three candidates, two ballots](cases/cases_pages/02b_c3_b2_three-candidates.md)

**Ballot styles.** The choices a voter can make on a STAR ballot.

- [A valid bullet vote](cases/cases_pages/03a_c3_b3_style-bullet-vote.md) · [Low-score "protest" ballots](cases/cases_pages/03b_c3_b3_1_style-protest-vote.md) · […low-score ballots, continued](cases/cases_pages/03b_c3_b3_2_expand_style-protest-vote.md) · [Eight ways to fill out one ballot](cases/cases_pages/03c_c6_b8_style-gallery.md) · [five more ways](cases/cases_pages/03d_c5_b5_style-gallery-five-more.md) — approval-style, exaggerated compromise, partial, compressed, null
- [STAR à la Approval](cases/cases_pages/star_ala_approval.md) — scoring only 0/5 (Approval-style)
- [Thirteen voting styles, one election](cases/cases_pages/bv2395_cjb9xd_thirteen_styles.md) — the ballots pictured in the [style gallery](../01_Learn/voting_styles/README.md), counted together · **[live ↗](https://bettervoting.com/cjb9xd/results)**
- [Everyone votes Traditional](cases/cases_pages/bv2396_6mx8jy_everyone_traditional.md) — one mark each, so the scoring round only counts favorites · **[live ↗](https://bettervoting.com/6mx8jy/results)** · [the first version, with people as candidates](cases/cases_pages/bv2256_c8h3tb_traditional_style.md)

**Equal support & abstentions.** How "no preference" and blank scores are counted.

- [Equal Support — counted in both rounds](cases/cases_pages/equal_support_runoff_demo.md) · [Abstentions — blank & abstaining ballots](cases/cases_pages/abstentions.md) · [Unanimous ballots](cases/cases_pages/05a_c5_b3_unanimous-ballots.md)
- [One unclear line on a paper ballot](cases/cases_pages/bv2394_6pd6rk_one_unclear_line.md) — 1 and 4 are both filled for Mint, and the reading decides the winner · **[live ↗](https://bettervoting.com/6pd6rk/results)** · lesson: [STAR ballots with mistakes](../01_Learn/hands_on/star_ballots_with_mistakes.md)
- [Eight ambiguous CSV lines, disambiguated](cases/cases_pages/csv_ambiguity_ex1_c4_b8.md) — every marker in one file, and an all-zero ballot that is *not* an abstention; the lesson it backs is [Eight lines of CSV, eight questions](../../YAML_library/csv_ambiguity.md)

**Majorities & denominators.** What "over 50%" turns out to mean once you ask *of what*.

- [Over 50% — every point on every ballot](cases/cases_pages/bv2263_xw23m9_over_50_percent.md) · **[live ↗](https://bettervoting.com/xw23m9/results)** — the ceiling case: score share, ballot share and decided-voter share all agree, and the runoff still runs. Its two-seat twin, where the same dominance buys exactly one seat: [Over 50% — what a landslide actually buys](../../02_STAR_Bloc/01_Learn/over_50_percent.md)

**Score shape — what the average hides.** Two candidates can tie on the total and still be nothing alike.

- [Same mean, different spread](cases/cases_pages/same_mean_different_spread_c2_b5.md) — a flat 3 from everyone vs three 5s and two 0s, both totalling 15; Score can't separate them, Approval takes the consensus candidate, the runoff takes the polarizing one. The lesson it backs is [Variance — the statistical name for "divisive"](../../07_Concepts/topics/variance_and_polarization.md)

**Reading a BetterVoting results page.** Two small polls with the same five friends.

- [Three flavors, one quick poll](cases/cases_pages/bv2373_b7m6kv_three_flavors.md) — Chocolate beats Mint 3–2 on the first five ballots; the poll stays open for practice · **[live ↗](https://bettervoting.com/b7m6kv/results)**
- [Strawberry joins the list](cases/cases_pages/bv2372_tkp82b_strawberry_joins.md) — a fourth flavor changes the winner, and one ballot gives both finalists equal support; the lesson it backs is [BetterVoting, step by step](../01_Learn/bettervoting_lessons.md#4-how-do-i-read-the-results) · **[live ↗](https://bettervoting.com/tkp82b/results)**

**Larger fields & the runoff.** Where the scoring round has to choose two finalists.

- [Large field (9 candidates) — Equal Support decides](cases/cases_pages/06a_c9_b3_large-field-equal-support.md) · [Large field — the runoff overturns the leader](cases/cases_pages/06b_c9_runoff-overturns-leader.md) · [Tennessee capital (the classic)](cases/cases_pages/09_c4_b100_tennessee-capital.md) · [When Condorcet, Score & Runoff disagree](cases/cases_pages/three_winners_cw_score_runoff.md)
- [The FAQ runoff reversal — the scoring leader loses](cases/cases_pages/bv2182_tg4779_faq_runoff_reversal.md); live on BetterVoting · **[live ↗](https://bettervoting.com/tg4779/results)**

**Vote-splitting (why STAR resists the spoiler).**

- Two chocolates split the majority: [part 1](cases/cases_pages/vote_splitting.md) · [part 2](cases/cases_pages/vote_splitting2.md) · [part 3](cases/cases_pages/vote_splitting3.md)
- [Scenario 1 — the spoiler strikes](cases/cases_pages/vote_splitting_scenario1_spoiler.md) · [Scenario 2 — bloc leader wins anyway](cases/cases_pages/vote_splitting_scenario2_bloc_leads.md) · [Scenario 3 — the outsider truly wins](cases/cases_pages/vote_splitting_scenario3_outsider_wins.md)

**Quorum (turnout threshold).**

- [An abstention still counts toward turnout](cases/cases_pages/quorum_demo_c3_b6.md) · [Won the count, but not elected](cases/cases_pages/quorum_fail_demo_c3_b6.md)

**Counting under encryption.** The plain count behind a secret-ballot tally.

- [Counted without opening a ballot](cases/cases_pages/homomorphic_tally_c3_b3.md) — three ballots that a teaching app also counts encrypted, opening only five totals and no ballot; this file is the engine's check on that answer. The lesson it backs is [Counting under encryption](../../07_Concepts/topics/homomorphic_tallying.md)

**Display options (engine reporting).**

- [Every reporting option, shown](cases/cases_pages/04b_c4_b3_display-options-all.md) · [Display-options demo](cases/cases_pages/display_options_demo.md)

---

Up: [01_STAR — single-winner STAR Voting](../README.md) · Concept docs: [STAR — start here](../01_Learn/STAR_start_here.md)

# file: README.md
