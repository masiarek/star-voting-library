# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy"]
# ///
"""condorcet_efficiency_simulation.py — how often does each method elect the Condorcet winner?

THE QUESTION. "STAR's Condorcet efficiency is very high" is asserted all over the
reform literature (and, until this script existed, in several pages of this repo)
without a number anyone can reproduce. Condorcet efficiency has a precise definition:

    Condorcet efficiency = P(method elects the Condorcet winner | a Condorcet winner exists)

The conditional matters. Elections with a CYCLE have no Condorcet winner, so no method
can elect one; folding them in would drag every method's score down by the cycle rate
and measure the electorate, not the method. Those elections are excluded from the
denominator and reported separately as "CW exists %".

WHAT IT MEASURES. One set of sampled voter utilities feeds six methods, so the
comparison is apples-to-apples — every method reads the SAME electorate, just through
its own ballot:

    Ranked Robin (Copeland)  ranking       -- must be 100.0%; it is the control
    STAR                     0-5 scores    -- top two by sum, then a pairwise runoff
    Score (Range)            0-5 scores    -- highest sum
    Approval                 0/1           -- sincere cutoff (default: score >= 4)
    RCV-IRV (Hare)           ranking       -- eliminate fewest first choices
    Plurality                one mark      -- most first choices

RANKED ROBIN IS THE CONTROL, NOT A RESULT. Copeland is Condorcet-efficient by
construction, so its column is a self-check on the harness: any cell below 100.0%
means the pairwise code and the method code disagree, and every other number in the
run is suspect. It is printed for exactly that reason.

THE STAR MECHANISM SPLIT. A Condorcet winner who REACHES STAR's runoff wins it (they
beat any opponent head-to-head), so STAR can only miss the CW two ways:
  (a) top-two miss  -- the CW never reaches the runoff, having placed third or worse
                       on score. The real mechanism: a broadly-preferred, low-intensity
                       compromise, everyone's tepid second choice.
  (b) grid loss     -- the CW reached the runoff and STILL lost. This looks impossible
                       and isn't: the CW is defined on true UTILITIES, but the runoff
                       is counted on the 0-5 SCORE ballot, and rounding to six rungs
                       can turn a real (if slim) preference into an exact tie. It is
                       the measurable cost of the ballot's resolution, not of STAR's
                       rule, and it is small -- see the README.
The two are counted separately because they say completely different things.

*** THIS SCRIPT DOES NOT DEFINE ITS OWN STAR. ***
It imports star_winner() from star_vs_rr_divergence.py, which implements the LH
engine's tie-break rungs and is held to the real engine by
STARVote_LH_tabulation_engine/tests/test_sim_star_model.py. Re-implementing STAR here
would create a second model to drift; there is deliberately only one.

THE BALLOT-RESOLUTION CONFOUND. The sweep above hands the ranked methods a strict
ranking of every candidate and the score methods six rungs, which is realistic but
means part of the measured gap is the PAPER rather than the COUNT. --expressiveness
separates the two by crossing ballots with rules: run Copeland on the 0-5 ballot, run
STAR's rule at full resolution, and run the ranked methods on a rank-capped ballot of
the kind real IRV jurisdictions actually use. --ballot-counts gives the arithmetic half
(how many distinct opinions each paper can record). Both feed
07_Concepts/scores_and_ranks/ballot_expressiveness_measured.md.

Usage:  uv run 06_Other/simulations/condorcet_efficiency_simulation.py
        uv run 06_Other/simulations/condorcet_efficiency_simulation.py --selftest
        uv run 06_Other/simulations/condorcet_efficiency_simulation.py --trials 20000 --seed 7
        uv run 06_Other/simulations/condorcet_efficiency_simulation.py --approval-cutoff 3
        uv run 06_Other/simulations/condorcet_efficiency_simulation.py --chart
        uv run 06_Other/simulations/condorcet_efficiency_simulation.py --why --voters 501
        uv run 06_Other/simulations/condorcet_efficiency_simulation.py --expressiveness
        uv run 06_Other/simulations/condorcet_efficiency_simulation.py --ballot-counts
        uv run 06_Other/simulations/condorcet_efficiency_simulation.py --paired --voters 501
"""
import argparse
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from star_vs_rr_divergence import (          # noqa: E402  - path set above
    _fill,
    _resolve,
    _totals,
    gen,
    pairwise,
    scores_from_util,
    star_winner,
)

METHODS = ["RankedRobin", "STAR", "Score", "Approval", "RCV-IRV", "Plurality"]


# --- the Condorcet winner, from true preferences -----------------------------
def condorcet_winner(util):
    """Index of the candidate who beats every other head-to-head, or -1 (a cycle).

    Computed from UTILITIES — the voters' real preferences — not from any ballot.
    That is the standard definition and the only fair one here: if the CW were read
    off the 0-5 score ballot, STAR would be graded against a target its own ballot
    had already shaped, and Approval's cruder ballot would look better than it is by
    the same trick.
    """
    W = pairwise(util)                        # W[i, j] = ballots preferring i to j
    beats = W > W.T
    won = np.where(beats.sum(1) == util.shape[1] - 1)[0]
    return int(won[0]) if len(won) else -1


