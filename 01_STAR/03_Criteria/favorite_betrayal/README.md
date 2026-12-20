# 01_STAR/03_Criteria/favorite_betrayal — the worked STAR favorite-betrayal pair

**Level: 301 · for debaters**

**Start here** · [Can one voter change the outcome?](../../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md#can-star-also-create-an-incentive-to-betray-a-favorite) Keep 56 ballots fixed. One person prefers Aster, then Bluebell, then Clover. Compare the best possible outcome with Aster at five stars against the outcome with Aster at three.

[BetterVoting · BV2339](https://bettervoting.com/6q238g/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2339_6q238g_tabulated.txt)

- [Aster at five](cases/cases_pages/bv2339_6q238g_aster_five.md) · [YAML](cases/bv2339_6q238g_aster_five.yaml)
- [Aster at three](cases/cases_pages/bv2339_6q238g_aster_three.md) · [YAML](cases/bv2339_6q238g_aster_three.yaml)

The older example below changes nine ballots together. It illustrates how coordinated changes can affect the runoff. The single-voter example above tests the individual guarantee.

**▶ Live on BetterVoting:**
- Nine voters give Aster and Bluebell five stars. [BetterVoting · BV2206](https://bettervoting.com/7mckyg/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2206_7mckyg_tabulated.txt)
- Nine voters give Aster four stars. [BetterVoting · BV2207](https://bettervoting.com/b6xrdr/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2207_b6xrdr_tabulated.txt)

BetterVoting agrees with the LH engine on both halves (Clover; Bluebell) — no tiebreaks anywhere.

## The electorate

A garden club of 57 picks the town flower: **Aster**, **Bluebell**, **Clover**.

| Count | Aster | Bluebell | Clover | who they are |
|:---:|:---:|:---:|:---:|---|
| 9 | **5** | **5** | 0 | the double-fans: love Aster, love Bluebell — *the betrayers-to-be* |
| 6 | **5** | 0 | 0 | Aster-only fans |
| 24 | 0 | **1** | 0 | the tepid consensus: "Bluebell? …fine." |
| 18 | 0 | 0 | **4** | the Clover bloc |

**Bluebell is the Condorcet winner** — she beats Aster head-to-head 24–6 and Clover 33–18. But her support is broad and *feeble* (twenty-four 1s), and score totals are what pick STAR's finalists.

## Half 1 — honest ballots elect Clover

<!-- report:bv2206_7mckyg_fbc_honest_tepid_consensus -->
```text
[Divergence from STAR]
  STAR                   = Clover
  Choose-One (Plurality) = Bluebell   (differs from STAR)
  RCV-IRV                = Bluebell   (differs from STAR)
  RCV-RR (Condorcet)     = Bluebell   (differs from STAR)
  Note: 9 of 57 ballots (16%) had equal non-zero scores, so their ranks were
        decided by candidate priority order. The RCV-IRV result may be an
        artifact of score-to-rank tie-breaking rather than a deep
        difference.
  Note: Ranked Robin (RCV-RR) sides with RCV-IRV, so STAR is the outlier
        here — STAR need not elect the Condorcet candidate.
  Full round-by-round reports (generated for review):
  RCV-IRV rounds: cases_tabulated/bv2206_7mckyg_fbc_honest_tepid_consensus_RCV-IRV_tabulated.txt
  RCV-RR round-robin: cases_tabulated/bv2206_7mckyg_fbc_honest_tepid_consensus_RCV-RR_tabulated.txt

[Runoff Reversal]
 - Score Round Winner(s) = (Aster)
 - Runoff Round Winner   = (Clover)
  Candidate Aster earned the highest total score, but
  Candidate Clover won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 57 ballots.
Count × Aster,Bluebell,Clover
   24 ×     0,       1,     0
   18 ×     0,       0,     4
    9 ×     5,       5,     0
    6 ×     5,       0,     0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Aster         -- 75 -- First place
   Clover        -- 72 -- Second place
   Bluebell      -- 69
 Aster and Clover advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Clover        -- 18 -- First place
   Aster         -- 15
   Equal Support -- 24
 Clover wins.
   Runoff math:
     57  ballots cast
   − 24  Equal Support (no preference between the two finalists)
     ──
     33  voters with a preference  (majority = 17)
           Clover 18 (55%)  ·  Aster 15 (45%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Clover
```
<!-- /report -->
The pairwise matrix behind it (the engine's full view — note Bluebell's row):

```text
                 |   * Aster    |   Bluebell  |  * Clover   |
-------------------------------------------------------------
       * Aster > |     ---      | 6 - 27 - 24 |15 - 24 - 18 |
      Bluebell > | 24 - 27 -  6 |    ---      |33 -  6 - 18 |
      * Clover > | 18 - 24 - 15 |18 -  6 - 33 |    ---      |

[Condorcet Winner]
  Condorcet Winner: Bluebell — STAR elected Clover instead (Bluebell was
  eliminated in the scoring round)
```

The compromise a majority prefers to *everyone* misses the runoff by three points. (This half is also a clean [Condorcet-winner paradox](../../../07_Concepts/voting_paradoxes/condorcet_winner_paradox.md) instance for STAR, alongside [BV2156](../../../method_comparisons/paradoxes_and_whoops/bv2156_3grpbb_star_misses_condorcet.md).)

## Half 2 — nine voters demote their favorite, and it pays

The nine double-fans see the standings. Notice what they **cannot** do: raise Bluebell. She's already at 5 on their ballots — STAR let them equal-top the compromise for free, and it wasn't enough, because the problem is *Aster's own total* keeping Bluebell out of the runoff. The only move left is scoring their true favorite **lower** — Aster 5 → 4, strictly below Bluebell. That is the definition of favorite betrayal.

<!-- report:bv2207_b6xrdr_fbc_betrayal_pays -->
```text
[Divergence from STAR]
  STAR     = Bluebell
  Approval = Clover   (differs from STAR)

[Runoff Reversal]
 - Score Round Winner(s) = (Clover)
 - Runoff Round Winner   = (Bluebell)
  Candidate Clover earned the highest total score, but
  Candidate Bluebell won the automatic runoff — not a malfunction,
  STAR working as designed: the runoff elects the finalist preferred
  by the majority (of voters with a preference).

--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 57 ballots.
Count × Aster,Bluebell,Clover
   24 ×     0,       1,     0
   18 ×     0,       0,     4
    9 ×     4,       5,     0
    6 ×     5,       0,     0

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   Clover        -- 72 -- First place
   Bluebell      -- 69 -- Second place
   Aster         -- 66
 Clover and Bluebell advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   Bluebell      -- 33 -- First place
   Clover        -- 18
   Equal Support --  6
 Bluebell wins.
   Runoff math:
     57  ballots cast
   −  6  Equal Support (no preference between the two finalists)
     ──
     51  voters with a preference  (majority = 26)
           Bluebell 33 (65%)  ·  Clover 18 (35%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 Bluebell
```
<!-- /report -->
The runoff pairing flips from Aster-vs-Clover to Clover-vs-Bluebell, and the Condorcet winner wins it 33–18. The nine turned their outcome from **Clover (their 0)** into **Bluebell (their 5)** by lowering their favorite. STAR failed the Favorite Betrayal Criterion, exactly as its ❌ on the criteria chart says it can.

## Why this is a lab specimen, not a strategy

Aster starts with 75 stars and Bluebell with 69. Each of the nine voters can take one star away from Aster. Five such changes leave Aster ahead. Six produce a tie. Seven put Bluebell ahead outright. This calculation only covers this particular one-star change. It does not tell a voter how well it would work given a poll.

## Reading this fairly

The simulation [counts deviations](../../../06_Other/simulations/fbc_simulation.py) from an initial ballot. A percentage among deviations that change the winner does not measure how often voters need to put a favorite second. To test that, hold the other 56 ballots fixed and check **every** way to keep a favorite at five. [See the 36 possibilities explained](../../01_Learn/properties_and_limits/favorite_betrayal_voting_301.md).

## Run it yourself

```
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/favorite_betrayal/cases/bv2206_7mckyg_fbc_honest_tepid_consensus.yaml
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/03_Criteria/favorite_betrayal/cases/bv2207_b6xrdr_fbc_betrayal_pays.yaml
```

Sources: [bv2206_7mckyg_fbc_honest_tepid_consensus.yaml](cases/bv2206_7mckyg_fbc_honest_tepid_consensus.yaml) · [bv2207_b6xrdr_fbc_betrayal_pays.yaml](cases/bv2207_b6xrdr_fbc_betrayal_pays.yaml). Full mirrors: [honest ballots](cases/cases_tabulated/bv2206_7mckyg_fbc_honest_tepid_consensus_tabulated.txt) · [betrayal pays](cases/cases_tabulated/bv2207_b6xrdr_fbc_betrayal_pays_tabulated.txt).

---

**Where this comes from.** Ballots and cast are this repo's own, built to instantiate the finalist-pairing mechanism described in [favorite_betrayal_voting_301.md §5](../../01_Learn/properties_and_limits/favorite_betrayal_voting_301.md) ("your scores can change *which two candidates are finalists*"). Related: [runoff reversal](../../02_Examples/runoff_overturns_leader/README.md) (the benign face of the same score-vs-runoff two-step) · [residual vote splitting](../../01_Learn/properties_and_limits/residual_vote_splitting.md) (the other runoff-born edge case) · [monotonicity](../../../method_comparisons/monotonicity/README.md) (STAR's clean bill on the *raise* direction).

# file: README.md
