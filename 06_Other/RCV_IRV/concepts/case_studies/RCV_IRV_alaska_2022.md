# Alaska 2022 — a real RCV-IRV center squeeze, spoiler, *and* monotonicity failure

Mary Peltola won the August 2022 U.S. House special election under Alaska’s rules. The published rankings also show why a different count could favor Nick Begich. In the [November general election](../../../../method_comparisons/alaska_2022_general/README.md), Peltola won the instant runoff and beat every rival head-to-head. See [Alaska’s other ranked elections](alaska_rcv_elections.md).

**[Compare RCV-IRV, Ranked Robin and STAR Voting](../RCV_IRV_review.md)** using the full three-candidate totals. For a smaller example, try the Library’s [200-voter model](../../../../method_comparisons/alaska_2022/README.md) or advocacy group Equal Vote’s [interactive walkthrough](https://realrcv.equal.vote/?/alaska22).

---

## What happened

Three candidates, one seat, counted by RCV-IRV (Hare):

- **Mary Peltola** (Democrat)
- **Sarah Palin** (Republican)
- **Nick Begich** (Republican)

The count, round by round (certified results):

| Round | Peltola | Palin | Begich |
|---|--:|--:|--:|
| **First choices** | 40.2% | 31.3% | **28.5%** ← fewest, eliminated |
| **After Begich's ballots transfer** | 51.5% ✅ | 48.5% | — |

The [Alaska Division of Elections report, page 2](https://www.elections.alaska.gov/results/22SSPG/RcvDetailedReport.pdf#page=2) shows where Begich’s 53,810 ballots went. Palin received 27,053 and Peltola received 15,467. The state recorded 11,243 exhausted ballots and 47 overvotes at transfer. Peltola won 91,266 to 86,026.

## Why it's a teaching case: three failures in one election

**1. [Center squeeze](../RCV_IRV_center_squeeze.md).** Using the three-candidate profile in [Graham-Squire and McCune, Table 1](https://arxiv.org/pdf/2209.04764#page=2), Begich beats Peltola 87,859 to 79,451 and Palin 101,217 to 63,618. That makes him the [Condorcet winner](../../../../07_Concepts/topics/condorcet/README.md). Having the fewest first choices still eliminated him.

**2. [Spoiler effect](../../../../07_Concepts/topics/spoiler_effect.md).** Remove Palin’s name and leave the remaining preferences unchanged. Begich now wins. A real campaign with only two candidates could have changed voter behavior.

**3. [Non-monotonicity](../RCV_IRV_non_monotonicity.md).** In a hypothetical change, 6,000 Palin-only ballots rank Peltola first and Palin second. Palin would then have the fewest first choices, with 52,973 to Begich’s 53,810. Begich would beat Peltola by 2,408 votes. Moving the original winner up would make her lose.

## Why it matters

[Ranked Robin](../../../../05_Ranked_Robin/01_Learn/ranked_robin.md) elects Begich on those rankings because he wins both matchups. [STAR Voting](../../../../01_STAR/01_Learn/STAR_start_here.md) selects finalists by stars. Alaska voters supplied rankings, so a STAR comparison needs assumptions about their scores. [Two sets of scores that preserve the rankings](../RCV_IRV_review.md#what-if-alaska-had-used-star-voting) produce different winners.

For background on why a party might ask a candidate to withdraw, see [the history of instant runoff](RCV_IRV_history.md).

Further reading includes the [official election results](https://www.elections.alaska.gov/election-results/e/?id=22sspg) and Graham-Squire and McCune’s [mathematical analysis](https://arxiv.org/abs/2209.04764).

# file: RCV_IRV_alaska_2022.md
