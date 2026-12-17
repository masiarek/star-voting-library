# pet_poll_four_methods — one electorate, four methods, three winners (BV2132)

A single BetterVoting election (`ykjjhy`, Test ID **BV2132**) with **four races** over the same 22 voters and three pets (Dog, Cat, Fish) — Plurality, RCV-IRV, Approval, STAR. The ballots are made-up and tuned so the methods **disagree**, unlike Equal.Vote's `meta_pets` that inspired it.

**▶ Live results:** [bettervoting.com/ykjjhy/results](https://bettervoting.com/ykjjhy/results)

| Method | Winner | Why | Read · run |
|--------|:---:|-----|:--:|
| Plurality | **Dog** | most first choices (9) — but 13/22 rank Dog last (spoiler/FPTP) | [page](cases/cases_pages/bv2132_ykjjhy_pet_plurality.md) · [`.yaml`](cases/bv2132_ykjjhy_pet_plurality.yaml) |
| RCV-IRV | **Fish** | Cat (fewest first choices) eliminated first → center squeeze | [page](cases/cases_pages/bv2132_ykjjhy_pet_irv.md) · [`.yaml`](cases/bv2132_ykjjhy_pet_irv.yaml) |
| Approval | **Cat** | broad support — all 22 voters approve Cat, including all 9 Dog fans | [page](cases/cases_pages/bv2132_ykjjhy_pet_approval.md) · [`.yaml`](cases/bv2132_ykjjhy_pet_approval.yaml) |
| STAR | **Cat** | score leaders Cat & Fish advance; Cat wins runoff 15–7 | [page](cases/cases_pages/bv2132_ykjjhy_pet_star.md) · [`.yaml`](cases/bv2132_ykjjhy_pet_star.yaml) |

**Cat is the Condorcet winner** (beats Dog 13–9, Fish 15–7) — it wins the two cardinal methods and loses the two that only read first choices / eliminate. Every race's winner is cross-checked: **LH engine = BetterVoting** on all four.

## Why Schulze chooses Cat

[Open the Pets text report](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=pets&report=text) · [Edit the 22 rankings](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=pets&compare=irv)

**Cat wins both head-to-head comparisons.** Read each of the [original STAR ballots](cases/cases_pages/bv2132_ykjjhy_pet_star.md#what-the-engine-says) in order from highest to lowest score. The following comparisons are derived from those scores. The four original races are unchanged.

| Voters | Dog | Cat | Fish | Preferred order |
|---:|---:|---:|---:|---|
| 9 | 5 | 3 | 1 | Dog › Cat › Fish |
| 7 | 0 | 3 | 5 | Fish › Cat › Dog |
| 6 | 0 | 5 | 3 | Cat › Fish › Dog |

- **Cat beats Dog 13–9.** The seven Fish fans and six Cat fans all prefer Cat to Dog.
- **Cat beats Fish 15–7.** The nine Dog fans and six Cat fans all prefer Cat to Fish.
- **Fish beats Dog 13–9.** The seven Fish fans and six Cat fans prefer Fish to Dog.

Cat is the **Condorcet winner** because Cat beats every rival directly. **Ranked Robin** gives Cat two wins, Fish one and Dog none. **Schulze** follows chains of victories. Imagine drawing an arrow from the winner of each matchup to the loser. Both arrows touching Cat point away from Cat. Neither Dog nor Fish has a winning path back to Cat, so Schulze also chooses Cat.

**Why Fish in RCV-IRV?** Cat has only six first choices, so Cat drops out. All six of those ballots transfer to Fish, who beats Dog 13–9. **STAR** adds the scores first. Cat has 78 stars, Fish 62 and Dog 45. Cat and Fish meet in the runoff, where the nine Dog fans help Cat win 15–7.

Next try [a cycle where Ranked Robin and Schulze disagree](../robin_star/README.md#a-cycle-where-three-rules-give-three-answers). The strongest path matters when nobody beats every rival.

→ **Full lesson:** [bv2132_ykjjhy_pet_poll_four_methods.md](bv2132_ykjjhy_pet_poll_four_methods.md)

# file: README.md
