# Equal & opposite — the equally weighted vote, made runnable

**Can two extra voters leave the lead unchanged?** [Try Ice cream in the STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=surprise&report=steps#balance). Start with Vanilla winning 3–2. Predict what happens when two new voters give every flavor opposite scores, then add both ballots together.

| Ballot | Vanilla | Chocolate | Mint | Runoff vote |
|---|---:|---:|---:|---|
| First new voter | 5 | 2 | 1 | Vanilla |
| Opposite voter | 0 | 3 | 4 | Chocolate |
| **Stars added** | **5** | **5** | **5** | **One vote each** |

Vanilla wins 4–3. The vote count changed, but the lead stayed at one. Notice that the second voter likes Mint best. Which of the two finalists did they score higher?

This illustrates the Equal Vote Coalition’s [Test of Balance](../../01_Learn/properties_and_limits/equally_weighted_vote.md). The six-candidate example below shows how it works for every pair of choices. [What about a tiebreak?](#what-if-a-tiebreak-is-needed)

**▶ Live on BetterVoting:** base — [vote](https://bettervoting.com/36f4v2) · **[results ↗](https://bettervoting.com/36f4v2/results)** (`36f4v2`, BV2219) · plus-cancel — [vote](https://bettervoting.com/q8q9m7) · **[results ↗](https://bettervoting.com/q8q9m7/results)** (`q8q9m7`, BV2220). Two elections differing only by the two mirror ballots — both elect Comet.

→ Related: [the spoiler effect](../../../07_Concepts/topics/spoiler_effect.md) (what an *unequal* vote causes) · [the Equal Vote scorecard](../../../method_comparisons/single_winner_scorecard/README.md) (row 1: "spoiler / vote splitting").

---

## The two mirror ballots

Six candidates — **Astra, Bolt, Comet, Dune, Echo, Flux** — on a 0–5 ballot. Two voters disagree on *every* one; each candidate's two scores sum to 5 (an opposite score is `5 − s`):

| Candidate | Voter A | Voter B | Sum |
|---|:--:|:--:|:--:|
| Astra | 2 | 3 | 5 |
| Bolt | 1 | 4 | 5 |
| Comet | 0 | 5 | 5 |
| Dune | 1 | 4 | 5 |
| Echo | 5 | 0 | 5 |
| Flux | 4 | 1 | 5 |

A **margin** is the difference between the two counts. Check both kinds of margin.

- **Stars.** Every candidate gains five stars. The gaps between totals stay the same.
- **Votes.** For any pair scored differently, one new ballot favors each side. If the first voter gives two choices equal scores, the opposite voter does too. For instance, Bolt and Dune each get 1 from the first voter and 4 from the second. Neither voter prefers one to the other.

## The demonstration — before and after

**Before** ([`bv2219_…_base.yaml`](cases/bv2219_36f4v2_equal_opposite_base.yaml)) — three voters, a decisive STAR winner:

```
Scoring Round
   Comet  -- 14 -- First place
   Echo   -- 12 -- Second place
   Astra  --  9      Bolt -- 7      Dune -- 3      Flux -- 1
 Comet and Echo advance.
Automatic Runoff
   Comet  -- 2 -- First place   vs   Echo -- 1        → Comet wins
```

**After** ([`bv2220_…_plus_cancel.yaml`](cases/bv2220_q8q9m7_equal_opposite_plus_cancel.yaml)) — the same three voters **plus** the two mirror ballots:

```
Scoring Round
   Comet  -- 19 -- First place        (14 + 5)
   Echo   -- 17 -- Second place       (12 + 5)
   Astra  -- 14   Bolt -- 12   Dune -- 8   Flux -- 6      (each +5)
 Comet and Echo advance.
Automatic Runoff
   Comet  -- 3 -- First place   vs   Echo -- 2        → Comet wins
```

**Comet wins both times.** Its lead over Echo stays at two stars and one runoff vote. Check the [original count](cases/cases_tabulated/bv2219_36f4v2_equal_opposite_base_tabulated.txt) and the [count with both ballots added](cases/cases_tabulated/bv2220_q8q9m7_equal_opposite_plus_cancel_tabulated.txt).

## Why a clear-winner base, and not just the two ballots?

The [two mirror ballots by themselves](../../01_Learn/properties_and_limits/equally_weighted_vote.md#the-picture-two-exactly-opposite-ballots) give all six candidates 5 stars each. Every head-to-head comparison ties. Only Comet and Echo receive a five-star rating, so the Library’s five-star check picks them as finalists. Their runoff ties and the draw decides the winner. Starting with three more ballots lets us see whether a clear lead survives.

## What if a tiebreak is needed?

**Optional challenge.** Keep the Ice cream draw order with Chocolate ahead of Vanilla. Start a different election with just two ballots in Vanilla, Chocolate, Mint order. They are **5, 4, 0** and **4, 5, 0**.

| Check | Two starting ballots | Add the opposite pair above |
|---|---|---|
| Stars for Vanilla and Chocolate | 9–9 | 14–14 |
| Runoff votes | 1–1 | 2–2 |
| Five-star ratings | 1–1 | 2–1 |
| Winner with the Lab rules | Chocolate by draw | Vanilla by five-star ratings |

The new ballots preserve every score difference and head-to-head margin. They add a five-star rating to Vanilla alone. That can decide a [tiebreak](../../01_Learn/Tie_Breaking_STAR/README.md) even when the two finalists stay tied on stars and votes.

## The parallel in ranked methods

Balance isn't unique to scores. A ranked ballot and its **exact reverse** also cancel: in every head-to-head pair, one ballot's `X > Y` is met by the other's `Y > X`, so the pairwise margin is unchanged. So [Ranked Robin](../../../05_Ranked_Robin/01_Learn/ranked_robin.md) passes the Test of Balance too. The method that *fails* it is [Choose-One](../../../07_Concepts/topics/plurality.md): a single mark can only *add* to one candidate, never subtract — there is no ballot anyone can cast to cancel it, which is exactly why plurality splits votes. ([RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV_IRV_equal_vote.md) is the subtle one — opposite ballots don't reliably cancel under sequential elimination.)

## Files

| Case | What it shows |
|---|---|
| base — [tabulated report](cases/cases_tabulated/bv2219_36f4v2_equal_opposite_base_tabulated.txt) · [`.yaml`](cases/bv2219_36f4v2_equal_opposite_base.yaml) | the base election — Comet wins 2–1 |
| plus-cancel — [tabulated report](cases/cases_tabulated/bv2220_q8q9m7_equal_opposite_plus_cancel_tabulated.txt) · [`.yaml`](cases/bv2220_q8q9m7_equal_opposite_plus_cancel.yaml) | base + two mirror ballots — Comet still wins, 3–2 |

*Source of the demonstration: Equal Vote Coalition, "Equally Weighted Vote" (the Test of Balance, after Mark Frohnmayer). Cast renamed here (Astra…Flux) for a fresh example. Live on BetterVoting as **BV2219** ([`36f4v2`](https://bettervoting.com/36f4v2/results)) and **BV2220** ([`q8q9m7`](https://bettervoting.com/q8q9m7/results)) — two STAR elections that reproduce the same Comet wins. BetterVoting's own STAR count agrees with the engine on both (Comet, scores 14 and 19); the frozen exports are `bv2219_…_base_bv_export.json` and `bv2220_…_plus_cancel_bv_export.json`.*
