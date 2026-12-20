# Approval Voting examples

**[Start the Approval Voting Lab](voting_lab/play.html)**. Check as many choices as you like. Each gets one approval, and the choice with the most approvals wins the single seat.

1. [Fruit](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=fruit) lets you change one check and watch one total move.
2. [Club](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=club) uses Approval 101. Add a check for Ann to see how the recorded draw breaks a tie.
3. [Pets](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=pets) shows why Cat has 100% approval on 22 ballots with 44 marks. Every voter checked Cat.
4. Compare [broad approval](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=broad), [stricter approval](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=strict) and [favorites only](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=favorites). The nine voters have the same [underlying preferences](../../01_STAR/05_Practice/cases/cases_pages/ex13_opinions.md). What changes when they draw the approval line in different places?
5. [Meeting](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=empty) starts with an empty table. Build a three-way tie and see how the Lab handles it.

The Lab uses recorded draw orders for the six published examples. Meeting uses column order for practice. Blank rows count toward the number of ballots and add zero approvals. Open **Advanced · Full tabulation** to see which choices people approved together.

## One flavor or several?

[Open the BV2342 practice ballot](https://bettervoting.com/h78yqh/vote). On each page, confirm the instructions, then select **Chocolate** followed by **Vanilla**. Use **Next** to reach Choose-One. Stop before submitting so the three sample ballots stay intact.

| Approval as captured | Approval with proposed squares | Choose-One as captured |
| --- | --- | --- |
| ![Two filled ovals for Chocolate and Vanilla. Strawberry is empty.](cases/img/h78yqh_checkbox.png) | ![The same two choices with square boxes.](cases/img/h78yqh_preview.png) | ![Only the Vanilla oval is filled.](cases/img/h78yqh_radio.png) |

**Approval** keeps both marks. Clear Chocolate and Vanilla should stay selected. **Choose-One** replaces Chocolate with Vanilla. The middle image previews [BetterVoting issue #1755](https://github.com/Equal-Vote/bettervoting/issues/1755) using a local style change. All three images show what happens after the same two clicks.

### As-Is

The whole Approval ballot as BetterVoting shows it today, with Vanilla and Strawberry selected. The first bullet asks for one favorite. The second allows as many as you like.

<img src="cases/img/h78yqh_as_is.png" width="480" alt="BV2342 Approval ballot today. Instructions: Fill in the bubble next to your favorite. You can select as many candidates as you like. Chocolate has an empty oval; Vanilla and Strawberry have filled ovals. Footer: The candidate with the most votes wins.">

### To-Be

The same ballot and the same two choices, with the changes proposed for [BetterVoting #1755](https://github.com/Equal-Vote/bettervoting/issues/1755). Yellow marks the new wording.

<img src="cases/img/h78yqh_to_be.png" width="480" alt="BV2342 Approval ballot as proposed. Instructions: Select the box next to each candidate you approve of. You can select as many candidates as you like. Chocolate has an empty square; Vanilla and Strawberry have filled squares. Footer: The candidate with the most approvals wins.">

- **Squares, not ovals.** Each mark already works as a checkbox, and screen readers announce it as one (`role="checkbox"`). The square shows it, like the paper Approval ballot in the issue. A selected box fills in black, as the other BetterVoting ballots do.
- **No "favorite".** "Fill in the bubble next to your favorite" is the Choose-One instruction. It becomes "Select the box next to each candidate you approve of", which agrees with the second bullet. The Spanish, Polish and Portuguese text has the same "favorite" line.
- **"Most approvals", not "most votes".** The footer names what is counted. The multi-winner footer gets the same change and a grammar fix: "The 3 candidates with the most approvals win" (today: "most votes wins").
- **Nothing else moves.** The title, the "I have read the instructions" box, the row shading and the "Learn more" link stay as they are.

### Count the three starting ballots

Two friends approve of Chocolate and Vanilla. The third approves of Vanilla and Strawberry. Vanilla has **3 of 3 voters**, even though there are six marks. When asked for just one favorite, two friends pick Chocolate and one picks Vanilla.

| Race | Chocolate | Vanilla | Strawberry | Winner | Recount |
| --- | ---: | ---: | ---: | --- | --- |
| [Approval](cases/cases_pages/bv2342_h78yqh_approval.md) | 2 | 3 | 1 | Vanilla | [YAML](cases/bv2342_h78yqh_approval.yaml) |
| [Choose-One](cases/cases_pages/bv2342_h78yqh_choose_one.md) | 2 | 1 | 0 | Chocolate | [YAML](cases/bv2342_h78yqh_choose_one.yaml) |

[BetterVoting · BV2342](https://bettervoting.com/h78yqh/results) · [Full tabulation](https://github.com/masiarek/election-search/blob/main/docs/cases_tabulated/bv2342_h78yqh_tabulated.txt)

The full report preserves the original count. The draft accepts practice votes, so its live totals can change.

## Approval 101

| Case | Page | YAML |
|---|---|---|
| Approval 101 — most approvals wins | [page](cases/cases_pages/approval_101_c3_b5.md) | [`approval_101_c3_b5.yaml`](cases/approval_101_c3_b5.yaml) |

The frozen BetterVoting export sits next to the yaml; the full audit mirror is in `_main_tabulated/`. Concepts: [Approval Voting](../01_Learn/README.md) · multi-winner cases: [multiwinner](multiwinner/README.md).
