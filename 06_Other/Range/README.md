# 06_Other/Range — pure Score/Range voting examples

Score (Range) voting: sum every candidate's scores, highest total wins — STAR's scoring round with no runoff. These cases make the Score-vs-STAR difference tabulatable, including one on a **0–10 scale** (the library's 0–5 cap is a STAR teaching guardrail, not an engine limit).

**[Try the Range Voting Lab](voting_lab/play.html)**. Score the choices and watch the totals.

1. [Five friends](https://masiarek.github.io/star-voting-library/06_Other/Range/voting_lab/play.html?scenario=friends) score ice cream, and Chocolate wins with 18 points. Two friends score it lower, and Vanilla wins.
2. [Trees](https://masiarek.github.io/star-voting-library/06_Other/Range/voting_lab/play.html?scenario=trees) uses scores from 0 to 9.
3. [Lunch](https://masiarek.github.io/star-voting-library/06_Other/Range/voting_lab/play.html?scenario=lunch) elects Tacos by one point, although two of three voters prefer Pizza. The report shows the STAR runoff on the same scores.
4. [Dessert](https://masiarek.github.io/star-voting-library/06_Other/Range/voting_lab/play.html?scenario=dessert) comes down to a single point.
5. The [blank grid](https://masiarek.github.io/star-voting-library/06_Other/Range/voting_lab/play.html?scenario=blank) is for your own group. Type or paste the scores.

The earlier Lab still has [Sullivan’s example with scores up to 10](https://masiarek.github.io/star-voting-library/06_Other/Range/voting_lab/play-classic.html?scenario=sullivan).

**New to Range/Score?** The concept pages for this method live in [`concepts/`](concepts/README.md) — start with [Range / Score Voting](concepts/range_voting.md) (the ballot, the count, and the exaggeration problem). Everything below is the **runnable examples**.

| Case | Page | Read · run |
|---|---|---|
| Range on its own scale — 0–9, the canonical ballot | [page](cases/cases_pages/range_101_0to9_c3_b5.md) | [`range_101_0to9_c3_b5.yaml`](cases/range_101_0to9_c3_b5.yaml) |
| Range / Score Voting 101 — highest total score wins (the same election on STAR's 0–5 scale) | [page](cases/cases_pages/range_101_c3_b5.md) | [`range_101_c3_b5.yaml`](cases/range_101_c3_b5.yaml) |
| Range / Score — Sullivan's Example 5.2 (0–10 scale) | — | [page](cases/cases_pages/range_sullivan_score_c4_b10.md) · [`range_sullivan_score_c4_b10.yaml`](cases/range_sullivan_score_c4_b10.yaml) |

The Range tabulator (pref_voting `score_voting` + hand-sum cross-check) lives in [`Range_tabulation_engine/`](Range_tabulation_engine/README.md); full mirrors in `Range_tabulated/`. Concepts: [The Score Ballot](../../07_Concepts/scores_and_ranks/score_ballot.md) · [Scale granularity can flip the winner](../../07_Concepts/scores_and_ranks/scale_granularity_flips_the_winner.md).
