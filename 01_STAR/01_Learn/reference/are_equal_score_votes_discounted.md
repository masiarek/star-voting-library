# Are Equal-Score Votes "Discounted"?

**Level: 201 · for debaters**

*The objection, in its strongest form: in STAR, a ballot that scores both finalists the same (a 5/5, a 0/0) is tagged **Equal Support** — "no preference" between the two — and moves nothing in the Automatic Runoff. Sometimes that's a lot of ballots. Isn't that just a discounted vote? This page answers honestly: it concedes the mechanical fact, shows why "discounted" is the wrong word, proves with a runnable election that these ballots do real work, and names the one version of the criticism that genuinely lands.*

→ Companions: [Equal Support in both rounds (the demo)](../../02_Examples/cases/cases_pages/equal_support_runoff_demo.md) · [the Automatic Runoff](../the_count/STAR_Automatic_Runoff.md) · ["exhausted ballots," untangled](../../../06_Other/RCV_IRV/concepts/exhausted_ballots_301.md) · [common misunderstandings](../getting_started/common_misunderstandings.md) · Glossary: [`Equal Support`](glossary_STAR.md)

---

## What actually happens to an equal-score ballot

The mechanical claim is true, and there is no point denying it: if you score both finalists the same, your ballot does not move the margin between them. Concede that up front — it buys credibility for what follows.

Where the criticism goes wrong is the word **"discounted."** Discounted implies the voter tried to say something and the system threw it away. That is not what happened. The voter looked at the two finalists and said, explicitly, "these two are equal to me" — and the system recorded exactly that. A tie vote cannot break a tie, but it wasn't ignored; it was counted as what it was: **Equal Support**, neutral between those two.

Two details make this concrete:

- **One label, two honest opposites inside it.** Some Equal Support voters scored *both* finalists high ("I'd be glad with either"); some scored *both* low ("I wanted neither of these two"). Either way it is no preference *between these two* — and either way the ballot was counted in full in the Scoring Round that chose them. On a results pie, Equal Support is the thin slice that makes the finalists' shares add to a bit under 100% — present voters, not missing ones.
- **The ballot instruction says exactly this.** *"Equal scores indicate no preference"* is a statement about the **runoff**. In the Scoring Round, those scores counted at full weight.

## What information does the ballot give us? { #the-key-contrast-a-declared-tie-is-not-a-lost-voice }

If a voter gives both finalists the same score, the ballot expresses no preference between them on that scale. Both scores contributed to the totals. In the automatic runoff the ballot adds one to equal support and zero votes to either finalist. We cannot infer the voter’s private feelings from that mark.

In [RCV-IRV](../../../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md), a ballot can exhaust if it contains no usable choice still in contention. A ballot that counts for the losing finalist remains active. [Compare the two cases](../../../06_Other/RCV_IRV/concepts/exhausted_ballots_301.md).

## Proof they're counted: an election where equal-score ballots pick the finalists

Run [`equal_support_runoff_demo.yaml`](../../02_Examples/cases/equal_support_runoff_demo.yaml) ([reader page](../../02_Examples/cases/cases_pages/equal_support_runoff_demo.md)). 100 voters: 40 score **both A and B a 5** (love both, C = 0), 35 prefer A over B (5 vs 3), 25 want only C.

<!-- report:equal_support_runoff_demo -->
```text
--- STAR Voting Method (single winner) ---

[STAR Voting]
 Tabulating 100 ballots.
Count × A,B,C
   40 × 5,5,0
   35 × 5,3,0
   25 × 0,0,5

[STAR Voting: Scoring Round]
 The two highest-scoring candidates advance to the next round.
   A             -- 375 -- First place
   B             -- 305 -- Second place
   C             -- 125
 A and B advance.

[STAR Voting: Automatic Runoff Round]
 The candidate preferred in the most head-to-head matchups wins.
   A             -- 35 -- First place
   B             --  0
   Equal Support -- 65
 A wins.
   Runoff math:
     100  ballots cast
   −  65  Equal Support (no preference between the two finalists)
     ───
      35  voters with a preference  (majority = 18)
           A 35 (100%)  ·  B 0 (0%)

[STAR Voting: Winner — STAR Voting Method (single winner)]
 A
```
<!-- /report -->
Read the two rounds against the objection:

- **Scoring Round:** A and B top the totals *because of* the 40 equal-A-B ballots — those 5/5s are what pushed both finalists past C. The "ignored" ballots literally chose who is in the final.
- **Automatic Runoff:** A beats B 35–0, decided by the voters who *had* a preference between them. The 65 Equal Support ballots (the 40 both-5s and the 25 both-0s) are neutral — because their voters *are* neutral between A and B.

Counted in both rounds, decisive in neither tie they had no stake in — a very different story from "discounted."

## The honest concession: coarse scales can swallow a faint preference

There is one version of this criticism that is legitimate, and pretending otherwise would cost more than it saves. Suppose you like A a *tiny* bit more than B, but you think both are excellent and you want them both to beat C. On a 0–5 scale you might give both a 5 to keep them strong — and now a preference you really had is recorded as a tie. The ballot's resolution failed to capture it. In one Oregon Independent Party race, nearly 30% of runoff ballots landed as "no preference," and some of those voters surely had a faint lean they maxed out of existence.

That is a fair, objective criticism of *cardinal ballots with few levels* — a self-inflicted discount the scale makes easy. The practical answer is voter education, and it's one sentence: **show the gap you feel between the front-runners — if you like A more, give A the 5 and B a 4.** Your 4 still supports B strongly in the Scoring Round, and your preference now counts in the runoff. (STAR's design rewards exactly this honesty; see [the ways to fill out a STAR ballot](../voting_styles/README.md).)

## What happens to backup rankings? { #the-asymmetry-compare-it-to-how-ranked-irv-ballots-get-wasted }

If the second choice is already out, RCV-IRV can transfer the ballot to a surviving third choice. A complete valid ranking stays active. If a voter fills every space on a limited ballot and all listed names leave, the ballot can run out. The [four ballot histories](https://masiarek.github.io/rcv-irv-library/exhaustion.html) separate these outcomes.

## The takeaway

Report both finalists’ counts, the number of equal scores, and the denominator behind each percentage. This tells readers how many ballots contributed stars and how many expressed a preference between the finalists.

## Where this fits in the teaching

This is **objection-handling material for skeptics and the RCV-IRV-advocate audience** — don't raise "discounted votes" with a first-contact audience; you'd plant a doubt they didn't have. It hangs off two 101 moments: where [Equal Support](glossary_STAR.md) is first introduced, and the STAR-vs-RCV-IRV comparison. Presenters: the matching slides are indexed by short name in [LINKS.md](../../../07_Concepts/LINKS.md) ("No-preference votes in the STAR runoff"; "Combatting strategic voting"; the exhausted-ballot slides), and the episode roadmap lives in [conversation scripts](../../../07_Concepts/about_this_repo/conversation_scripts.md).
