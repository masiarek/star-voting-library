---
description: "Follow the Library’s tie-breaking procedure by hand. Compare head-to-head losses, five-star ratings, total stars and the final priority order."
---

# The Library's STAR Tie Rule, Step by Step

When a round of a STAR count comes out **exactly tied**, take the steps below in order. Stop at the first one that settles the tie. If nothing ties, you don't need them: the two candidates with the most stars advance, and the finalist more ballots prefer wins.

**Whose rule is this?** The STAR Voting Library's, and its STAR Labs use it too. It is Equal Vote's *Official Tiebreaker Protocol* as published in 2025. **BetterVoting has its own rule.** The two differ only when three or more choices tie for too few places in the runoff, and then they can elect different winners. [Compare all the versions](#other-versions-of-the-tie-rule).

New to STAR ties? [Start with the ice cream ties](ice_cream_ties.md), one tiny election for each step. **Writing election files or code?** Skip to [Where the order comes from](#where-the-order-comes-from-imported-elections) and [What you may set in a hand-written YAML](#what-you-may-set-in-a-hand-written-yaml).

<a id="the-ladder-both-rounds"></a>

## The tie steps in both rounds

```
SCORING ROUND  — which two go to the runoff?
  Add up the stars. The two with the most stars go on.
  └─ tie for a place in the runoff?
     S1. ONE ON ONE         — compare the tied choices in pairs. Whoever
                              LOST the most matchups is out. Repeat if needed.
                              ► BetterVoting SKIPS S1 when three or more tie.
     S2. FIVE-STAR RATINGS  — still tied? The one with the most 5s goes on.
     S3. A DRAW             — still tied? The first one drawn goes on.

AUTOMATIC RUNOFF  — which finalist wins?
  Count the votes. The finalist more ballots prefer wins.
  └─ equal votes?
     R1. TOTAL STARS        — the one with more stars wins.
     R2. FIVE-STAR RATINGS  — still tied? The one with the most 5s wins.
     R3. A DRAW             — still tied? The first one drawn wins.
```

**S** is the scoring round and **R** is the runoff. With these numbers, "step S2" can mean only one thing.

**The rules split at one point, marked ►.** When three or more tie for a place in the runoff, the Library starts at S1 and BetterVoting skips to S2. [The flowchart](ice_cream_ties.md#ice-cream-ties) shows the split as an arrow.

The same steps have other names in reports, files and older pages:

| Step | Name here | Other names | In the Library's report | `tieBreakType` in BetterVoting's JSON |
|---|---|---|---|---|
| **S1** | One on one | pairwise, head-to-head, matchups | Scoring Round: First tiebreaker | `head_to_head` |
| **S2** | Five-star ratings | five-star, most 5s | Scoring Round: Second tiebreaker | `five_star` |
| **S3** | A draw | lot order, lot number, random order | Tiebreaker: Lot Number Priority | `random` |
| **R1** | Total stars | score, total score | Automatic Runoff Round: First tiebreaker | `score` |
| **R2** | Five-star ratings | five-star, most 5s | Automatic Runoff Round: Second tiebreaker | `five_star` |
| **R3** | A draw | lot order, lot number, random order | Tiebreaker: Lot Number Priority | `random` |

**"Drawn first" means nearest the start of the lot order.** Lot number 1 beats lot number 2. [Breakfast](#example-breakfast-two-candidates-one-place) shows it with three ballots.

"Five-star" means "votes of the maximum score" (5 on a 0–5 ballot). **Equal Support** in the output is not a candidate. It counts the ballots that gave the two compared candidates the same score, so the numbers add up.

- **One election can tie twice.** [Ice Cream](#worked-example-ice-cream-6-flavors-ties-in-both-rounds) ties in both rounds, and each round uses its own steps.
- **The draw comes last** (S3 and R3). It is there so that a perfect tie still gives one winner, and so that anyone can repeat the count and get the same one.
- **Prefer a picture?** [The map of every tie case](../../../07_Concepts/topics/ties/why_contrived_tie_cases.md#a-map-of-every-tie-case-single-winner-star) is a flowchart with an example for each branch.

## Other versions of the tie rule

STAR has more than one published tie rule. The main ones start the same way when exactly **two** choices tie for a place in the runoff: compare those two and advance the one more ballots prefer. They part ways when **three or more** tie for too few places.

| Version | First check when three or more tie | Where you meet it |
|---|---|---|
| **This page:** [Equal Vote's 2025 protocol](https://web.archive.org/web/20250912011025/https://www.starvoting.org/ties) | Who lost the most one-on-one matchups? They are out. | This Library and its STAR Labs |
| [BetterVoting](https://docs.bettervoting.com/help/ties.html) | Who has the most five-star ratings? They advance. | Elections on BetterVoting. Equal Vote's old tie page now leads here too |
| [STAR specification v1.3](https://assets.nationbuilder.com/unifiedprimary/pages/501/attachments/original/1734730674/STAR_Voting_Technical_Specifications_V1.3.pdf) | Is one choice preferred over all the others? It advances. | Equal Vote's technical document |
| [Condorcet Tiebreaker](condorcet_tiebreaker.md) | Who won the most one-on-one matchups? They advance. | Optional, for hand counts |
| [Original starvote](#lh-vs-bettervoting-where-the-two-star-ladders-differ) | How many ballots prefer each tied choice, added over every matchup? The most advance. | Larry Hastings' counting program |

Both the 2025 protocol and BetterVoting's page call their rule "official", so the name alone doesn't tell you which one an election uses. [Three flavors tie](three_way_tie_rules.md) shows the same three ballots electing Vanilla under one rule and Mint under another.

**Running an election?** Say which version you use, in writing, before voting starts.

## Why it works this way

### Why the two rounds start differently

S1 and R1 are different on purpose. Each round breaks its tie with the *other* round's measure, because the measure that tied can't also separate the candidates.

- **Scoring Round:** the total stars are equal, so ask the runoff's question. Which candidate do more ballots prefer?
- **Automatic Runoff:** the preferences are equal, so go back to the total stars.

Both rounds then check five-star ratings (S2 and R2), and the draw comes last (S3 and R3).

### Count lost matchups, not votes

Step S1 takes each *pair* of tied candidates and asks which one more ballots prefer. Then it counts the matchups each candidate **lost**. It does not add up the ballots across all the pairs.

With two candidates tied, both ways of counting agree. With three or more they can differ. A candidate who loses *every* matchup can collect as many preference votes as the candidates who beat it, and could then advance on five-star ratings. So whoever lost the most matchups goes out first, and the rest are compared again before anyone moves to the next step.

A drawn matchup is a loss for neither side. That is why the step counts losses and not wins: a candidate with one win and one draw has lost nothing, while a candidate with one win and one loss has lost one. The Library engine and both STAR Labs count it this way ([what changed in December 2026](matchups_won_vs_preference_votes.md#matchups-lost-and-repeat)).

Read more in [Matchups won vs. preference votes](matchups_won_vs_preference_votes.md), which also covers the 2023 bug in the original starvote program, or follow [a worked case](../../03_Criteria/tie_break_ladder/cases/cases_pages/tie_break_ladder_matchups_eliminate_loser.md).

---

## Edge case: "five-star" is a *dead rung* when nobody scored the max

Steps S2 and R2 count votes equal to the **scale maximum** — literally `score == 5` on a 0–5 ballot. It is the top of the scale that counts, **not** the highest score any voter actually used. (In the engine: `_maximum_score_count_round`.) Two consequences that surprise people:

1. **If none of the tied candidates earned a single 5, the rung is inert.** It still runs, and the report still prints it, but every count is `0`, so it can't separate anyone — the tie falls straight through to the **lot**.
2. **It's the scale's max, not the field's max.** On a 0–9 ballot (`maximum_score: 9`) the same rung becomes a *nine-star* count. A cautious electorate that tops out at 4s hands the rung nothing to weigh, so each round is effectively one step shorter: S1 or R1, then **the draw**.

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

The **runoff** does the same thing: when the two finalists are tied head-to-head **and** tied on total score, five-star is consulted — but if neither finalist earned a 5, it reads `0–0` and the **lot** decides. (Constructed cases: `Alice,Ben / 5,1 / 0,4` → five-star breaks it; `Alice,Ben / 4,0 / 0,4` → no fives, lot decides. Both verified against the engine.)

**Why it matters.** The "deterministic tests settle almost everything, the lot is rare" framing holds for typical elections, where leading candidates attract *some* 5s. But in **low-score / conservative-grading** contests — or real data compressed onto a coarse scale that never reaches the top — the five-star rung can quietly do nothing, and the **draw decides more often than you might expect**. When you build or read a close example, check whether the tied candidates actually have max-score votes before crediting the outcome to five-star.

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
So this election tied **twice** — a three-way tie for the second finalist slot, then a two-way tie in the runoff — and resolved both *without* the lot: five-star ratings (S2) settled the first, and total stars (R1) settled the second. The file's `lot_numbers:` was present (carried over from BetterVoting) but **never consulted**. That is the normal case.

The draw decides only when every other step in that round is tied — e.g. a perfect symmetric election.

---

<a id="the-lot-order-the-floor-of-both-ladders"></a>

## The lot order (what the draw uses)

At S3 and R3, the engine consults a **lot order**: all the candidates, listed in the order they were drawn. **The tied candidate nearest the start of the list wins.** Number the list from 1, and the *smaller* number wins. (In code this is the `LotNumberTiebreaker`, and the first name is index 0. The engine's reports call it the "highest-priority" lot number. That means drawn first, not the biggest number.)

### Example: Breakfast, two candidates, one place

[Breakfast](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=breakfast) has three ballots ([BV2303, `g2vym7`](../../02_Examples/voting_lab/cases/cases_pages/bv2303_g2vym7_lab_breakfast.md)):

| Ballot | Waffles | Toast | Eggs |
|---|---:|---:|---:|
| 1 | 5 | 4 | 0 |
| 2 | 5 | 0 | 4 |
| 3 | 3 | 2 | 2 |
| **Total stars** | **13** | **6** | **6** |

Waffles advances. Toast and Eggs tie for the second place, so the steps run:

- **S1, one on one:** one ballot prefers Toast, one prefers Eggs and one scores them the same. Still tied, 1–1.
- **S2, five-star ratings:** neither has a 5. Still tied, 0–0.
- **S3, a draw:** the draw for this election was Toast, Waffles, Eggs.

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

- **The draw is last.** The other steps settle almost everything first. Don't reach for `lot_numbers` to explain a winner unless the output literally shows a lot tiebreaker firing.
- **First in the list wins.** The tied candidate nearest the start of `lot_numbers` (or the leftmost ballot column, if omitted) wins the tie.
- **Two rounds, two sets of steps.** Scoring round: S1 one on one → S2 five-star ratings → S3 a draw. Runoff: R1 total stars → R2 five-star ratings → R3 a draw. An election can break ties in both.
- **Five-star needs actual 5s.** S2 and R2 count votes of the *scale maximum* (5). If no tied candidate earned one, it reads 0–0 and the tie drops to the lot — common in low-score elections. See "dead rung" above.
- **Imported files carry the order; hand-written files usually don't need to.**
- **`-` / blank = 0.** A blank or marker cell counts as score 0 (no support); it doesn't affect the tie steps beyond its zero contribution.

---

## LH vs BetterVoting — where the two STAR ladders differ

The steps on this page belong to the **STAR Voting Library**. Its Python engine is a modified version of **Larry Hastings’ starvote (LH)**. With two candidates tied for one place, both programs and **BetterVoting (BV)** first compare those two candidates head to head. With more candidates competing for too few places, the programs ask different questions.

| Program | First check when three or more are tied at the cutoff | Final fallback |
|---|---|---|
| Library | Eliminate by head-to-head losses and repeat within the remaining group. | Use the supplied order, falling back to column order in the Library wrapper. |
| Original LH | Add how many ballots prefer each tied choice to each other tied choice. | By default, derive a repeatable order from the ballots and a counter. |
| BetterVoting | Count scores of exactly five stars. [The project explains why](https://github.com/Equal-Vote/bettervoting/issues/1379#issuecomment-4939942554). | Generate a repeatable shuffle using the race ID, raw ballot count and original candidate order. |

If a comparison still leaves more candidates than places, the Library and LH check fives before using the fallback. All three resolve a tied runoff by total stars, then fives, then priority.

**BetterVoting’s shuffle is reproducible.** Its [implementation](https://github.com/Equal-Vote/bettervoting/blob/4b2d42732587b2c37ae1c08e1ad5a279fb4eead2/packages/backend/src/Tabulators/shuffleCandidatesForRandomTiebreak.ts#L31-L43) uses a seed. Keep the same version and inputs to regenerate the order, or [read the saved order](tie_breaking_JSON.md). A new race or a changed raw ballot count can give a different order. [Issue #1417](https://github.com/Equal-Vote/bettervoting/issues/1417) is closed. [Issue #1063](https://github.com/Equal-Vote/bettervoting/issues/1063) proposes a different way of fixing priority.

[Three flavors tie](three_way_tie_rules.md) shows why even the same order can produce different winners. The draw only ordered two candidates who both advanced. To see what decided a result, read the steps for each round. [Issue #1432](https://github.com/Equal-Vote/bettervoting/issues/1432) concerns how to show that explanation. [Try the nine counts](tie_cases.html) to see which steps matter.

---

## See also

- [Tie-Breaking: STAR vs. RCV-IRV](../../../07_Concepts/topics/ties/tiebreaking_star_vs_irv.md): why strict ranks make ties *harder*, not easier.
- [How the Count Works — STAR vs RCV-IRV, Step by Step](../../../07_Concepts/topics/tabulation_star_vs_irv.md).
- [Tie-Breaking in BetterVoting JSON — Format & Mapping to YAML](tie_breaking_JSON.md), and the [JSON→YAML converter](../../../YAML_library/1_positive/01_convert_json_yaml.py) that carries the draw over.
- [BetterVoting’s published tie rules](https://docs.bettervoting.com/help/ties.html) and [four-program comparison](tie_comparison_study.md).
- **[Equal Vote's optional *Condorcet Tiebreaker*](condorcet_tiebreaker.md)** (a **third** protocol — an alternative to the recommended 5-Star Tiebreaker for *hand counts*: matches-won → total preference votes → win margin → random). It is a **tiebreaker, not Condorcet compliance** — it only fires on an actual tie, and a candidate who never reaches the runoff can't be rescued by it, so STAR stays not Condorcet-compliant. Its rung 2 (preference votes / margin) differs from the Library’s (five-star), so on a genuine tie it can pick a different winner than either LH or BetterVoting. Worked on two examples, with the compliance-vs-tiebreaker distinction, on that page (source: <https://www.starvoting.org/condorcet_tiebreaker>).
- **Every method's ladders, engine by engine:** [Tiebreak ladders](../../../07_Concepts/tabulation_engines/tiebreak_ladders.md) — this page's two STAR ladders in one table beside Ranked Robin, RCV-IRV, Approval, Plurality, and the PR family, across every engine this library reaches.
- Glossary: **Tiebreaker**, **Head-to-head / pairwise**, **Automatic runoff**, **Equal Support** — [Glossary — voting methods & criteria](../../../07_Concepts/GLOSSARY.md)
- Equal-score handling in the runoff: ["Aren't Equal-Score Votes Just Discounted?"](../reference/are_equal_score_votes_discounted.md) · demo [`equal_support_runoff_demo.yaml`](../../02_Examples/cases/equal_support_runoff_demo.yaml)
- Converter + engine wiring and the full test matrix (perm, `tieBreakOrder`, no-sequence, manual override, column-order fallback, and the non-vacuous self-check): [`tests/test_lot_number_tiebreak.py`](../../../STARVote_LH_tabulation_engine/tests/test_lot_number_tiebreak.py)

Level **301**.
