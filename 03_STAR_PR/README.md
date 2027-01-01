# Proportional STAR — several winners, shared seats

*The same 0–5 scoring grid, counted so that seats mirror the electorate. For bodies where representing different viewpoints matters more than finding the single slate most voters prefer.*

<img src="01_Learn/img/ballot_proportional_star.png" width="460" alt="A Proportional STAR Voting ballot. Heading: Proportional STAR Voting. Above the race: This election will elect 3 winners. Instructions: score all candidates from 0 to 5 stars; those you leave blank receive a zero; if you don't have a preference you can give candidates the same scores. A 0-5 grid with one row per candidate, marked Abby 4, Ben 5, Carmen 3, David 5, Eric 0. Below the grid: winners in Proportional STAR Voting are selected in rounds; each round elects the candidate with the highest total score and then designates that candidate's strongest supporters as represented; subsequent rounds include all voters who are not yet represented.">

*The ballot — drawn from [Equal Vote](https://www.equal.vote/)'s own Proportional STAR ballot. **The scoring grid is identical to [single-winner STAR](../01_STAR/README.md)'s** — 0–5, one row per candidate, nothing rationed, so a voter who can fill in one can fill in the other. What differs is printed above and below it: the seat count, and a footer describing a completely different count — **rounds**, each electing the highest scorer and then marking that winner's strongest supporters as represented, so later rounds belong to the voters not yet spoken for. The same paper counted majoritarian instead: [Bloc STAR](../02_STAR_Bloc/README.md).*

The same 0–5 score ballot, counted so that seats reflect the electorate's *proportions* instead of handing every seat to the largest bloc. Three tabulations are represented here, all runnable on the same ballot files by switching `voting_method:`:

> **First, the bigger decision.** Whether you want a **majoritarian** body at all — "the N best" — or a **proportional** one that mirrors the electorate, comes before choosing any method on this page: **[Electing more than one, simply](../07_Concepts/topics/electing_more_than_one.md)**.

**New to multi-winner?** The concept pages for this method are [all in one place](01_Learn/README.md). Start with [Proportional to *what*?](01_Learn/proportional_to_what.md), then read [the math behind proportional STAR](01_Learn/STAR_PR/the_math_behind_proportional_star.md). The rest of this page lists elections you can count yourself.

**The smallest example.** Two voters fill two seats from three candidates.

| | Ana | Ben | Cleo |
|---|--:|--:|--:|
| **Voter 1** | 0 | 0 | 1 |
| **Voter 2** | 2 | 3 | 0 |
| **Total** | 2 | 3 | 1 |

Ben has the most stars and takes the first seat. Voter 2 now has a winner, and Voter 1 has nobody. Bloc STAR counts both ballots in full again, and Ana takes the second seat. Proportional STAR counts Voter 2 as represented, so Voter 1 decides the second seat and Cleo takes it. [Follow both counts](../method_comparisons/bloc_vs_pr/README.md).

| `voting_method` | Counts as | The same 63 ballots, counted this way |
|---|---|---|
| `allocated` | **[Allocated Score](01_Learn/STAR_PR/allocated_score.md)** — each winner "uses up" a quota of their strongest supporters. Equal Vote's recommended STAR-PR ([electowiki](https://electowiki.org/wiki/Allocated_Score)) | [02a — the count in full](02_Examples/cases/cases_pages/02a_c5_b63_proportional-allocated-score.md) |
| `sss` | **[Sequentially Spent Score](01_Learn/STAR_PR/sequentially_spent_score.md)** — each voter has a budget of "stars" that elected candidates spend ([electowiki](https://electowiki.org/wiki/Sequentially_Spent_Score)) | [02b — the count in full](02_Examples/cases/cases_pages/02b_c5_b63_proportional-sss.md) |
| `rrv` | **[Reweighted Range Voting](01_Learn/STAR_PR/reweighted_range_voting.md)** — ballots that already elected someone are down-weighted. The one that does **not** pass the [Hare Quota Criterion](01_Learn/what_proportional_means.md) ([electowiki](https://electowiki.org/wiki/Reweighted_Range_Voting)) | [02c — the count in full](02_Examples/cases/cases_pages/02c_c5_b63_proportional-rrv.md) |

[All the example elections](02_Examples/README.md) are in one folder (the `02a/02b/02c` trio in the right-hand column above counts the SAME 63-ballot election three ways — the fastest way to see where the three methods agree and where they part). Majoritarian multi-winner: [Bloc STAR](../02_STAR_Bloc/README.md). STV, the proportional method for *ranked* ballots, is with [the other methods](../06_Other/README.md).

## Start here

**101 · the idea**

- **[Proportional to *what*?](01_Learn/proportional_to_what.md)** (101) — no parties on the ballot, so what is being made proportional? Answer: quotas of *voters*, with the factions discovered by the ballots instead of declared beforehand.
- **[Bloc STAR vs Proportional STAR — the same ballots, two councils](../method_comparisons/bloc_vs_pr/README.md)** (101) — two voters, three candidates, two seats. The smallest election in which the majoritarian and proportional counts fill a council differently, checkable in your head.
- **[STAR-PR — a voter's FAQ](01_Learn/star_pr_faq.md)** (101) — the questions a voter actually asks with a sample ballot in front of them, including "am I being punished for voting for a winner?" and "can I verify the count?"

## Go deeper

**301 · the methods and their properties**

- **[What "proportional" actually means](01_Learn/what_proportional_means.md)** — read before advocating for any of this. Exact proportionality is the only unambiguous definition and almost no election meets it; a quota is a guarantee, not a price; and without parties there is no longer an obvious thing to be proportional *to*.
- **[STAR-PR — the three methods](01_Learn/STAR_PR/README.md)** — quota + reweighting, and how `allocated` / `sss` / `rrv` differ. A page each: **[Allocated Score](01_Learn/STAR_PR/allocated_score.md)** (recommended) · **[SSS](01_Learn/STAR_PR/sequentially_spent_score.md)** · **[RRV](01_Learn/STAR_PR/reweighted_range_voting.md)** — mechanics, honest properties, and every scenario in this library gathered per method.
- **[When the STAR-PR methods disagree](02_Examples/method_divergences/README.md)** (301) — they usually elect the same slate, so it is easy to assume the choice is academic. Two elections of **three voters each** split all three apart, and you can check the arithmetic by hand.
- **Properties you can test** — each one is shown with a handful of ballots:
    - **[The Alabama paradox](03_Criteria/alabama_paradox/README.md)** — the committee grows by a seat and a sitting member loses theirs.
    - **[Vote unitarity](03_Criteria/vote_unitarity/README.md)** — two voters who spent nothing on the first winner keep their full budgets, and those budgets decide the second seat.
    - **[Solid coalitions](03_Criteria/solid_coalitions/README.md)** — a group big enough for a seat can still be left without one.
    - **[Free riding](03_Criteria/free_riding/README.md)** — take one star away from a sure winner, and you can keep your whole ballot for the next seat.
- **Checks on the counting programs:**
    - **[Counting ballots or adding weights?](03_Criteria/allocated_count_vs_weight/README.md)** — two ways to fill a quota give different councils, 4-1-0 or the proportional 3-1-1. The original starvote counts ballots. BetterVoting and this Library add weights.
    - **[BetterVoting's own test elections](03_Criteria/bv_fixture_crosscheck/README.md)** — BetterVoting's checks for this method, counted again by this Library's program.

**401 · the research**

- **[Simulating proportional systems](01_Learn/simulating_pr.md)** (401) — where the quantitative claims about PR come from, and what to demand of a study before believing one.

**Conversation scripts:** talks between Larry (Hastings, who wrote the starvote counting program) and Adam (who maintains this Library) are listed in [Conversation scripts — index](../07_Concepts/about_this_repo/conversation_scripts.md).

# file: README.md
