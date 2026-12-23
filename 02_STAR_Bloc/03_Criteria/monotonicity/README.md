# Monotonicity — more stars never cost a winner their seat

**One line:** take any candidate **Bloc STAR** seats, give them **more stars** on any ballots, change nothing else, and they still have a seat. This holds for **any number of seats**, as long as neither count needs a tiebreak. The proof is short, because Bloc STAR turns out to choose from a very small shortlist.

→ The method: [Bloc STAR](../../01_Learn/bloc_star.md) · why this is worth proving: [RCV-IRV can fail it](https://masiarek.github.io/election-search/monotonicity.html)

**Level: 301 · deep dive** Two facts, each with a proof you can follow on one example.

---

## The shortlist: N seats, N + 1 names

**With N seats, only the N + 1 candidates with the most stars can win one. Exactly one of them goes home.**

Use the ballots from [seat order](../seat_order/README.md): seven voters, two seats, stars **Dev 24, Bo 22, Anika 21, Cora 15**. Two seats means a shortlist of three. Cora is out before any runoff happens.

| Seat | Already waiting | New name | Runoff | Seated | Still waiting |
|:--:|---|---|---|---|---|
| 1 | Dev | Bo | Dev 2 – Bo 1 | **Dev** | Bo |
| 2 | Bo | Anika | Anika 4 – Bo 2 | **Anika** | Bo |

**Why it always works this way.** The loser of a runoff stays in the race. They had more stars than everyone who missed that runoff, so once the winner is seated they lead the star count and go straight into the next runoff. Each seat therefore brings in just one new name, the next one down the star list. After N seats, N + 1 names have appeared, N are seated and one is left waiting.

Three things follow.

- **Bloc STAR and "the N highest star totals" differ by at most one seat.** The runoffs can swap one candidate in for one other. They can never rearrange the whole council.
- **To win a seat, a shortlisted candidate has to win one runoff.** The candidate left out lost every runoff they were in.
- **A candidate who loses to every rival head-to-head is never seated.** They cannot win a runoff. That is what happens to Ava, who leads the stars in all four rounds of [BV1835](../../01_Learn/score_leader_no_seat.md) and takes no seat.

## Raising a winner

Call the seated candidate **X**. Raise X's stars on some ballots and leave everything else alone. Two things can change. X may move **up** the star list, and X's head-to-head results may get **better**. The shortlist keeps the same names, and everyone else stays in the same order.

X got a seat by winning a runoff. That runoff was one of two kinds.

1. **X beat someone below X on the star list.** That person is still below X, and X still beats them. If X has not been seated before they meet, X is seated then.
2. **X beat the person who was waiting when X came in.** Call them **Y**.
    - If X has now moved above Y, this is case 1.
    - If Y is still above X, nothing above Y has changed. Everyone between Y and X also stood between them before, and Y lost to all of them. So Y is still the one waiting when X comes in, and X beats Y again.

Either way X has a seat. ∎

**The seat number can change.** X may be seated earlier than before. The claim is about having a seat.

## What this does not say

- **Ties are set aside.** The proof assumes that neither count needs a tiebreak in any scoring round or runoff. [BV1525](../../02_Examples/bv1525_condorcet_loser_bloc.md) shows how a lot can seat a candidate who wins no matchup. See [ties, seat by seat](../../01_Learn/bloc_tiebreaks.md).
- **Only X's stars move.** A new voter who shows up and scores X highly may also score other candidates. That can end badly, as [participation](../participation/README.md) shows.
- **Other winners can lose out.** Raising X protects X. It can change who fills the remaining seats.
- **It does not make Bloc STAR proportional.** A cohesive majority can still take [every seat](../../01_Learn/majority_sweep.md).

## Check it by computer

A search is a check on the reasoning. The proof is what covers every case.

```bash
cd STARVote_LH_tabulation_engine/tools_adam
python3 find_bloc_criteria_profiles.py shortlist    -c 6 -v 9 -s 3 -n 20000
python3 find_bloc_criteria_profiles.py monotonicity -c 5 -v 7 -s 3 -n 2000
```

Both should report no hits. The [test suite](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_bloc_monotonicity.py) repeats a smaller version of each on every change.

**Has this been published?** We found no earlier statement or proof of either fact for Bloc STAR in a short search on December 22, 2026. That is not a full literature review. If you know of one, please [open an issue](https://github.com/masiarek/star-voting-library/issues).

## Related

- [The score leader can win no seat](../../01_Learn/score_leader_no_seat.md) — the waiting candidate, four seats in a row
- [Seat order](../seat_order/README.md) · [participation](../participation/README.md) · [the committee spoiler](../committee_spoiler/README.md) — three things Bloc STAR does not promise
- [Honest limits](../../01_Learn/bloc_honest_limits.md) · [Bloc STAR among the at-large methods](../../01_Learn/bloc_star_vs_other_bloc_methods.md)

# file: README.md
