# STAR Voting — Honest Limits

**Level: 201 → 301 · for debaters**

**One line:** STAR is strong but **not perfect**. It is not Condorcet-compliant, not favorite-betrayal-proof, gives up Later-No-Harm by design, can fail the strict Majority Criterion (when two rivals outscore a polarizing majority favorite), leaves a narrow residual of vote-splitting, and — like *every* method ([Gibbard](../../../07_Concepts/topics/gibbard_satterthwaite_theorem.md)) — can be gamed at the margins. None of these are secret; conceding them honestly is why the rest of the case is trustworthy.

→ **The checklist with receipts:** [Every voting criterion STAR fails](star_criteria_failures.md) — a table of each criterion, with a runnable example and its BetterVoting election. (This page is the *prose* — the why; that page is the *index* — the where.)

→ Companion critical pages so every method gets the same treatment: [Approval's limits](../../../04_Approval/01_Learn/approval_honest_limits.md) · [Ranked Robin (RCV-RR) limits](../../../05_Ranked_Robin/01_Learn/RCV_RR_honest_limits.md) · [RCV-IRV fails the Equal Vote](../../../06_Other/RCV_IRV/concepts/RCV_IRV_equal_vote.md). Curriculum: [301.5 — honest limits](../../../07_Concepts/CURRICULUM.md).

---

## At a glance

| Limit | How often, how bad | The trade or the reply |
|---|---|---|
| 1. Can miss the Condorcet winner | Uncommon with three candidates, more common as the field grows | The winner still has broad support |
| 2. Can miss a majority's favorite | When two rivals both outscore the favorite | The winner still beats the other finalist |
| 3. Favorite betrayal | Rare, and hard to plan | Honest scoring is nearly always best. RCV-IRV fails this test too |
| 4. A second choice can beat your favorite | Real, and by design | In return, your ballot still helps when your favorite is out |
| 5. Some vote-splitting remains | Small, and self-inflicted | Far smaller than with choose-one |
| 6. Exaggerated scores | Tempting, and often costly to the voter | No method with three or more candidates is strategy-proof |
| 7. A learning curve | Mostly on a first try | Five stars are familiar |
| 8. More to check on a printed ballot | Depends on the equipment | The count itself is unusually easy to audit |
| 9. More tie-breaking steps | Rare in large elections | Every step is written down in advance |

---

## 1. Not Condorcet-compliant

STAR can fail to elect the **[Condorcet winner](../../../07_Concepts/topics/condorcet/README.md)** (the candidate who beats every other one head-to-head). Its runoff is between the *top two by score*, and the Condorcet winner can be a close third on score and never reach the runoff. **How much it matters:** simulations put STAR's Condorcet-efficiency high but not uniform — [measured](../../../07_Concepts/topics/condorcet/condorcet_efficiency_measured.md) at 92–99% with three candidates and 74–92% as the field grows, so "very high" is fair for a small field and overstated for a crowded one. When it diverges the STAR winner is someone with very broad support who lost one pairing narrowly. It's a **tradeoff**, not a clean loss — Condorcet methods buy compliance by sometimes electing a weakly-supported compromise nobody is enthusiastic about. See [three notions of "winner"](STAR_three_winner_notions.md). A sharper, mechanical instance: when the electorate has a genuine Condorcet **cycle** (no Condorcet winner at all), STAR's runoff is even **[IIA](../../../07_Concepts/topics/what_makes_a_voting_method_good.md)-sensitive** — a candidate who cannot win can flip the result by changing which two candidates reach the runoff. Worked, BV-backed, on fully sincere ballots: [the cycle spoiler](../../03_Criteria/iia_cycle_spoiler/bv2212_g3f7r2_cycle_spoiler.md).

<a id="8-fails-the-strict-majority-criterion"></a>

## 2. Fails the (strict) Majority Criterion

A strict majority can score one candidate above everyone else, and STAR can still elect someone else. This is the objection FairVote raises most often. It happens when **two rivals both finish ahead on total stars**, so the majority's favorite never reaches the runoff. A strict-majority favorite who does reach the runoff always wins it, because more than half the ballots score that candidate above any opponent.

It takes a specific shape. The favorite is **polarizing**, with a large minority scoring them near zero, and the majority also gives good scores to two rivals whom the minority likes. [Two five-ballot elections](../../03_Criteria/majority_criterion/README.md) show it: with one strong rival the favorite survives, and with two the favorite is out.

**How much it matters:** it's the same mechanism as limit 1, because the finalists are the *top two by score*. STAR's designers consider that the *right* outcome (a candidate 40% of voters reject is a weaker representative than one almost everyone likes), but "the majority always wins" is a genuinely intuitive rule that STAR does **not** guarantee, so it's an honest concession, not a bug.

**The defenders' reply.** Equal Vote argues the *strict* criterion over-weights a bare 50.1%-first-choice while ignoring how strongly the other half feels, and proposes a weaker **[Relaxed Majority Criterion](https://www.equal.vote/rmc)** — which STAR *does* satisfy, because its automatic runoff guarantees the winner is the majority-preferred of the two finalists. Whether the strict or relaxed version is the better yardstick is a value judgment, not a settled fact — and the strict criterion is provably incompatible with some other desirable properties, so *some* method must fail it. Full plain-language explainer (with the two-tiny-elections demo, the RMC definition, the Later-No-Harm link, and references): the **[Majority Criterion topic hub](../../../07_Concepts/topics/majority_criterion/README.md)**. Worked demonstration of the polarizing-favorite-vs-consensus case: the [Black Curtain set](../../../method_comparisons/black_curtain/README.md) (esp. "a polarizing winner" and "a hidden consensus"). Comparison context: [RCV-IRV vs STAR](../../../07_Concepts/topics/rcv_irv_vs_star.md).

<a id="2-not-favorite-betrayal-proof-rare"></a>

## 3. Not favorite-betrayal-proof (rare)

STAR does **not** satisfy the Favorite-Betrayal Criterion: in rare, knife-edge constructions a voter can do better by scoring a front-runner above their true favorite. **How much it matters:** it takes precise knowledge and coordination, and honest scoring is almost always the best strategy — but "eliminates favorite betrayal" would be an overclaim. Neither STAR nor RCV-IRV is FBC-proof (they fail it in different ways). See [favorite betrayal](favorite_betrayal_voting_301.md).

<a id="3-gives-up-later-no-harm-by-design"></a>

## 4. Gives up Later-No-Harm (by design)

Scoring your second choice can help that candidate **beat your favorite** in the runoff. This is a genuine tradeoff, not an oversight: Later-No-Harm and the Favorite-Betrayal Criterion are provably incompatible with other things we want, so STAR deliberately keeps favorite-betrayal resistance and gives up Later-No-Harm. **How much it matters:** for most voters, little, because support for a second choice also protects them if their favorite is out. But it is real. In [Love or hate](../../02_Examples/voting_lab/README.md#love-or-hate), the favorite misses the runoff because its own fans gave stars to a rival. RCV-IRV makes the opposite choice.

<a id="4-residual-vote-splitting-the-chicken-dilemma"></a>

## 5. Residual vote-splitting / the chicken dilemma

STAR ends *forced* vote-splitting, but a **narrow, self-inflicted** residue remains: two allied candidates' supporters can bullet-vote against each other (the "chicken dilemma"). **How much it matters:** it's hard to coordinate and usually self-defeating, far smaller than Choose-One's structural splitting — but non-zero. Full treatment: [residual vote-splitting](residual_vote_splitting.md).

<a id="5-strategic-scoring-normalization"></a>

## 6. Strategic scoring / normalization

The 0–5 ballot invites **[min-maxing](../../../07_Concepts/topics/strategic_voting.md)** — giving 5s and 0s rather than honest intermediate scores — because an exaggerated ballot can carry more weight in the scoring round. STAR's automatic runoff dampens this (your honest order still decides the final round), but doesn't erase it. Gibbard's theorem guarantees **no** method with 3+ candidates is fully strategy-proof; STAR aims for *resistant, not proof*.

**How much it matters:** min-maxing usually costs the *voter*, in both directions, and both are runnable: flattening down to 0 elects the candidate you scored 0 ([bullet voting backfires](../../05_Practice/ex06_bullet_backfire.md)), and flattening up to 5 registers Equal Support and takes you out of the runoff ([the up-voting pair](../../03_Criteria/tactical_maximization/README.md)). The four named ways to vote insincerely, and which ballots each is possible on: [the four kinds of insincere vote](../../../07_Concepts/topics/insincere_votes/README.md).

<a id="6-the-ballot-has-a-learning-curve"></a>

## 7. The ballot has a learning curve

A 0–5 grid is more to explain than "pick one," and some voters under-use the scale (only 0s and 5s), losing expressiveness. It's still a familiar five-star pattern, but it is more cognitive load than plurality and a legitimate adoption hurdle. **How much it matters:** most on a first try, and a short [practice ballot](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=1) helps.

## 8. The ballot is more work to verify

Where elections use a **ballot marking device (BMD)**, the voter marks choices on screen and the machine prints a paper record — and that paper is the legal ballot, so the whole security argument depends on voters actually reading it. Independent research (Center for Civic Design, published by **NIST**) finds voters frequently *don't* review the printout carefully, and often fail to catch deliberately introduced errors; how the ballot is designed and how the process prompts them measurably changes whether they check at all:

- [Voter review and verification of ballots — literature review](https://civicdesign.org/?post_type=report&p=11167) (NIST GCR 24-052)
- [How voters review & verify ballots from BMDs](https://civicdesign.org/reports/how-voters-review-and-verify-ballots/) (NIST GCR 24-051)
- [Legibility of summary-style printed ballots](https://civicdesign.org/reports/summary-ballot-legibility/) (NIST VTS 100-4)

The STAR-specific implication is straightforward and unflattering: a **summary ballot** for a scored race prints a score for *every* candidate, not one mark for one contest — so there is simply more to read and check than under choose-one, in a step voters are already known to rush. That is an argument for careful ballot and interface design in any STAR rollout, not against STAR — but it is a real implementation cost, and it belongs on this page rather than in a footnote. (Note this is **verifiability**, about the individual ballot, and is separate from STAR's strength on **[auditability](../../../07_Concepts/topics/summability/README.md)** — being summable, its *count* is unusually easy to check. A method can be strong on one and weaker on the other.)

There is a known way to shrink this particular problem, worth naming because it changes the shape of the objection rather than just conceding it. Cryptographic voting systems replace *"please proofread your printout"* with a **cast-or-challenge** step (the *Benaloh challenge*): once the machine has committed to an encrypted ballot, the voter may either cast it **or** spoil it and force the machine to prove it encrypted the right thing. Because the machine can't tell in advance which the voter will do, cheating is caught with high probability once even a small fraction of voters challenge — and the voter's check becomes a **short code match** rather than a reading task, which is exactly the failure the research above identifies. This is [ElectionGuard](https://github.com/Election-Tech-Initiative/electionguard)'s approach, and it composes naturally with STAR because the tally is [summable](../../../07_Concepts/topics/summability/README.md). It's a mitigation, not a cure — it's currently rare in practice — but it means "scored ballots are harder to verify" is an argument about *today's* equipment, not a permanent property of the method.

<a id="7-tie-breaking-is-more-machinery"></a>

## 9. Tie-breaking is more machinery

Resolving ties runs a chain (pairwise → most five-star scores → lot), which is more moving parts than "most votes wins." **How much it matters:** ties are rare in large electorates, but the rule is real complexity to specify and explain. See [tie-breaking](../Tie_Breaking_STAR/README.md).

## Keep it in perspective

Every method trades something away — that's [Arrow](../../../07_Concepts/topics/what_makes_a_good_winner.md) and Gibbard, not a STAR-specific flaw. The honest comparison is *which* tradeoffs, and how often they bite. STAR's limits are mostly rare edge cases or deliberate, well-motivated choices; its opponents' (and peers') limits are laid out just as plainly on the companion pages above, so you can judge the whole board rather than one square.
