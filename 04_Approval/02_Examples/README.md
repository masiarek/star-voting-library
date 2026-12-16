# Approval Voting examples

**[Start the Approval Voting Lab](voting_lab/play.html)**. Check as many choices as you like. Each gets one approval, and the choice with the most approvals wins the single seat.

1. [Fruit](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=fruit) lets you change one check and watch one total move.
2. [Club](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=club) uses Approval 101. Add a check for Ann to see how the recorded draw breaks a tie.
3. [Pets](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=pets) shows why Cat has 100% approval on 22 ballots with 44 marks. Every voter checked Cat.
4. Compare [broad approval](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=broad), [stricter approval](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=strict) and [favorites only](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=favorites). The nine voters have the same [underlying preferences](../../01_STAR/05_Practice/cases/cases_pages/ex13_opinions.md). What changes when they draw the approval line in different places?
5. [Meeting](https://masiarek.github.io/star-voting-library/04_Approval/02_Examples/voting_lab/play.html?scenario=empty) starts with an empty table. Build a three-way tie and see how the Lab handles it.

The Lab uses recorded draw orders for the six published examples. Meeting uses column order for practice. Blank rows count toward the number of ballots and add zero approvals. Open **Advanced · Full tabulation** to see which choices people approved together.

## Approval 101

| Case | Page | YAML |
|---|---|---|
| Approval 101 — most approvals wins | [page](cases/cases_pages/approval_101_c3_b5.md) | [`approval_101_c3_b5.yaml`](cases/approval_101_c3_b5.yaml) |

The frozen BetterVoting export sits next to the yaml; the full audit mirror is in `_main_tabulated/`. Concepts: [Approval Voting](../01_Learn/README.md) · multi-winner cases: [multiwinner](multiwinner/README.md).
