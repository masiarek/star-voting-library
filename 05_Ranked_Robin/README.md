# Ranked Robin (RCV-RR / Copeland)

*Rank the candidates. Compare every pair head-to-head. Each win counts as one and each draw counts as half for both sides. The highest score wins.*

[**Try the Ranked Robin Lab**](02_Examples/voting_lab/play.html). Five friends rank ice cream, and every pair of flavors meets. Click a matchup to see its votes in the ballots. The [Council scenario](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=nine) counts the same rankings by [instant runoff](../06_Other/RCV_IRV/concepts/RCV-IRV-Hare.md) too, and two more ballots change only that winner.

<img src="img/ranked_robin_ballot_example.png" width="460" alt="A Ranked Robin ballot: five candidates — Andre, Blake, Carmen, David, Erin — each with columns 1st through 5th. Instructions at top: rank candidates in order of preference, equal ranks are allowed, candidates left blank are ranked last. This voter marks Andre 1st, Carmen and David both 2nd (an equal rank), Blake 3rd and Erin 4th. Footer: candidates are compared head-to-head in round robin matchups, and the candidate preferred over all others wins.">

*The ballot ([Equal Vote](https://www.equal.vote/ranked_robin)) — note Carmen and David share 2nd place: unlike RCV-IRV, Ranked Robin lets you rank candidates equally.*

**Ranked Robin is a brand name, not a new method.** Peel it apart and only one layer is actually new:

| Layer | What it really is | Since | New? |
|---|---|---|:--:|
| Compare every pair head-to-head; whoever wins the most matchups wins | **Copeland's method** — the count itself | first described **1299** (Ramon Llull), rediscovered by Condorcet in the 1780s, formalized by Copeland in 1951 | no |
| Ties broken by summing win margins | **Copeland//Borda** — a standard, long-known construction, proposed as Equal Vote's default by [Sass](https://electowiki.org/wiki/User:Sass) | construction long known; **2021** as the default | no |
| The words *"Ranked Robin"* | **Equal Vote's branding**, coined by [Sara Wolk](https://electowiki.org/wiki/Talk:Ranked_Robin) | **2021** | **yes — the name is the only new part** |

What it *does* is take the same **ranked** ballot RCV-IRV uses and count it a completely different way. Instead of eliminating candidates round by round, it runs a **round robin**: every candidate against every other, like a sports league. Because every ballot is read in *every* matchup, nothing is ever discarded — and whenever some candidate beats all rivals head-to-head (a [Condorcet winner](../07_Concepts/topics/condorcet/README.md)), Ranked Robin elects them.

**Which name means what** — Condorcet the family, Copeland the count, Ranked Robin and Consensus Choice two campaigns' brands for it — has a page of its own: [the naming decoder](01_Learn/condorcet_naming_decoder.md), which also carries where the name came from, what its coiner says it means, and how Equal Vote's own wording has moved. Which one we *ought* to lead with, argued both ways → [What should we call this method?](01_Learn/what_to_call_this_method.md).

This page is the folder's front door: the method, one worked election, and the index of runnable examples below. The full concept treatment lives next door — **[Ranked Robin — the method](01_Learn/ranked_robin.md)** (mechanics, names, family), **[Why Ranked Robin](01_Learn/why_ranked_robin.md)** (the positive case), **[honest limits](01_Learn/RCV_RR_honest_limits.md)** (where it struggles), and the [full concept index](01_Learn/README.md).

---

## How it counts — a worked election

Thirteen voters, four candidates on a left→right line: **Ada** (left), **Ben** (center-left), **Cara** (center-right), **Dan** (right). Each row is a bloc of identical ballots.

```text
4 : Ada > Ben > Cara > Dan
4 : Dan > Cara > Ben > Ada
3 : Ben > Cara > Ada > Dan
2 : Cara > Ben > Dan > Ada
```

Count **first choices** and Ada and Dan lead with 4 each; Ben has only 3. Under Choose-One plurality, one of the two poles wins. Now compare every pair head-to-head instead:

```text
Round-Robin — every pair, head-to-head (For – Against):
   Ben   beats Ada    9 – 4
   Cara  beats Ada    9 – 4
   Ada   beats Dan    7 – 6
   Ben   beats Cara   7 – 6
   Ben   beats Dan    9 – 4
   Cara  beats Dan    9 – 4

    #  Candidate  W–L–T  Copeland  Margin  Beats
    1  Ben        3–0–0         3     +11  Cara, Ada, Dan
    2  Cara       2–1–0         2      +9  Ada, Dan
    3  Ada        1–2–0         1      -9  Dan
    4  Dan        0–3–0         0     -11  —

Winner — Ranked Robin (RCV-RR): Ben
   beats every opponent head-to-head — the Condorcet winner.
```

**Ben wins 3–0.** A majority prefers him to each rival, one on one — so he's the Condorcet winner, and Ranked Robin elects him. The lesson: RR elects the **consensus** candidate, not the largest faction's favorite. Nobody had to be eliminated, and no ballot went uncounted.

The **Copeland score** gives one credit per win and half per draw. The Library [breaks ties](03_Criteria/rr_tiebreaks/degrees_of_ties.md) by adding each leader’s margins against the other tied leaders, then against everyone if needed. A margin is votes for minus votes against. A fixed order resolves any remaining tie.

*(Honest footnote: RCV-IRV elects Ben here too — Cara is eliminated first and her ballots flow to Ben. This election separates Ranked Robin from **plurality**, not from RCV-IRV. For the case where the two genuinely part ways, see the Tennessee [center squeeze](../06_Other/RCV_IRV/concepts/RCV_IRV_center_squeeze.md) in the examples below.)*

Want the whole count — the pairwise matrix, the [Smith set](../07_Concepts/topics/smith_set.md), the audit trail? → the full report: [the consensus center wins, counted in full](02_Examples/cases/cases_pages/ranked_robin_consensus_center.md) · run it yourself: [the election file](02_Examples/cases/ranked_robin_consensus_center.yaml)

### Compare the count with Condorcet PHP

[**Is Copeland the same as Ranked Robin?**](../method_comparisons/robin_star/README.md) The [Condorcet.Vote guide](https://condorcet.vote/en/condorcet-ranking/copeland-method) and [Condorcet PHP documentation](https://docs.condorcet.io/gh/VotingMethods#copeland) use wins minus losses. Try [a three-way tie](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html?scenario=schulze) where Ranked Robin and Schulze elect different winners or [compare 15 criteria with STAR](../method_comparisons/robin_star/compare.html).

[Julien Boudry’s Condorcet PHP](https://github.com/julien-boudry/Condorcet) lets you try Copeland, Ranked Pairs and Schulze on the same rankings. For this example, choose [Copeland](https://github.com/julien-boudry/Condorcet/blob/e86a1fd8e03215ab72541fdccac8966c3f74c162/src/Algo/Methods/Copeland/Copeland.php#L24-L29) and compare the six head-to-head results first.

**Why does Cara have 2 points here and +1 there?** She won twice and lost once. Condorcet PHP [subtracts losses from wins](https://github.com/julien-boudry/Condorcet/blob/e86a1fd8e03215ab72541fdccac8966c3f74c162/src/Algo/Tools/PairwiseStats.php#L50-L64). With three opponents each, double the Library score and subtract three. Ben, Cara, Ada and Dan go from 3, 2, 1, 0 to +3, +1, −1, −3. The order stays the same. If the leaders tie, check the tiebreak rules separately.

**Sharing the rankings?** The [Condorcet Election Format](https://github.com/CondorcetVote/CondorcetElectionFormat) uses `>` for preference, `=` for equal rank and `* 4` for four identical ballots. Its `^2` means a vote of weight two when weights are enabled. Keep the original STAR scores if you also want to count STAR. A ranking alone loses the difference between a 5–4 preference and a 5–0 preference.

## How it differs from RCV-IRV

Same ranked ballot, opposite counting philosophy — read the whole ballot against everyone, or eliminate until someone has a majority of what's left:

| | **RCV-IRV (Hare)** | **Ranked Robin (RCV-RR)** |
|---|---|---|
| Ballot | Rank, **no equal ranks** | Rank, **[equal ranks](../07_Concepts/scores_and_ranks/strict_vs_weak_ranks.md) allowed** |
| How it counts | Eliminate fewest-first-choices, transfer, repeat | Compare **every pair**; most head-to-head wins |
| Uses your lower ranks? | Only after higher ones are eliminated | **Always** — every ranking counts against every opponent |
| Elects the Condorcet winner? | Not always (can center-squeeze) | ✅ Yes, when one exists |
| Monotonic? | ❌ No | ✅ Yes |
| [Precinct-summable](../07_Concepts/topics/summability/README.md)? | ❌ No | ✅ Yes (add pairwise matrices) |
| [Exhausted ballots](../06_Other/RCV_IRV/concepts/RCV_IRV_exhausted_ballots.md)? | Possible | **No** — every ballot is read in every pairwise contest |

*(The canonical, fuller version of this table — plus the cycle question, the naming family, and the sourcing — is on the [method page](01_Learn/ranked_robin.md).)*

---

## The worked examples

Runnable elections, each isolating one idea. Tabulate any of them yourself.

| Where | What |
|---|---|
| [The worked intro — the consensus center wins](02_Examples/cases/cases_pages/ranked_robin_consensus_center.md) | the full report for the election above: Ben beats every rival head-to-head and wins 3–0, though Ada and Dan each hold more first choices ([folder](02_Examples/README.md)) |
| [Condorcet vs. Ranked Robin — worked examples](02_Examples/condorcet_vs_ranked_robin/README.md) | a clean Condorcet winner, a genuine cycle (rock/paper/scissors) and how RR resolves it, and a real 0-wins record |
| [RR vs. IRV vs. plurality — same ballots](02_Examples/rr_vs_irv_plurality/README.md) | one ranked ballot set, three winners — the Tennessee center-squeeze (BV-backed, triple-checked: Library / BetterVoting / pref_voting) |
| [**All the criteria tests**](03_Criteria/README.md) | the folder where Ranked Robin is tested: burial, clones and tiebreaks |
| [Tiebreaks — dead heat → lot](03_Criteria/rr_tiebreaks/README.md) | the Equal Support column, the ½-Copeland credit, and the full ladder to lot order — and where the Library and BetterVoting tiebreaks [diverge](01_Learn/rr_tiebreak_lh_vs_bv.md) |
| [**The Copeland score — a draw is worth half a win**](02_Examples/copeland_score/README.md) | why "most head-to-head wins" is a shorthand and not the rule: a single ½-credit elects a candidate who ties on raw wins *and lost a matchup* — and puts Copeland alone against every other Condorcet method, which is the C1/C2 divide made visible |
| [**Most matchups won ≠ Condorcet winner**](02_Examples/most_wins_vs_condorcet/README.md) | the claim-check companion: 18 voters, no drawn matchups at all, and the candidate with strictly the most wins still loses a head-to-head. Every margin is 12–6, so Minimax / Ranked Pairs / Schulze / Split Cycle all tie five ways and only Copeland decides — the mirror image of the case above |
| [**Ranked Robin vs Consensus Choice — two winners, one cycle**](02_Examples/consensus_choice_divergence/README.md) | the two rival "consensus" brands on identical ballots: Copeland ties all three, and Equal Vote's margins rule elects Ana while Better Choices for Democracy's "Most Wins, Smallest Loss" elects Celia — the entire practical difference between the two proposals, made visible |
| [**Burial — RR's signature wart, worked**](03_Criteria/burial/README.md) | the sincere/buried pair (BV2208/BV2209): fifteen voters rank the Condorcet winner last, manufacture a cycle, and win the record tie — triple-checked, deterministic on both engines |
| [STAR vs RR — 24 divergence samples](02_Examples/star_vs_rr_divergence/README.md) | an auto-generated set of 24 elections where STAR and RR elect different winners, spread across candidate field (3/5/7/10), electorate size, and grouped-vs-random structure — each YAML states its own cause (cycle vs dark horse), with RCV-IRV / Approval / Plurality on the same ballots (they scatter — no clean alignment). Empirical companion to the [simulation](../06_Other/simulations/README.md#star-vs-ranked-robin-divergence-simulation) |

Same ballot, different count: RCV-IRV (elimination rounds) lives in [other methods](../06_Other/README.md) and inside the comparison sets.

**Conversation scripts:** talks between Larry (Hastings, who wrote the starvote counting program) and Adam (who maintains this Library) are listed in [Conversation scripts — index](../07_Concepts/about_this_repo/conversation_scripts.md).

# file: README.md
