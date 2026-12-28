---
title: "STAR Voting tie-breaking rules for scoring and runoff rounds"
description: "Follow the Library’s tie-breaking procedure by hand. Compare head-to-head losses, five-star ratings, total stars and the final priority order."
---

# STAR Tie-Breaking — The Full Chain

**New to STAR ties?** [Start with three small examples](README.md#which-round-tied). Then use this page to check the full sequence.

**Which rules are shown here?** These are the STAR Voting Library’s steps. The [software comparison](tie_comparison_study.md) explains where BetterVoting and the original starvote program differ. When earlier steps leave a tie unresolved, use the first eligible name in the priority order.

> **Read this first — everything on this page is the *tie* path.** It only runs when a round comes out **exactly tied**. The normal count has no pairwise-vs-score juggling: the **Scoring Round** just adds up the scores (top two advance), and the **Automatic Runoff** is just the head-to-head (the finalist more voters scored higher wins). The ladders below are what happens *only when* one of those two steps is a dead heat — and that context is exactly why each round then borrows the *other* round's measure (see ["Why the swap"](#the-ladder-both-rounds) below).

→ Builds on the **Automatic Runoff** and **Head-to-head / pairwise** glossary entries · cross-method: [Tie-Breaking: STAR vs. RCV-IRV](../../../07_Concepts/topics/ties/tiebreaking_star_vs_irv.md) (why strict ranks make ties *harder*, not easier) · JSON-side companion: [Tie-Breaking in BetterVoting JSON — Format & Mapping to YAML](tie_breaking_JSON.md) (format & mapping) · related: [How the Count Works — STAR vs RCV-IRV, Step by Step](../../../07_Concepts/topics/tabulation_star_vs_irv.md) · operational companions: the JSON→YAML converter ([`YAML_library/1_positive/01_convert_json_yaml.py`](../../../YAML_library/1_positive/01_convert_json_yaml.py)) and its tests ([`tests/test_lot_number_tiebreak.py`](../../../STARVote_LH_tabulation_engine/tests/test_lot_number_tiebreak.py)) · Level **301**.

---

## Why tie-breaking gets complicated fast

A STAR election has **two rounds** — a **Scoring Round** (pick the top two finalists) and an **Automatic Runoff** (the two finalists go head-to-head). A tie can happen in **either** round, and each round has its **own** ladder of tiebreakers. So a single election can break ties more than once, in two different places, by two different rules. (The worked example below does exactly that.)

The thing to hold onto: **the random "lot" order is the *last* resort, not the first.** Almost everything is settled by deterministic tests before the lot is ever consulted. The lot exists only so that a genuinely perfect tie still produces a single, *reproducible* winner instead of an error.

---

## The ladder (both rounds)

```
SCORING ROUND  — choose the two finalists
  0. The two candidates with the most stars advance.
  └─ tie for the last finalist slot?
     1. PAIRWISE     — compare the tied candidates head to head; whoever
                       LOST the most matchups is eliminated, repeat as needed
     2. FIVE-STAR    — still tied? advance whoever has the most score-5 votes
     3. LOT ORDER    — still tied? the tied candidate drawn first advances

AUTOMATIC RUNOFF  — choose the winner from the two finalists
  0. The finalist preferred head-to-head (more ballots scored higher) wins.
  └─ tie?
     1. SCORE        — the higher total score wins
     2. FIVE-STAR    — still tied? the most score-5 votes wins
     3. LOT ORDER    — still tied? the finalist drawn first wins
```

**"Drawn first" means nearest the start of the lot order.** Lot number 1 beats lot number 2. [Breakfast](#example-breakfast-two-candidates-one-place) shows it with three ballots.

**The same two ladders as a picture:** [a map of every tie case](../../../07_Concepts/topics/ties/why_contrived_tie_cases.md#a-map-of-every-tie-case-single-winner-star) — a flowchart of every branch from a clean win down to the lot, each one with the probe case that isolates it.

Note the two ladders are **not** identical. In the Scoring Round, pairwise is the *first* tiebreaker; in the Runoff, total score is the first tiebreaker. Five-star is the second tiebreaker in both. The lot is the floor of both.

> **A matchup is not a preference vote — and with three or more tied they differ.** The rung asks, for each *pair* of tied candidates, which one more **ballots** preferred, and then counts pairs. It does not add up how often a candidate was the preferred one across all pairs. With exactly two tied the two readings coincide (one pair, one comparison). With three or more they can disagree, and the disagreement is not academic: a candidate who loses *every* head-to-head can collect the same preference-vote total as candidates who win theirs, and then be advanced by the five-star rung. The protocol closes that door by making the rung **eliminative** — whoever loses the most matchups goes out, and the survivors are compared again before anyone faces the next rung. A drawn matchup is a loss for neither side, which is why the rung counts *losses* and not wins: a candidate who won one and drew one has lost nothing, while a candidate who won one and lost one has. The engine and both STAR Labs count it this way ([what changed in December 2026](matchups_won_vs_preference_votes.md#matchups-lost-and-repeat)). Full treatment, including the 2023 upstream bug this is the other half of: [Matchups won vs. preference votes](matchups_won_vs_preference_votes.md); worked case: [the probe](../../03_Criteria/tie_break_ladder/cases/cases_pages/tie_break_ladder_matchups_eliminate_loser.md).

> **Why the swap — the elegant part.** Each round breaks its tie with the *other* round's yardstick, because **the measure that tied can't be the one that separates**. The Scoring Round ranks by *total score*, so a scoring-round tie means the scores are **equal** — score can't break it, so STAR asks the runoff's question instead: *whom do more voters prefer head-to-head?* (**pairwise**). The Runoff decides by *head-to-head preference*, so a runoff tie means the preference is **equal** — preference can't break it, so STAR falls back to the scoring round's measure: *who had the higher total score?* (**score**). (Put differently: pairwise *is* the runoff, so it can't also break the runoff; score *is* the scoring round, so it can't also break the scoring round.) Only after that shared **five-star** rung, and finally the **lot**.

"Five-star" means "votes of the maximum score" (5 on a 0–5 ballot). **Equal Support** in the output is not a candidate — it's the no-preference bucket (ballots that scored the two compared candidates the same), shown so the pairwise math adds up.

---

## Edge case: "five-star" is a *dead rung* when nobody scored the max

The five-star rung counts votes equal to the **scale maximum** — literally `score == 5` on a 0–5 ballot. (In the engine this is `_maximum_score_count_round`, which compares each score to `maximum_score`, the *option* — **not** the highest score any voter actually used.) Two consequences that surprise people:

1. **If none of the tied candidates earned a single 5, the rung is inert.** It still runs, and the report still prints it, but every count is `0`, so it can't separate anyone — the tie falls straight through to the **lot**.
2. **It's the scale's max, not the field's max.** On a 0–9 ballot (`maximum_score: 9`) the same rung becomes a *nine-star* count. A cautious electorate that tops out at 4s hands the rung nothing to weigh, so the ladder is effectively one rung shorter: pairwise/score → **lot**.

The same two ballots, capped a single point apart, decide the second finalist by two different rules — five-star in one, the lot in the other:

```
 FIVE-STAR PRESENT (a 5 exists)              NO FIVES (all scores ≤ 4)
   Alice,Ben,Cara                              Alice,Ben,Cara
   5,5,3                                        4,4,2
   5,1,3                                        4,0,2

 Ben & Cara tie 6–6; pairwise 1–1            Ben & Cara tie 4–4; pairwise 1–1
 Second tiebreaker — FIVE-STAR:              Second tiebreaker — FIVE-STAR:
   Ben  1  → advances (Second place)            Ben 0, Cara 0  → STILL TIED
                                              *** No lot numbers provided …
                                              [Tiebreaker: Lot Number Priority]
                                                Resolved: Ben (by lot / column order)
```

The **runoff** ladder does the same thing: when the two finalists are tied head-to-head **and** tied on total score, five-star is consulted — but if neither finalist earned a 5, it reads `0–0` and the **lot** decides. (Constructed cases: `Alice,Ben / 5,1 / 0,4` → five-star breaks it; `Alice,Ben / 4,0 / 0,4` → no fives, lot decides. Both verified against the engine.)

**Why it matters.** The "deterministic tests settle almost everything, the lot is rare" framing holds for typical elections, where leading candidates attract *some* 5s. But in **low-score / conservative-grading** contests — or real data compressed onto a coarse scale that never reaches the top — the five-star rung can quietly do nothing, and the **lot decides more often than the ladder's length suggests**. When you build or read a close example, check whether the tied candidates actually have max-score votes before crediting the outcome to five-star.

Mnemonic worth keeping: **"it counts fives, not fours"** — an equal or absent five-star count never steps down to the 4s, it drops to the lot. (akas for the term: broken / missing / empty / phantom rung.)

**The engine flags it.** When a tie falls all the way to the lot, the Library engine prints a `[Lot-decided tie — rare]` callout — the same spirit as the `[Divergence from STAR]` flag — so this uncommon "the ballots didn't decide, the lot did" event is named, not buried in the tiebreak trace.

Runnable cases (all verified in the test suite): [the dead-rung tie-break cases](../../03_Criteria/tie_break_dead_rung/README.md) — five-star-breaks vs no-fives-→-lot, in both the scoring round and the runoff, including the **cap ladder** (the same tie at cap 4 / 3 / 2, all falling to the lot). Spin up more with the [dead-rung scenario generator](../../../STARVote_LH_tabulation_engine/tools_adam/generate_dead_rung_scenarios.md) (`--rung alive|dead|tied`, `--cap`, `--adversarial-lot`).

---

## Worked example — Ice Cream, 6 flavors (ties in *both* rounds)

Two ballots, six flavors. This is the canonical "it tied twice" case — and, importantly, **the lot order is never reached**; deterministic tests settle everything. It is now a **live, BV-backed case:** **[Ice cream ladder — BV2180, `fp62p2`](../../03_Criteria/tie_break_ladder/bv2180_fp62p2_ice_cream_ladder.md)** ([results ↗](https://bettervoting.com/fp62p2/results)) — LH and BetterVoting agree, precisely because no random rung is reached.

<!-- report:bv2180_fp62p2_ice_cream_ladder -->
```text
[Divergence from STAR]
  STAR                   = Strawberry
  Choose-One (Plurality) = Chocolate Chip   (differs from STAR)
  Approval               = Chocolate   (differs from STAR)

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 2 ballots.
Chocolate,Chocolate Chip,Fudge Brownie,Vanilla,Strawberry,Mango
        4,             5,            4,      1,         2,    -
        1,             0,            0,      4,         5,    4
  ('-' = left blank / abstained; '0' = scored zero — both count as 0 stars.)

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Strawberry     -- 7 -- First place
   Chocolate      -- 5 -- Tied for second place
   Chocolate Chip -- 5 -- Tied for second place
   Vanilla        -- 5 -- Tied for second place
   Fudge Brownie  -- 4
   Mango          -- 4
 Strawberry advances, but there's a three-way tie for second.

[STAR Voting: Scoring Round: First tiebreaker]
 Compare the tied candidates head to head.
 Whoever lost the most matchups is eliminated.
   Chocolate      -- 0 lost -- Tied for second place
   Chocolate Chip -- 0 lost -- Tied for second place
   Vanilla        -- 0 lost -- Tied for second place
   Equal Support  -- 0
 There's still a three-way tie for second.
 Every head-to-head among the tied candidates is a draw, so none of them lost a matchup.

[STAR Voting: Scoring Round: Second tiebreaker]
 The candidate with the most votes of score 5 advances.
   Chocolate Chip -- 1 -- Second place
   Chocolate      -- 0
   Vanilla        -- 0
 Strawberry and Chocolate Chip advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Chocolate Chip -- 1 -- Tied for first place
   Strawberry     -- 1 -- Tied for first place
   Equal Support  -- 0
 There's a two-way tie for first.

[STAR Voting: Automatic Runoff Round: First tiebreaker]
 The highest-scoring candidate wins.
   Strawberry     -- 7 -- First place
   Chocolate Chip -- 5
 Strawberry wins.

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Strawberry
```
<!-- /report -->
So this election tied **twice** — a three-way tie for the second finalist slot, then a two-way tie in the runoff — and resolved both *without* the lot: five-star settled the first, total score settled the second. The file's `lot_numbers:` was present (carried over from BetterVoting) but **never consulted**. That is the normal case.

The lot only decides when pairwise **and** score **and** five-star are *all* tied — e.g. a perfect symmetric election.

---

## The lot order (the floor of both ladders)

When the ladder bottoms out, the engine consults a **lot order**: all the candidates, listed in the order they were drawn. **The tied candidate nearest the start of the list wins.** Number the list from 1, and the *smaller* number wins. (In code this is the `LotNumberTiebreaker`, and the first name is index 0. The engine's reports call it the "highest-priority" lot number. That means drawn first, not the biggest number.)

### Example: Breakfast, two candidates, one place

[Breakfast](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=breakfast) has three ballots ([BV2303, `g2vym7`](../../02_Examples/voting_lab/cases/cases_pages/bv2303_g2vym7_lab_breakfast.md)):

| Ballot | Waffles | Toast | Eggs |
|---|---:|---:|---:|
| 1 | 5 | 4 | 0 |
| 2 | 5 | 0 | 4 |
| 3 | 3 | 2 | 2 |
| **Total stars** | **13** | **6** | **6** |

Waffles advances. Toast and Eggs tie for the second place, and the ladder runs:

1. **Pairwise:** one ballot prefers Toast, one prefers Eggs and one scores them the same. Still tied, 1–1.
2. **Five-star:** neither has a 5. Still tied, 0–0.
3. **Lot order:** the draw for this election was Toast, Waffles, Eggs.

| Lot number | Candidate | In this tie? |
|---:|---|---|
| 1 | Toast | Yes. Drawn before Eggs, so **Toast advances** |
| 2 | Waffles | No. Waffles is already a finalist |
| 3 | Eggs | Yes. Drawn after Toast, so Eggs is out |

Waffles then beats Toast 3–0. If Eggs had been drawn before Toast, Eggs would have advanced, and Waffles would have won 3–0 all the same.

**See it step by step:** [level 3, Breakfast](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=3&part=2) opens one check at a time.

### Why draw it in advance

An organizer can draw an order in advance and publish it. Saving that order allows an independent reader to replay the last step. Other programs can generate a repeatable order at counting time.

---

## Where the order comes from (imported elections)

BetterVoting generates a repeatable order for a given set of inputs. Its export can record that order as `Results[].perm` or per-candidate `tieBreakOrder`. The converter maps candidate IDs to the Library’s `lot_numbers`. This preserves priority. The two programs can still choose different finalists earlier in the count. An example of the converted field follows.

```yaml
lot_numbers: [Strawberry, Fudge Brownie, Mango, Chocolate Chip, Vanilla, Chocolate]
```

The exact JSON fields, the field-by-field mapping, the fallbacks, and the worked Ice Cream mapping are in the companion page: **[Tie-Breaking in BetterVoting JSON — Format & Mapping to YAML](tie_breaking_JSON.md)**.

---

## What you may set in a hand-written YAML

`lot_numbers:` is **optional**. Two cases:

**You provide it.** Write an inline list of `cand_id`s in the order they were drawn. The first one wins a tie:

```yaml
lot_numbers: [Strawberry, Fudge Brownie, Mango, Chocolate Chip, Vanilla, Chocolate]
```

- Entries must be existing `cand_id`s — i.e. the names in the ballot header.
- Only the relative order among the *tied* candidates matters, but listing **all** candidates is the clear, safe habit (and matches what the converter writes).
- It can sit at the **race** level (normal) or the **election** level; the race value wins if both are present.

**You omit it.** The engine **uses the CSV ballot-column order** as the lot order — i.e. left-to-right, so the **first column wins** a pure lot tie. This is a deliberate, deterministic fallback, not randomness.

### When to set it vs. omit it

| Situation | Recommendation |
|---|---|
| Imported real election (BetterVoting) | **Always carry the provider's order.** The converter does this automatically — don't hand-edit it. Reproducibility/audit depends on it. |
| Hand-written teaching demo | **Usually omit.** Keep the example small enough that ties resolve before the lot (the Ice Cream case), or accept column order as the tiebreak. |
| Demo that *shows* a lot-decided tie | **Set it explicitly**, so the lesson is pinned and obvious (a symmetric tie where only the lot can decide). |

The practical upshot: for most hand-built examples you never write `lot_numbers` at all, because well-chosen small ballots either avoid a lot tie or the column-order fallback is exactly what you want.

---

## Quick rules

- **Lot order is last.** Pairwise / score / five-star resolve almost everything first. Don't reach for `lot_numbers` to explain a winner unless the output literally shows a lot tiebreaker firing.
- **First in the list wins.** The tied candidate nearest the start of `lot_numbers` (or the leftmost ballot column, if omitted) wins the tie.
- **Two rounds, two ladders.** Scoring Round: pairwise → five-star → lot. Runoff: score → five-star → lot. An election can break ties in both.
- **Five-star needs actual 5s.** That rung counts votes of the *scale maximum* (5). If no tied candidate earned one, it reads 0–0 and the tie drops to the lot — common in low-score elections. See "dead rung" above.
- **Imported files carry the order; hand-written files usually don't need to.**
- **`-` / blank = 0.** A blank or marker cell counts as score 0 (no support); it doesn't affect the tiebreak ladder beyond its zero contribution.

---

## LH vs BetterVoting — where the two STAR ladders differ

The ladder on this page belongs to the **STAR Voting Library**. Its Python engine is a modified version of **Larry Hastings’ starvote (LH)**. With two candidates tied for one place, both programs and **BetterVoting (BV)** first compare those two candidates head to head. With more candidates competing for too few places, the programs ask different questions.

| Program | First check when three or more are tied at the cutoff | Final fallback |
|---|---|---|
| Library | Eliminate by head-to-head losses and repeat within the remaining group. | Use the supplied order, falling back to column order in the Library wrapper. |
| Original LH | Add how many ballots prefer each tied choice to each other tied choice. | By default, derive a repeatable order from the ballots and a counter. |
| BetterVoting | Count ratings of exactly five stars. [The project explains why](https://github.com/Equal-Vote/bettervoting/issues/1379#issuecomment-4939942554). | Generate a repeatable shuffle using the race ID, raw ballot count and original candidate order. |

If a comparison still leaves more candidates than places, the Library and LH check fives before using the fallback. All three resolve a tied runoff by total stars, then fives, then priority.

**BetterVoting’s shuffle is reproducible.** Its [implementation](https://github.com/Equal-Vote/bettervoting/blob/4b2d42732587b2c37ae1c08e1ad5a279fb4eead2/packages/backend/src/Tabulators/shuffleCandidatesForRandomTiebreak.ts#L31-L43) uses a seed. Keep the same version and inputs to regenerate the order, or [read the saved order](tie_breaking_JSON.md). A new race or a changed raw ballot count can give a different order. [Issue #1417](https://github.com/Equal-Vote/bettervoting/issues/1417) is closed. [Issue #1063](https://github.com/Equal-Vote/bettervoting/issues/1063) proposes a different way of fixing priority.

[Three flavors tie](three_way_tie_rules.md) shows why even the same order can produce different winners. The draw only ordered two candidates who both advanced. To see what decided a result, read the steps for each round. [Issue #1432](https://github.com/Equal-Vote/bettervoting/issues/1432) concerns how to show that explanation. [Try the nine counts](tie_cases.html) to see which steps matter.

---

## See also

- [BetterVoting’s published tie rules](https://docs.bettervoting.com/help/ties.html) and [four-program comparison](tie_comparison_study.md).
- **[Equal Vote's optional *Condorcet Tiebreaker*](condorcet_tiebreaker.md)** (a **third** protocol — an alternative to the recommended 5-Star Tiebreaker for *hand counts*: matches-won → total preference votes → win margin → random). It is a **tiebreaker, not Condorcet compliance** — it only fires on an actual tie, and a candidate who never reaches the runoff can't be rescued by it, so STAR stays not Condorcet-compliant. Its rung 2 (preference votes / margin) differs from the Library’s (five-star), so on a genuine tie it can pick a different winner than either LH or BetterVoting. Worked on two examples, with the compliance-vs-tiebreaker distinction, on that page (source: <https://www.starvoting.org/condorcet_tiebreaker>).
- **Every method's ladders, engine by engine:** [Tiebreak ladders](../../../07_Concepts/tabulation_engines/tiebreak_ladders.md) — this page's two STAR ladders in one table beside Ranked Robin, RCV-IRV, Approval, Plurality, and the PR family, across every engine this library reaches.
- Glossary: **Tiebreaker**, **Head-to-head / pairwise**, **Automatic runoff**, **Equal Support** — [Glossary — voting methods & criteria](../../../07_Concepts/GLOSSARY.md)
- Equal-score handling in the runoff: ["Aren't Equal-Score Votes Just Discounted?"](../reference/are_equal_score_votes_discounted.md) · demo [`equal_support_runoff_demo.yaml`](../../02_Examples/cases/equal_support_runoff_demo.yaml)
- Converter + engine wiring and the full test matrix (perm, `tieBreakOrder`, no-sequence, manual override, column-order fallback, and the non-vacuous self-check): [`tests/test_lot_number_tiebreak.py`](../../../STARVote_LH_tabulation_engine/tests/test_lot_number_tiebreak.py)
