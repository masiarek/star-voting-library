# BetterVoting tests you can replay

Choose a case, open the results, then compare the ballots with the test in BetterVoting’s code. The [STAR Voting guide](../../01_STAR/01_Learn/README.md) explains how voters give each candidate zero to five stars. The two highest totals advance. Each voter who gave the finalists different scores contributes one runoff vote to the finalist they scored higher.

## STAR

[Star.test.ts](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts) contains **20 tests** at [revision 176a970](https://github.com/Equal-Vote/bettervoting/commit/176a970b5a046022421edf63b4719520bc780839). Eight use ballots you can enter in BetterVoting. The [other twelve](#code-only-tests) exercise validation or work with invented totals.

**Try the runner-up example.** In [BV2344](https://bettervoting.com/jpt6hk/results), Angel and Blacksmith tie at 13 stars. Three voters prefer Angel, two prefer Blacksmith and one scores them equally. Angel advances. Robot then beats Angel 3–2, again with one equal score. The results should list Angel second even though Blacksmith received more five-star ratings.

| BetterVoting results | Ballots and count | What to check | Test |
|---|---|---|---|
| [BV2343](https://bettervoting.com/vc7yfy/results) | [Condorcet winner](cases/cases_pages/BV_Library_star_condorcet_winner.md) · 10 ballots | Allison beats each opponent head to head, including Carmen 7–3 in the runoff. | [Line 6](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L6) |
| [BV2344](https://bettervoting.com/jpt6hk/results) | [Runner-up order (#1776)](cases/cases_pages/bv2344_jpt6hk_runner_up_order.md) · 6 ballots | Robot, Angel, Blacksmith appear in that order. | [Line 24](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L24) |
| [BV2345](https://bettervoting.com/xwj99h/results) | [Tie for second](cases/cases_pages/BV_Library_star_runnerup_tie.md) · 10 ballots | Bill advances over Carmen. Allison wins the tied runoff on stars, 41–32. | [Line 42](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L42) |
| [BV2346](https://bettervoting.com/8xjwpf/results) | [Two-candidate runoff](cases/cases_pages/BV_Library_star_runoff.md) · 2 ballots | Bill leads 9–2 in stars and wins both runoff votes. | [Line 66](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L66) |
| [BV2347](https://bettervoting.com/b628x9/results) | [Tied runoff](cases/cases_pages/BV_Library_star_runoff_tie_score_resolves.md) · 2 ballots | The runoff ties 1–1. Bill wins on total stars, 7–3. | [Line 77](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L77) |
| [BV2348](https://bettervoting.com/txq4kp/results) | [Tied votes and stars](cases/cases_pages/BV_Library_star_runoff_score_tie_five_star.md) · 2 ballots | Each finalist has one vote and seven stars. Only Allison received a five-star rating. | [Line 91](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L91) |
| [BV2349](https://bettervoting.com/vtwhd8/results) | [Recorded draw](cases/cases_pages/bv2349_vtwhd8_recorded_draw.md) · 2 ballots | Both have one vote, five stars and one five-star rating. Check for a random tiebreak and one winner. Either candidate can win. | [Line 105](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L105) |
| [BV2266](https://bettervoting.com/k7pfqt/results) | [Two seats in Bloc STAR](../../02_STAR_Bloc/03_Criteria/seat_order/cases/cases_pages/bv2266_k7pfqt_condorcet_winner_seated_second.md) · 7 ballots | Dev wins the first seat 2–1 with four equal scores. After Dev leaves the race, Anika wins 4–2 with one equal score. | [Line 369](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L369) |

**Equal support** means a voter gave both finalists the same score. The ballot still contributes stars in the scoring round. It adds a runoff vote to neither finalist. In the first seat of [BV2266](https://bettervoting.com/k7pfqt/results), the two votes for Dev, one for Bo and four equal scores account for all seven ballots.

## Code-only tests

**[Ballot validation](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L118)** checks 14 inputs. Six count, six are abstentions and two contain out-of-range scores (−1 and 6). Submitting just the valid rows would leave out the behavior under test.

**[Eleven score-round tests](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L160-L166)** start from hand-built totals and head-to-head counts. In every example Allison has three or four five-star ratings and only 10 or 11 total stars. Those ratings alone would supply at least 15 stars. The tests let developers isolate each decision without constructing an election.

| Decision under test | Source in Star.test.ts |
|---|---|
| Score leader wins the runoff | [Line 166](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L166) |
| Second scorer wins the runoff | [Line 183](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L183) |
| Both tied leaders advance | [Line 200](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L200) |
| Head-to-head tiebreak for second place | [Line 217](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L217) |
| Five-star tiebreak for second place | [Line 234](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L234) |
| Three tied leaders with different five-star counts | [Line 251](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L251) |
| Two leaders share the most five-star ratings | [Line 270](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L270) |
| A draw fills the second finalist slot | [Line 289](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L289) |
| Three-way tie for second on stars | [Line 309](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L309) |
| Three-way draw for second place | [Line 328](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L328) |
| Exclude a candidate outside the score tie | [Line 347](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/Star.test.ts#L347) |

## STAR_PR (Allocated Score) — multi-winner

[Proportional STAR](../../03_STAR_PR/01_Learn/STAR_PR/README.md) fills one seat at a time. Ballots that helped elect a winner can have less weight in later rounds. BetterVoting implements this method as [Allocated Score](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/VotingMethodSelecter.ts#L30-L32).

[AllocatedScore.test.ts](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts) contains ten active tests. The basic example and the clear-leader check reuse the same ten ballots.

| Check | Test source | Example |
|---|---|---|
| Two seats and no reported tie | [Basic](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L5) · [Clear leader](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L175) | [Allison and Doug](cases/cases_pages/BV_Library_star_pr_basic_two_seats.md) |
| One ballot keeps part of its weight | [Nine ballots](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L30) | A quota of 4½ leaves half a vote on the fifth supporting ballot. |
| Fewer voters than seats | [Two voters](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L59) | [BetterVoting](https://bettervoting.com/hk27tk/results) · [Three seats](cases/cases_pages/BV_Library_star_pr_voters_fewer_than_seats.md) |
| Several ballots retain weight | [Fractional surplus](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L74) | [BetterVoting](https://bettervoting.com/kk2gxj/results) · [Eight supporters](cases/cases_pages/BV_Library_star_pr_fractional_surplus.md) |
| Weight changes at a lower score | [Lower split](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L101) | The test checks the weighted totals for the next seat. |
| First-round tie | [Shared lead](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L194) | Check which candidates appear in the tie report. |
| No repeat winners | [Zero scores in the last round](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L214) · [No ballots](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L239) | Each seat goes to a different candidate. |
| Ballot validation | [Out-of-range scores](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/AllocatedScore.test.ts#L244) | Six counted, six abstentions and two out of range. |

### Other places to look

- [NoBallots.test.ts](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/NoBallots.test.ts) runs an empty race through each voting method, including STAR and Proportional STAR.
- [BallotProjection.test.ts](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/BallotProjection.test.ts#L224) checks how scores reach the count, including missing scores, write-ins and ballots with multiple races.
- [The tiebreak tests](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/Tabulators/shuffleCandidatesForRandomTiebreak.test.ts) check that the recorded order is repeatable and assigns a unique position to every candidate.
- [Multi-race results](https://github.com/Equal-Vote/bettervoting/blob/176a970b5a046022421edf63b4719520bc780839/packages/backend/src/test/multiRaceResults.test.ts) check that each STAR race counts its own ballots.

## Approval · Plurality · Ranked Robin

| Page (read this) | What it shows | src |
|---|---|:--:|
| [Approval](cases/cases_pages/BV_Library_approval_single_winner.md) | most approvals wins | [`.yaml`](cases/BV_Library_approval_single_winner.yaml) |
| [Plurality](cases/cases_pages/BV_Library_plurality_single_winner.md) | choose-one: most first-marks wins | [`.yaml`](cases/BV_Library_plurality_single_winner.yaml) |
| [Ranked Robin](cases/cases_pages/BV_Library_ranked_robin_single_winner.md) | Condorcet winner, equal ranks allowed | [`.yaml`](cases/BV_Library_ranked_robin_single_winner.yaml) |
| [Ranked Robin — tie](cases/cases_pages/BV_Library_ranked_robin_ties.md) | a Copeland tie broken by tiebreak order | [`.yaml`](cases/BV_Library_ranked_robin_ties.yaml) |

Up: [method_comparisons — same ballots, different methods](../README.md)

# file: README.md
