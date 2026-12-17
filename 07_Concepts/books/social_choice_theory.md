# 🎓 Social choice theory — the impossibility results and the paradoxes

These are the books the whole field cites: *why* no voting method is perfect, proved rigorously. When someone says "no voting system is fair, so why bother?" — this shelf is where that claim comes from, and it says something more precise and more interesting than the slogan. The real lesson isn't "give up," it's "every method is a **trade-off**, so choose deliberately." Denser than the [popular introductions](popular_introductions.md); worth the climb.

← Back to [Books on Voting Methods](README.md)

---

<div class="book-entry" id="social-choice-individual-values-arrow" markdown="1">

## Social Choice and Individual Values — Kenneth J. Arrow (1951; 2nd ed. 1963; 3rd ed. 2012)

<img src="img/social_choice_individual_values_arrow.jpg" width="130" loading="lazy" alt="Cover of Social Choice and Individual Values by Kenneth Arrow">

The book that founded modern social choice theory and won a Nobel Prize. Arrow's **impossibility theorem**: no *ranked* voting method can satisfy a short list of obviously-reasonable fairness conditions at once. Slim and formal — you can read the key argument in an afternoon, and everything else on this shelf is a response to it.

**The lean:** Neutral and foundational; it sells no method. Note the crucial fine print this repo leans on: Arrow's theorem is about **ranked** ballots — *rated* methods like [score](../../06_Other/Range/concepts/range_voting.md) and [STAR](../../01_STAR/01_Learn/STAR_start_here.md) sidestep it (they fall under the later Gibbard–Satterthwaite manipulation result instead, not this one).

