# Voting labs

Edit fictional ballots in your browser and see how the count changes. You can start with the examples already filled in. Use **Reset** to return to the original ballots.

## First experiment · Can the leader lose?

**[Open the STAR ice cream election](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=surprise)** or [follow the same five ballots on paper](../01_STAR/02_Examples/voting_lab/cases/cases_pages/bv2299_77qq74_lab_ice_cream.md).

In [STAR Voting](../01_STAR/01_Learn/STAR_start_here.md), you give each choice 0 to 5 stars. STAR stands for **Score Then Automatic Runoff**. The two choices with the most stars become finalists. Each ballot then gives one vote to the finalist it scored higher. Matching scores show equal support in the runoff. Both scores count toward the star totals.

1. Add the stars for each flavor. Which two reach the runoff?
2. On ballots 2 and 3, Ben’s and Cara’s, compare just those two flavors. Which one gets each vote?
3. Predict the winner before you check the result.

<img src="../01_STAR/02_Examples/voting_lab/img/ice_cream_ben_ballot.png" width="440" alt="Ben’s ballot. Vanilla 5, Chocolate 4, Mint 1. Cara’s ballot is the same.">

<details markdown="1">
<summary>Check your count</summary>

Chocolate leads with 18 stars. Vanilla has 15 and Mint has 6. Ballots 2 and 3 each give Chocolate 4 stars and Vanilla 5. Both ballots help Chocolate reach the runoff, then both vote for Vanilla. With ballot 1, that gives **Vanilla a 3–2 win**.

</details>

**Try one change.** On ballot 2, lower Vanilla from 5 stars to 4. The same two flavors advance. That ballot now gives them [Equal Support](../01_STAR/02_Examples/cases/cases_pages/equal_support_runoff_demo.md). What breaks the 2–2 [runoff tie](../01_STAR/01_Learn/Tie_Breaking_STAR/tie_breaking.md)?

<details markdown="1">
<summary>Check the tiebreak</summary>

The Lab returns to the star totals. Chocolate still has 18, and Vanilla now has 14. **Chocolate wins.** [Compare the original votes under three methods](../method_comparisons/ice_cream/README.md).

</details>

## Choose a lab

Each lab opens with its own invented ballots. Changing methods can change what voters are asked to mark.

In all six Labs, change the ballots and use **Copy link** to save your election or share it. The link opens the Lab with your ballots, just as you see it: what you hid stays hidden, and the open ballot stays open.

- [Single-winner STAR](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=snacks) · Give stars to each snack. See how a one-star difference can decide a full runoff vote.
- [Bloc STAR](https://masiarek.github.io/star-voting-library/02_STAR_Bloc/02_Examples/voting_lab/play.html) · Fill two seats. After the first winner leaves, see who reaches the next runoff.
- [Approval Voting](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html) · Check every choice you approve. Each check adds one vote.
- [Ranked Robin](https://masiarek.github.io/star-voting-library/05_Ranked_Robin/02_Examples/voting_lab/play.html) · Rank the choices, with 1 for the best, and see who wins each matchup.
- [Range or Score Voting](https://masiarek.github.io/star-voting-library/06_Other/Range/voting_lab/play.html) · Score each choice. The highest total wins, without a runoff.
- [Plurality](https://masiarek.github.io/star-voting-library/06_Other/Plurality/voting_lab/play.html) · Pick one choice per ballot. See how the leader can win with less than half the votes.

[More STAR experiments and full counts](../01_STAR/02_Examples/voting_lab/README.md) · [Compare voting methods](../method_comparisons/README.md)

## Practice with a group

[Start or join a STAR Voting Room](https://star-voting-room.mobileoleander3.chatgpt.site/) to try the same poll on different devices. [The Room guide](../01_STAR/02_Examples/voting_lab/room.html) covers setup, closing and checking the result. Use fictional choices and practice votes only. A room allows repeat voting, and a small group may be able to infer who voted how.

To start with your own fictional scores, [check a file in the Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html#practice-file) or [preview a batch in the Room](https://star-voting-room.mobileoleander3.chatgpt.site/#practice-file). See the [file guide](../YAML_library/README.md#practice-files) for examples.

For an offline exercise, [print and count paper ballots](../01_STAR/01_Learn/hands_on/running_a_paper_ballot_demo.md).

For more ways to practice, including setting up an election with fictional voters, [browse the STAR Voting Hub](https://masiarek.github.io/star-voting-library/hub/?category=practice).
