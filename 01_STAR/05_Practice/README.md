# Exercises — predict, then peek

**Change one ballot at a time.** [Try the nine-voter lesson](../../07_Concepts/topics/favorite_betrayal_and_later_no_harm.md). A single Amir voter can change the STAR runoff. A single Cato voter can change who leaves first in [RCV-IRV](../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md).

[BetterVoting · BV2338](https://bettervoting.com/vch6mr/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2338_vch6mr_tabulated.txt)

- [One backup](cases/cases_pages/bv2338_vch6mr_one_backup.md) · [YAML](cases/bv2338_vch6mr_one_backup.yaml)
- [Cato only](cases/cases_pages/bv2338_vch6mr_cato_only.md) · [YAML](cases/bv2338_vch6mr_cato_only.yaml)
- [Bess first](cases/cases_pages/bv2338_vch6mr_bess_first.md) · [YAML](cases/bv2338_vch6mr_bess_first.yaml)

Worked problems with solutions. Each exercise poses a small election, asks you to **commit to a prediction on paper**, and only then lets you open the solution — every part behind a click, with the engine's actual output embedded. The format is the classroom classic (practice problems *with* solutions), borrowed with attribution from Brendan W. Sullivan's *An Introduction to the Math of Voting Methods* (2022).

Three layers of answer key, so you can trust it:

1. **The collapsed solutions** on each exercise page — worked arithmetic plus the relevant slice of engine output.
2. **The runnable YAML** — each election is a real file you can tabulate yourself; the command is on every page.
3. **The `_tabulated` mirror** — the full audit report (preference matrix, Condorcet check, score distribution, method divergence), one per election in the `exercises_tabulated/` subfolder, linked from every exercise page. The `expected_winners` keys are checked by the engine's regression suite for every single-winner score file; the multi-winner, Approval, and ranked files (9, 12, 13's approval variants, 14) document their keys the same way, so the answers can't silently rot.
4. **The frozen BetterVoting export** — BV-backed exercises keep their full `*_bv_export.json` (Election + Ballots + Results) beside the YAML: the canonical record of the live election at freeze time, even if strangers vote on the public pages later.

## The exercises

