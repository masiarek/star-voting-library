# Common misunderstandings about STAR Voting

*STAR is simple, but a handful of things trip almost everyone up on first hearing. Here are the honest, plain-language answers to the gut reactions — the ones that start with "wait, but isn't it…". (For the step-by-step mechanics, see the [FAQ](STAR_FAQ.md); this page is for the doubts.)*

**Level: 101 · for voters**

## About filling out the ballot

**"Do I have to score every candidate?"**
No. Score the ones you have an opinion about; leave the rest blank (a blank counts as **0**). Scoring only your favorite (a "bullet vote") is perfectly valid — you're just choosing not to weigh in on the others. → [ways to fill out the ballot](../voting_styles/README.md)

**"Can I give two candidates the same score?"**
Yes — and this is a real advantage over ranking. If you honestly like two candidates equally, score them both a 5 (or both a 2). You're **never forced to invent a preference** you don't feel. → [Equal Support](../reference/are_equal_score_votes_discounted.md)

**"Isn't giving someone a 0 throwing my vote away?"**
No. A 0 is a real, expressed score — "I do not support this candidate" — not a non-vote. And because you score everyone *independently*, supporting your favorite never helps your worst choice. You literally **cannot split your own vote**. → [no "wasted" votes](../../../07_Concepts/topics/wasted_votes.md)

## About how it's counted

**"Isn't STAR just averaging the scores?"**
No — and this is the single most important thing to get. If STAR just added up (or averaged) scores, a bland candidate everyone scores a mild 3 could beat a candidate a *majority* scores 5. STAR adds the **automatic runoff**: after the scores pick the top two, it asks "**which of these two do more voters actually prefer?**" That majority check is exactly what an average can't do — it's why STAR elects the majority's choice, not the highest arithmetic mean. → [why two rounds](../the_count/STAR_Automatic_Runoff.md)

**"Is the runoff a second trip to the polls / a runoff election?"**
No. The "runoff" is **automatic** — it's computed from the same ballots you already cast, in the same count, in seconds. You vote once. (That's the "**A**" in ST**A**R: *Automatic* Runoff.) → [the Automatic Runoff](../the_count/STAR_Automatic_Runoff.md)

**"So a candidate everyone scores a middling 3 wins?"**
Only if no one is genuinely preferred over them. If a majority scores candidate A a 5 and the "safe" candidate B a 3, A and B may both reach the runoff — and then A wins, because more voters prefer A head-to-head. The runoff is precisely what stops a forgettable compromise from beating a majority favorite. → [runoff reversal](../../02_Examples/runoff_overturns_leader/README.md)

## About strategy ("won't people game it?")

**"Won't everyone just vote all 5s and 0s?"**
The runoff takes away much of the *reward* for that. In a pure score/average system, min-maxing (all 5s and 0s) is the winning move, so everyone does it. Under STAR, the final winner is decided by simple preference between the top two, so your honest in-between scores (a 3, a 4) still do real work, and **exaggerating gains nothing in the runoff**. It can still carry more weight in the Scoring Round ([honest limits](../properties_and_limits/STAR_honest_limits.md#6-strategic-scoring-normalization)). Simulations find STAR the most **strategy-resistant** of the common methods (honest voting is about as likely to help as to hurt). And the worst case is mild: if voters *did* all bullet-vote, STAR just behaves like [Approval voting](../../../04_Approval/01_Learn/approval_voting.md) — still a good method, not a broken one. → [strategic voting](../../../07_Concepts/topics/strategic_voting.md)

**"My favorite can't win — should I score my realistic choice a 5 instead?"**
No need. You can safely give your **true favorite a 5** *and* your realistic backup a **4**. Supporting your favorite can't hurt your backup, and supporting your backup can't hurt your favorite reaching the runoff. You almost never have to [betray your favorite](../properties_and_limits/favorite_betrayal_voting_301.md) — a trap that "pick one" and even RCV can force on you.

**"If I give my 2nd choice a 4, could that make them beat my 1st choice?"**
Almost never. In the runoff, your ballot backs whichever of the two finalists you scored *higher* — so if your favorite (5) and backup (4) are the two finalists, your vote goes to your favorite. Scoring the backup a 4 only helps them beat *other* candidates. (The honest caveat: in rare, constructed cases STAR can fail this "later-no-harm" guarantee — see [honest limits](../properties_and_limits/STAR_honest_limits.md) — but for how you'd actually vote, score your real preferences.)

## About the bigger picture

**"Isn't this the same as ranked-choice voting (RCV)?"**
No. The method usually *called* "RCV" in the US — **[RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV-IRV-Hare.md)** (instant-runoff) — uses a **ranked** ballot (1st, 2nd, 3rd) counted by round-by-round elimination; STAR uses a **scored** ballot (0–5) with an automatic runoff. Different ballot, different count, different behavior — STAR isn't instant-runoff. → [scores vs. ranks](../../../07_Concepts/scores_and_ranks/scores_vs_ranks.md)

**"Scoring is for restaurants and movies — is it serious enough for elections?"**
Scoring 0–5 is a *more* expressive, not less serious, way to say what you think — it captures both *who* you prefer and *how strongly*, which "pick one" throws away. It's the same intuition you already use everywhere; STAR just adds the runoff to make it a fair election method.

**"Is STAR actually used anywhere, or is it just a proposal?"**
Both, honestly. It's **really used** — for the internal and primary elections of organizations and political parties (the Multnomah County Democrats since 2019, and several Oregon state parties). It has **not** been adopted for a *government* election yet — recent Oregon ballot measures (Eugene and Oakridge, 2024) fell short — so it's a newer reform still making its case, which is fair to say plainly. The current, authoritative list is kept by the campaign: **[starvoting.org/elections](https://www.starvoting.org/elections)**. And you can run a real STAR election yourself today at [bettervoting.com](https://bettervoting.com).

**"Isn't it too complicated?"**
To vote: score some candidates 0–5 — done. To count: add the columns, take the top two, count which is preferred. It's two steps of grade-school arithmetic, and it's **[hand-countable](../hands_on/count_star_by_hand.md)** — genuinely *simpler* to tally than RCV, which needs round-by-round central counting.

## Still have a doubt?

- The mechanics in detail, with worked examples: [STAR FAQ](STAR_FAQ.md) · [the second round, FAQ](../the_count/STAR_second_round_FAQ.md)
- The honest weaknesses, stated plainly (no method is perfect): [STAR's honest limits](../properties_and_limits/STAR_honest_limits.md)
- Start from the top: [STAR — start here](../STAR_start_here.md) · try it: [count one by hand](../hands_on/count_star_by_hand.md) or run a poll at [bettervoting.com](https://bettervoting.com)