# --- the methods -------------------------------------------------------------
def score_winner(scores):
    """Range/Score voting: highest 0-5 sum. Ties -> lowest column index (lot)."""
    return int(scores.sum(0).argmax())


def approval_winner(scores, cutoff):
    """Sincere approval: approve everyone you would score >= cutoff on the STAR ballot.

    The cutoff is a MODELLING CHOICE, not a fact about Approval — it is the whole
    reason Approval has no single Condorcet-efficiency number. Sweep it with
    --approval-cutoff to watch the column move.
    """
    return int((scores >= cutoff).sum(0).argmax())


def star_finalists(scores):
    """The two candidates STAR actually advances to the runoff.

    This is the first half of star_winner(), sharing its helpers, so the mechanism
    split below is keyed to the finalists STAR *really* picked. Doing it the obvious
    way instead -- argsort(-scores.sum(0))[:2] -- silently disagrees whenever the
    score round ties for second, and a tie for second is exactly the situation the
    grid-loss column is about, so the error would land squarely on the number it was
    meant to measure.
    """
    seated, tied = _fill(_totals(scores, range(scores.shape[1])), 2)
    if tied:
        seated = seated + _resolve(scores, tied, 2 - len(seated))
    return set(seated)


def plurality_winner(util):
    """Most first choices. Ties -> lowest column index (lot)."""
    return int(np.bincount(util.argmax(1), minlength=util.shape[1]).argmax())


def irv_winner(util):
    """RCV-IRV (Hare): eliminate the fewest-first-choices candidate until a majority.

    Elimination ties break to the lowest column index — arbitrary, and identically
    arbitrary for every method here, which is what keeps the comparison honest.
    """
    V, C = util.shape
    alive = np.ones(C, dtype=bool)
    while alive.sum() > 1:
        first = np.where(alive, util, -np.inf).argmax(1)      # favourite among the living
        counts = np.bincount(first, minlength=C)
        if counts.max() * 2 > V:                              # outright majority
            return int(counts.argmax())
        live = np.flatnonzero(alive)
        alive[live[counts[live].argmin()]] = False            # lot: lowest index
    return int(np.flatnonzero(alive)[0])


def winners(util, scores, cutoff):
    """Every method's winner for one election, keyed by name."""
    W = pairwise(util)
    beats = W > W.T
    ties = (W == W.T) & ~np.eye(util.shape[1], dtype=bool)
    copeland = beats.sum(1) + 0.5 * ties.sum(1)
    return {
        "RankedRobin": int(copeland.argmax()),
        "STAR": star_winner(scores),
        "Score": score_winner(scores),
        "Approval": approval_winner(scores, cutoff),
        "RCV-IRV": irv_winner(util),
        "Plurality": plurality_winner(util),
    }


# --- the sweep ---------------------------------------------------------------
def run_cell(rng, model, V, C, trials, cutoff):
    """Returns (CW-exists rate, {method: Condorcet efficiency}, STAR mechanism split)."""
    have_cw = 0
    hits = {m: 0 for m in METHODS}
    top_two_miss = grid_loss = 0
    for _ in range(trials):
        util = gen(rng, model, V, C)
        scores = scores_from_util(util)
        cw = condorcet_winner(util)
        if cw < 0:                                            # a cycle: no target to hit
            continue
        have_cw += 1
        won = winners(util, scores, cutoff)
        for m in METHODS:
            hits[m] += won[m] == cw
        if won["STAR"] != cw:                                 # why did STAR miss?
            if cw in star_finalists(scores):
                grid_loss += 1                                # reached the runoff, still lost
            else:
                top_two_miss += 1                             # never reached the runoff
    if not have_cw:
        return 0.0, {m: float("nan") for m in METHODS}, (0.0, 0.0)
    eff = {m: hits[m] / have_cw for m in METHODS}
    split = (top_two_miss / have_cw, grid_loss / have_cw)
    return have_cw / trials, eff, split


def sweep(rng, trials, cutoff, models, cands, voters):
    head = f"{'model':<10}{'C':>3}{'V':>6}  {'CW exists':>10} |"
    for m in METHODS:
        head += f"{m:>12}"
    head += f" |{'STAR: top-2 miss':>18}{'grid loss':>11}"
    print(head)
    print("-" * len(head))
    for model in models:
        for C in cands:
            for V in voters:
                cw_rate, eff, (miss, grid) = run_cell(rng, model, V, C, trials, cutoff)
                row = f"{model:<10}{C:>3}{V:>6}  {cw_rate*100:9.1f}% |"
                for m in METHODS:
                    row += f"{eff[m]*100:11.1f}%"
                row += f" |{miss*100:17.1f}%{grid*100:10.1f}%"
                print(row)
        print()


