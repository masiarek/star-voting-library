---
title: "How STAR Voting breaks ties in four counting programs"
description: "Compare BetterVoting, Eric Gorr’s calculator, Larry Hastings’ starvote and the STAR Voting Library. Replay seven ballot sets and check why the winners differ."
---

# How STAR Voting breaks ties in four counting programs

**A reproducible comparison for programmers and election auditors · 28 December 2026**

Three friends scored three ice cream flavors. Every flavor earned six stars. [BetterVoting elected Mint](https://bettervoting.com/xx2f34/results) and the [STAR Voting Library elected Vanilla](../../03_Criteria/tie_break_ladder/cases/cases_pages/bv2382_xx2f34_three_way_tie_rules.md). Both runoffs were 2–1. The first disagreement happened before either runoff. **Which two flavors qualified?**

If you vote, you can stop after the [three-ballot story](three_way_tie_rules.md). If you run an election, [decide what to publish](#what-to-record). If you test software, [try the ballots](tie_cases.html) or jump to the [full test list](#all-test-cases).

## What does a tie change?

In [STAR Voting](README.md), short for Score Then Automatic Runoff, voters give each candidate zero to five stars. Add the stars to choose two finalists. Each ballot then gives one vote to whichever finalist it scored higher. Equal scores give neither finalist a runoff vote. Nobody needs to vote twice.

Two candidates on 10 stars apiece with everyone else below 10 both advance. Three on 10 compete for two places. One leader on 12 with two others on 10 leaves just one place to fill. In the last two cases the **cutoff** is where more candidates qualify on stars than there are places left.

A second kind of tie arises when the finalists get the same number of runoff votes. A 3–3 vote with score totals of 18 and 14 goes to the finalist with 18 stars under the three implementations below. A display showing a random priority list would tell you nothing about why that candidate won.

## Question and result

Can different rules produce different winners even if we try every possible order for resolving an otherwise unbreakable tie? In a bounded search with three candidates tied on total stars, **three ballots suffice for two such winners and four for three**. The first example also separates two settings of [Eric Gorr’s Voting Calculator](https://condorcet.ericgorr.net/). The second separates three implementations even if they use exactly the same last-resort order.

These are deliberately constructed tests. They measure what software can do. The fraction of these cases ending a certain way tells us nothing about how often a public election will tie.

## One set of ballots, two different runoffs

In BV2382, compare any two columns row by row. The first ballot prefers Vanilla to Mint because 2 is greater than 1. It also prefers Vanilla to Chocolate. A five-star rating plays no special role in either comparison.

| Ballot | Chocolate | Vanilla | Mint |
|---|---:|---:|---:|
| 1 | 0 | 2 | 1 |
| 2 | 1 | 2 | 5 |
| 3 | 5 | 2 | 0 |
| **Stars** | **6** | **6** | **6** |
| **Ratings of exactly 5** | **1** | **0** | **1** |

Vanilla beats each rival 2–1. Mint beats Chocolate 2–1. BetterVoting uses the counts of fives for this three-way cutoff. Chocolate and Mint have one each, enough to take both places. Vanilla has none. The two ballots preferring Mint to Chocolate decide the runoff.

The Library counts losses in the three comparisons. Chocolate loses twice, Mint once and Vanilla never. Eliminating Chocolate leaves Vanilla and Mint. Vanilla wins. Larry Hastings’ upstream program gets the same pair here by adding strict preferences. The totals are 2 for Chocolate, 4 for Vanilla and 3 for Mint.

**What did the draw do?** The [official result](https://bettervoting.com/xx2f34/results) shows three voters. In the saved test data, BetterVoting records a random step and places Mint before Chocolate. Both qualified either way. Reversing their priority changes the listing, and Mint still wins 2–1. The decisive choice was counting fives at the three-way cutoff.

## Which rule did the software use?

Let P(X,Y) count ballots scoring X above Y. For a group of tied candidates, a **preference total** adds P(X,Y) for every other Y in that group. A **loss** counts one opponent Y for which P(X,Y) is less than P(Y,X). A drawn comparison adds no loss to either side. Winning 9–1 or 6–4 inflicts one loss in either case, while the two wins contribute 9 and 6 to the preference total.

Start by keeping anyone strictly above the cutoff. Compare only the candidates still competing for places. When an entire group fits, keep it. Apply any further test only where the remaining places are oversubscribed.

| Program and source snapshot | Exactly two tied for one place | Three or more tied for too few places |
|---|---|---|
| [BetterVoting, BV](https://github.com/Equal-Vote/bettervoting/blob/4b2d42732587b2c37ae1c08e1ad5a279fb4eead2/packages/backend/src/Tabulators/Star.ts#L97-L160) | Compare head to head | Skip that comparison. Use fives to fill places. Use priority among those still level on fives. |
| [Larry Hastings’ starvote, LH](https://github.com/larryhastings/starvote/blob/c277469ec218ff06041394c33a341f059f6c6728/starvote/__init__.py#L1506-L1593) | Compare head to head | Rank by preference totals within the tied group. Keep places already earned. Compare fives at the remaining boundary, then use priority. |
| [STAR Voting Library](https://github.com/masiarek/star-voting-library/blob/7216f9f403b5e425504ef7ad3a73f34edd11fc5d/STARVote_LH_tabulation_engine/starvote/__init__.py#L1685-L1813) | Compare head to head | Remove those with the most losses and recompute. If that leaves too few, reserve places for the better group and compare the rest again. If all lose equally, compare fives and then priority. |

For a two-way cutoff that stays tied after the head-to-head check, all three next count actual ratings of 5 and finally use priority. For a runoff all three check, in order, **votes, total stars, number of fives, priority**. Stop at the first difference. [BetterVoting’s tally code](https://github.com/Equal-Vote/bettervoting/blob/4b2d42732587b2c37ae1c08e1ad5a279fb4eead2/packages/backend/src/Tabulators/Util.ts#L190-L194) tests for exactly 5. Four remains four even if no voter used the full scale.

The names matter. The Library contains a modified copy of starvote. Calling both copies “LH” conceals the change in the unit being counted. [Compare the two units by hand](matchups_won_vs_preference_votes.md).

### Which written rules apply?

The [technical specification v1.3, §2.b](https://assets.nationbuilder.com/unifiedprimary/pages/501/attachments/original/1734730674/STAR_Voting_Technical_Specifications_V1.3.pdf) favors the tied candidate preferred to each other tied candidate when possible. A tied runoff goes to the higher total score. Remaining ties go to chance unless another procedure was adopted in advance. The text leaves room to explain how to fill a second place after selecting the first. Reapplying the comparison is one explicit reading.

The [September 2025 version of the Equal Vote protocol](https://web.archive.org/web/20250912011025/https://www.starvoting.org/ties) describes elimination by losses. The [BetterVoting help page](https://docs.bettervoting.com/help/ties.html#star-voting) describes its own procedure. The project [confirmed the multiway shortcut was intentional](https://github.com/Equal-Vote/bettervoting/issues/1379#issuecomment-4939942554). These sources answer different questions. An election organizer should identify the document, version and any additional rules adopted for the election.

## Four ballots, three winners

Try the following with candidates A, B and C. All three receive 10 stars. Before you look at the result, count both the opponents each loses to and the ballots preferring each to each opponent.

| Ballot | A | B | C |
|---|---:|---:|---:|
| 1 | 0 | 1 | 1 |
| 2 | 0 | 1 | 2 |
| 3 | 5 | 3 | 4 |
| 4 | 5 | 5 | 3 |
| **Stars** | **10** | **10** | **10** |
| **Fives** | **2** | **1** | **0** |

| Pair | Prefer first | Prefer second | Equal | Outcome |
|---|---:|---:|---:|---|
| A against B | 1 | 2 | 1 | B wins |
| A against C | 2 | 2 | 0 | Draw |
| B against C | 1 | 2 | 1 | C wins |

**BetterVoting elects B.** The two highest counts of fives belong to A and B. Ballots 1 and 2 prefer B, ballot 3 prefers A and ballot 4 scores both equally. B wins 2–1 with one equal ballot.

**LH elects A.** A has 1 + 2 = 3 preferences. B has 2 + 1 = 3. C has 2 + 2 = 4. C qualifies. A takes the other place on fives, 2–1 over B. A and C split the runoff 2–2 and tie on stars, 10–10. A has two fives to C’s zero.

**The Library elects C.** A and B lose once each. C has no losses. Dropping A and B together would leave only one finalist, so C is safe and A and B compete for the remaining place. B beats A. C then beats B 2–1 with one equal ballot.

Try any of the six possible priority orders. Each program keeps its own winner. This is an easy way to tell whether a disagreement needs an investigation of the draw. Here the draw can be ruled out altogether.

## Eric Gorr’s calculator

The [calculator](https://condorcet.ericgorr.net/) lets readers change the STAR tie rule and the method for resolving ties separately. That makes it useful for isolating a difference. The following observations concern the interface tested on 28 December 2026. A later release can change the answers.

Choose a single method, STAR. Enter all scores explicitly, including zeroes, and keep unranked candidates last. Paste this block into the ballot field.

```
candidates: Chocolate, Vanilla, Mint
Chocolate:0, Vanilla:2, Mint:1
Chocolate:1, Vanilla:2, Mint:5
Chocolate:5, Vanilla:2, Mint:0
```

| STAR tie rule | Further tie setting | Finalists | Winner |
|---|---|---|---|
| STAR spec v1.3 | Report ties (break none) | Vanilla and Mint | Vanilla |
| BetterVoting five-star | Report ties (break none) | Chocolate and Mint | Mint |
| BetterVoting five-star | Fixed order Mint, Chocolate, Vanilla | Mint and Vanilla | Vanilla |
| BetterVoting source replay | Same order as the preceding row | Mint and Chocolate | Mint |

The third row is the surprise. The calculator first selects Mint by priority and then compares Vanilla with Chocolate head to head. Vanilla wins that comparison. In BV, only the two candidates with a five remain eligible. **Changing the order cannot give Vanilla a place in BV.** The calculator returned Vanilla under all six fixed orders in this example. That makes the contrast with its own report mode worth checking.

### Does a four count as a five?

Use two ballots, A = 4 and B = 3 on the first, A = 1 and B = 2 on the second. Both totals are 5. Each wins one vote. Neither has a five. Give B first priority. The three pinned implementations elect B. The calculator’s BetterVoting option elects A, crediting A with one top mark. Its [readme](https://condorcet.ericgorr.net/readme.html#star) describes the highest score observed. With a 0–5 ballot that can differ from the highest score allowed.

Change the first ballot to 5 and 4. Now A has an actual five. Both totals rise to 6, the runoff stays 1–1, and all three implementations and the calculator’s BetterVoting option choose A. The calculator’s spec option still gives B priority after the tied score. This paired test isolates the definition of a five.

The four-ballot example reveals a separate difference even when voters used fives. The calculator’s BetterVoting option takes A on fives, then C over B head to head. A wins the tied runoff on fives. BV takes A and B together, and B wins. Matching BV would require both a fixed five-star threshold and consistent handling of the remaining finalist places.

### Scope of the comparison

The browser checks covered 17 designed inputs. Each rule received 17 report-mode requests and 104 fixed-order requests, one for every ordering of each input’s candidates. That gives 242 observed runs. The following entries count different winners and different unordered finalist pairs separately. The two categories can overlap.

| Calculator setting | Compared with BV | Compared with LH | Compared with Library |
|---|---:|---:|---:|
| STAR spec v1.3 | 18 winners, 41 pairs | 11 winners, 34 pairs | 22 winners, 30 pairs |
| BetterVoting five-star | 22 winners, 21 pairs | 10 winners, 12 pairs | 28 winners, 42 pairs |

Each cell has a denominator of 104. A four-candidate example contributes 24 orders, while a two-candidate example contributes two. A different rule can legitimately produce a different result. These counts describe this test collection only. The calculator’s seeded voter hierarchy was outside the comparison.

## How small can the examples be?

Call a winner **independent of priority** if the same program elects that candidate under every priority order. Two programs can pick the same winner once by chance. They can also disagree once even though both allow exactly the same set of possible winners. Checking every order separates those observations from a difference that no draw can undo.

We restricted the search to complete ballots with integer scores from 0 through 5, three labeled candidates tied on total stars and one seat. A profile is a collection of ballots. We kept repeated ballots and ballots scoring everybody equally. Changing the order of the voters did not create another profile. Exchanging candidate names could.

| Ballots | Distinct profiles | All three winners independent of priority | Of those, at least two winners differ | Three distinct winners independent of priority |
|---|---:|---:|---:|---:|
| 1 | 6 | 0 | 0 | 0 |
| 2 | 336 | 90 | 0 | 0 |
| 3 | 16,524 | 4,866 | 198 | 0 |

For each ballot count, generate each possible column of scores for one candidate. Group columns by their sum. Take every ordered triple of columns in the same group. Read across to recover the ballots, sort the rows and keep each resulting collection once. An independent enumeration starting from the 216 possible ballot rows and allowing repetitions recovered exactly the same profiles.

Each of the 16,866 profiles ran with six common priority orders in each of the three pinned implementations. All 303,588 winners agreed with a separate calculation of the corresponding rule. Across the 198 priority-independent splits, BV differed from both other programs and LH agreed with the Library. Where priority *could* matter, LH and the Library had different sets of possible winners on 1,110 three-ballot profiles.

**Minimum in this domain.** No smaller profile than BV2382 yielded two distinct winners independent of priority. No profile with up to three ballots yielded three such winners. The four-ballot example above supplies the missing upper bound. [An ice cream version, BV2389](ice_cream_ties.md#four-ballots-three-winners), can be replayed on BetterVoting. This establishes a minimum of four for three different certain winners within this domain. It says nothing about minima with more candidates, different score scales or ties for just one place. No exhaustive count of all four-ballot profiles is needed for that bound.

## A compact test suite

Four elections are necessary and sufficient to show all four ways a single runoff can end in BV, LH and the Library. Each runoff ends at exactly one first unequal test. T1 through T4 exhibit all four. Add T5 through T7 to investigate finalist selection. Repeat two of those elections for two seats. This gives **seven ballot sets and nine counts**. Seven is a teaching choice. Other coverage goals can require additional tests.

For A, B, C, the row 454 gives A four stars, B five and C four. Preserve zeroes. T1 uses Robot, Blacksmith, Angel in that order. T6 uses Chocolate, Vanilla, Mint. In these controlled examples, read the candidate columns from right to left for the fallback order. That testing convention differs from BV2382’s saved order but leaves its winner unchanged.

| Test | Ballots | What the auditor should see |
|---|---|---|
| T1 · Two tied for second | 010 150 503 134 522 224 | Robot has 14 stars. Angel beats Blacksmith at 13 stars each, 3–2 with one equal. Robot then beats Angel by the same counts. |
| T2 · Fives, then stars | 454 312 | B and C tie on 6 stars and split 1–1. B has the only five. A and B split 1–1. A wins 7–6 on stars. |
| T3 · Runoff fives | 54 12 | A and B split 1–1 with 6 stars each. A wins on fives, 1–0. |
| T4 · No fives | 43 12 | The runoff, stars and fives tie. B wins by priority. Switch the order and A wins. |
| T5 · Cycle | 530 053 305 | All have 8 stars, one loss and one five. A beats B, B beats C, C beats A. C and B advance by priority. B wins 2–1. |
| T6 · BV2382 | 021 125 520 | BV elects Mint. LH and the Library elect Vanilla. No order changes the winner in any one of those programs. |
| T7 · Three winners | 011 012 534 553 | BV elects B, LH elects A and the Library elects C. Check both the pair chosen and the decision that follows. |
| T8 · Two seats | Repeat T5 | All elect B then C. A draw affects seat one. The last seat needs no draw. |
| T9 · Two seats | Repeat T7 | BV elects B then A, LH elects A then C and the Library elects C then B. Even the membership of the winning group differs. |

[Bloc STAR](../../../02_STAR_Bloc/01_Learn/bloc_tiebreaks.md) repeats the count after removing the winner. It keeps the ballots at full weight. T8 and T9 use a common priority order throughout, including the second seat. Proportional STAR changes how much weight remains and needs a different test plan.

## What to record

A useful short explanation for the BV2382 results screen would read as follows.

> All three flavors earned 6 stars. Two could advance. Mint and Chocolate each received one 5, and Vanilla received none. Mint and Chocolate advanced. Two voters preferred Mint and one preferred Chocolate. Mint won 2–1. The draw only set the order of the finalists.

For verification, retain more information than fits on that screen.

1. **Before voting**, identify the counting program and version, the score scale, how blanks and invalid ballots are handled, the number of seats and the complete tie procedure. Say what happens when three candidates compete for two places.
2. **At each cutoff**, save the eligible group, places remaining, stars, pairwise counts including equal support, fives and the candidates advanced. Identify the comparison actually used.
3. **At each runoff**, give the finalists, votes on both sides, equal support and the deciding step. Reconcile those counts to the ballots included in the tally. Explain exclusions separately.
4. **For any priority order**, preserve the sequence, its source and which candidates still qualified. Identify whether changing it could alter a finalist, the winner or only the display order. Keep a separate record for every seat.
5. **For a retest**, keep the previous result. Add the date, case ID, version, input reference, settings, expected and observed finalists and winner, and a link to the evidence. A new software version, a changed rule or a discrepancy justifies a fresh entry. Reading an old result is a review.

### Can a random step be reproduced?

Yes. BetterVoting’s [shuffle implementation](https://github.com/Equal-Vote/bettervoting/blob/4b2d42732587b2c37ae1c08e1ad5a279fb4eead2/packages/backend/src/Tabulators/shuffleCandidatesForRandomTiebreak.ts#L31-L43) derives a seed from the raw ballot count and the race identifier. It uses that seed to shuffle the original candidate list. Keep that list in its original order, the identifier for the race, the raw count and the code version. The count shown on screen can exclude ballots seen by the shuffle. A different race with the same scores can have a different order.

The [export guide](tie_breaking_JSON.md) explains how to read the sequence from `perm` or sort candidates by increasing `tieBreakOrder`. Position 0 comes first. Among candidates still tied, the **first eligible name** has priority. Replaying BV2382 with its race identifier and three raw ballots reproduced Mint, Chocolate, Vanilla in that order.

[LH’s default](https://github.com/larryhastings/starvote/blob/c277469ec218ff06041394c33a341f059f6c6728/starvote/__init__.py#L648-L781) uses sorted ballot data and a counter to produce a repeatable ordering. The [Library’s wrapper](https://github.com/masiarek/star-voting-library/blob/7216f9f403b5e425504ef7ad3a73f34edd11fc5d/STARVote_LH_tabulation_engine/starvote_larry_hastings.py#L118-L164) can use an explicit `lot_numbers` list and otherwise falls back to candidate column order. A column fallback is convenient for tests. It provides no evidence that an organizer drew or approved that order.

The controlled tests overrode those defaults to give each implementation the same order. An order can be reproducible without having been announced in advance. Replaying it alone also cannot repair a disagreement about who reached the draw.

## All test cases

The table lists all 25 named scenarios used for software comparison. The 17 single-seat calculator examples include the seven teaching cases. Four additional examples reproduce ten-ballot teaching worksheets. Four use Bloc STAR. The exhaustive search above is a separate population.

Each digit represents one candidate’s score in the listed column order. Each group is one ballot. Keep leading zeroes. The three implementation columns use reverse column priority. In the calculator column the two answers use **spec then BetterVoting**, both with that same fixed order. A dash means the calculator was outside that test. A comma between winners indicates successive seats.

| Case | Columns | Ballots | BV | LH | Library | Calculator spec / BV |
|---|---|---|---|---|---|---|
| T1 · pair | Robot, Blacksmith, Angel | 010 150 503 134 522 224 | Robot | Robot | Robot | Robot / Robot |
| T2 · paired5 | A, B, C | 454 312 | A | A | A | A / A |
| T3 · five | A, B | 54 12 | A | A | A | B / A |
| T4 · four | A, B | 43 12 | B | B | B | B / A |
| T5 · cycle | A, B, C | 530 053 305 | B | B | B | C / C |
| T6 · BV2382 | Chocolate, Vanilla, Mint | 021 125 520 | Mint | Vanilla | Vanilla | Vanilla / Vanilla |
| T7 · threeWinners | A, B, C | 011 012 534 553 | B | A | C | C / A |
| T8 · Bloc3 | A, B, C | 530 053 305 | B, C | B, C | B, C | — |
| T9 · Bloc4 | A, B, C | 011 012 534 553 | B, A | A, C | C, B | — |
| third | A, B, C | 435 230 | B | B | B | B / B |
| cutoff | A, B, C | 443 412 | A | A | A | A / A |
| symmetric | A, B | 50 05 | B | B | B | B / B |
| cutoff5 | A, B, C | 554 412 | A | A | A | A / A |
| score | A, B | 05 32 | B | B | B | B / B |
| leaders | A, B, C | 431 432 021 | A | A | A | A / A |
| equal | A, B, C | 330 440 | B | B | B | B / B |
| group | Ada, Ben, Cara, Doug | 0005 0005 5421 2540 4250 | Cara | Cara | Ben | Cara / Cara |
| shift | A, B, C | 434 230 | B | B | B | B / A |
| circle | A, B, C | 430 043 304 | B | B | B | C / C |
| Example 1 | Allison, Bill, Carmen, Doug | 5214 5210 5210 5210 5340 5140 5140 4051 3450 3555 | Allison | Allison | Allison | — |
| Example 2 | Allison, Bill, Carmen, Doug | 5433 4511 4512 3510 5430 5041 5040 4051 3450 3554 | Allison | Allison | Allison | — |
| Example 4 | Allison, Bill, Carmen, Doug | 5414 5414 2412 4321 0544 3242 3153 3153 1322 4355 | Carmen | Carmen | Carmen | — |
| Copy of Example 4 | Allison, Bill, Carmen, Doug | 3242 3242 3242 3242 3242 3242 3202 3203 3200 0530 | Carmen | Carmen | Carmen | — |
| Bloc1 | A, B, C | 502 052 | B, A | B, A | B, A | — |
| Bloc2 | A, B, C | 550 505 | A, C | A, C | A, C | — |

The 25 scenarios contributed 672 program runs across the three pinned implementations and all orders. The harness checked their winners and BV’s runners-up. For LH and the Library, finalist pairs shown here were reconstructed by the independent calculation. That distinction matters when both programs elect the expected winner but the other finalist is in doubt.

For a larger regression suite keep the no-tie controls, the case where both leaders fit, the all-equal runoff, the case with a five on an excluded candidate, and the four-way tie as separate checks. Also test blank marks, rejected ballots, a missing priority order and older exports separately. The complete-score search does not test input validation.

### Earlier cases and issue history

The [Library case map](../../../07_Concepts/topics/ties/why_contrived_tie_cases.md) links demonstrations by the decision they isolate. The [tie-break ladder cases](../../03_Criteria/tie_break_ladder/README.md) and the [cases with no fives](../../03_Criteria/tie_break_dead_rung/README.md) include runnable ballots. The [BetterVoting comparison page](../../../method_comparisons/BV_Library/README.md) and [reporting audit](https://masiarek.github.io/bettervoting-qa/analysis/tiebreak-audit-report.html) complement them.

[BetterVoting’s STAR tests](https://github.com/Equal-Vote/bettervoting/blob/4b2d42732587b2c37ae1c08e1ad5a279fb4eead2/packages/backend/src/Tabulators/Star.test.ts) provide 19 single-seat examples and a two-seat example. The [shuffle tests](https://github.com/Equal-Vote/bettervoting/blob/4b2d42732587b2c37ae1c08e1ad5a279fb4eead2/packages/backend/src/Tabulators/shuffleCandidatesForRandomTiebreak.test.ts) bring the local run to 24 passing tests. These test what BV intends to compute. Cross-program agreement is a separate question.

| What to investigate | BetterVoting records at the review date |
|---|---|
| Why skip comparisons with three tied? | [#1379](https://github.com/Equal-Vote/bettervoting/issues/1379) closed as not planned. The rule was intentional. |
| Can we repeat the order? | [#1417](https://github.com/Equal-Vote/bettervoting/issues/1417) closed. The order can be reproduced. [#1063](https://github.com/Equal-Vote/bettervoting/issues/1063) proposes a different way to establish priority. |
| Which step decided the outcome? | [#1432](https://github.com/Equal-Vote/bettervoting/issues/1432) requests clearer result and export explanations. [#1837](https://github.com/Equal-Vote/bettervoting/issues/1837) concerns the tooltip, with [PR #1838](https://github.com/Equal-Vote/bettervoting/pull/1838) open. |
| Do the display and runoff show the same pair? | [#1484](https://github.com/Equal-Vote/bettervoting/issues/1484) was open. Related [#1776](https://github.com/Equal-Vote/bettervoting/issues/1776) was closed. Compare the actual candidates in both displays when retesting. |
| Do earlier seats disappear from the summary? | [#1582](https://github.com/Equal-Vote/bettervoting/issues/1582) concerns the last seat overwriting earlier information. In T8 the two round flags were `random` and `none`, while the race flag was `none`. See also [#348](https://github.com/Equal-Vote/bettervoting/issues/348) and [#1065](https://github.com/Equal-Vote/bettervoting/issues/1065). |

The historical [five-star fix #829](https://github.com/Equal-Vote/bettervoting/pull/829) concerns which candidates may advance. The observed maximum versus literal five is a separate issue. A keyword review found no exact BV issue establishing that a four should count as a five.

## Further reading and limits

Wolk, Quinn and Ogren’s [STAR Voting, equality of voice, and voter satisfaction](https://link.springer.com/article/10.1007/s10602-022-09389-3) gives context for the method. Smith’s [The case for score voting](https://link.springer.com/article/10.1007/s10602-023-09403-2) provides a useful comparison with a scoring rule without STAR’s automatic runoff.

For graded ballots, Balinski and Laraki’s [Majority Judgment](https://academic.oup.com/mit-press-scholarship-online/book/29425) and Fabre’s [comparison of ways to break tied median grades](https://link.springer.com/article/10.1007/s00355-020-01269-9) show how different choices of a second statistic can matter. Those rules start from medians, while STAR adds stars.

Freeman, Brill and Conitzer discuss [general tiebreaking schemes](https://www.rupertfreeman.com/tiebreak.pdf). Xia’s [How Likely Are Large Elections Tied?](https://arxiv.org/abs/2011.03791) explains why a frequency claim requires a model of ballots. The small examples here supply no such model.

This is a software comparison and a bounded computational result. It has not undergone peer review. The open research question is how often these implementation differences would matter for a specified population and ballot model. The practical question is easier. Can an independent reader follow the published rule from the ballots to the actual finalists, seat by seat?
