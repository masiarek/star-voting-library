---
title: "Central tabulation and local counting"
tags:
  - ballots
---

<a id="central-tabulation-when-every-ballot-must-travel"></a>

# Central tabulation and local counting

*Central tabulation gathers ballots or electronic records for one count. Here is what that choice means for reporting and checking an election.*

→ **Level: 201 · deep dive** — Curriculum [201.1](../CURRICULUM.md) (reading the results) · the math side: [Summability topic hub](summability/README.md) · Glossary: [`summability`](../GLOSSARY.md)

---

## Two ways to count an election

- **Precinct (local) count:** each precinct tallies its own ballots into a small fixed-size table — score totals, approval counts, a [pairwise matrix](pairwise_counting.md) — publishes it, and the jurisdiction **adds the tables**. The ballots never have to leave. Any method whose count works this way is [**summable**](summability/README.md).
- **Central tabulation** gathers ballots or cast-vote records (CVRs), electronic records of the marks on individual ballots. A central team can then work through all the rounds.

There is also a coordinated local option. In [RCV-IRV](../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md), officials can combine the precinct totals, announce the elimination and request transfers from each precinct. This repeats as the field narrows. The [two-district example](../../06_Other/RCV_IRV/concepts/RCV_IRV_lack_of_summability.md) shows why declaring separate local winners would give the wrong result.

Several methods can combine small tables in one pass. [STAR](../../01_STAR/01_Learn/properties_and_limits/STAR_summability.md) uses score totals and the pairwise matrix. [Ranked Robin](../../05_Ranked_Robin/01_Learn/RCV_RR_summability.md) uses the pairwise matrix. Approval and Plurality use one count per candidate.

## Cost 1 — a single point of failure

Everything converges: one facility, one tabulation system, one software configuration, one team. That concentration shows up three ways.