# --- the same numbers, drawn ---------------------------------------------------
BAR_WIDTH = 12                                    # characters at 100%


def _bar(pct):
    """A fixed-width bar. Deliberately plain block characters and nothing else: the
    output is pasted into Markdown pages that must render identically on GitHub, on the
    built site and in a plain text editor, so no colour and no partial glyphs."""
    filled = int(round(pct / 100 * BAR_WIDTH))
    return "█" * filled + "·" * (BAR_WIDTH - filled)


def chart(rng, trials, cutoff, models, cands, voters):
    """Condorcet efficiency as a bar chart, one block per (model, electorate size).

    Same numbers as the sweep -- this mode only draws them. The shape it exists to make
    visible is the one the table buries: EVERY method's bar shrinks as the field grows,
    and the control's does not, because Ranked Robin cannot miss. How fast the others
    shrink is the whole subject of
    07_Concepts/topics/condorcet/why_more_candidates_miss.md.
    """
    print("Condorcet efficiency = P(elects the Condorcet winner | one exists).")
    print(f"{trials} elections per bar, sincere approval cutoff score >= {cutoff}. "
          f"Ranked Robin is the CONTROL and must read 100%.\n")

    # Draw from the SAME random stream, in the same order, as sweep() -- so with the
    # same flags every bar here is the same number as the corresponding table cell in
    # 07_Concepts/topics/condorcet/condorcet_efficiency_measured.md, not a fresh sample
    # that lands a point away and makes the two pages look like they disagree.
    eff = {}
    for model in models:
        for C in cands:
            for V in voters:
                _, e, _ = run_cell(rng, model, V, C, trials, cutoff)
                eff[(model, V, C)] = e

    for model in models:
        for V in voters:
            print(f"{model} — {V} voters")
            print((" " * 12 + "  ".join(f"{str(C) + ' candidates':<{BAR_WIDTH + 6}}"
                                        for C in cands)).rstrip())
            for m in METHODS:
                print(f"{m:<12}" + "  ".join(
                    f"{_bar(eff[(model, V, C)][m] * 100)}{eff[(model, V, C)][m] * 100:4.0f}%"
                    for C in cands))
            drops = [f"{m} {(eff[(model, V, cands[0])][m] - eff[(model, V, cands[-1])][m]) * 100:.0f}"
                     for m in METHODS if m != "RankedRobin"]
            print(f"{'':12}{cands[0]} → {cands[-1]} candidates, percentage points lost: "
                  + ", ".join(drops))
            print()


# --- what actually changes when the field grows? -------------------------------
def why(rng, trials, models, cands, voters):
    """Measure the three things a bigger field does to an election, so the explanation
    on 07_Concepts/topics/condorcet/why_more_candidates_miss.md is evidence and not
    just a story. All three are properties of the ELECTORATE, not of any method:

      CW 1st %      the Condorcet winner's share of first choices. This is what
                    Choose-One counts and what RCV-IRV eliminates on, so when it falls
                    below the pack the CW goes out early -- and it falls purely because
                    more candidates stand between them and their voters.
      CW margin     the Condorcet winner's NARROWEST head-to-head win, in percentage
                    points. A wider field packs rivals closer, so the margin the ballot
                    has to preserve gets thinner.
      pairs tied    the share of candidate PAIRS an average 0-5 ballot cannot separate.
                    Six rungs hold at most 6 distinct ranks, so past 6 candidates the
                    pigeonhole makes ties compulsory -- this is the score ballot running
                    out of room, measured.

    Read the three together: the first explains the choose-one family, the third
    explains the score family, and the second explains why both get worse at once.
    """
    print("What a bigger field does to the election itself (not to any method).\n")
    print(f"{'model':<10}{'C':>3}{'V':>6} | {'CW 1st %':>10}{'CW margin':>11}"
          f"{'pairs tied':>12}")
    print("-" * 54)
    for model in models:
        for V in voters:
            for C in cands:
                first_share = margin = tied = n = 0.0
                for _ in range(trials):
                    util = gen(rng, model, V, C)
                    cw = condorcet_winner(util)
                    if cw < 0:
                        continue
                    n += 1
                    counts = np.bincount(util.argmax(1), minlength=C)
                    first_share += counts[cw] / V
                    W = pairwise(util)
                    others = [j for j in range(C) if j != cw]
                    margin += min((W[cw, j] - W[j, cw]) / V for j in others)
                    s = scores_from_util(util)
                    eq = sum(int((s[:, i] == s[:, j]).sum())
                             for i in range(C) for j in range(i + 1, C))
                    tied += eq / (V * C * (C - 1) / 2)
                if not n:
                    continue
                print(f"{model:<10}{C:>3}{V:>6} | {first_share/n*100:9.1f}%"
                      f"{margin/n*100:10.1f}%{tied/n*100:11.1f}%")
        print()
    print("Ranked Robin reads the margin column and is unaffected by the other two,\n"
          "which is exactly why its efficiency stays at 100% while everyone else's falls.")


