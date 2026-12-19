# Equal-vote balance — where RCV-IRV fails and Ranked Robin doesn't

Runnable proof that **RCV-IRV fails the Equal Vote "Test of Balance"**: two exactly-opposite ballots don't reliably cancel under sequential elimination. The concept and the full write-up: [RCV-IRV Fails the Equal Vote Criterion](../concepts/RCV_IRV_equal_vote.md). The mirror image — where opposite *score* ballots **do** cancel — is [equal & opposite (STAR)](../../../01_STAR/03_Criteria/equal_and_opposite/README.md).

Three candidates on a line: **Ada** (left), **Bruno** (center), **Cyrus** (right).

| File | Ballots | RCV-IRV | Condorcet / Ranked Robin |
|---|--:|---|---|
| [page](cases/cases_pages/balance_base_irv_c3_b9.md) · [`balance_base_irv_c3_b9.yaml`](cases/balance_base_irv_c3_b9.yaml) | 9 | **Bruno** (6–3) | **Bruno** (beats Ada 6–3, Cyrus 7–2) |
| [page](cases/cases_pages/balance_plus_opposite_c3_b15.md) · [`balance_plus_opposite_c3_b15.yaml`](cases/balance_plus_opposite_c3_b15.yaml) | 15 | **Ada** (10–5) | **still Bruno** (9–6, 10–5) |

The only difference is three pairs of opposite ballots. Each pair adds one first choice for Ada, one for Cyrus and none for Bruno. **Bruno loses under instant runoff, even though his lead over each rival stays the same.** Ranked Robin counts both matchups. The [STAR example](../../../01_STAR/03_Criteria/equal_and_opposite/README.md) uses complementary scores to illustrate the same test on a score ballot.

```
# see the same ballots stay Bruno under the pairwise count:
python3 STARVote_LH_tabulation_engine/starvote_larry_hastings.py 06_Other/RCV_IRV/equal_vote_balance/cases/balance_plus_opposite_c3_b15.yaml   # RCV-IRV -> Ada
# (edit voting_method to RankedRobin to see Ranked Robin -> Bruno, the Condorcet winner)
```