| Exercise | The question | Concepts | Files |
|---|---|---|---|
| **[1 — Two districts, one mayor](ex01_two_districts.md)** | Avery wins West. Avery wins East. Who wins the city? | consistency (join-consistency) · runoff pairing · why this is *not* a [summability](../../07_Concepts/topics/summability/README.md) failure | [west](cases/ex01_district_west.yaml) · [east](cases/ex01_district_east.yaml) · [combined](cases/ex01_district_combined.yaml) · live: [W↗](https://bettervoting.com/d3b9wc/results) [E↗](https://bettervoting.com/rhbfj7/results) [C↗](https://bettervoting.com/923q3d/results) |
| **[2 — The tenth ballot](ex02_tenth_ballot.md)** | A mislaid ballot scores the announced winner 5 of 5. Can counting it hurt him? | [participation](../../07_Concepts/topics/participation/README.md) / no-show paradox · runoff-slot spoiler | [nine](cases/ex02_nine_ballots.yaml) · [ten](cases/ex02_tenth_ballot.yaml) · [Bella exits](cases/ex02_bella_exits.yaml) |
| **[3 — One electorate, five verdicts](ex03_five_verdicts.md)** | Nine snack ballots, five tabulations. How many different winners? | ballot vs method · the Condorcet loser wins Choose-One · Approval bridge rule | [yaml](cases/ex03_five_verdicts.yaml) · live: [↗](https://bettervoting.com/ywqhq4/results) |
| **[4 — Lillehammer 1994](ex04_olympics_1994.md)** | Real Olympic judges' ballots: Score says Kerrigan, STAR says Baiul. Which matches history? | rank→score maps · Score vs STAR · Pareto dominance | [yaml](cases/ex04_olympics_1994.yaml) |
| **[5 — The squeezed bridge-builder](ex05_center_squeeze.md)** | Every voter scores Brook 3+. Does RCV-IRV ever find that out? | [center squeeze](../../06_Other/RCV_IRV/concepts/RCV_IRV_center_squeeze.md) · Condorcet winner · first-choice bottleneck | [yaml](cases/ex05_center_squeeze.yaml) · live: [↗](https://bettervoting.com/6bry7c/results) |
| **[6 — Bullet voting backfires](ex06_bullet_backfire.md)** | Four fans zero their second choice to lift their favorite. What do they wake up to? | [bullet voting](../../07_Concepts/topics/strategic_voting.md) · when the gamble is safe and when it detonates | [honest](cases/ex06_bullet_honest.yaml) · [strategic](cases/ex06_bullet_backfire.yaml) · live: [H↗](https://bettervoting.com/x4dkfd/results) [S↗](https://bettervoting.com/7f4f7q/results) |
| **[7 — The vanishing votes](ex07_vanishing_votes.md)** | "3 of 9 voters had a preference." Did six votes vanish? | [Equal Support](../01_Learn/the_count/runoff_percentages.md) · the two denominators · zero vs blank | [yaml](cases/ex07_vanishing_votes.yaml) |
| **[8 — Build your own reversal](ex08_build_a_reversal.md)** | Construct "top scorer loses" yourself — then prove 3 voters is the floor. | constructive design · breadth vs depth · a minimality proof | [2-cand](cases/ex08_minimal_reversal_2c.yaml) · [3-cand](cases/ex08_minimal_reversal_3c.yaml) |
| **[9 — Game night: nobody is unbeatable](ex09_game_night_cycle.md)** | A rock-paper-scissors cycle with no Condorcet winner. Who deserves game night? | pairwise matrix · [Ranked Robin](../../05_Ranked_Robin/01_Learn/ranked_robin_vs_condorcet.md)'s ladder · Smith set · (LH-only: BV would coin-flip) | [yaml](cases/ex09_game_night_cycle.yaml) *(ranked ballots)* |
| **[10 — Later-no-harm, both readings](ex10_later_no_harm.md)** | Did the fans' generous 3s harm Amir — or did their 0s hide Bess? | [later-no-harm](../../07_Concepts/GLOSSARY.md) · LNH ≠ favorite betrayal · the trade IRV makes instead | [reticent](cases/ex10_reticent.yaml) · [generous](cases/ex10_generous.yaml) · live: [R↗](https://bettervoting.com/g6q42v/results) [G↗](https://bettervoting.com/yyhj9x/results) |
| **[11 — Recruit a spoiler](ex11_recruit_a_spoiler.md)** | Brett's campaign can't flip a voter — so it adds a candidate. Under which counting rules does the trick pay? | [spoiler effect](../../07_Concepts/topics/spoiler_effect.md) · clones · vote-splitting as ballot design | [base](cases/ex11_two_way_base.yaml) · [spoiler added](cases/ex11_spoiler_added.yaml) · live: [B↗](https://bettervoting.com/ggg7hd/results) [S↗](https://bettervoting.com/93gjx6/results) |
| **[12 — Two seats, one neighborhood](ex12_bloc_vs_proportional.md)** | Same ten ballots: Bloc STAR seats Asa + Bram; Allocated Score seats Asa + Cleo. Which board is "fair"? | [multi-winner design](../../07_Concepts/topics/electing_more_than_one.md) · Bloc vs proportional · quotas spend ballot weight | [bloc](cases/ex12_bloc_sweep.yaml) · [allocated](cases/ex12_proportional_share.yaml) · live: [↗](https://bettervoting.com/89wwvr/results) |
| **[13 — Where do you draw the line?](ex13_draw_the_line.md)** | One honest electorate, three approval thresholds — three different Approval winners (and Score vs STAR split too). | [Approval](../../04_Approval/README.md)'s free parameter · no canonical sincere ballot · devolution to Choose-One | [opinions](cases/ex13_opinions.yaml) · [3+](cases/ex13_approve3.yaml) · [4+](cases/ex13_approve4.yaml) · [5s](cases/ex13_bullet.yaml) · live: [↗](https://bettervoting.com/qdtqf2/results) |
| **[14 — The transfer machine](ex14_transfer_machine.md)** | Follow one STV ballot: 4/5 of it elects Austen, the last 1/5 rides on to elect Camus. | Droop quota · surplus & elimination transfers · proportionality on ranked ballots · a live BV bug, [found & diagnosed](../../06_Other/STV/bv_stv_sole_survivor_crash/README.md) | [yaml](cases/ex14_two_novels.yaml) · [fullranks probe](cases/ex14_two_novels_fullranks.yaml) · live: [vote↗](https://bettervoting.com/tk776t) *(BV results error — see page)* |

| **[15 — Read the ballot, name the method](ex15_read_the_ballot.md)** | Two filled-in profiles, no method named. Identify each from the marks, then count — and find the guarantee hiding in one of them. | dichotomous vs cardinal ballots · approval shares ≠ vote shares · Condorcet-consistency *on a domain* · an election where nothing diverges | [yes/no](cases/ex15_approval_yes_no.yaml) · [pairwise](cases/ex15_approval_pairwise.yaml) · [scores](cases/ex15_score_profile.yaml) · live: [a↗](https://bettervoting.com/d4v2dh/results) [b↗](https://bettervoting.com/tfm64p/results) |

**A suggested path:** start with the reading drills (**3**, **7**, **15**), then the mechanisms (**5**, **6**, **11**), then the criteria probes (**1**, **2**, **10**), then the capstones (**4**, **8**, **9**) — and finish in the multi-winner wing (**12**, **14**) with the ballot-design coda (**13**). The set sits at the **Voting 201–301** end of the [curriculum](../../07_Concepts/CURRICULUM.md), framed per [reading these fairly](../../method_comparisons/paradoxes_and_whoops/reading_these_fairly.md).

## How to use them

Paper first: tabulate the scoring round, pick the finalists, run the runoff by hand. Then open the collapsed solution and check. Then run the file:

```
python STARVote_LH_tabulation_engine/starvote_larry_hastings.py 01_STAR/05_Practice/cases/ex01_district_west.yaml
```

Teaching a group? Each exercise works as a live segment: show the ballots, take predictions, tabulate on screen, then argue about what the "right" winner even means.

## Sources & fairness

Exercises 1–2 adapt ballot data from [RangeVoting.org](https://rangevoting.org) (a Score-voting advocacy site — its framing favors Score, the arithmetic is method-neutral) as posed in Sullivan's method-neutral textbook; exercise 3 borrows his one-electorate-many-methods format with this repo's own ballots; exercise 4 uses the real 1994 Olympics ordinals as reproduced there; exercises 5–14 are original to this repo (13 borrows Sullivan's imposing-approvals-on-scores move); exercise 15 rebuilds two textbook-style "which method is this?" profiles with named candidates and adds the parts such prompts stop before. The criticism is deliberately symmetric: STAR fails criteria in 1, 2, and 10; RCV-IRV takes the hit in 5 (and inside 10); Choose-One in 3 and 11; a *strategy* fails in 6; and 7 and 9 are pure reading drills. Exercise 13 puts Approval's threshold on the bench — with Score and STAR disagreeing on the same opinions in the same breath — and 12 and 14 have no villain at all: majoritarian vs proportional is a design choice, stated as one. Every solution links the counterweight pages ([STAR's honest limits](../01_Learn/properties_and_limits/STAR_honest_limits.md), [the four-part test](../../method_comparisons/paradoxes_and_whoops/reading_these_fairly.md)).

*More exercises are welcome — on deck: a quorum/turnout drill, a scale-granularity flip (0–5 vs 0–9 moving a finalist), and a Ranked Robin burial probe. Follow the set's pattern: one page, predictions before reveals, runnable YAMLs, tested answer keys.*

# file: README.md