# --- why does a grid loss happen? --------------------------------------------
def mechanism(rng, trials, cutoff, models, cands, voters):
    """Split the grid losses into 'exact tie' vs 'outright reversal' on the 0-5 ballot.

    A grid loss is an election where the Condorcet winner REACHED STAR's runoff and
    lost it, which sounds impossible. It isn't, and this mode shows why. Each voter's
    scores are a monotone transform of their utilities, so rounding can never flip an
    individual ballot -- it can only flatten a real preference into a tie. But it
    flattens DIFFERENT voters at different rates, and that is enough to move the
    aggregate: if the CW's supporters hold them by narrow margins (rounded away) while
    the opponent's supporters hold theirs by wide ones (preserved), the head-to-head
    can come out the other way on scores than it does on true preferences.

    So the two outcomes are:
      exact tie  -- the runoff tied on the score ballot and fell to a later rung
      reversal   -- the score ballot genuinely reversed the head-to-head
    'unexplained' must stay 0; anything else means this account is incomplete.
    """
    print("Grid losses — the CW reached STAR's runoff and lost. Why?\n")
    print(f"{'model':<10}{'C':>3}{'V':>6} | {'grid losses':>12}{'exact tie':>11}"
          f"{'reversal':>11}{'unexplained':>13}")
    print("-" * 68)
    for model in models:
        for C in cands:
            for V in voters:
                tie = rev = other = 0
                for _ in range(trials):
                    util = gen(rng, model, V, C)
                    scores = scores_from_util(util)
                    cw = condorcet_winner(util)
                    if cw < 0 or star_winner(scores) == cw:
                        continue
                    finalists = star_finalists(scores)
                    if cw not in finalists:
                        continue                              # a top-two miss, not a grid loss
                    opp = next(i for i in finalists if i != cw)
                    for_cw = int((scores[:, cw] > scores[:, opp]).sum())
                    for_opp = int((scores[:, opp] > scores[:, cw]).sum())
                    if for_cw == for_opp:
                        tie += 1
                    elif for_opp > for_cw:
                        rev += 1
                    else:
                        other += 1
                total = tie + rev + other
                print(f"{model:<10}{C:>3}{V:>6} | {total:>12}{tie:>11}{rev:>11}{other:>13}")
        print()
    print("Reversal dominating is the finding: most of the shortfall is preference the "
          "0-5 ballot could not carry,\nnot the top-two rule discarding a candidate. "
          "Read the README's caveat on ballot resolution before quoting it.")


# --- STAR against RCV-IRV, one election at a time ------------------------------
def paired_cell(rng, model, V, C, trials):
    """Count the same elections with STAR and RCV-IRV and judge each disagreement.

    An efficiency rate says how often each method is right. It does not say who was
    right when the two DIFFERED, which is what "how often does RCV-IRV pick the better
    winner?" asks. Two judges, both reading the sampled utilities and never a ballot:

      happier   the winner whose average utility over all voters is higher
      majority  the winner more voters prefer, the two compared one on one

    A tie under a judge counts for neither side. Elections with a cycle stay in: the
    two winners can still be compared. The last two counts cover elections where more
    than half the voters share a favorite. RCV-IRV must elect that favorite every
    time, so it is the control here, as Ranked Robin is in the sweep.
    """
    n = dict.fromkeys(["same", "happier_star", "happier_irv", "majority_star",
                       "majority_irv", "favorite", "favorite_star", "favorite_irv"], 0)
    for _ in range(trials):
        util = gen(rng, model, V, C)
        star, irv = star_winner(scores_from_util(util)), irv_winner(util)
        first = np.bincount(util.argmax(1), minlength=C)
        if first.max() * 2 > V:
            favorite = int(first.argmax())
            n["favorite"] += 1
            n["favorite_star"] += star == favorite
            n["favorite_irv"] += irv == favorite
        if star == irv:
            n["same"] += 1
            continue
        mean = util.mean(0)
        n["happier_star"] += bool(mean[star] > mean[irv])
        n["happier_irv"] += bool(mean[irv] > mean[star])
        for_star = int((util[:, star] > util[:, irv]).sum())
        for_irv = int((util[:, irv] > util[:, star]).sum())
        n["majority_star"] += for_star > for_irv
        n["majority_irv"] += for_irv > for_star
    return n


