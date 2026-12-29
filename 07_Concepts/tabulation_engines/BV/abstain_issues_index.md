# BetterVoting abstain / blank / zero — issue index

A single map of the BetterVoting GitHub issues about **abstention vs. blank vs. explicit zero** (and the related "None of the Above" case), because the topic is spread across a dozen tickets and keeps getting re-discovered. Cross-referenced to the **BV Test IDs** (Google-sheet tracker) and the **library cases** that reproduce them.

Concept backbone: [Abstention vs. a zero vs. "None of the Above"](../../../01_STAR/01_Learn/properties_and_limits/abstention_vs_zero_vs_nota.md).

## The core tension

A STAR ballot line can be a **score 0–5** or **blank**. Three things get conflated:

- **explicit `0`** — an active low score ("I reject this candidate"),
- **blank / `null`** — the voter didn't score that candidate (it counts as 0; there is no way to abstain on one candidate),
- **whole-ballot abstention** — the voter expressed no preference at all.

Two policy/plumbing questions run through every ticket: **(a) what counts as an abstention?** and **(b) how is a blank stored/exported so a `0` and a `null` stay distinguishable?**

## The root policy decision — #884

**[#884 — Update abstain behavior for STAR](https://github.com/Equal-Vote/bettervoting/issues/884)** is the source of the current behavior: STAR now counts a ballot as an abstention when its marks are **all equal** (all 3s, all 0s, a mix of 0s and nulls…), not only when it's all-null. Implemented via `makeAbstentionTest(markAllEqualAsAbstention=true)` in `Tabulators/Util.ts`. **Adam dissents on the record** ("all threes is not abstain though") — this is the open disagreement most of the UI-mislabel tickets below trace back to.

**The dissent predates the ticket by eighteen months.** [#778 — "YAML File standard"](https://github.com/Equal-Vote/bettervoting/issues/778) (Feb 2025) annotates an all-zero ballot in its worked example with *"this voter marked all candidates as zero (this is not abstention!)"* — the same position, stated before #884 existed and in a ticket about the *file format* rather than the tabulator. Worth citing when the argument comes round again: it isn't a reaction to #884's implementation, it's the prior principle. The LH engine implements that principle — a ballot is an abstention when it is **marked** as one (`~ & ? % -`), never because its scores happen to be equal — and the two rules are put side by side in [Eight lines of CSV, eight questions](../../../YAML_library/csv_ambiguity.md).

**What the specification says.** Rule 1.p of the [technical specifications](https://www.starvoting.org/technical_specifications) (version 1.3) says that on a ballot with several races, a race left blank or given all zeros doesn't count as a vote in that race. That supports the all-zeros part of #884 and goes against the #778 principle above. It doesn't mention all 3s or all 5s, and rule 1.o says equal scores for both finalists mean "the vote was counted".

## The tickets, by theme

### A. Policy — what counts as abstain
| Issue | What | Status |
|---|---|---|
| [#884](https://github.com/Equal-Vote/bettervoting/issues/884) | Count **all-equal** ballots (all 3s/0s/mixed 0-null) as abstain | Implemented; **disputed** |
| [#778](https://github.com/Equal-Vote/bettervoting/issues/778) | **File standard** — a bare CSV can't distinguish a real `0` from blank / abstained / spoiled, and never says which method counts it. Where the "all zeros is not abstention" principle was first stated | Open (Discussion) · [worked through here](../../../YAML_library/csv_ambiguity.md) |

### B. UI confirmation / receipt mislabels a real vote as "Abstained"
| Issue | What | BV Test ID · election |
|---|---|---|
| [#1053](https://github.com/Equal-Vote/bettervoting/issues/1053) | Full **equal-max** ballot (5,5) shown as "Abstained / No preference" | BV11 · [6xhfp8](https://bettervoting.com/6xhfp8) |
| [#1090](https://github.com/Equal-Vote/bettervoting/issues/1090) | Explicit **all-0** ("equal opposition") shown as "Abstained"; export blank/0 ambiguous. JSON is correct | BV655 · [jfrk9t](https://bettervoting.com/jfrk9t) |
| [#518](https://github.com/Equal-Vote/bettervoting/issues/518) | Confirmation doesn't show the race's method; 0/1 wording (No/Yes/Approve/Abstain) | HOA (old `dev.star.vote` `d93e92a9…`) |
| [#252](https://github.com/Equal-Vote/bettervoting/issues/252) | Ballot warning / "Abstained" message + submit-confirmation flow | Discussion (pre-launch) |
| [#627](https://github.com/Equal-Vote/bettervoting/issues/627) | Voter **can't abstain** on the *last* race | UI bug |

### C. Data export — blank vs `0` vs `null` (audit trail)
| Issue | What | BV Test ID · election |
|---|---|---|
| [#791](https://github.com/Equal-Vote/bettervoting/issues/791) | CSV download has **no clear abstain indicator** — empty cell ambiguous vs explicit 0 | BV20 · [bp7kwg](https://bettervoting.com/bp7kwg) |
| [#1090 (Bug 2)](https://github.com/Equal-Vote/bettervoting/issues/1090) | CSV blanks-for-abstentions ambiguous; wants explicit `NULL` | BV655 · [jfrk9t](https://bettervoting.com/jfrk9t) |
| [#1160](https://github.com/Equal-Vote/bettervoting/issues/1160) | **Add dual export**: "Official Count" (nulls→0) vs "Raw Audit" (keep nulls, `5,,4`) | (pet-style) — **emergent / deprioritized** |
| [#1485](https://github.com/Equal-Vote/bettervoting/issues/1485) | **Record the abstention policy on the race** — an export can't tell "nobody abstained" from "abstaining was impossible"; `races[]` and `settings` carry no undervote field. Filed by us 2026-08-06 · [archive copy](bv_github_issue_abstention_policy.md) | Open · sibling of [#699](https://github.com/Equal-Vote/bettervoting/issues/699) (the admin-setting half) |
| [#777](https://github.com/Equal-Vote/bettervoting/issues/777) | **Marks for abstentions and spoiled ballots** in downloads and uploads: `~` race, `&` candidate, `?` spoiled, `%` spoiled and replaced. Filed by us 2025-02-08 | Open · under [#1581](https://github.com/Equal-Vote/bettervoting/issues/1581), "Review Election Export Syntax" |
| [#746](https://github.com/Equal-Vote/bettervoting/issues/746) | **Spoil a cast ballot**, with a reason, and issue a new one. Filed by us 2025-01-22 | Open |
| [#1486](https://github.com/Equal-Vote/bettervoting/issues/1486) | **The upload end of the same gap** — the CVR parser [#810](https://github.com/Equal-Vote/bettervoting/issues/810) plans to reuse is rank-only, takes the method from the *filename*, and knows only `skipped` / `overvote`, so it can't express a distinction the export makes. Filed by us 2026-08-06 · [archive copy](bv_github_issue_bulk_upload_format.md) | Open · the ask is that upload and export **round-trip** |

### D. Tabulation / results semantics
| Issue | What | BV Test ID · election |
|---|---|---|
| [#894](https://github.com/Equal-Vote/bettervoting/issues/894) | Plurality "undecided" election (all abstentions) still **claims a winner**; **voter count wrong** (2 vs 3); CSV abstain/blank/zero | BV1570 · [6hv7jf](https://bettervoting.com/6hv7jf) · **closed (#952)** |
| [#1421](https://github.com/Equal-Vote/bettervoting/issues/1421) | **None of the Above** (a real `c-nota` candidate) wins → seated with no special handling. **Closed 2026-08-19 as by design** — next steps belong to the convening body's bylaws, explicitly out of scope for BV | BV215 · [26khr3](https://bettervoting.com/26khr3) · **closed (by design)** |
| [#1478](https://github.com/Equal-Vote/bettervoting/issues/1478) | A **partial ballot whose non-blank marks are all equal** (a lone `1` + two blanks) is excluded from the tally as an abstention — `nTallyVotes 2 / nAbstentions 2` on 4 ballots. **See the correction below: the dropped ballot is the all-5s one, not the partial one** | BV2105 · [r4dqvd](https://bettervoting.com/r4dqvd) · re-check BV2105-r2 · [w3vvff](https://bettervoting.com/w3vvff) |
| [#1508](https://github.com/Equal-Vote/bettervoting/issues/1508) | A **fully marked ballot whose marks are all equal** (`5,5` — maximum support for everyone) is excluded from the tally, so its scores never reach the totals: `nTallyVotes 3 / nAbstentions 2` on 5 ballots, A published as **9** where the ballots say **14**. The minimal form of the defect — 2 candidates, 5 ballots — with BV's own source quoted. Filed by us 2026-08-09 | BV2283 · [hb4qvv](https://bettervoting.com/hb4qvv/results) · June capture [3w6v4b](https://bettervoting.com/3w6v4b) · [lesson](../../../01_STAR/04_Real_Elections/pet_real_bv_election/small_abstention_c2_b5_lesson.md) |

> **Correction to the #1478 row (2026-08-09).** The rule is real, but that election's *dropped* ballot was misidentified, and #1478 says so on the ticket. Reading `w3vvff` back live: it reports Vanilla **3**, Chocolate **5**, Strawberry **4**, and `c.score` is a **sum** (`tallyVotes.reduce((score, vote) => score + vote.marks[c.id], 0)`), so those totals are exactly `[1, null, null]` + `[2, 5, 4]`. The **partial ballot was counted**; the ballot dropped alongside the blank was the **all-5s** one. That also follows from the code — a ballot record carries a slot per candidate, so the partial ballot's marks are `[1, 0, 0]`, which is not all-equal. Same rule, same `nTallyVotes 2 / nAbstentions 2`, different ballot. The probe that *does* discriminate is the fully-marked flat ballot of #1508.

> **Don't cite #1056 for the row above.** The library did so for a year and it was wrong (corrected 2026-08-04). **[#1056](https://github.com/Equal-Vote/bettervoting/issues/1056) is a demo-election access regression** — a `401` blocking JSON/CSV download and Race Details, introduced by Editable Ballots ([#979](https://github.com/Equal-Vote/bettervoting/issues/979)) and correctly closed via [#1058](https://github.com/Equal-Vote/bettervoting/issues/1058). It shares only the *BV2105 test-document name* with the counting defect. Easy trap: our test IDs name a Google doc, and several unrelated tickets can quote the same one.

## How this library relates

- **Concept lesson:** [abstention_vs_zero_vs_nota.md](../../../01_STAR/01_Learn/properties_and_limits/abstention_vs_zero_vs_nota.md) — the 0 / null / NOTA distinction, and the LH marker vocabulary (`- ~ & ? %`) BV lacks.
- **Reproduced cases:**
  - [`abstain_bugs/`](../../../01_STAR/04_Real_Elections/abstain_bugs/README.md) — the #884 "all-equal = abstain" reproductions, cross-checked against LH:
    - [`bv11_6xhfp8_full_equal_support`](../../../01_STAR/04_Real_Elections/abstain_bugs/bv11_6xhfp8_full_equal_support.md) → **#1053** (`5,5`×3 counted as 3 abstentions).
    - [`bv655_jfrk9t_equal_opposition`](../../../01_STAR/04_Real_Elections/abstain_bugs/bv655_jfrk9t_equal_opposition.md) → **#1090** (explicit `0,0` labeled "Abstained").
    - [`bv1570_6hv7jf_undecided_plurality`](../../../01_STAR/04_Real_Elections/abstain_bugs/bv1570_6hv7jf_undecided_plurality.md) → **#894** (undecided plurality still declares a winner; wrong voter count).
  - [`bv215_26khr3_nota_wins`](../../../01_STAR/03_Criteria/none_of_the_above/bv215_26khr3_nota_wins.md) → #1421 (NOTA wins; also carries a per-candidate `null`).
  - [`flat_scores_abstention_c3_b8`](../../../01_STAR/04_Real_Elections/pet_real_bv_election/cases/cases_pages/flat_scores_abstention_c3_b8.md) · [`small_abstention_c2_b5`](../../../01_STAR/04_Real_Elections/pet_real_bv_election/cases/cases_pages/small_abstention_c2_b5.md) · [`bv15_4h89vj_plurality_abstain`](../../../01_STAR/04_Real_Elections/pet_real_bv_election/bv15_4h89vj_plurality_abstain.md) — abstention handling in real BV counts.
  - [`bv20_neg1.yaml`](../../../YAML_library/2_negative/bv20_neg1.yaml) / [`bv20_neg2.yaml`](../../../YAML_library/2_negative/bv20_neg2.yaml) → BV20 / #791.

  **Key finding across the abstain_bugs set:** LH counts an explicit score (even all-0 or all-5) as a real vote and abstains only a *truly blank* ballot, so it never zeroes out the tally the way BetterVoting's #884 "all-equal = abstain" rule does. The winner survives via tiebreak, but the counts diverge — evidence for the #884 dispute.
- **Code contribution:** PR **#1419** (v2 JSON export) preserves `score: null` distinct from `0` — i.e. it delivers the **"Raw Audit Data"** half of **#1160** for the JSON path. Worth commenting on #1160 to link them rather than opening a new export-ambiguity ticket.

## Don't-duplicate note

The "BetterVoting has no explicit abstain/spoiled mark distinct from 0/blank" idea is **already covered** — the *policy* by #884, the *UI mislabel* by #1053 / #1090 / #518, the *export ambiguity* by #791 / #1090(Bug 2) / #1160. Rather than a new standalone issue, the useful moves are: (1) comment on **#1160** linking PR #1419 (raw JSON audit export done), and (2) keep pressing the **#884** policy question ("all-equal ≠ abstain") that the UI-mislabel tickets depend on.

## Gaps / opportunities

- #1053, #1090, and #894 now have reproductions (see `abstain_bugs/` above). ✅
- The all-equal *partial* ballot had no ticket; **filed 2026-08-04 as [#1478](https://github.com/Equal-Vote/bettervoting/issues/1478)** ✅, backed by [BV2105-r2](../../../02_STAR_Bloc/02_Examples/bv2105r2_w3vvff_ice_cream_recheck.md) (`w3vvff`) and its frozen export. Archive copy of the report: [`bv2105r2_bv_github_issue.md`](../../../02_STAR_Bloc/02_Examples/bv2105r2_bv_github_issue.md). It is a **tally-level** defect, which is what distinguishes it from #1053 and #1090 — those are UI-label and export-ambiguity bugs whose underlying counts were fine. **Watch for the #884 answer:** if maintainers say a single-mark ballot is *meant* to be all-equal, this converts into a policy argument on #884 rather than a fix.
- **A closed BV election cannot verify a fix.** Its stored `ElectionResult` may be the tally from when it closed, so re-fetching proves nothing; only a fresh mint on the same ballots does. Worth remembering before trusting any re-fetch in this index.
- **Check what a ticket actually says before citing it.** The #1056 mis-citation survived a year because the issue quotes the same BV2105 test doc. A test ID names a *document*, not a defect.
- The **spoiled** / **spoiled-and-reissued** states (LH `?` / `%`) have no BetterVoting equivalent yet, and **they are ticketed**: [#777](https://github.com/Equal-Vote/bettervoting/issues/777) (2025-02) proposes both marks, and [#746](https://github.com/Equal-Vote/bettervoting/issues/746) (2025-01) asks for a way to spoil a cast ballot. This line said "not ticketed" until 2026-12-29. The only new part is one unreadable **line** (`!`): #777 lists several scores on one line under `?`, which would spoil the whole ballot.
- **What the rules *permitted* is recorded nowhere; filed 2026-08-06 as [#1485](https://github.com/Equal-Vote/bettervoting/issues/1485)** ✅ (archive copy: [`bv_github_issue_abstention_policy.md`](bv_github_issue_abstention_policy.md)). An export can't distinguish "nobody abstained" from "abstaining was impossible" — `races[]` carries only title / race_id / num_winners / voting_method / candidates / description, and `settings` has no undervote field. Deliberately scoped to the **recording**, because [#699](https://github.com/Equal-Vote/bettervoting/issues/699) already holds the *admin-setting* half (open since 2024-10; the maintainer asked for a use case, which #1485 supplies). The idea came from the #778 sketch's `race abstention allowed` / `candidate abstention allowed` keys — the one part of that proposal with no home in this library either.
