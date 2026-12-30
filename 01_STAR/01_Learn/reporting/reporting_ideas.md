# 120 reporting ideas for STAR and Bloc STAR

What should a voter see first? Which questions deserve a separate report? These are **discussion options**. Each row describes one question and a way to answer it. Links take you to a working example or a related lesson. The list includes both existing ideas and possible additions.

**Start with a report.** [Five audiences, two elections](report_targets.md) · [Districts, voting rooms and modes](report_breakdowns.html#bloc-2-district) · [Seven report styles](report_styles.html) · [All reporting links](reporting_links.md)

**Three starting points** are the reason for the win next to the winner (A2), a seat table for Bloc STAR (I1) and a visible total check for every grouping (O5). They answer three different questions. Why did this person win? How did the committee form? Did every ballot make it into the count?

| Explore | Questions |
|---|---|
| [Results at a glance](#results-at-a-glance) | A–D · Headlines, ballots, stars and the runoff |
| [Closer comparisons](#closer-comparisons) | E–H · Candidates, pairs, ties and experiments |
| [Bloc STAR](#bloc-star) | I–L · Seats, voters, the committee and alternatives |
| [Districts, rooms and modes](#districts-rooms-and-modes) | M–P · Geography, channels, reconciliation and publication |
| [Evidence and access](#evidence-and-access) | Q–T · Verification, exports, accessibility and teaching |

**For discussion on [issue 75](https://github.com/masiarek/star-voting-library/issues/75)**, pick one ID, name the audience and tell us what they should be able to explain after seeing it. Suggest a placement such as first screen, details, restricted review or download.

## What BetterVoting already does well

I would keep the two rounds side by side. In the [ice cream example](https://bettervoting.com/77qq74/results), Chocolate has 18 stars and Vanilla has 15. The runoff gives Vanilla a 3–2 win. Seeing both rounds together makes the reversal easy to explain. Race Details also gives both percentage bases. The [Library’s illustrated guide](reporting_BV/README.md) shows why they matter.

Three places to go further came up when checking the public pages on 30 December 2026.

| Question | Observation | Proposed improvement |
|---|---|---|
| Did anyone submit a ballot? | [BV2393](https://bettervoting.com/2qtyh3/results) said “No votes have been cast”. The [two downloads](reporting_diff_BV_LH.md#six-ballots-and-no-votes-for-either-finalist) show six submissions, all classified as abstentions. The Library counts six Equal Support ballots. | Show submitted, included, excluded by reason, Equal Support and votes for each finalist. Name the rule for a row of zeros. |
| How did the whole committee win? | The [four-seat example](https://bettervoting.com/8h3yrx/results) lists the winners and uses numbered pages for the individual counts. | Put a one-row-per-seat table above the individual charts. Follow [Ava’s four close losses](../../../02_STAR_Bloc/02_Examples/bv1835_8h3yrx_score_leader_no_seat.md) across it. |
| Can we report by district, room and mode? | The [voter group guide](https://docs.bettervoting.com/help/voter_groups.html) describes a beta feature controlling which races a group sees. The [export guide](https://docs.bettervoting.com/help/exporting_your_data.html) describes a `voter_group` column in CSV and voter groups in JSON. | Keep eligibility, geography, room and voting mode separate. A group name alone cannot establish all four. I could not verify independent filters for all three breakdowns on the public results pages I checked. |

The export guide also describes scores, blank marks, rounds and the recorded order for ties. Those are useful for checking a count. This proposal uses only the Library’s synthetic examples. It makes no change to BetterVoting.

## Results at a glance

### A · The first screen

[Compare a short announcement with the longer voter report](report_targets.md#star-summary).

| ID | Reader’s question | Report idea |
|---|---|---|
| A1 | Is voting over? | Put practice, preliminary, final or corrected status beside the contest title, with an as-of time and zone when applicable. |
| A2 | Why did this candidate win? | Finish the headline with the deciding fact, such as a 3–2 runoff or a draw after a 0–0 tie. |
| A3 | Who came closest? | Name the other finalist and show both counts with the vote gap. |
| A4 | Did the leader change? | Connect the top two star totals to the final vote totals. Label the units on both sides. |
| A5 | How far along is the count? | Report received and outstanding batches. Keep estimated ballots separate from submitted ballots. |
| A6 | Where can I check the claim? | Put a permanent link to the exact race, seat and version beside every shareable headline. |

### B · Ballot accounting

[Equal Support and abstentions](reporting_diff_BV_LH.md) · [Practice file checks](samples/README.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| B1 | How many ballots reached this race? | Reconcile submissions, ineligible races, excluded records and included ballots. |
| B2 | Was this race skipped? | Separate an entirely blank race from a partly scored ballot and a race the voter never saw. |
| B3 | Was a zero actually marked? | Show explicit zeros next to blanks before explaining which marks add zero stars. |
| B4 | Did anyone score everyone alike? | Count constant-score rows by value from 0 to 5 and show their treatment. |
| B5 | Were any marks set aside? | Give counts and reason codes for invalid marks, contested interpretations and resolutions. |
| B6 | What happened to replacements? | Reconcile originals, superseded records and final counted ballots without revealing identities. |

### C · What the stars show

[Score distributions](reporting_LH/score_distribution.md) · [Averages](score_averages.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| C1 | How many stars did each choice get? | Sorted totals with the two advancing choices labeled in text. |
| C2 | Was second place close? | Show second minus third in stars and flag a tied cutoff. |
| C3 | Where did the stars come from? | One row per candidate with counts at 5, 4, 3, 2, 1, 0 and blank. |
| C4 | Which average am I seeing? | Compare stars per counted ballot with stars per explicit rating. Print both divisors. |
| C5 | Did identical means hide different patterns? | Put two score distributions on one scale to contrast a cluster of 3s with a split between high and low ratings. |
| C6 | How often did voters use the scale? | Histogram of each ballot’s highest minus lowest score with a stated blank policy. |

### D · The automatic runoff

[Two percentage bases](../the_count/runoff_percentages.md) · [A close second seat](report_targets.md#bloc-standard)

| ID | Reader’s question | Report idea |
|---|---|---|
| D1 | What did the ballots say about the finalists? | A three-part count with one column for each finalist and one for Equal Support. |
| D2 | How can 19.4% also be 54.5%? | Print 6/31 beside 6/11, with the missing 20 explained. |
| D3 | Did anyone distinguish the pair? | A specific zero-preference state with no percentage of zero and the actual tiebreak. |
| D4 | Was Equal Support mostly high or low? | Split equal scores into 5–5 through 0–0, keeping blank combinations visible where recorded. |
| D5 | Did a one-star gap matter as much as five? | Break the votes for each finalist down by score difference while counting each preference once. |
| D6 | How many votes were needed? | Show the count needed for a strict majority of ballots with a preference and the actual tally. Explain any tie separately. |

## Closer comparisons

### E · One candidate at a time

[How a high scorer can miss every seat](../../../02_STAR_Bloc/01_Learn/score_leader_no_seat.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| E1 | How far did my choice get? | Trace the choice from the ballot to its total, cutoff, runoff or first point of exclusion. |
| E2 | Was it often a favorite? | Separate sole top scores from shared top scores and all-equal ballots. |
| E3 | Who gave it no stars? | Compare frequencies of zero and missing marks across candidates, using aggregate counts only. |
| E4 | Who else scored well on the same ballots? | Show average scores for other choices among ballots giving this choice five. Label the subset size. |
| E5 | Which rival was hardest to beat? | List the candidate’s closest win, closest loss and largest head-to-head deficit. |
| E6 | Did one score level drive the lead? | Decompose the star gap into contributions from each rating level. |

### F · Every pair

[Reading the preference matrix](reporting_LH/matrix.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| F1 | How does each pair compare? | Full matrix of row preference, Equal Support and column preference. Mark the actual runoff. |
| F2 | How many comparisons are distinct? | Show one row per unordered pair. Six choices generate 15 rows. |
| F3 | Which pairs were closest? | Sort by absolute vote gap with the number of ballots expressing a preference alongside. |
| F4 | Did anyone beat every rival? | A strict head-to-head winner check. Show any ties that prevent a strict win. |
| F5 | Did the preferences cycle? | Draw three labeled arrows for a cycle and put the same counts in an accessible table. |
| F6 | Which comparisons played a role? | Highlight cells consulted by the counting rule. Dim comparisons shown only for context. |

### G · Ties and the draw

[STAR tiebreaks](../Tie_Breaking_STAR/tie_breaking.md) · [Six tied flavors](report_targets.md#star-audit)

| ID | Reader’s question | Report idea |
|---|---|---|
| G1 | What was tied? | Label a tie for a finalist place separately from a tie for the win. |
| G2 | How many places were available? | Show the tied set, open places and any choice already guaranteed a place. |
| G3 | Which check settled it? | One row per check with inputs, survivors and the first decisive difference. |
| G4 | Why didn’t the five-star count help? | Print actual fives for each tied choice. Distinguish identical positive counts from everyone having zero. |
| G5 | Was the draw used twice? | Show the saved priority order once, with arrows to each decision that used it. |
| G6 | Could someone reproduce the draw? | Separate evidence of how the order was created from replay of an already recorded order. Mark missing evidence. |

### H · Experiments with practice ballots

[Try the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html) · [Method comparisons](../../../method_comparisons/README.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| H1 | What changed when I edited a score? | Show old and new stars, finalists, runoff and winner for one edit. |
| H2 | What if one more friend voted? | Supply one labeled ballot with a prediction and reveal which step changed. |
| H3 | Did equal scores protect the order? | Add a constant-score ballot and compare totals, margins and Equal Support. |
| H4 | What if the draw were different? | Swap the first two names in a copy. Highlight which outcomes change with identical ballots. |
| H5 | What if we chose by stars alone? | Compare a score-only outcome and STAR side by side on the same inputs. |
| H6 | What if a choice withdrew? | Recount the reduced field. Label the hypothetical candidate set and the assumption that remaining scores stay fixed. |

## Bloc STAR

[Bloc STAR](../../../02_STAR_Bloc/README.md) fills one seat at a time. Every ballot keeps its full weight. Only the winner leaves the field. A seat number records when someone was elected. It does not give that person more authority.

### I · All seats on one page

[Three-seat example](report_targets.md#bloc-standard) · [Try the Bloc STAR Lab](../../../02_STAR_Bloc/02_Examples/voting_lab/play.html)

| ID | Reader’s question | Report idea |
|---|---|---|
| I1 | Who won each seat? | One row per seat with both finalists, votes, Equal Support and winner. |
| I2 | Who was still eligible? | Show a grid of candidates by seat with elected, finalist, remaining and already elected states. |
| I3 | What stayed the same? | Keep the original stars beside each remaining choice and cross out only the winner. |
| I4 | How did the next finalist get in? | Mark the new choice entering the next top two after the previous winner leaves. |
| I5 | Who was elected last? | A final-seat close-up with the runner-up, the margin and any tiebreak. |
| I6 | Could anyone miss out? | Show eligible choices versus open seats, flagging a contest that can elect everyone. |

### J · Following the same ballots

[Twenty ballots that count differently in each seat](report_targets.md#bloc-detailed)

| ID | Reader’s question | Report idea |
|---|---|---|
| J1 | Does my ballot still count? | Follow a practice ballot across all seats with the two relevant scores highlighted each time. |
| J2 | Did Equal Support carry over? | Between adjacent seats, count ballots moving into or out of Equal Support as the pair changes. |
| J3 | How many seats had a preference on each ballot? | Show a histogram from zero through the number of seats. |
| J4 | Did support for successive winners overlap? | Count ballots favoring both winners in their respective runoffs. Show distinct ballots alongside seat totals. |
| J5 | Did a smaller group decide a later seat? | Compare the number with a preference across seats against one fixed ballot count. |
| J6 | Did the count change the ballot weights? | Show each pattern’s original count and effective weight per seat. Flag any discrepancy in Bloc STAR. |

### K · Looking at the committee

[Majority sweep](../../../02_STAR_Bloc/01_Learn/majority_sweep.md) · [When the star leader wins nothing](../../../02_STAR_Bloc/02_Examples/bv1835_8h3yrx_score_leader_no_seat.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| K1 | Did one majority win every runoff? | Count ballots that favored every winner over that winner’s opponent. Distinguish that shared group from separate majorities. |
| K2 | Who kept reaching the runoff? | Show appearances, opponents, losses and eventual seats for each candidate. |
| K3 | Did most ballots have a high-scoring winner? | Histogram of the highest score each ballot gave any elected choice. |
| K4 | Were several winners highly rated together? | For each pair of winners count ballots giving both at least four stars. Display the chosen threshold. |
| K5 | Did some top favorites all miss out? | Count ballots with an expressed favorite where none of the joint favorites won. Separate all-equal rows. |
| K6 | How much did the committee overlap with the top scores? | Compare the elected set against the top N by stars. Report ties at N before comparing. |

These are descriptive comparisons. A low score or a lost runoff alone cannot establish whether someone feels represented.

### L · Alternative seat paths

[The same ballots with draw A](../../../02_STAR_Bloc/02_Examples/cases/cases_pages/bloc_lot_path_dependence_a_c3_b5.md) · [Draw B](../../../02_STAR_Bloc/02_Examples/cases/cases_pages/bloc_lot_path_dependence_b_c3_b5.md) · [Seat order](../../../02_STAR_Bloc/03_Criteria/seat_order/README.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| L1 | Which seat first needed a tiebreak? | Put a mark on that seat and list the deciding check and tied candidates. |
| L2 | Can the first draw change a later winner? | Branch the example at the first draw and show the next pair and final committee down both paths. |
| L3 | Did only the order change? | Compare membership and election sequence separately when reviewing two outputs. |
| L4 | What if there were one fewer seat? | Compare the actual committee to the shorter count and identify the cutoff. |
| L5 | Does a withdrawal change more than one seat? | Overlay two seating sequences and locate the first different pair. |
| L6 | Would a proportional method give the same committee? | Compare the same practice ballots under [Bloc STAR and proportional STAR](../../05_Practice/ex12_bloc_vs_proportional.md), stating each rule and the number of seats. |

## Districts, rooms and modes

**Which contest are we describing?** In one shared race the two finalists for a seat come from the whole field. Use that pair for every group. Separate district contests each have their own eligible ballots, field and winners. Combining their winners does not determine a citywide result.

### M · Districts and precincts

[District example](report_breakdowns.html#bloc-1-district) · [Adding precinct totals](../properties_and_limits/STAR_summability.md) · [Why local winners can mislead](../../../07_Concepts/voting_paradoxes/multiple_districts.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| M1 | How did each district contribute? | District rows with stars for every remaining choice, then votes for the common finalists. |
| M2 | Would the district alone have chosen a different pair? | Compare local score order with the contest-wide pair. Label the local exercise hypothetical. |
| M3 | Where did the runoff margin come from? | Plot each district’s signed vote gap. The sum should equal the overall gap. |
| M4 | Which precincts are still missing? | List expected, received, outstanding and accepted batches per precinct, with a timestamp. |
| M5 | Do voters in different districts see the same races? | A district-by-race eligibility table separating an unavailable race from a skipped race. |
| M6 | Can I compare a small district to a large one? | Offer totals, stars per ballot and shares with denominators. Keep the number of ballots beside each region. |

### N · Voting rooms and locations

[Voting room example](report_breakdowns.html#bloc-2-room)

| ID | Reader’s question | Report idea |
|---|---|---|
| N1 | Which rooms contributed ballots? | One row per physical room with a separate entry for ballots cast without a room. |
| N2 | Can several rooms roll up to one site? | Site subtotals with expandable room rows and a check against the site return. |
| N3 | Are a voter’s district and voting site the same? | A district-by-site table for shared voting centers. Show only approved aggregate cells. |
| N4 | Did two rooms have the same name? | Show stable site and room codes beside labels, including any location change. |
| N5 | Did each room report once? | A submission ledger showing original, corrected and included versions, with no double counting. |
| N6 | Was a ballot cast or merely processed here? | Separate polling location, return location and counting facility. Allow unknown and not applicable. |

### O · Voting modes and combined views

[Mode example](report_breakdowns.html#bloc-2-mode) · [District × room × mode](report_breakdowns.html#bloc-2-all)

| ID | Reader’s question | Report idea |
|---|---|---|
| O1 | How did people participate? | Compare early in person, election day in person and mail in the example. Use actual recorded categories in any application. |
| O2 | What does “mode” mean? | Record channel, time period, paper or electronic marking and tabulation method as separate fields when available. |
| O3 | Did the preference rate vary by mode? | Report Equal Support and ballots with a preference for each channel with its own denominator. |
| O4 | What if the mode is missing? | Keep unknown mode visible and include it in the total. Never infer it from an address. |
| O5 | Do the views reconcile? | Compare ballots, stars, the two vote counts and Equal Support against the same contest total under every grouping. |
| O6 | What filters produced this number? | Print the active seat, grouping, filters and the remaining denominator on screen and in exports. |

### P · Publication and privacy

The interactive examples use invented groups. A real election needs a separate decision about which breakdowns can be released together.

| ID | Reader’s question | Report idea |
|---|---|---|
| P1 | Is a blank cell really zero? | Give distinct labels for zero, unavailable, pending, not applicable and withheld. |
| P2 | Could a published row identify someone? | Preview small groups for authorized review before release. Document the disclosure policy used. |
| P3 | Could a hidden value be inferred? | Review totals, overlapping views, exports and prior releases together before publishing a breakdown. |
| P4 | How much detail is necessary? | Offer coarser regions or broader mode groups where finer detail cannot be shared safely. |
| P5 | Who should see each field? | Compare a public summary with an authorized review view and state which fields are restricted and why. |
| P6 | Could a live update isolate the last few ballots? | Review the release schedule and batch sizes. Keep individual casting times out of public reports. |

## Evidence and access

### Q · Independent checks

[Audit the six-way tie](report_targets.md#star-audit) · [Check all three seats](report_targets.md#bloc-audit)

| ID | Reader’s question | Report idea |
|---|---|---|
| Q1 | Did the inputs match the contest? | Show the method, seats, choice IDs, permitted scores and ballot interpretation rules before calculating. |
| Q2 | Did the stars add up? | Compare rating frequencies times scores against independent sums down the candidate columns. |
| Q3 | Did the runoff account for every included ballot? | Check both vote counts plus Equal Support against the ballot total for each seat. |
| Q4 | Did independent counts agree for the same reason? | Compare inputs, stars, pair counts, finalists, tiebreaks and winners. Stop at the first difference. |
| Q5 | What changed after a correction? | Publish old and new totals with the affected batches, reason and changes to finalists or winners. |
| Q6 | What does the recount actually establish? | Separate agreement on supplied data from evidence about eligibility, completeness, ballot secrecy and custody. Mark open questions. |

### R · Files and software

[Formats and downloads](reporting_formats.md) · [Engine result schema](../../../07_Concepts/tabulation_engines/result_schema.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| R1 | Can another program replay the example? | Package versioned input, method, rules, draw order, engine version and result together. |
| R2 | Can I check it in a spreadsheet? | Give one tidy CSV row per group and seat, with units in the headings and no repeated grand total. |
| R3 | What does each field mean? | A data dictionary showing types, units, missing-value treatment and a worked sample row. |
| R4 | How do I know I used the same input? | Compare source filenames and fingerprints. Explain the need for a trusted reference copy. |
| R5 | What information was lost on conversion? | List which fields, blanks, ties and assumptions survived a round trip through a second format. |
| R6 | Can I reproduce a past release? | Archive an immutable version with its generated reports, known limitations and link to any correction. |

### S · Reading, printing and sharing

[Compare report layouts](report_styles.html#case=lunch&style=all)

| ID | Reader’s question | Report idea |
|---|---|---|
| S1 | Can I read it on a phone? | A narrow view with the winner, reason and counts first. Keep the row name visible while scrolling. |
| S2 | Can I follow it without color? | Direct labels, patterns and text equivalents for every chart. Test a grayscale print. |
| S3 | Can I navigate it with a screen reader? | Named tables, meaningful headings, row and column headers and announcements when seats change. |
| S4 | Can I print a meeting handout? | One sheet per contest with sources, version, ballot reconciliation and repeated column headings. |
| S5 | Can I quote the result accurately? | Copy a sentence containing status, pair, counts, Equal Support, any draw and a direct source link. |
| S6 | How do we publish in two languages? | Parallel summaries with identical numbers, stable choice names and a shared glossary for ties. |

### T · Teaching and discussion

[Replay an election](visual_replay.md) · [Another election shown eight ways](reporting_a_star_result.md)

| ID | Reader’s question | Report idea |
|---|---|---|
| T1 | Can I work out the result myself? | A worksheet with a reveal for each round. Keep the expected winner separate. |
| T2 | Why did the star leader lose? | Highlight the exact finalist columns and count the higher score on each practice ballot. |
| T3 | What did one ballot contribute? | Follow the marks into the totals and then into a single runoff comparison for each seat. |
| T4 | Can I find a reporting error? | Give two practice reports with one intentional disagreement and reveal the first mismatched subtotal. |
| T5 | What should I look at next? | End each example with a prediction and a link to the one related case that tests it. |
| T6 | Which view helps a new reader? | Compare two layouts with the same ballots. Ask readers to explain the result, identify the denominator and name what they cannot infer. |

[Discuss a reporting idea](https://github.com/masiarek/star-voting-library/issues/75) · [Back to Reporting](README.md)