def paired(rng, trials, models, cands, voters):
    """Print paired_cell() as shares of ALL elections, so the columns can be added up."""
    print("STAR against RCV-IRV on the same elections. Shares of all elections.\n"
          "  happier  = whose winner has the higher average utility\n"
          "  majority = whose winner more voters prefer, one on one\n"
          "  favorite = elections where over half the voters share a first choice,\n"
          "             and how often STAR elects that candidate (RCV-IRV must always)\n")
    head = (f"{'model':<10}{'C':>3}{'V':>5} |{'same':>7} |{'happier: STAR':>14}{'IRV':>7}"
            f" |{'majority: STAR':>15}{'IRV':>7} |{'favorite':>9}{'STAR':>8}{'IRV':>8}")
    print(head)
    print("-" * len(head))
    for model in models:
        for C in cands:
            for V in voters:
                n = paired_cell(rng, model, V, C, trials)
                pct = {k: v / trials * 100 for k, v in n.items()}
                fav = [f"{n[k] / n['favorite'] * 100:7.1f}%" if n["favorite"] else f"{'-':>8}"
                       for k in ("favorite_star", "favorite_irv")]
                print(f"{model:<10}{C:>3}{V:>5} |{pct['same']:6.1f}% |"
                      f"{pct['happier_star']:13.1f}%{pct['happier_irv']:6.1f}% |"
                      f"{pct['majority_star']:14.1f}%{pct['majority_irv']:6.1f}% |"
                      f"{pct['favorite']:8.1f}%{fav[0]}{fav[1]}")
        print()


# --- ballot resolution vs tabulation rule ------------------------------------
# The sweep above gives ranked methods a strict ranking of every candidate and score
# methods six rungs. That is realistic, but it confounds two different things, and the
# README says so as a caveat rather than measuring it. This section measures it: cross
# the BALLOT with the RULE, so "what the paper could not carry" and "what the count got
# wrong" become separate columns.
#
# THE PAPERS (all derived from the same sampled utilities):
#   full   a strict ranking of every candidate, no ties, nothing truncated. An
#          idealization -- no real jurisdiction issues this at a large field.
#   0-5    the six-rung score ballot, min-max normalized per voter (scores_from_util).
#   top-k  a ranked ballot capped at k ranks. This is the REAL ranked ballot: NYC and
#          Maine cap at 5, San Francisco capped at 3 for years. Candidates left
#          unranked are counted as preferred to nobody and beaten by everyone ranked;
#          two unranked candidates tie. That is a CONVENTION, not arithmetic -- other
#          published treatments split the unstated pair half-and-half.
MAX_RUNGS = 6                                     # a 0-5 ballot has six rungs


def truncate(util, k):
    """Top-k ranked ballot: the k best survive, the rest go unranked (-inf)."""
    V, C = util.shape
    if k >= C:
        return util.astype(float)
    keep = np.argsort(-util, axis=1)[:, :k]
    out = np.full((V, C), -np.inf)
    np.put_along_axis(out, keep, np.take_along_axis(util, keep, 1), 1)
    return out


def copeland_on(mat):
    """Copeland (Ranked Robin) on whatever preference matrix a ballot induces.

    Equal marks count for neither side -- exactly how Ranked Robin reads a weak rank,
    and how STAR's runoff reads Equal Support.
    """
    C = mat.shape[1]
    W = np.stack([(mat[:, [i]] > mat).sum(0) for i in range(C)])
    beats = W > W.T
    ties = (W == W.T) & ~np.eye(C, dtype=bool)
    return int((beats.sum(1) + 0.5 * ties.sum(1)).argmax())


def _star_rule_at(mat):
    """STAR's RULE -- top two by sum, then a pairwise runoff -- at any resolution.

    This is NOT a second model of the engine's STAR, and it is never used for the 0-5
    column: that column calls the imported, engine-verified star_winner(). It exists
    only for the full-resolution contrast, where scores are continuous and the engine's
    tie-break ladder is unreachable because exact ties essentially never occur.
    """
    C = mat.shape[1]
    tot = {i: float(mat[:, i].sum()) for i in range(C)}
    a, b = sorted(range(C), key=lambda i: (-tot[i], i))[:2]
    fa = int((mat[:, a] > mat[:, b]).sum())
    fb = int((mat[:, b] > mat[:, a]).sum())
    return (a if fa > fb else b) if fa != fb else (a if tot[a] >= tot[b] else b)


def _irv_on(mat):
    """Hare on any paper. A row that ranks nobody still living is EXHAUSTED: it counts
    for no one and leaves the majority denominator, which is what truncation really
    does to an IRV count."""
    V, C = mat.shape
    alive = np.ones(C, dtype=bool)
    while alive.sum() > 1:
        live_only = np.where(alive, mat, -np.inf)
        active = np.isfinite(live_only).any(1)
        counts = (np.bincount(live_only[active].argmax(1), minlength=C)
                  if active.any() else np.zeros(C, dtype=int))
        if counts.max() * 2 > int(active.sum()):
            return int(counts.argmax())
        live = np.flatnonzero(alive)
        alive[live[counts[live].argmin()]] = False
    return int(np.flatnonzero(alive)[0])


