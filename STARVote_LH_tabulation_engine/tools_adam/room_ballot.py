"""Classroom handout shared by bv_ballot_sheet and STAR Voting Room.

Run this module to produce the Room's public/classroom.html. The web page fills
the empty labels with textContent. A local PDF uses the same markup with the
labels filled in here, without a script, network request or browser controls.
"""
from html import escape
import json
import re
import unicodedata


def _unique(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError("Duplicate key in room setup")
        obj[key] = value
    return obj


def _label(value, limit):
    # Room lengths are in JavaScript UTF-16 code units.
    if not isinstance(value, str) or not value.strip() or any(
        unicodedata.category(ch) in {"Cc", "Cf", "Cs", "Zl", "Zp"} for ch in value
    ) or len(value.encode("utf-16-le")) > 2 * limit:
        raise ValueError("Invalid room label")
    return value


def read_setup(path):
    """Read just the public fields needed to print a single Room contest."""
    try:
        with open(path, encoding="utf-8-sig") as f:
            data = json.load(f, object_pairs_hook=_unique)
        s = data["setup"]
        if (data["format"] != "STAR-SETUP" or data["version"] != "0.1"
                or s["source"] != "ROOM" or s["method"] != "STAR"
                or type(s["seats"]) is not int or s["seats"] != 1
                or not re.fullmatch(r"room-[A-HJ-NP-Z2-9]{8}", s["practice"])):
            raise ValueError
        candidates = s["candidates"]
        if not isinstance(candidates, dict) or not 2 <= len(candidates) <= 5:
            raise ValueError
        # Key order in JSON and the tiebreak draw do not define the row order.
        labels = [_label(candidates[k], 32) for k in "ABCDE"[:len(candidates)]]
        if len({unicodedata.normalize("NFKC", s).strip().lower() for s in labels}) != len(labels):
            raise ValueError
        rules = s["rules"]
        abstain = s.get("abstentions")
        if rules == "practice-abstain-1":
            if (not isinstance(abstain, dict) or set(abstain) != {"race", "candidate"}
                    or type(abstain["race"]) is not bool
                    or abstain["candidate"] not in ("skip", "zero", "off")
                    or (not abstain["race"] and abstain["candidate"] == "off")):
                raise ValueError
        elif rules not in ("explicit-1", "blank-zero-1") or "abstentions" in s:
            raise ValueError
        return dict(code=s["practice"][5:], question=_label(data["question"], 100),
                    choices=labels, explicit=rules == "explicit-1", **(abstain or {}))
    except OSError as ex:
        raise SystemExit(f"Cannot read the Room setup file: {ex}") from ex
    except (KeyError, TypeError, ValueError, RecursionError) as ex:
        raise SystemExit("Use Setup · JSON from Download reports in STAR Voting Room "
                         "(STAR-SETUP 0.1 with two to five choices).") from ex


STYLE = """
* { box-sizing: border-box }
body { margin: 0; font: 1rem/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
       color: #132f38; background: #f2f6f4 }
main, nav, .help { width: min(46rem, 94%); margin: auto }
nav, .brand, .identity, .race { display: flex; align-items: center; gap: .6rem }
nav, .identity { justify-content: space-between; flex-wrap: wrap }
nav { padding: 1.1rem 0 .8rem }
nav a, footer a, button { font: inherit; color: #00685e; font-weight: 700 }
button { border: none; background: #00685e; color: white; padding: .7rem 1.2rem; border-radius: .6rem; cursor: pointer }
button:disabled { opacity: .55 }
.help { padding-bottom: 1rem; color: #38535b }
article { background: white; border: 2px solid #163a43; padding: 1.6rem 1.8rem; margin-bottom: 1.5rem }
.brand { font-size: 1.25rem; font-weight: 750; letter-spacing: -.03em }
.brand svg { width: 1.65rem; height: 1.65rem }
.identity { border-bottom: 2px solid #143e47; padding-bottom: 1rem }
.room b { font: 700 1.08rem ui-monospace, monospace; letter-spacing: .045em }
.kind { text-transform: uppercase; font-weight: 750; letter-spacing: .1em; font-size: .9rem; color: #006259; margin: 1.5rem 0 .5rem }
h1 { font-size: 1.9rem; letter-spacing: -.035em; line-height: 1.16; margin: 0; overflow-wrap: anywhere }
.mark { margin: .8rem 0 1rem; font-size: 1.06rem }
table { table-layout: fixed; border-collapse: collapse; width: 100%; color: #101d21 }
td, th { padding: .72rem 0; text-align: center; border-bottom: 1px solid #7b9195 }
thead th { font-size: 1.2rem }
th:first-child { width: 38%; text-align: left; padding-right: .5rem }
tbody th { padding-left: .5rem; font-size: 1.07rem; overflow-wrap: anywhere }
th i { color: #006259; font-style: normal; padding-right: .5rem }
th.candidate { font-size: .92rem; width: 12% }
tbody tr:nth-child(odd) { background: #ebf5f2 }
td span, .box { display: block; width: 2rem; max-width: 76%; aspect-ratio: 1; border: 1.6pt solid #172f37; margin: auto; background: white; border-radius: 50% }
.box { flex: 0 0 1.65rem; margin: 0; border-radius: 3px }
.rule { font-size: .96rem; margin-top: .7rem }
.race { border-block: 1px solid #718689; padding: .9rem .5rem; margin-top: 1rem }
h2 { margin: 1.3rem 0 .28rem; font-size: 1.15rem }
p { margin: 0 }
.end { font-size: .94rem; border-top: 1px solid #718689; padding-top: .8rem; margin-top: 1rem; color: #354b51 }
@media screen and (max-width: 620px) {
  article { padding: .8rem }
  h1 { font-size: 1.45rem }
  .room, .mark, th:first-child { font-size: .9rem }
  th:first-child { width: 31%; padding-inline: 0 .22rem }
  th.candidate { width: 18%; font-size: .76rem }
  td span { border-width: 1.4px }
  nav a, nav button { padding: .65rem .45rem; font-size: .92rem }
}
@page { margin: .42in }
@media print {
  :root { font-size: 11pt }
  nav, .help { display: none }
  body, main { width: 100%; background: white; color: black }
  article { margin: 0; padding: .2in; break-inside: avoid; border-color: black }
  article + article { break-before: page }
  td span, .box { border-color: black }
  tbody th { font-size: 1rem }
  h1 { font-size: 1.62rem }
  .kind, h2 { margin-top: .95rem }
  .race, .end { margin-top: .7rem }
  td, th { padding-block: .6rem }
}
"""


def _ballot(code, question, choices, race, candidate, explicit, web):
    extra = candidate != "off" or web
    columns = "".join(f'<th scope="col">{n}</th>' for n in range(6))
    if extra:
        columns += '<th class="candidate" scope="col">Abstain</th>'
    cells = "<td><span></span></td>" * 6
    if extra:
        cells += '<td class="candidate"><span></span></td>'
    rows = "".join(f'<tr><th scope="row"><i>{key}</i><bdi>{escape(name)}</bdi></th>{cells}</tr>'
                   for key, name in zip("ABCDE", choices))
    rule = ""
    if extra:
        rule = ('<p class="rule candidate"><b>Abstain on a choice.</b> Mark its Abstain circle. '
                'It adds no stars. <span>' + (SKIP if candidate == "skip" else ZERO) + '</span></p>')
    sit_out = ""
    if race or web:
        sit_out = ('<div class="race"><span class="box"></span><p><b>Abstain from this race.</b> '
                   'Check only this box and leave the table empty. This sheet uses one slot '
                   'and stays out of scoring and the runoff.</p></div>')
    return f"""<article>
<div class="identity">
<div class="brand"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 25 14 36 16 28 24 30 35 20 30 10 35 12 24 4 16 15 14Z" fill="#ffbf47" stroke="#132f38" stroke-width="2" stroke-linejoin="round"/></svg> STAR Voting Room</div>
<div class="room">Room &nbsp;<b>{escape(code)}</b></div></div>
<p class="kind">Classroom practice</p>
<h1 dir="auto">{escape(question)}</h1>
<p class="mark"><strong>{REQUIRED if explicit else OPTIONAL}</strong> Give 5 stars to your favorite and 0 for no support. Equal scores are fine.</p>
<table aria-label="Scores from zero to five stars">
<thead><tr><th scope="col">Choice</th>{columns}</tr></thead><tbody>{rows}</tbody>
</table>
{rule}{sit_out}
<h2>Score Then Automatic Runoff</h2>
<p>The two choices with the most stars advance. Your runoff vote goes to the finalist you scored higher. <strong>Equal scores count as equal support.</strong> If you give both finalists 5, each gets 5 stars and your ballot shows no preference between them in the runoff.</p>
<p class="end">Practice only. Use fictional preferences. Return your sheet to the teacher.</p>
</article>"""


REQUIRED = "Mark one number in every row."
OPTIONAL = "To score this race, mark at most one circle per row. Include at least one number."
SKIP = "Skip comparisons involving this choice."
ZERO = "Treat it as zero in comparisons."


def render(code, question, choices, copies=1, *, race=False, candidate="off", explicit=False, web=False):
    """The web version starts hidden until the Room's own setup is applied."""
    controls = ""
    credit = ""
    if web:
        credit = """<footer class="help">
<a href="https://masiarek.github.io/star-voting-library/01_STAR/04_Real_Elections/abstain_bugs/bv11_6xhfp8_full_equal_support.html" target="_blank" rel="noreferrer">What if everyone gives both finalists 5 stars?</a><br>
This classroom ballot comes from the <a href="https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/room_ballot.py" target="_blank" rel="noreferrer">STAR Voting Library</a>.
For more printable ballot designs, see Equal Vote’s <a href="https://github.com/Equal-Vote/bettervoting-typst" target="_blank" rel="noreferrer">BetterVoting templates on GitHub</a>.
</footer>"""
        controls = f"""<script defer src="/classroom.js"></script>
<nav><a href="/">Back to room</a><button disabled>Print or save PDF</button></nav>
<p class="help" role="status" data-required="{REQUIRED}" data-skip="{SKIP}">Preparing the classroom ballot…</p>"""
    sheet = _ballot(code, question, choices, race, candidate, explicit, web)
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>STAR classroom ballot {escape(code)}</title>
<style>{STYLE}</style></head><body>
{controls}
<main{' hidden' if web else ''}>{sheet * copies}</main>{credit}
</body></html>"""


if __name__ == "__main__":
    print("<!-- Generated from star-voting-library / tools_adam / room_ballot.py -->")
    print(render("", "", [""] * 5, web=True))