- **The transport becomes part of the security perimeter.** Ballots or memory devices now travel, so chain-of-custody — couriers, seals, transmittal forms, locked storage — is no longer a formality but load-bearing. Maine, the first state with statewide IRV, runs exactly this operation for every ranked count: a contracted courier (with law-enforcement escort) retrieves sealed memory devices and ballots from the affected municipalities and delivers them to one counting facility in the Augusta area ([Maine Secretary of State, RCV FAQ](https://www.maine.gov/sos/elections-voting/ranked-choice-voting-frequently-asked-questions) · [tabulation explainer](https://www.maine.gov/sos/sites/maine.gov.sos/files/content/assets/RCVTabulationExplainer.2020.pdf)). It works — but it is a real, recurring logistics-and-security operation that a summable count simply doesn't need.
- **One configuration error changes every race at once.** In Alameda County's November 2022 election, the central RCV tabulator was misconfigured in how it handled ballots with a skipped ranking. Every RCV race in the county ran through that one setting; in one of them — Oakland school board, District 4 — it certified the wrong winner, and the error was only caught **weeks after certification**, when an outside recompute of the published CVRs didn't match ([Ballotpedia news](https://news.ballotpedia.org/2023/01/26/tallying-error-in-oakland-calif-led-to-inaccurate-election-results/); the full post-mortem is an academic paper: [“Ranked Choice Bedlam” in a 2022 Oakland school director election](https://arxiv.org/abs/2303.05985)). (Fair note: the recompute that caught it came from FairVote — the leading IRV advocacy organization — checking its own method's counts; credit where due.)
- **One central operation is one place for a mistake to be big.** New York City's first RCV mayoral primary (June 2021) published a preliminary central tally with roughly **135,000 test ballots** accidentally included from a test run of the central system; it was caught and corrected within days, but only because the error was enormous ([Wikipedia](https://en.wikipedia.org/wiki/2021_New_York_City_Democratic_mayoral_primary)). A decentralized count has many small failure domains; a central count has one large one.

None of these incidents is an argument that IRV picks wrong winners — they're counting-operations failures, and two of the three were caught and fixed. The point is structural: the method's count *concentrates* the operation, so the failure modes concentrate with it.

## Cost 2 — a heavier, slower audit

With a summable method, verification is cheap and local: each precinct's published table can be recomputed from that precinct's own ballots by anyone, and the statewide result is just the sum — checking the addition is arithmetic. Batch- and precinct-comparison audits fall out for free, and a precinct can certify its own contribution to the outcome. The rigorous statistical version needs no bespoke research either: STAR is already in scope of the standard assertion-based framework — [SHANGRLA](https://arxiv.org/abs/1911.10035) (Stark) enumerates STAR-Voting among the social choice functions it audits, alongside plurality, approval, Borda and IRV.

In an instant runoff a change to one intermediate elimination can affect later transfers. A [round report](../../06_Other/RCV_IRV/concepts/RCV_IRV_reporting.md) helps check the arithmetic. Verifying the actual routing requires more evidence. [RAIRE](https://arxiv.org/abs/1903.08804) (Blom, Stuckey and Teague) gives a way to test assertions that together establish the outcome.

Partial counts can be easy to misread. An early first-choice leader may lose after transfers, and late ballots can change the order of elimination.

## Cost 3 — trust: the count becomes a black box

**The US context this lands in.** American confidence in election accuracy is historically low and deeply polarized: Gallup's September 2024 measure found a **record 56-point partisan gap** — 84% of Democrats vs. 28% of Republicans confident that votes would be counted accurately ([Gallup](https://news.gallup.com/poll/651185/partisan-split-election-integrity-gets-even-wider.aspx)). And which party trusts less has *flipped* over the decades (in 2004 it was Democrats at 59% vs. Republicans at 87%), so this is not a partisan observation — it's the environment every US counting process now operates in. In that environment the bar isn't just *"is the count correct?"* but *"can it be **shown** correct to someone motivated to disbelieve it?"*

**The security principle: software independence.** The design rule election-security researchers converged on (Ron Rivest's term) is that an undetected change or error in the counting *software* must never be able to cause an *undetectable* change in the election *outcome* ([Rivest 2008](https://royalsocietypublishing.org/doi/10.1098/rsta.2008.0149) · [Wikipedia](https://en.wikipedia.org/wiki/Software_independence)). Paper ballots keep any method software-independent *in principle* — the paper can always be recounted. The practical difference is what checking actually takes:

- **A summable count is a distributed check.** Each precinct's published table can be recomputed by hand from ballots the precinct physically holds, and the statewide result is the sum — thousands of independent eyes, each verifying its own piece, none of whom has to trust any software, courier, or central team. The explanation also *survives a hostile audience*: "add up the published tables yourself."
- **A central IRV count** can be checked by independently recounting the rankings. Published transfer tables help anyone check the arithmetic before looking at individual records.

**What that looks like in a real dispute — Maine 2018.** The first federal IRV race (Maine's 2nd congressional district) went to the ranked rounds, the first-choice leader lost after transfers, and the losing incumbent demanded a hand recount while denouncing the state's **"black-box voting system"** — then sued in federal court. The count was right: the judge rejected the constitutional challenge and the recount was abandoned ([Roll Call](https://rollcall.com/2018/11/27/defeated-rep-bruce-poliquin-calls-for-lengthy-ranked-choice-recount/) · [WBUR](https://www.wbur.org/news/2018/12/13/poliquin-ranked-voting-lawsuit-2nd-district)). But notice what the structure handed the challenge: the decisive rounds ran in software, centrally, out of public view — so "black box" *worked as rhetoric* even though the count was clean. A summable count offers that narrative much less surface: there is no single box to point at, and any doubter can be handed a precinct table and a pencil.

**And real errors amplify the story.** When a central count does stumble — NYC's 135,000 test ballots, Alameda's misconfiguration — the error is singular and big, so it becomes a national talking point that damages confidence far beyond its actual scope (neither incident changed a properly-certified final statewide outcome; each is still cited as evidence that "the machines can't be trusted"). Distributed counts make distributed mistakes; central counts make headlines.

**The fair counterpoint.** Centralization is not inherently fatal to trust. Australia has run centralized preferential (IRV) counts for over a century, largely by hand at division counting centers with party scrutineers watching every transfer — it works, because the trust infrastructure and norms grew up around it ([Australia case study](../../06_Other/RCV_IRV/concepts/case_studies/RCV_IRV_australia.md)). The US-specific problem is *sequencing*: deploying a structurally central, software-run count into an environment that is already low-trust and heavily litigated — giving up the distributed, anyone-can-check property at exactly the moment it is most valuable.

## The honest caveats

- **Many jurisdictions count centrally for practical reasons.** The reporting burden depends on which totals a reader needs to verify the outcome.
- **Published CVRs are a real mitigation.** Alameda 2022 is simultaneously the cautionary tale *and* the proof that transparency works: the county published full CVRs, an outsider re-ran the count, and the error surfaced. But note what the check required — downloading every ballot record and re-running tabulation software — versus adding a column of published precinct tables by hand.
- **It's the count, not the ballot.** The same ranked ballots, counted by [Ranked Robin](../../05_Ranked_Robin/01_Learn/RCV_RR_summability.md), tally locally into pairwise matrices that add — no ballot has to travel. "Ranked ballots require central counting" is the same myth as "ranked ballots can't be summed," and it's wrong for the same reason: this is a property of **IRV's elimination count**, not of ranking. ([electowiki](https://electowiki.org/wiki/Summability_criterion) has the formal criterion; it's an advocacy-adjacent wiki, fine for the definition.)

---

## Cross-references

- [Summability topic hub](summability/README.md) — which reports can be added across precincts
- [IRV and summability](../../06_Other/RCV_IRV/concepts/RCV_IRV_lack_of_summability.md) — why first choices alone are insufficient
- [STAR is summable](../../01_STAR/01_Learn/properties_and_limits/STAR_summability.md) · [Ranked Robin is summable](../../05_Ranked_Robin/01_Learn/RCV_RR_summability.md) — the methods that keep the local count
- [Pairwise counting — every ballot is a tiny matrix](pairwise_counting.md) — the artifact precincts publish instead of shipping ballots
- [What makes a voting method good?](what_makes_a_voting_method_good.md) — where auditability and summability sit among the criteria
- [Is RCV-IRV "simple"?](../../06_Other/RCV_IRV/concepts/RCV_IRV_is_simple.md) — the ballot-vs-count distinction this page's costs hang off ("the ballot is simple; the count needs a computer and a central tally")
- [Australia case study](../../06_Other/RCV_IRV/concepts/case_studies/RCV_IRV_australia.md) — a century of centralized preferential counting that *does* hold public trust, and why that took its own infrastructure
- Glossary: [`summability`, `preference matrix`](../GLOSSARY.md)
