# The Majority Criterion (and the Relaxed Majority Criterion)

## The plain-English version

**If more than half the voters put the same candidate alone in first place, must that candidate win?** A voting method passes the **majority criterion** if the answer is always yes.

On a ranked ballot, look for a candidate ranked above everyone else. On a STAR ballot, look for a candidate with more stars than every rival on that ballot. A score of 2 can be the highest. If two candidates tie at 5, that ballot has no *single* favorite.

### How a favorite with three of five first places can lose

Here are the [comparison table’s practice ballots](../../../method_comparisons/robin_star/compare.html#majority). Each group of voters gives the scores shown.

| Voters | A | B | C |
|---|---:|---:|---:|
| 3 | 2 | 1 | 0 |
| 2 | 0 | 5 | 4 |
| **Total stars** | **6** | **13** | **8** |

- **Count first places.** Three out of five voters put A first. The majority criterion calls for A to win.
- **Compare pairs.** Those same three voters prefer A to B and A to C. A wins each matchup 3–2. Both [Copeland and Ranked Robin](../../../method_comparisons/robin_star/README.md) elect A.
- **Count stars.** B and C have the two highest totals. All five voters score B above C, so B wins the [STAR runoff](../../../01_STAR/01_Learn/the_count/STAR_Automatic_Runoff.md) 5–0.

**The finalist selection matters.** A would win either runoff. The 5–0 result tells us how voters compare B with C, while the majority test asks who came first on the original ballots.

A candidate who beats every rival one at a time is a [Condorcet winner](../condorcet/README.md). A majority favorite always qualifies. The reverse can fail because different voters can supply the winning votes in each matchup. [See the proof and another five-ballot count](condorcet_implies_majority.md#watch-it-happen-on-five-ballots).

[Choose-One](../plurality.md) and [RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md) both elect a strict majority favorite. For other meanings of “majority,” see [majority and minority candidates](majority_and_minority_candidates.md), [The Majority Illusion, claim-checked](the_majority_illusion_claim_checked.md) and [a case where STAR and Score disagree](../../../method_comparisons/ces_majority_illusion/README.md).

## Mutual majority

**More than half the voters prefer every member of a group to every outsider. Must someone in the group win?** The voters can disagree about which member they like best. The [majority criterion](#the-plain-english-version) is the special case of a group of one.

In the [Mutual majority row](../../../method_comparisons/robin_star/compare.html#mutual-majority), three voters put **both A and B** above C and D.

| Voters | A | B | C | D |
|---|---:|---:|---:|---:|
| 3 | 3 | 2 | 1 | 0 |
| 2 | 0 | 1 | 4 | 5 |
| **Total stars** | **9** | **8** | **11** | **10** |

A and B each beat both outsiders 3–2. A also beats B, so Copeland and Ranked Robin elect A. STAR sends C and D to the runoff on total stars. **C wins 3–2** even though the majority put both A and B ahead of C.

Compare the [Smith criterion](../smith_set.md). Mutual majority requires the *same voters* to favor the group. The Smith set depends on who wins the matchups, so the voters backing each win can change.

## The whole idea in two tiny elections

Does giving the favorite 5 stars change the guarantee? Three of five voters give Ada 5 stars. The other two give her 0 and give Bruno and Cleo 5 each. Watch what happens when Ada’s supporters change just their score for Cleo.

**Election A — Ada's majority backs only ONE other candidate** ([`bv95a`](../../../01_STAR/03_Criteria/majority_criterion/bv95a_9m6rxr_favorite_survives_one_rival.md)). They give Bruno a 4 and Cleo a 0:

```
Count × Ada,Bruno,Cleo
    3 × 5,4,0   ← the majority bloc
    2 × 0,5,5   ← the minority bloc

Totals: Ada 15, Bruno 22, Cleo 10
Finalists (top two by score): Bruno & Ada  →  runoff: Ada beats Bruno  →  ADA WINS ✓
```

Ada's majority got their favorite. Supporting *one* compromise candidate cost them nothing.

**Election B — the same majority also backs a SECOND candidate** ([`bv95b`](../../../01_STAR/03_Criteria/majority_criterion/bv95b_7pdq3r_favorite_loses_two_rivals.md)). Everything identical except they now give Cleo a 3 instead of 0:

```
Count × Ada,Bruno,Cleo
    3 × 5,4,3   ← the majority bloc
    2 × 0,5,5   ← the minority bloc

Totals: Ada 15, Bruno 22, Cleo 19
Finalists (top two by score): Bruno & Cleo  →  Ada never reaches the runoff  →  BRUNO WINS ✗
```

Now Ada — the top choice of a clear majority — **loses**. That's the Majority-Criterion failure in one move.

## The point everyone misses

With a clear cutoff, a majority favorite can lose in STAR only if **two rivals finish ahead on total stars**. In Election A only Bruno clears Ada’s 15. In Election B, Cleo also clears 15. A majority favorite can miss the runoff even with the maximum score from every supporter.

Bruno receives only 4s and 5s. Ada receives both 0s and 5s. The ballots show broad support for Bruno and a majority of first places for Ada. Which property should decide the result? [Variance and polarization](../variance_and_polarization.md) explains how to measure the spread of scores.

## A sharper version of the objection — *whose* majority is it?

There's a deeper critique worth knowing, because it cuts under the whole argument rather than picking a side in it. It runs like this:

A ranked ballot only ever records **pairwise** side-taking — A over B. So the dividing line that produces a "majority" is drawn by **which candidates happen to be running**, not by any pre-existing split among the voters. Change the candidates and the majority changes, even though nobody's opinions moved. On that reading, the ordinal majority is a property of *the candidates*; a **majority of consensus** — the smallest group of 50%+1 voters clustered around where opinion actually concentrates — would be a property of *the voters*, and only a rated ballot can see it, because it measures every candidate on one common scale instead of slicing the field two at a time.

A related trap the same argument exposes: **consensus is not the same as "centrism."** Most real consensus positions are *extreme* — that murder should be illegal, that children should be educated — not moderate. And under genuine polarization the "centre" is where almost nobody is. So "the consensus candidate" and "the moderate candidate" are different claims, and conflating them muddles this whole debate.

**Three honest caveats before deploying it:**

- **It concedes the practical point.** The same argument grants that majority-of-preference is *"a very good rule of thumb"* — a candidate near the consensus will usually be on the majority's side anyway. So the critique is conceptual, not a claim that ranked methods routinely elect the wrong person. Anyone citing it as a knockout is overreading it.
- **It is an argument for Score, not for STAR.** STAR's [automatic runoff](../../../01_STAR/01_Learn/the_count/STAR_Automatic_Runoff.md) is *itself* a pairwise majority step — precisely the mechanism the critique targets. A STAR advocate cannot adopt this wholesale without arguing against STAR's own second round. (It fits pure Score, and to a degree Approval.)
- **Source and lean.** The clearest write-up is [Lucasvb's essay on electowiki](https://electowiki.org/wiki/User:Lucasvb/Majority_and_consensus_under_ordinal_and_cardinal_perspectives) — a **personal user page**, not a community-reviewed article, by a cardinal-methods advocate. Its geometric argument is genuinely illuminating; its behavioral claim (that ranked ballots make voters *become* more factionalist) is asserted, not evidenced. Treat the first as an idea worth thinking with and the second as a hypothesis.

## The Relaxed Majority Criterion — Equal Vote's answer

Equal Vote argues the *strict* rule is the wrong yardstick, and proposes a gentler one that captures what actually matters. Their **Relaxed Majority Criterion (RMC)** asks: can a majority safely give their second choice a *high-but-not-top* score without accidentally sinking their favorite?

> "A voting system satisfies the **Relaxed Majority Criterion** if a majority faction of voters can express a non-zero 'maximum support − 1' to a second choice candidate, and still guarantee that the majority faction's 'maximum supported' first choice wins." — Mark Frohnmayer, Equal Vote, 2017

In our example: Ada's majority gave Bruno a 4 (that's "max − 1", one below the top). RMC asks whether that alone can cost them Ada. It can't — it took a *second* supported candidate. So **STAR passes the Relaxed Majority Criterion.** Score and Approval voting **fail** it — with those methods, supporting a single second candidate can already sink your favorite. RMC is thus the line Equal Vote draws between "acceptably mild" and "genuinely broken."

Methods that **pass** RMC: RCV-IRV, **STAR**, Unified Primary, 3-2-1. Methods that **fail** RMC: Score, Approval.

## The same fork as Later-No-Harm

[Later-no-harm](../favorite_betrayal_and_later_no_harm.md) asks whether giving a lower choice some support can cost a higher choice a win. The majority criterion asks whether a majority’s favorite wins. The two questions can have different answers.

In Election A, change Cleo’s score from 0 to 3 on **one** Ada ballot. Cleo rises from 10 to 13, still behind Ada’s 15. Make the change on a second ballot and Cleo reaches 16, taking Ada’s runoff place. Ada remains the strict favorite on three ballots. That second edit illustrates both failures at once.

See [STAR’s limits](../../../01_STAR/01_Learn/properties_and_limits/STAR_honest_limits.md) and [the comparison across four methods](../criteria_at_a_glance.md) for other ways these guarantees differ.

## Which methods, and where

| Method | Majority Criterion | Relaxed Majority Criterion | Detailed treatment |
|--------|:--:|:--:|--------------------|
| Choose-One (plurality) | ✅ | ✅ | [plurality](../plurality.md) |
| RCV-IRV | ✅ | ✅ | [rcv_irv_vs_star](../rcv_irv_vs_star.md) |
| **STAR** | ❌ *(needs 2 rivals)* | ✅ | [STAR honest limits: the Majority Criterion](../../../01_STAR/01_Learn/properties_and_limits/STAR_honest_limits.md#2-fails-the-strict-majority-criterion) |
| Score | ❌ *(1 rival)* | ❌ | [range voting](../../../06_Other/Range/concepts/range_voting.md) |
| Approval | ❌ *(underlying preferences)* | ❌ | [approval](../../../04_Approval/01_Learn/README.md) — worked in [the Approval camp's own example](../../../method_comparisons/approval_majority_criterion/README.md) |

Worked demonstrations in this repo — each with its own per-election page: [BV95a — favorite survives](../../../01_STAR/03_Criteria/majority_criterion/bv95a_9m6rxr_favorite_survives_one_rival.md) / [BV95b — favorite loses](../../../01_STAR/03_Criteria/majority_criterion/bv95b_7pdq3r_favorite_loses_two_rivals.md), plus the [Black Curtain set](../../../method_comparisons/black_curtain/README.md) (a polarizing "winner" vs a hidden consensus).

**And the Approval side of the table, worked too.** The row above says Approval fails on *one* supported rival; the demonstration comes from the Approval camp itself — Hamlin & Hua's academic case for approval voting concedes a majority-criterion failure in its §4.1 and argues it's harmless. Counted, that electorate turns out to have a Condorcet winner (the majority's favorite), and the paper's own "the utility gap is negligible" defence is *correct* and still doesn't save the result: [the case set](../../../method_comparisons/approval_majority_criterion/README.md) · [the claim-check](../../../04_Approval/01_Learn/hamlin_hua_2023.md). It is the cleanest side-by-side of what "1 rival" versus "2 rivals" actually costs. Both BV95 elections were also reproduced live on BetterVoting — [`9m6rxr`](https://bettervoting.com/9m6rxr) elects Ada, [`7pdq3r`](https://bettervoting.com/7pdq3r) elects Bruno — so the demo is verified on the real platform, not just the LH engine.

---

## Formal definitions, jargon & literature

Now the precise, technical statements (for readers who want them):

**Majority criterion (formal).** *If a strict majority of voters rank a single candidate first (or, for cardinal ballots, give one candidate a strictly higher score than every other), that candidate must be elected.* For rated ballots it's often stated as the **majority-favorite criterion**. STAR and Score can fail it. Plurality, RCV-IRV and all Condorcet methods pass. For Approval, distinguish a voter’s favorite from what they marked. A voter may have a strict favorite and approve several candidates. If a majority approves only the same single candidate, that candidate necessarily wins.

**Bullet voting / factional bullet voting.** Casting a ballot that supports *only* one candidate (max for your favorite, zero for all others), forgoing honest support for compromise candidates — the strategic response the strict criterion is hypothesized to encourage.

**Relaxed Majority Criterion (RMC).** Frohnmayer's weakening (above): a majority may give a second candidate a score of `max − 1` and still be guaranteed their `max`-scored favorite wins. Passed by RCV-IRV, STAR, Unified Primary, 3-2-1; failed by Score and Approval. It formalizes "how *severe* is the majority-criterion failure" rather than the binary "does it ever occur."

**"Weak majority criterion" — a different weakening, and a weaker one.** The Center for Election Science uses this phrase for the claim that Approval and Score effectively satisfy the criterion because a majority *can always force* their favorite by bullet voting (defined below) — max for their first choice, zero for everyone else. The premise is true. The label oversells it, and the difference from RMC is the whole point: RMC asks whether the majority can support a second choice **honestly** and still win; "weak" majority compliance only says they can win **if they stop doing so**. That is a statement about a strategy the voters have available, not about a property the method has — by the same move, almost any method "weakly" satisfies almost anything, since coordinated voters can usually force a result. It also concedes what its own camp elsewhere disputes: that Score and Approval give a majority a live reason to withhold honest support from their second choice. Distinguish the two whenever the phrase appears, and ask which one is being claimed. Worked, on the article that popularized it: ["The Majority Illusion," claim-checked](the_majority_illusion_claim_checked.md).

**Later-No-Harm (LNH).** *Adding a lower preference to your ballot must not decrease the probability that a candidate you rank higher wins.* RCV-IRV meets this criterion. STAR, Score and Approval can all fail it.

**The incompatibility.** No monotonic method can satisfy both **Later-No-Harm** and the **Condorcet criterion** (Woodall); more broadly, Arrow's and Gibbard–Satterthwaite's theorems guarantee every deterministic method with ≥3 candidates trades away *some* desirable property and has *some* scenario rewarding insincere voting. So "STAR fails the majority criterion" is not a unique defect — it is one face of a universal set of trade-offs.

**References.**

- Majority criterion — Wikipedia: <https://en.wikipedia.org/wiki/Majority_criterion>
- Frohnmayer, M. (2017), *The Relaxed Majority Criterion*, Equal Vote Coalition: <https://www.equal.vote/rmc>
- STAR Voting / complete ranking & Condorcet-loser note — electowiki: <https://electowiki.org/wiki/STAR_voting>
- Later-no-harm criterion — Wikipedia: <https://en.wikipedia.org/wiki/Later-no-harm_criterion>
- Woodall, D. (1997), *Monotonicity of single-seat preferential election rules* (Later-no-harm ⊥ Condorcet).
- Gibbard (1973) / Satterthwaite (1975); Arrow (1951) — impossibility & strategy-proofness.
- FairVote's majority-criterion argument against Score/Approval (the piece RMC responds to): <https://web.archive.org/web/20180612045652/http://www.fairvote.org/why-approval-voting-is-unworkable-in-contested-elections>

> **Balance.** FairVote's objection is real: STAR genuinely fails a criterion many find intuitive, and "we prefer the relaxed version" is a value judgment, not a proof. The counter is equally real: the failure is mild (needs two supported rivals), the resulting winner has broad support, and *no* method escapes the underlying impossibility results. Judge the whole board, not one square.
