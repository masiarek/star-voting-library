# STAR Voting Library

## What this library is

<!-- --8<-- [start:what-this-is] -->
Explore STAR Voting with practice ballots and counts you can check by hand.

**STAR** means **Score Then Automatic Runoff**. Both rounds use the same ballot.

1. **Score.** Give each candidate 0 to 5 stars. You can give several candidates the same score. A blank counts as zero. The two candidates with the most stars become finalists.
2. **Runoff.** Your ballot gives one vote to the finalist you scored higher. The finalist with more votes wins.

Same score for both finalists? Both keep your stars. Neither gets your runoff vote. That is called **Equal Support**.

<div class="star-practice" markdown="1">

- **[Meet the ballot](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=1)**<br>
  New to STAR? Start here. Score one ballot, then go on level by level.
- **[STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first)**<br>
  Then see five friends' ballots counted. Change a score and watch the count update.

</div>
<!-- --8<-- [end:what-this-is] -->

<!-- --8<-- [start:below-hero] -->
## Five friends, one ice cream

Abby, Ben, Cara, Dan and Ella buy one ice cream to share. The nine levels, the Lab, the videos and the training script all use these five ballots.

| Voter | Chocolate | Vanilla | Mint | Runoff vote |
|---|---:|---:|---:|---|
| Abby | 5 | 2 | 0 | Chocolate |
| Ben | 5 | 2 | 1 | Chocolate |
| Cara | 1 | 5 | 2 | Vanilla |
| Dan | 4 | 1 | 5 | Chocolate |
| Ella | 2 | 5 | 0 | Vanilla |
| **Total stars** | **17** | **15** | **8** | **Chocolate 3, Vanilla 2** |

Chocolate and Vanilla have the most stars, so they go to the runoff. **Chocolate wins 3–2.** Dan's favorite, Mint, is out, but Dan's ballot still counts. It goes to Chocolate, which Dan scored higher than Vanilla.

