# Clone independence — can running copies of yourself help you win?

**Would adding a near-copy of one candidate change whether another candidate wins?** A method passes independence of clones if every candidate outside the group keeps their win or loss. On a ranked ballot, the copies sit together, with no outsider between them. Voters can put the copies in different orders.

In the [comparison table’s six rankings](../../../method_comparisons/robin_star/compare.html#independence-of-clones), B wins. Put a new candidate E immediately below A on every ballot. A gains a win against E and B picks up a loss. **A now wins under both Copeland and Ranked Robin**, although nobody changed any preference among the original four.

For the STAR example, keep the original scores and give D one star less than B on each ballot. A originally wins the runoff against B, 3–2. D’s 17 stars now push A’s 15 out of the runoff. B beats D 5–0. The extra candidate changes who advances.

Compare [removing the last-place candidate](../../../method_comparisons/robin_star/README.md#local-independence) and [how a tiebreak can affect clones](../../01_Learn/rr_clone_independence.md).

## The cases

| Case | Page | YAML |
|---|---|---|
| Before cloning: A, B, C tie in a cycle (LH-only) | [page](cases/cases_pages/clone_teaming_01_pre.md) | [`clone_teaming_01_pre.yaml`](cases/clone_teaming_01_pre.yaml) |
| Teaming: A runs clones, and the win goes to C (LH-only) | [page](cases/cases_pages/clone_teaming_02_post.md) | [`clone_teaming_02_post.yaml`](cases/clone_teaming_02_post.yaml) |
| BV2142 — clone independence (1/2): a no-Condorcet cycle, where LH and BV part ways | [lesson](bv2142_4gfwdq_clone_cycle_pre.md) · [page](cases/cases_pages/bv2142_4gfwdq_clone_cycle_pre.md) | [`bv2142_4gfwdq_clone_cycle_pre.yaml`](cases/bv2142_4gfwdq_clone_cycle_pre.yaml) |
| BV2143 — clone independence (2/2): the clones change the outcome, and hand it to C | [lesson](bv2143_9pr3wr_teaming_fails.md) · [page](cases/cases_pages/bv2143_9pr3wr_teaming_fails.md) | [`bv2143_9pr3wr_teaming_fails.yaml`](cases/bv2143_9pr3wr_teaming_fails.yaml) |

Frozen BV exports sit next to their yamls; full audit mirrors in `clone_independence_tabulated/`. These pages read as an LH-vs-BetterVoting divergence until 2026-08-19, when the engine's tiebreak ladder was corrected: Ranked Robin resolves a two-way tie on the finalists' own head-to-head (its 1st Degree) before it looks at margins over the field (its 2nd Degree), and the engine had only the second. See [degrees of ties](../rr_tiebreaks/degrees_of_ties.md) and [RR tiebreak, LH vs BV](../../01_Learn/rr_tiebreak_lh_vs_bv.md).