**In this repo:** [Arrow's theorem](../GLOSSARY.md) (glossary) · [Gibbard–Satterthwaite](../topics/gibbard_satterthwaite_theorem.md) · [what makes a voting method good](../topics/what_makes_a_voting_method_good.md)

</div>

<div class="book-entry" id="theory-of-committees-black" markdown="1">

## The Theory of Committees and Elections — Duncan Black (1958)

<img src="img/theory_of_committees_black.jpg" width="130" loading="lazy" alt="Cover of The Theory of Committees and Elections by Duncan Black">

The book that pulled **Condorcet** — and Borda, and Lewis Carroll's forgotten pamphlets — back into modern analysis, seven years after Arrow. It is also where the **[median voter theorem](../topics/spatial_voting_model.md)** is proved: if voters' preferences are *single-peaked* along one dimension, the candidate at the median beats every other head-to-head, so a [Condorcet winner](../topics/condorcet/README.md) is guaranteed to exist. Short, and still the clearest account of why "the center wins" under majority rule.

**The lean:** Condorcet-sympathetic — Black takes pairwise majority comparison as the natural benchmark, which is the [Ranked Robin](../../05_Ranked_Robin/01_Learn/ranked_robin.md) camp's founding intuition. Notice the assumption doing all the work: **one** dimension, single-peaked. Add a second dimension and the guarantee collapses (McKelvey–Schofield chaos — see [the Smith set](../topics/smith_set.md)), which is exactly why the later literature needed "who is still in contention" sets at all.

**In this repo:** [The spatial model & median voter](../topics/spatial_voting_model.md) · [Condorcet](../topics/condorcet/README.md) · [Condorcet reading list](../topics/condorcet/condorcet_reading_list.md) · [who's who](../topics/whos_who_voting_reform.md)

</div>

<div class="book-entry" id="collective-choice-social-welfare-sen" markdown="1">

## Collective Choice and Social Welfare — Amartya Sen (1970; expanded ed. 2017)

<img src="img/collective_choice_social_welfare_sen.jpg" width="130" loading="lazy" alt="Cover of Collective Choice and Social Welfare by Amartya Sen">

Another Nobel laureate's classic, and the most *humane* book on the shelf — Sen connects the formal theory to welfare, rights, and what it even means for a group to "prefer" something. The 2017 expanded edition roughly doubles the original with newer chapters. Alternating formal/informal chapters let you read it at the depth you want.

**The lean:** Scholarly and neutral on voting *rules*; Sen's interest is the philosophy of collective choice, not promoting a ballot. The best book here for *why the questions matter*, not just how the math works.

**In this repo:** [what makes a good winner](../topics/what_makes_a_good_winner.md) · [preference](../topics/preference.md)

</div>

<div class="book-entry" id="decisions-and-elections-saari" markdown="1">

## Decisions and Elections: Explaining the Unexpected — Donald G. Saari (2001)

<img src="img/decisions_and_elections_saari.jpg" width="130" loading="lazy" alt="Cover of Decisions and Elections by Donald Saari">

The deeper companion to Saari's popular [*Chaotic Elections!*](popular_introductions.md). Same geometric toolkit, more thoroughly developed: how paradoxes arise, why aggregation is so slippery, and a fresh look at Arrow's and Sen's theorems.

**The lean:** Same as Saari's other work — brilliant on *why methods disagree*, but carries his **pro-Borda** thesis. Take the diagnosis (paradoxes are structural) more readily than the prescription (Borda solves them).

**In this repo:** [voting paradoxes](../voting_paradoxes/README.md) · [Borda](../../06_Other/other_ranked_methods/borda.md) · [Condorcet](../topics/condorcet/README.md)

</div>

<div class="book-entry" id="social-choice-manipulation-taylor" markdown="1">

## Social Choice and the Mathematics of Manipulation — Alan D. Taylor (2005)

<img src="img/social_choice_manipulation_taylor.jpg" width="130" loading="lazy" alt="Cover of Social Choice and the Mathematics of Manipulation by Alan Taylor">

The clearest book-length treatment of **strategic voting** and the Gibbard–Satterthwaite theorem: *every* reasonable method can sometimes be gamed by insincere voting. Written as an accessible undergraduate text, so it's the friendliest rigorous entry point to the manipulation results that apply to score and STAR.

**The lean:** Neutral textbook — it proves what can be manipulated, it doesn't sell a fix. Essential background for reading any "method X is strategy-proof" claim skeptically (none fully is).

**In this repo:** [strategic voting](../topics/strategic_voting.md) · [Gibbard–Satterthwaite](../topics/gibbard_satterthwaite_theorem.md)

</div>

<div class="book-entry" id="mathematics-of-social-choice-borgers" markdown="1">

## Mathematics of Social Choice: Voting, Compensation, and Division — Christoph Börgers (2010)

<!-- cover pending: img/mathematics_of_social_choice_borgers.jpg — Open Library candidate: https://covers.openlibrary.org/b/isbn/9780898716955-M.jpg -->

The gentlest *rigorous* book on the shelf — an undergraduate text (SIAM, from a Tufts course) that actually proves the things the others cite, in short chapters with exercises. Part I is the voting theory: Condorcet winners and cycles, Borda, IRV, and one of the few textbook-level treatments of the **[Smith set](../topics/smith_set.md)** — Börgers builds it as the "**generalized Condorcet candidates**," proving existence and uniqueness via nested dominating sets in a couple of pages you can follow with a pencil. Parts II–III widen out to fair division and apportionment.

**The lean:** Neutral textbook — it teaches the mathematics and sells no method. Its voting coverage is classical (ranked methods and their theory); rated methods like score and STAR aren't its subject, so read it for the Condorcet-family foundations, not a method comparison.

**In this repo:** [The Smith set](../topics/smith_set.md) · [the math behind Condorcet](../../05_Ranked_Robin/01_Learn/the_math_behind_condorcet.md) · [Condorcet](../topics/condorcet/README.md)

</div>

<div class="book-entry" id="voting-paradoxes-nurmi" markdown="1">

## Voting Paradoxes and How to Deal with Them — Hannu Nurmi (1999)

<img src="img/voting_paradoxes_nurmi.jpg" width="130" loading="lazy" alt="Cover of Voting Paradoxes and How to Deal with Them by Hannu Nurmi">

A field guide to the paradoxes themselves: Condorcet cycles, monotonicity failures, no-show paradoxes, and more — catalogued, illustrated, and cross-referenced against which methods suffer which. The book to keep at hand when a specific paradox comes up and you want it stated precisely.

**The lean:** Reference-neutral; Nurmi surveys rather than advocates. Pairs naturally with this repo's own [paradoxes collection](../../method_comparisons/paradoxes_and_whoops/README.md).

**In this repo:** [voting paradoxes](../voting_paradoxes/README.md) · [monotonicity](../topics/monotonicity/README.md) · [participation](../topics/participation/README.md) · [center squeeze](../../06_Other/RCV_IRV/concepts/RCV_IRV_center_squeeze.md)

</div>

<div class="book-entry" id="collective-decisions-voting-tideman" markdown="1">

## Collective Decisions and Voting — Nicolaus Tideman (2006)

<img src="img/collective_decisions_voting_tideman.jpg" width="130" loading="lazy" alt="Cover of Collective Decisions and Voting by Nicolaus Tideman">

*The Potential for Public Choice.* The most comprehensive single-author survey on the shelf — Tideman works through criteria, methods, and the design of collective decision procedures with unusual care about *what we should want* from them before asking which method delivers it.

**The lean:** Tideman invented **Ranked Pairs** (a Condorcet method), and the book leans toward Condorcet-consistent, criterion-driven design — a different destination from this repo's STAR. That makes it a valuable *opposing-camp* read: the strongest careful case for "get the Condorcet winner right." See also [Ranked Robin](../../05_Ranked_Robin/01_Learn/ranked_robin.md), this repo's Condorcet method.

**In this repo:** [Ranked Robin](../../05_Ranked_Robin/01_Learn/ranked_robin.md) · [Condorcet](../topics/condorcet/README.md) · [criteria at a glance](../topics/criteria_at_a_glance.md)

</div>

<div class="book-entry" id="handbook-social-choice-welfare-arrow-sen-suzumura" markdown="1">

## Handbook of Social Choice and Welfare, Vols. 1–2 — Kenneth J. Arrow, Amartya Sen & Kotaro Suzumura (eds.) (2002, 2011)

<img src="img/handbook_social_choice_welfare_arrow_sen_suzumura.jpg" width="130" loading="lazy" alt="Cover of Handbook of Social Choice and Welfare, Volume 1">

The field's comprehensive academic reference: survey chapters written, in many cases, by the people who proved the results — Arrovian impossibility, strategy-proofness, social welfare functionals, fair allocation, and the voting rules themselves. Two volumes, nine years apart.

**The lean:** Neutral by construction — a survey, not an argument, and the closest thing here to a settled account of what is known. **Not a cover-to-cover read:** this is the volume you cite when someone asks *where is that actually proved?* Priced for libraries; check yours.

**In this repo:** [Arrow's theorem & STAR](../topics/arrow_theorem_and_star.md) · [Gibbard–Satterthwaite](../topics/gibbard_satterthwaite_theorem.md) · [the social welfare function](../topics/social_welfare_function.md) · [May's theorem](../topics/mays_theorem.md)

</div>

---

## Where to go next

- The paradoxes, worked as runnable elections → [this repo's paradoxes collection](../../method_comparisons/paradoxes_and_whoops/README.md).
- The cardinal methods that route *around* Arrow → **[Rated & score methods](rated_and_score_methods.md)**.
- Softer landing → **[Popular introductions](popular_introductions.md)**.
- Back to the full shelf → **[Books on Voting Methods](README.md)**.