[Count it step by step](https://masiarek.github.io/star-secure-spec/phase1/levels.html?level=3) · [Watch the video](https://youtu.be/uRbaVV84XVE) · [Read the full count](01_STAR/02_Examples/voting_lab/cases/cases_pages/bv2370_37w3yf_lab_first_count.md) · [See it on BetterVoting](https://bettervoting.com/37w3yf/results)

## Teach STAR Voting

For a class, a club or a friend. You don't have to be an expert.

**Start with the [teaching guide](01_STAR/01_Learn/hands_on/teaching_star_voting.md).** It helps you choose what to say first, pick an example and prepare for the usual questions. Then pick from the **[lesson plans](01_STAR/01_Learn/hands_on/lesson_plans.md)**, seven ice cream challenges with goals and tests, or use one of these:

<div class="library-routes" markdown="1">

- **[Level by level](01_STAR/01_Learn/hands_on/star_levels.md)**<br>
  Nine short levels for a big screen, with a question to ask at each one.
- **[A script for 10 or 30 minutes](01_STAR/01_Learn/hands_on/star_training.md)**<br>
  What to show, what to say and what people usually ask.
- **[Training on four websites](01_STAR/01_Learn/hands_on/website_training.md)**<br>
  Four short videos, and a script with what to click and what to say.
- **[A plan for a video call](01_STAR/01_Learn/hands_on/video_call_training.md)**<br>
  45 minutes online, with a recorded rehearsal to watch first.
- **[Ballots to print](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/hands_on/star_training_print.html)**<br>
  Hand out paper ballots, four to a sheet.
- **[Short videos](01_STAR/01_Learn/video_lessons.md)**<br>
  Watch together and pause to guess the winner.

</div>

[Vote and count on paper](01_STAR/01_Learn/hands_on/running_a_paper_ballot_demo.md) · [Vote together in a STAR Voting Room](https://star-voting-room.mobileoleander3.chatgpt.site/) · [See all teaching guides](01_STAR/01_Learn/hands_on/README.md)

## What's in the library?

This Library holds the lessons, the worked examples and the election files. For every practice tool and project in one place, visit the **[STAR Voting Hub](https://masiarek.github.io/star-voting-library/hub/)**.

<div class="library-routes" markdown="1">

- **[Start here](07_Concepts/00_START_HERE.md)**<br>
  Find a first lesson, a worked example or a course.
- **[Voting labs](voting_lab/README.md)**<br>
  Edit a practice ballot and watch the count change.
- **[Compare methods](method_comparisons/README.md)**<br>
  See when different rules pick different winners.
- **[Glossary](07_Concepts/GLOSSARY.md)**<br>
  Look up a term in a ballot or results report.

</div>

<a id="browse-the-library"></a>

### One winner

- [STAR Voting](01_STAR/README.md) combines star totals with a runoff. See [what happens in a tie](01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md) and [where STAR has limits](01_STAR/01_Learn/properties_and_limits/STAR_honest_limits.md).
- [Approval Voting](04_Approval/README.md) lets you check as many candidates as you like. The candidate with the most approvals wins.
- [Ranked Robin](05_Ranked_Robin/README.md) uses rankings to compare candidates in pairs.
- [Other methods](06_Other/README.md) include choose-one voting, score voting and [RCV-IRV](06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.md), which counts ranked ballots by instant runoff. [Compare instant runoff, Ranked Robin and STAR in Alaska](06_Other/RCV_IRV/concepts/RCV_IRV_review.md).

### More than one winner

[Bloc STAR](02_STAR_Bloc/README.md) fills one seat at a time, counting all ballots again after each winner leaves the contest. [Proportional STAR](03_STAR_PR/README.md) adjusts how much influence ballots have left as seats fill. [Compare the two goals](07_Concepts/topics/electing_more_than_one.md).

### Lessons and reference

[Explore voting concepts](07_Concepts/README.md), [browse by tag](tags.md) or follow the [curriculum](07_Concepts/CURRICULUM.md) from the basics to advanced comparisons. For a second example, [follow a lunch vote](01_STAR/01_Learn/STAR_start_here.md). For a group exercise, try a [STAR Voting Room](https://masiarek.github.io/star-voting-library/01_STAR/02_Examples/voting_lab/room.html) with fictional choices.

## Try a pet election in two minutes

Would Dog, Cat or Fish win? [Read the pet poll comparison](method_comparisons/pet_poll_four_methods/README.md) in your browser. Cat scores 78, Fish 62 and Dog 45, so Cat and Fish advance. Then each of the 22 ballots counts once for the finalist it scored higher, however small the gap. Cat wins 15 to 7. With RCV-IRV, Fish wins.

## The YAML election file

[YAML](YAML_library/README.md) is a text format for storing an example election. [Check a practice file in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html#practice-file) or [see which files work in each tool](YAML_library/README.md#practice-files). In [this three-voter example](01_STAR/02_Examples/cases/cases_pages/bv2187_qrw6wb_ann-bob-cal.md), each row below the names is one ballot. Read across to see how one voter scored Ann, Bob and Cal.

```yaml
voting_method: STAR
num_winners: 1
ballots: |-
  Ann,Bob,Cal
  5,4,0
  3,5,2
  0,3,5
expected_winners:
- Bob
```

Bob earns 12 stars, Ann 8 and Cal 7. Compare just Bob and Ann on each ballot. The first voter prefers Ann, and the other two prefer Bob. **Bob wins 2–1.** The `expected_winners` field records the answer the tests check.

**More than one winner?** Set `num_winners` to the number of seats and list every winner under `expected_winners`, one per line. **Could it end in a tie?** Add `lot_numbers`, the order of the draw. The [template](YAML_library/YAML_authoring_template.md) explains both.

[Read the complete report](01_STAR/02_Examples/cases/cases_tabulated/bv2187_qrw6wb_ann-bob-cal_tabulated.txt) or [open the source file](01_STAR/02_Examples/cases/bv2187_qrw6wb_ann-bob-cal.yaml). To write another example, use the [template](YAML_library/YAML_authoring_template.md).

### Run the count on your computer

On macOS or Linux, install [uv](https://docs.astral.sh/uv/) and use Python 3.

```bash
git clone https://github.com/masiarek/star-voting-library
cd star-voting-library
./star demo
./star compare
```

Already in the folder? Start at `./star demo`. The first run may take a minute while uv prepares the environment. No activation is needed. The launcher uses temporary copies so you can experiment without editing the sample files.

On Windows, skip `./star` and call Python through uv, as in `uv run python star demo`.

| I want to… | Run |
|---|---|
| See commands or a short lesson | `./star help` or `./star learn` |
| Find sample names and source files | `./star examples` |
| See the full STAR report | `./star run pets-star --full` |
| Compare the four pet poll ballot formats | `./star compare` |
| Count my own file or every YAML directly in a folder | `./star run my-vote.yaml` or `./star run "my cases"` |
| Cross-check ranked methods derived from a single-winner case | `./star compare pets-star` |
| See the Coombs example | `./star coombs` |
| Run the full test suite with documentation dependencies | `./star test` |

The four pet examples use method-specific ballots. With a file argument, `compare` runs the separate [ranked-method cross-check](07_Concepts/tabulation_engines/cross_checking_with_pref_voting.md). Different tie rules can produce different answers. Use the original engine commands in [Contributing](CONTRIBUTING.md) when you want to update generated reports.

### For contributors

[Setup and tests](CONTRIBUTING.md) · [Repository guide](07_Concepts/about_this_repo/repository_guide.md) · [Counting software](STARVote_LH_tabulation_engine/README.md) · [Writing conventions](CLAUDE.md)
<!-- --8<-- [end:below-hero] -->
