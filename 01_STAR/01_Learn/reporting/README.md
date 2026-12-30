# STAR Reporting — reading and comparing results

**Level: 201 · deep dive**

**One line:** how a STAR result is *reported* — the numbers (scores, runoff counts, percentages), what a "no preference" ballot means (**Equal Support** vs **abstention**), and how the two reports in this repo — **BetterVoting**'s visual display and the **LH `starvote` engine**'s text report — present the same election (and where they occasionally diverge).

| What brings you here? | Start here |
|---|---|
| Compare STAR and Bloc STAR | [Five audiences, two worked counts](report_targets.md) · [By district, voting room or mode](report_breakdowns.html#bloc-2-district) |
| Explore proposals | [120 reporting ideas](reporting_ideas.md) · [What BetterVoting already does well](reporting_ideas.md#what-bettervoting-already-does-well) |
| See a result | [Seven views of an election](report_styles.html#case=lunch&style=story) · [Read a result step by step](reporting_a_star_result.md) |
| Bring my own file | [Validate and preview](report_styles.html#upload=1&style=audit) · [Inputs, downloads and missing features](reporting_formats.md) |
| Verify a count | [Audit the ice cream election](report_styles.html#case=ice-cream&style=audit) · [Try accepted and rejected files](samples/README.md) |
| Find a page | [Reporting](reporting_links.md#reporting) · [Conversion](reporting_links.md#conversion) · [Validation](reporting_links.md#validation) · [Software](reporting_links.md#software) |

**Start here: [Reporting a single-winner STAR result](reporting_a_star_result.md).** One small election shown eight ways, from one sentence to the full ballots. It says which view suits which audience and lists the traps.

## One result, every number printed

[![STAR. Total stars Vanilla 15, Chocolate 18, Mint 6. Chocolate and Vanilla advance. Runoff Chocolate 2, Vanilla 3, equal support 0. Vanilla wins.](../../02_Examples/voting_lab/cases/img/bv2299_77qq74_lab_ice_cream_star.svg)](../../02_Examples/voting_lab/cases/cases_pages/bv2299_77qq74_lab_ice_cream.md)

**Vanilla wins, beating Chocolate 3–2 in the automatic runoff.** Chocolate had the most stars. The result is final: voting has closed.

The bars add up each candidate's stars, one piece per ballot: Chocolate 18, Vanilla 15, Mint 6. The top two go to the automatic runoff, where each ballot is one tile for the finalist it scored higher. Three ballots prefer Vanilla and two prefer Chocolate, so Vanilla has 60% of the voters who had a preference. This STAR card is the one picture the Library and [Election Search](https://masiarek.github.io/election-search/) share. Every count is printed on it, so nothing waits behind a hover or a different view. [Open the ice cream case](../../02_Examples/voting_lab/cases/cases_pages/bv2299_77qq74_lab_ice_cream.md).

[Watch five ballots elect two winners](visual_replay.md). Play the scoring round and runoff, then follow the same voters through [RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md). See why the candidate with the most stars can lose a head-to-head comparison.

---

[Compare seven STAR report styles](report_styles.html) · [Explore 19 illustrated winner comparisons](../../../method_comparisons/winner_tests/README.md)

## What's in a STAR result

A STAR result is a short funnel, and every report shows the same stages:

1. **Counts / scores** — add every star; each candidate gets a total. (STAR is *summable*: precinct totals add up. → [STAR summability](../properties_and_limits/STAR_summability.md))
2. **Finalists** — the two highest scorers advance.
3. **Automatic Runoff** — each ballot goes to whichever finalist it scored higher.
4. **Percentages** — the winner needs a majority of the voters **with a preference** between the two finalists. (→ [Runoff percentages — two denominators](../the_count/runoff_percentages.md))
5. **No-preference ballots** — ballots that score the two finalists equally are **Equal Support** (counted in the score round, set aside from the runoff percentage); a fully blank ballot is an **abstention**. (→ [`GLOSSARY`](../../../07_Concepts/GLOSSARY.md))

## Final, or so far?

The numbers alone don't say whether voting has closed, so every report needs a line that does. Put it next to the winner.

| Status | Write | Example |
|---|---|---|
| Voting has closed | "Vanilla **wins**. Final, voting closed." | The ice cream election above |
| Voting is still open | "Dog **leads so far**. 461 ballots, counted 28 June 2026." | [Best pet](report_styles.html#case=pets&style=headline) |
| A made-up or fixed set of ballots | "Example." | [Tennessee capital](report_styles.html#case=tennessee&style=headline) |

BetterVoting writes *Preliminary results* until voting closes, then *Official results*. The LH engine counts whatever ballots it is given and can't know whether more are coming, so add the status yourself when you share its report.

## The two reports

| Page | What it covers |
|---|---|
| **[How the LH engine reports](reporting_LH/README.md)** | the text/audit report — score distribution, matrix, both rounds, the self-reconciling runoff line + "Runoff math" funnel |
| **[How BetterVoting reports](reporting_BV/README.md)** | the live visual — scoring bars, runoff bars/pie, the two percent columns, abstention count |
| **[Where the two reports differ](reporting_diff_BV_LH.md)** | same winner, different abstention/score-total bookkeeping — the flat-ballot reconciliation |
| **[Two views of the same scores](score_matrix_two_views.md)** | not a disagreement — a division of labour: LH reads the ballot grid **down the columns** (per candidate), BetterVoting's nerd stats read it **across the rows** (per voter) |

## Report elements, up close

| Page | What it explains |
|---|---|
| **[Score Distribution](reporting_LH/score_distribution.md)** | the per-score breakdown (how many 5s, 4s … 0s, blanks); Total and Avg; `0` vs blank |
| **[Score averages — which denominator](score_averages.md)** | why one total yields two honest averages once a ballot abstains, what the gap between them means, and why the column rounds instead of printing an exact fraction |
| **[Range of Scores vs Score Distribution](score_matrix_two_views.md)** | the two margins of the ballot grid, and which report answers which question |
| **[Preference Matrix & Condorcet](reporting_LH/matrix.md)** | head-to-head `For – Equal Support – Against`; two-candidate vs full N×N; `show_condorcet` |
| **[A win with no mandate](weak_mandate.md)** | reading the *strength* of a result: what a 0.9-out-of-5 winner, a 30-ballot Equal Support bucket, and a high `Abs` count each tell you — and why unknown and disliked look alike in the totals |
| **[Reporting true ties](reporting_ties.md)** | how a tie shows up in each report; why the runoff-percentage line is suppressed on an exact tie |
| **[LH reporting options](reporting_LH/options.md)** | what each `options:` flag (`show_matrix`, `show_condorcet`, `brief`, `show_runoff_percent` …) adds to or removes from the report |

## Canonical deep-dives (linked, not duplicated)

- [Reading a STAR report](../../../07_Concepts/tabulation_engines/LH_starvote/reading_a_star_report.md) — the LH report, section by section.
- [Reading a BetterVoting results page](../../../07_Concepts/tabulation_engines/BV/reading_a_bv_results_page.md) — the same walk-through for the live visual report: the four decks, and the four different denominators hiding in them.
- [BetterVoting and the LH engine](../../../07_Concepts/tabulation_engines/bettervoting_and_the_engine.md) — why one election has two reports, and how they map.
- [Runoff percentages](../the_count/runoff_percentages.md) — the two-denominator idea.
- [Tabulation, step by step](../../../07_Concepts/topics/tabulation_star_vs_irv.md) — STAR's two steps vs IRV's rounds.

## Worked examples — always two views

House rule: every reporting example carries **two views of the same election** — the **BetterVoting** result (by its BV election ID) and the **LH engine** result (the BV JSON tabulated by LH, i.e. the `_tabulated` mirror). Compare them side by side.

| Example | BetterVoting (election ID) | LH engine (tabulated mirror) |
|---|---|---|
| Pet race, 461 ballots | **`pet`** → [bettervoting.com/pet/results](https://bettervoting.com/pet/results) | [`best_pet_c7_b461_tabulated.txt`](../../04_Real_Elections/pet_real_bv_election/cases/cases_tabulated/best_pet_c7_b461_tabulated.txt) · [lesson](../../04_Real_Elections/pet_real_bv_election/README.md) |
| 3-candidate flat-scores | **`dq2dmm`** | [`flat_scores_abstention_c3_b8_tabulated.txt`](../../04_Real_Elections/pet_real_bv_election/cases/cases_tabulated/flat_scores_abstention_c3_b8_tabulated.txt) · [lesson](../../04_Real_Elections/pet_real_bv_election/small_case_abstention_lesson.md) |
| 2-candidate minimal | **`3w6v4b`** | [`small_abstention_c2_b5_tabulated.txt`](../../04_Real_Elections/pet_real_bv_election/cases/cases_tabulated/small_abstention_c2_b5_tabulated.txt) · [lesson](../../04_Real_Elections/pet_real_bv_election/small_abstention_c2_b5_lesson.md) |
| Runoff tie | *(create one — see [ties](reporting_ties.md))* | [`02b_c3_b2_three-candidates_tabulated.txt`](../../02_Examples/cases/cases_tabulated/02b_c3_b2_three-candidates_tabulated.txt) |
