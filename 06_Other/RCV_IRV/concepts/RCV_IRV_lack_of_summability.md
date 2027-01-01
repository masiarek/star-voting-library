---
title: "RCV-IRV and summability across precincts"
---

<a id="irv-is-not-summable-every-ballot-must-be-counted-centrally"></a>

# RCV-IRV and summability across precincts

**First-choice totals add across precincts. They tell us who is last in round one.** Later transfers require the rankings or more information from the precincts.

> **Applies to:** **all** sequential-elimination variants — [Hare](RCV-IRV-Hare.md), [BTR](variants/RCV-IRV-BTR.md), [Coombs](variants/RCV-IRV-Coombs.md), [Baldwin/Nanson](variants/RCV-IRV-Baldwin-Nanson.md), and STV — since every one of them depends on elimination order. The **summable** alternatives are the pairwise [Ranked Robin](../../../05_Ranked_Robin/01_Learn/ranked_robin.md) (precinct matrices just add up) and positional methods. See [Which RCV-IRV?](variants/RCV_IRV_variants.md).

> The practical question is what each precinct can report once, before anyone knows the order of elimination.

→ Cross-method **topic hub**: [Summability](../../../07_Concepts/topics/summability/README.md) (STAR / Ranked Robin / IRV side by side). STAR keeps this property — [`STAR is summable`](../../../01_STAR/01_Learn/properties_and_limits/STAR_summability.md). Glossary: [`summability`](../../../07_Concepts/GLOSSARY.md).

---

## Why IRV isn't summable

IRV is a **sequence of eliminations**. After officials combine the first-choice totals and announce the first elimination, each precinct can report where those ballots go. Repeat until the count ends. The ballots can stay local, but precincts need to coordinate after each decision.

Another option is to add counts of identical rankings. Even with complete rankings alone, three candidates have 6 possible orders, six have 720 and ten have 3,628,800. This table can grow much faster than a pairwise matrix. See the [round-by-round reporting guide](RCV_IRV_reporting.md).

## Worked example — two districts both won by B, merged, B *loses*

The classic demonstration (after [rangevoting.org](https://www.rangevoting.org/IrvNonAdd.html), verified on the engine — run [`summability_demo/`](../../../method_comparisons/summability_demo/README.md)):

```
District A          District B          Combined (A + B)
  6 : A               6 : C               6 : A   6 : C
  4 : B               4 : B               4 : B   4 : B
  3 : C>B>A           3 : A>B>C           3 : C>B>A   3 : A>B>C

IRV: C out → B 7, A 6   IRV: A out → B 7, C 6   first-choices: A 9, C 9, B 8
  → B wins                → B wins              → B (fewest) ELIMINATED → A/C tie
```

**B wins both districts, yet B is eliminated when they count together.** Each district can now report that all four B-only ballots exhaust. A and C remain tied at nine votes each. The separate winners concealed that tie.

## What that costs

- **[Central tabulation](../../../07_Concepts/topics/central_tabulation.md)** lets one team process all rounds, with the challenges of collecting and checking the records.
- **Coordinating local counts** requires fresh transfer reports after each common elimination, unless precincts have already supplied enough ranking information.
- **Partial counts can mislead** — the candidate "ahead" in first-choices partway through can lose once transfers run, so early IRV numbers are easy to misread.

(This is one row on the method scorecard: *Summable / local tally? — STAR: yes, RCV-IRV: no.* See the flagship Segment 6 in [What's So Good About STAR Voting?](../../../01_STAR/01_Learn/reference/whats_so_good_about_STAR_Voting.md).)

## The nuance — it's IRV's count, not ranked ballots

Summability is about the **tabulation**, not the ballot. The *same* ranked ballot, counted by a **Condorcet** method (Ranked Robin), **is** summable — via a pairwise matrix that adds across precincts. So "ranked ballots can't be summed" is wrong; it's **IRV's elimination count** specifically that can't. (See [Tips — Terminology: RCV vs IRV vs RCV-IRV (and friends)](../../../07_Concepts/tips/TIPS_terminology.md) and the STAR counterpart, [`STAR is summable`](../../../01_STAR/01_Learn/properties_and_limits/STAR_summability.md).)

### Same ballots, summed — Ranked Robin on the example above

Take the *exact* two districts IRV couldn't combine and build each one's **pairwise matrix** (For–Against–NoPref for every pair). The matrices **add**, cell by cell:

```
                A vs B        A vs C        B vs C
District A     6 – 7 – 0     6 – 3 – 4     4 – 3 – 6
District B     3 – 4 – 6     3 – 6 – 4     7 – 6 – 0
─────────────────────────────────────────────────────
Combined       9 – 11 – 6    9 – 9 – 8    11 – 9 – 6     (= the sum)
```

From that summed matrix: **B beats A (11–9) and beats C (11–9)** → **B is the Ranked Robin / Condorcet winner.** So the candidate who won *both* districts wins the merged election too — and you reach it by **adding precinct tables**, never pooling ballots. Same ranked ballots that broke IRV's count; Ranked Robin sums them and gets the sensible answer. (Produced by the LH engine's `calculate_preference_matrix`; the [`pref_voting` engine](../../../STARVote_LH_tabulation_engine/tools_adam/pref_voting_tabulation_engine/README.md) reports the same **Copeland = Ranked Robin** winner. Files: [`summability_demo/`](../../../method_comparisons/summability_demo/README.md).) **Full RR-side treatment:** [Ranked Robin is summable](../../../05_Ranked_Robin/01_Learn/RCV_RR_summability.md).