def _forced_ties(C, rungs=MAX_RUNGS):
    """Fewest tied pairs possible when C candidates must go into `rungs` levels.

    The pigeonhole FLOOR, not the effect: it is 0 up to six candidates and still only
    ~5% of pairs at seven, while voters actually tie about three times that. Most
    flattening is rounding, not the hard limit -- printing both stops the page from
    blaming the pigeonhole for work that rounding did.
    """
    base, extra = divmod(C, rungs)
    sizes = [base + 1] * extra + [base] * (rungs - extra)
    return sum(n * (n - 1) // 2 for n in sizes)


def expressiveness(rng, trials, models, cands, voters, caps):
    """Condorcet efficiency with the BALLOT and the RULE varied independently."""
    print("Ballot resolution vs tabulation rule. Same electorate, different paper.\n"
          "  full  = strict ranking of everyone (an idealization)\n"
          f"  0-5   = the six-rung score ballot\n"
          f"  top-k = a ranked ballot capped at k ranks (NYC/Maine cap at 5; SF used 3)\n"
          "Copeland@full is the control and must read 100.0%.\n")
    cap_cols = [f"RR top{k}" for k in caps] + [f"IRV top{k}" for k in caps]
    head = (f"{'model':<10}{'C':>3}{'V':>5} |{'RR full':>9}{'RR 0-5':>9}"
            + "".join(f"{c:>9}" for c in cap_cols[:len(caps)])
            + f" |{'STAR full':>10}{'STAR 0-5':>10}"
            + f" |{'IRV full':>9}{'IRV 0-5':>9}"
            + "".join(f"{c:>10}" for c in cap_cols[len(caps):])
            + f" |{'tied%':>7}{'forced%':>8}")
    print(head)
    print("-" * len(head))
    for model in models:
        for V in voters:
            for C in cands:
                hits = {k: 0 for k in
                        ["rr_full", "rr_05", "star_full", "star_05", "irv_full", "irv_05"]}
                hits.update({f"rr_top{k}": 0 for k in caps})
                hits.update({f"irv_top{k}": 0 for k in caps})
                n = 0
                tied = 0.0
                for _ in range(trials):
                    util = gen(rng, model, V, C)
                    cw = condorcet_winner(util)
                    if cw < 0:
                        continue
                    n += 1
                    s5 = scores_from_util(util).astype(float)
                    hits["rr_full"] += copeland_on(util) == cw
                    hits["rr_05"] += copeland_on(s5) == cw
                    hits["star_full"] += _star_rule_at(util) == cw
                    hits["star_05"] += star_winner(s5.astype(int)) == cw
                    hits["irv_full"] += _irv_on(util) == cw
                    # IRV forbids equal ranks, so a voter whose SCORE ballot ties two
                    # candidates has to invent an order. Break those ties per voter at
                    # RANDOM: breaking them by column index would hand candidate 0 a
                    # systematic bonus, and the column would measure that bias instead
                    # of measuring resolution.
                    hits["irv_05"] += _irv_on(s5 + rng.random(s5.shape) * 0.5) == cw
                    for k in caps:
                        t = truncate(util, k)
                        hits[f"rr_top{k}"] += copeland_on(t) == cw
                        hits[f"irv_top{k}"] += _irv_on(t) == cw
                    eq = sum(int((s5[:, i] == s5[:, j]).sum())
                             for i in range(C) for j in range(i + 1, C))
                    tied += eq / (V * C * (C - 1) / 2)
                if not n:
                    continue
                pct = {k: v / n * 100 for k, v in hits.items()}
                floor = _forced_ties(C) / (C * (C - 1) / 2) * 100
                row = (f"{model:<10}{C:>3}{V:>5} |{pct['rr_full']:8.1f}%{pct['rr_05']:8.1f}%"
                       + "".join(f"{pct[f'rr_top{k}']:8.1f}%" for k in caps)
                       + f" |{pct['star_full']:9.1f}%{pct['star_05']:9.1f}%"
                       + f" |{pct['irv_full']:8.1f}%{pct['irv_05']:8.1f}%"
                       + "".join(f"{pct[f'irv_top{k}']:9.1f}%" for k in caps)
                       + f" |{tied/n*100:6.1f}%{floor:7.1f}%")
                print(row)
        print()
    print("Read the first two columns together: Copeland is the SAME rule in both, so the\n"
          "drop from 'RR full' to 'RR 0-5' is the ballot alone. Read 'STAR full' against\n"
          "'STAR 0-5' the same way. And note IRV barely moves between them -- it reads only\n"
          "each ballot's top living choice, so resolution it never looks at costs it little.")


def ballot_counts(cands):
    """How many distinct opinions can each paper record? Pure arithmetic, no sampling.

    The count that surprises people: a 0-5 ballot records MORE distinct opinions than a
    strict ranking does, all the way up to fourteen candidates. What it cannot do is
    record a strict ranking of more than six -- six rungs hold six distinct places. So
    past six candidates the two ballots express DISJOINT sets of orderings, and the
    score ballot's set is the larger one.
    """
    from math import comb, factorial

    def stirling2(n, k):
        return sum((-1) ** i * comb(k, i) * (k - i) ** n
                   for i in range(k + 1)) // factorial(k)

    def weak_orders(C, max_levels=None):
        top = C if max_levels is None else min(C, max_levels)
        return sum(factorial(j) * stirling2(C, j) for j in range(1, top + 1))

    def topk(C, k):
        return sum(factorial(j) * comb(C, j) for j in range(min(k, C) + 1))

    print("How many distinct opinions can each ballot record?\n")
    head = (f"{'C':>3} |{'strict rank':>20}{'0-5 ballot':>20}{'0-5 as orders':>20}"
            f"{'weak rank':>24}{'top-5 rank':>14} | strict rankable?")
    print(head)
    print("-" * len(head))
    for C in cands:
        print(f"{C:>3} |{factorial(C):>20,}{MAX_RUNGS ** C:>20,}"
              f"{weak_orders(C, MAX_RUNGS):>20,}{weak_orders(C):>24,}{topk(C, 5):>14,}"
              f" | {'all' if C <= MAX_RUNGS else 'NONE'}")
    print("\n'0-5 as orders' collapses score ballots that say the same thing about ORDER.\n"
          "'weak rank' is the ranked ballot that allows equal ranks -- the superset of\n"
          "both, and what Ranked Robin actually accepts.\n"
          "Past six candidates a 0-5 ballot can express NO strict ranking at all, so its\n"
          "orderings and the strict ballot's are disjoint sets -- and the score set is bigger.")


# --- known-answer checks -----------------------------------------------------
def _center_squeeze():
    """The textbook squeeze: B is the Condorcet winner; IRV and Plurality miss them.

    40 voters A>B>C, 13 B>A>C, 12 B>C>A, 35 C>B>A.
      pairwise  B beats A 60-40 and beats C 65-35  -> B is the CW
      IRV       first choices A 40, B 25, C 35 -> B eliminated -> A 53, C 47 -> A
      Plurality A (40)
      STAR      score sums A 239, B 350, C 211 -> runoff B vs A -> B 60-40 -> B
    """
    rows = [(40, [1.0, 0.6, 0.0]), (13, [0.5, 1.0, 0.0]),
            (12, [0.0, 1.0, 0.5]), (35, [0.0, 0.6, 1.0])]
    return np.repeat(np.array([u for _, u in rows]), [n for n, _ in rows], axis=0)


def _clear_winner():
    """No disagreement to have: A is the CW and every method elects them."""
    rows = [(30, [1.0, 0.4, 0.0]), (25, [1.0, 0.0, 0.3]), (20, [0.9, 0.5, 0.0])]
    return np.repeat(np.array([u for _, u in rows]), [n for n, _ in rows], axis=0)


def selftest():
    """Known-answer checks. Every method's behaviour here is hand-verifiable."""
    ok = True

    util = _center_squeeze()
    scores = scores_from_util(util)
    cw = condorcet_winner(util)
    won = winners(util, scores, 4)
    expected = {"cw": 1, "RankedRobin": 1, "STAR": 1, "Score": 1,
                "RCV-IRV": 0, "Plurality": 0, "Approval": 0}
    print("center squeeze (A=0, B=1, C=2) — B is the Condorcet winner")
    print(f"  Condorcet winner : {cw}  (expect {expected['cw']})")
    ok &= cw == expected["cw"]
    for m in METHODS:
        hit = "elects CW" if won[m] == cw else "MISSES CW"
        good = won[m] == expected[m]
        ok &= good
        print(f"  {m:<12} -> {won[m]}  {hit:<10} {'ok' if good else 'UNEXPECTED'}")

    util = _clear_winner()
    scores = scores_from_util(util)
    cw = condorcet_winner(util)
    won = winners(util, scores, 4)
    print("\nclear winner — every method should elect A (=0)")
    ok &= cw == 0
    for m in METHODS:
        good = won[m] == 0
        ok &= good
        print(f"  {m:<12} -> {won[m]}  {'ok' if good else 'UNEXPECTED'}")

    # The control column must be exactly 100% on random elections, or the harness lies.
    rng = np.random.default_rng(20260727)
    _, eff, _ = run_cell(rng, "spatial2d", 25, 4, 300, 4)
    print(f"\nRanked Robin control on 300 random elections: {eff['RankedRobin']*100:.1f}%"
          "  (must be exactly 100.0%)")
    ok &= eff["RankedRobin"] == 1.0

    # --- the --expressiveness helpers ---------------------------------------
    # These are a SECOND path to results the sweep already computes, so the danger is
    # a silent second model. Each check below pins one of them to the existing code.
    print("\nballot/rule helpers")

    # The pigeonhole floor, by hand: six rungs hold six candidates with no forced tie;
    # the seventh must share, making exactly one pair; twelve candidates pair up all
    # six rungs, making six.
    floors = {6: 0, 7: 1, 12: 6}
    for C, want in floors.items():
        got = _forced_ties(C)
        ok &= got == want
        print(f"  forced ties at C={C:<3} -> {got}  (expect {want}) "
              f"{'ok' if got == want else 'UNEXPECTED'}")

    # A cap at or above the field size is not a cap at all.
    util = _center_squeeze()
    same = bool((truncate(util, 3) == util).all()) and bool((truncate(util, 9) == util).all())
    ok &= same
    print(f"  truncate(k >= C) is a no-op -> {same}  {'ok' if same else 'UNEXPECTED'}")

    # The new any-paper implementations must agree with the sweep's on the paper the
    # sweep uses. If they ever part, one of the two is wrong and the grid is not
    # comparable to the main table.
    rng = np.random.default_rng(4242)
    agree_irv = agree_rr = 0
    for _ in range(200):
        u = gen(rng, "spatial2d", 41, 5)
        agree_irv += _irv_on(u) == irv_winner(u)
        agree_rr += copeland_on(u) == winners(u, scores_from_util(u), 4)["RankedRobin"]
    ok &= agree_irv == 200 and agree_rr == 200
    print(f"  _irv_on == irv_winner on full ballots  : {agree_irv}/200 "
          f"{'ok' if agree_irv == 200 else 'UNEXPECTED'}")
    print(f"  copeland_on == the sweep's RankedRobin : {agree_rr}/200 "
          f"{'ok' if agree_rr == 200 else 'UNEXPECTED'}")

    print("\nSELFTEST", "PASSED" if ok else "FAILED")
    return 0 if ok else 1


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--trials", type=int, default=4000, help="elections per cell")
    ap.add_argument("--seed", type=int, default=20260727)
    ap.add_argument("--approval-cutoff", type=int, default=4, metavar="N",
                    help="sincere approval = every candidate you'd score >= N (default 4)")
    ap.add_argument("--models", nargs="+",
                    default=["noise", "spatial1d", "spatial2d", "faction2d"])
    ap.add_argument("--candidates", nargs="+", type=int, default=[3, 5, 7])
    ap.add_argument("--voters", nargs="+", type=int, default=[51, 501])
    ap.add_argument("--selftest", action="store_true",
                    help="run known-answer checks only and exit")
    ap.add_argument("--mechanism", action="store_true",
                    help="instead of the sweep, break the grid losses down into exact "
                         "ties vs outright reversals on the 0-5 ballot")
    ap.add_argument("--why", action="store_true",
                    help="instead of the sweep, measure what a bigger field does to the "
                         "election itself: the CW's first-choice share, their narrowest "
                         "head-to-head margin, and how much of the 0-5 ballot goes tied")
    ap.add_argument("--chart", action="store_true",
                    help="instead of the sweep, draw the same efficiencies as bars, "
                         "grouped by field size (what more candidates cost each method)")
    ap.add_argument("--expressiveness", action="store_true",
                    help="instead of the sweep, vary the BALLOT and the RULE "
                         "independently: Copeland on a 0-5 ballot, STAR's rule at full "
                         "resolution, and the ranked methods on a rank-capped ballot")
    ap.add_argument("--rank-caps", nargs="+", type=int, default=[5, 3], metavar="K",
                    help="rank caps to test for --expressiveness (default 5 3: NYC and "
                         "Maine cap at 5, San Francisco used 3)")
    ap.add_argument("--ballot-counts", action="store_true",
                    help="instead of the sweep, print how many distinct opinions each "
                         "ballot can record (pure arithmetic, no sampling)")
    ap.add_argument("--paired", action="store_true",
                    help="instead of the sweep, compare STAR with RCV-IRV election by "
                         "election: when they elect different people, whose winner is "
                         "better for the average voter, and whom do more voters prefer?")
    a = ap.parse_args()

    if a.selftest:
        return selftest()
    if a.ballot_counts:
        ballot_counts(a.candidates)
        return 0
    if a.expressiveness:
        expressiveness(np.random.default_rng(a.seed), a.trials, a.models,
                       a.candidates, a.voters, a.rank_caps)
        return 0
    if a.paired:
        print(f"{a.trials} elections/cell, seed {a.seed}.")
        paired(np.random.default_rng(a.seed), a.trials, a.models, a.candidates, a.voters)
        return 0
    if a.chart:
        chart(np.random.default_rng(a.seed), a.trials, a.approval_cutoff,
              a.models, a.candidates, a.voters)
        return 0
    if a.why:
        why(np.random.default_rng(a.seed), a.trials, a.models, a.candidates, a.voters)
        return 0
    if a.mechanism:
        mechanism(np.random.default_rng(a.seed), a.trials, a.approval_cutoff,
                  a.models, a.candidates, a.voters)
        return 0

    print(f"Condorcet efficiency = P(elects the CW | a CW exists).  "
          f"{a.trials} elections/cell, seed {a.seed}, "
          f"sincere approval cutoff score >= {a.approval_cutoff}.")
    print("Ranked Robin is the CONTROL: it must read 100.0% everywhere.\n")
    sweep(np.random.default_rng(a.seed), a.trials, a.approval_cutoff,
          a.models, a.candidates, a.voters)
    print("Cycles are EXCLUDED from the denominator (no CW to elect); "
          "'CW exists' is what is left.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
