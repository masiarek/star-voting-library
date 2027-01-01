# Start here

In [STAR Voting](../01_STAR/README.md), you score each candidate from 0 to 5 stars. **STAR** stands for **Score Then Automatic Runoff**. The two candidates with the most stars become finalists. Your ballot gives one vote to the finalist you scored higher. Same score for both? Both keep your stars, and neither gets your runoff vote. The finalist with more votes wins.

## Learn STAR Voting

- **[Follow five friends choosing ice cream](https://masiarek.github.io/star-voting-library/#five-friends-one-ice-cream).** One ballot, two rounds and a 3–2 result. The levels, the Lab and the videos use the same five ballots.
- **[Follow a second example, a lunch vote](../01_STAR/01_Learn/STAR_start_here.md).** Five coworkers choose lunch. Read a ballot, add the stars and follow that same ballot through the runoff.
- **[Try the voting labs](../voting_lab/README.md).** Change one score in an ice cream election and see which parts of the result change.
- **[Count by hand](../01_STAR/01_Learn/hands_on/count_star_by_hand.md).** Check each step with pencil and paper.
- **[Practice with a group](../01_STAR/01_Learn/hands_on/README.md).** Find a paper demonstration and teaching notes.

For a longer course, start with [Voting 101](curriculum/CURRICULUM_101.md). The [curriculum](CURRICULUM.md) also covers reading results, comparing methods and choosing several winners.

<a id="whats-wrong-with-how-we-vote-now"></a>

## Why can a winner change?

In [Plurality](topics/plurality.md), also called choose-one voting, you mark one candidate. The candidate with the most votes wins, even if that is less than half. If two similar candidates split their supporters’ votes, another candidate can win. See [the spoiler effect](topics/spoiler_effect.md).

[RCV-IRV](../06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md) uses ranked ballots and an instant runoff. When your first choice leaves the count, your vote can move to your next remaining choice. A candidate with broad second-choice support can leave early if too few voters put them first. That is one form of [center squeeze](../06_Other/RCV_IRV/concepts/RCV_IRV_center_squeeze.md).

<a id="why-star-over-the-alternatives"></a>

## Compare the counting rules

Start with [one ice cream, three ways to count](../method_comparisons/ice_cream/README.md). The friends’ preferences stay the same, but the marks they can make depend on the ballot. For another example, look at the [difference between scores and ranks](scores_and_ranks/scores_vs_ranks.md).

- Compare [STAR, Approval and Ranked Robin](topics/choosing_among_evc_methods.md) for a single seat.
- See how [RCV-IRV and STAR](topics/rcv_irv_vs_star.md) narrow the field by eliminating candidates or picking two finalists by total stars.
- Explore why a group might choose [Bloc STAR or a proportional method](topics/electing_more_than_one.md) for several seats.
- [The comparison library](../method_comparisons/README.md) includes worked examples and [paradoxes](../method_comparisons/paradoxes_and_whoops/README.md).

<a id="the-whole-field-even-handed"></a>

## Questions and limits

- [STAR for skeptics](../01_STAR/01_Learn/getting_started/star_for_skeptics.md) covers common objections. Explore the limits of [STAR](../01_STAR/01_Learn/properties_and_limits/STAR_honest_limits.md), [Approval](../04_Approval/01_Learn/approval_honest_limits.md) and [Ranked Robin](../05_Ranked_Robin/01_Learn/RCV_RR_honest_limits.md).
- [Strategic voting](topics/strategic_voting.md) asks when a voter might benefit by changing how they mark a ballot.
- [Two-party dominance](topics/two_party_dominance.md) examines the connection between voting rules and party competition.
- [Reading guide](topics/how_to_learn_about_voting_methods.md) · [Books](books/README.md) · [Mathematics of social choice](topics/math_for_social_choice.md) · [Which groups advocate for which methods](topics/advocacy_organizations.md)

<a id="run-verify-elections-the-library-engine"></a>

## Check a result

**In your browser**, open [an election with only three voters](../01_STAR/02_Examples/cases/cases_pages/bv2187_qrw6wb_ann-bob-cal.md). Add each column, pick the two finalists and compare them on each row. Scroll down to check the report.

**On your computer**, the [repository guide](about_this_repo/repository_guide.md) explains how to run the counting software. [YAML](../YAML_library/why_yaml_test_cases.md) is the text format used to save the examples. Browse the [example index](YAML_test_case_index/README.md) or the [BetterVoting registry](YAML_test_case_index/BV_registry.md).

## Reference

[Glossary](GLOSSARY.md) · [Ballot and terminology basics](topics/ballot_and_terminology_basics.md) · [STAR questions and answers](../01_STAR/01_Learn/getting_started/STAR_FAQ.md)

| Method | What you mark | How the count works |
|---|---|---|
| [STAR](../01_STAR/01_Learn/README.md) | 0 to 5 stars per candidate | The top two scorers face an automatic runoff. |
| [Approval](../04_Approval/01_Learn/approval_voting.md) | Each candidate you approve | The candidate with the most approvals wins. |
| [Range or Score](../06_Other/Range/concepts/range_voting.md) | A score for each candidate | The highest total wins. |
| [Ranked Robin](../05_Ranked_Robin/01_Learn/ranked_robin.md) | A ranking that can include ties | Compare every pair, counting a win as one point and a draw as half a point. |
| [RCV-IRV](../06_Other/RCV_IRV/concepts/RCV-IRV-Hare.md) | A ranking in order of preference | Count each ballot for its highest remaining choice as candidates leave. |
| [3-2-1](../06_Other/three_two_one/README.md) | Good, OK or Bad | Good ratings select three semifinalists. The two with the fewest Bad ratings face a runoff. |

# file: 00_START_HERE.md
