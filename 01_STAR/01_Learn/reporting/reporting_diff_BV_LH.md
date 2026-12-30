# Where the two reports differ — abstentions vs Equal Support

**Level: 201 · deep dive**

**One line:** BetterVoting and the LH engine **agree on the winner and the runoff margin** unless a tie sends them different ways. The everyday difference is one bookkeeping detail — **how a "no preference" ballot is classified** — which shifts the abstention count, the tally total, and the score totals, but not the result.

**Ties are the exception.** When three or more candidates tie for the runoff, the LH engine compares them head to head first and BetterVoting goes straight to five-star votes. When a tie goes all the way to a draw, each uses its own draw. Either way the two can pick different finalists, and then different winners. [Compare the two sets of tie rules](../../../07_Concepts/tabulation_engines/tiebreak_ladders.md).

→ Hub: [STAR Reporting](README.md) · canonical write-up: [BetterVoting and the LH engine — when the reports differ](../../../07_Concepts/tabulation_engines/bettervoting_and_the_engine.md#when-the-two-reports-differ-abstentions-vs-equal-support).

---

## The difference, at a glance (the 461-ballot pet race)

| | BetterVoting | LH engine (all 461) |
|---|---:|---:|
| Ballots tallied | 455 | 461 |
| "Abstentions" | 6 (every **flat** ballot) | 1 (the **blank** only) |
| Equal Support in runoff | 92 | 98 |
| Per-candidate score totals | 9 lower (Dog 1798) | Dog 1807 |
| Runoff Dog / Cat | 190 / 173 | 190 / 173 |
| **Winner** | **Dog** | **Dog** |

The whole gap is one rule: **BetterVoting files a flat ballot (every candidate scored the same) as an *abstention* and drops it; the LH engine counts it as a cast ballot and, in the runoff, as Equal Support.** `92 + 6 = 98`; the dropped flat ballots included an all-5s and an all-4s vote, whose `5 + 4 = 9` stars are exactly the per-candidate score-total gap.

## Six ballots and no votes for either finalist

In [BV2393, Six flavors](https://bettervoting.com/2qtyh3/results), six friends each gave the same score to every flavor. What does **zero** mean on this results page? On 30 December 2026, the page showed “No votes have been cast”. Its two downloads tell us more.

| Where to look | What we found |
|---|---|
| BetterVoting · Download CSV | Six submitted ballots and 36 marks. One row each of all fives, fours, threes, twos, ones and zeros. No blank cells in the six score columns. |
| BetterVoting · Download JSON | Six entries under `Ballots`. In the first result, `summaryData` reports 6 abstentions and 0 tallied ballots. Every flavor has 0 stars. The `elected` list still names Vanilla. |
| [Library count of the same scores](draw_and_close_seat.md#star-audit) | All six rows count. Each flavor has 15 stars and one five. Vanilla and Fudge tie 0–0 with 6 Equal Support. The recorded draw order selects the finalists and then Vanilla. |

**A clearer message for this BetterVoting count** would be “Six ballots were submitted. This count treated all six as abstentions because each ballot scored every choice equally. No ballots remained in the tally.” A results page should explain whether a name in the export represents a declared winner when no ballots remain.

**Try the check.** Download both files from the result above. Compare the CSV row count with the length of `Ballots` in the JSON. Then add `nAbstentions` and `nTallyVotes` in the first result. Here 6 + 0 accounts for the six submissions. Next, [add the scores in any column](draw_and_close_seat.md#star-detailed). The difference comes from which rows each count includes. Matching winner names alone would miss it.

[BetterVoting’s export guide](https://docs.bettervoting.com/help/exporting_your_data.html) · [How BetterVoting presents results](reporting_BV/README.md#what-bettervoting-already-does-well)

## Why "no preference" ≠ "abstention"

A ballot that scores everyone the same is a **cast vote** with no preference between the finalists — that's **Equal Support**, which is correctly *neutral in the runoff denominator* but still **counts in the score round**. An **abstention** is a ballot with no score recorded at all (a blank). Folding the first into the second mislabels engaged voters and makes published score totals miss a hand count. (Terms: [`GLOSSARY`](../../../07_Concepts/GLOSSARY.md) · the denominator: [Runoff percentages](../the_count/runoff_percentages.md).)

## Two views of the same election

The cleanest proof is the 3-candidate case shown both ways:

- **BetterVoting view** — election ID **`dq2dmm`** (reports `nAbstentions: 3`).
- **LH view** — the same BV JSON tabulated by LH: [`flat_scores_abstention_c3_b8_tabulated.txt`](../../04_Real_Elections/pet_real_bv_election/cases/cases_tabulated/flat_scores_abstention_c3_b8_tabulated.txt) (1 abstention; the flat `3,3,3` counted as Equal Support).

<!-- Screenshot slot — BetterVoting result for BV id `dq2dmm` (shows 3 abstentions / 5 tallied).
     Save as: img/REPLACE_dq2dmm_bv_abstentions.png
![BetterVoting result for dq2dmm: 3 abstentions / 5 tallied, Banana wins](img/REPLACE_dq2dmm_bv_abstentions.png) -->

## Same numbers, different words

When the same two finalists advance, setting aside a ballot that scores everyone equally leaves the two finalists’ vote totals unchanged. It can change the Equal Support count and the share of all tallied ballots. Check the denominator before comparing percentages.

| BetterVoting (Race Details column) | LH engine (the runoff line) | What it is |
|---|---|---|
| **Runoff Votes** | the finalist counts — `Boston 2`, `Austin 1` (also the Automatic Runoff block) | each finalist's head-to-head vote total |
| **% Between Finalists** | the `(67%)` / `(33%)` in the line | share of the **decided** voters (Equal Support excluded) — the number that decides the race |
| **% Runoff Votes** | not a separate line; the `_tabulated` "Runoff math" funnel carries the all-ballots total | share of **all** ballots (Equal Support left in the denominator) |
| *(denominator: a column header)* | **`Voters with a preference: N of TOTAL (E Equal Support)`** | LH states the denominator **inline** instead of in a header |

**Why the words differ.** BetterVoting is a **visual, voter-facing** display: it can afford several columns and let you read whichever percentage you want, with the denominator implied by the header. The LH engine is a **text audit report**: it can't assume you've read a column header, so it folds the decisive count and percentage into one **self-reconciling line** and *names* the denominator (`Voters with a preference`) — the one thing BetterVoting's two percent columns leave you to infer.

**Why there are two percentages at all.** When some voters rate the two finalists equally (**Equal Support**), "what fraction did the winner get?" has two honest answers — out of *everyone*, or out of only the voters who *picked* between the two finalists. BetterVoting prints both; the LH line prints the **decisive** one (decided voters) and names it, then expands the full funnel in `_tabulated`. With no Equal Support the two percentages are identical; with Equal Support they diverge (e.g. the flat-scores `4 of 8` case). So: `LH "Boston 2 (67%)"` = `BV Runoff Votes (2)` + `BV % Between Finalists (67%)`, in one line that says what it's dividing by.

## Evidence & the filed issue

- Frozen BetterVoting result + raw export: [BetterVoting result — frozen snapshot (pet race)](../../04_Real_Elections/pet_real_bv_election/BV_result_snapshot.md)
- Minimal cases: [3-candidate](../../04_Real_Elections/pet_real_bv_election/small_case_abstention_lesson.md) (a flat `3,3,3` dropped) · [2-candidate](../../04_Real_Elections/pet_real_bv_election/small_abstention_c2_b5_lesson.md) (a `5,5` dropped)
- Write-up filed with BetterVoting: [Equal Support ballots (incl. an all-5s vote) are being counted as "abs](../../04_Real_Elections/pet_real_bv_election/LH_BV_reconciliation_issue.md) → [Equal-Vote/bettervoting#1407](https://github.com/Equal-Vote/bettervoting/issues/1407)
