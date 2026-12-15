#!/usr/bin/env python3
"""Small, read-only front door to the existing election tools."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
ENGINE = ROOT / "STARVote_LH_tabulation_engine"
TABULATOR = ENGINE / "starvote_larry_hastings.py"
REPORTS = ENGINE / "tools_adam/pref_voting_tabulation_engine"
PETS = ROOT / "method_comparisons/pet_poll_four_methods/cases"
EXAMPLES = {
    "pets-" + key: PETS / ("bv2132_ykjjhy_pet_" + key + ".yaml")
    for key in ("star", "approval", "irv", "plurality")
}
EXAMPLES["coombs"] = ROOT / "method_comparisons/felsenthal_paradoxes/cases/coombs_ex18_monotonicity.yaml"
SITE = "https://masiarek.github.io/star-voting-library/"


def command():
    parser = argparse.ArgumentParser(
        prog="./star", description="Try an election. Start with ./star demo",
        epilog="Examples: ./star run pets-star   •   ./star compare   •   ./star learn")
    subs = parser.add_subparsers(dest="action", metavar="command")
    for key, label in [
        ("demo", "Count 22 pet ballots with STAR and explain the two rounds"),
        ("learn", "Show a starter lesson and links to the guides"),
        ("examples", "List sample names and paths"),
        ("run", "Count a sample, YAML file or folder of YAML files"),
        ("compare", "Compare four pet polls, or cross-check a single-winner YAML"),
        ("coombs", "Run a Coombs report on ranked ballots"),
        ("test", "Run the repository test suite with documentation dependencies"),
        ("help", "Show this guide"),
    ]:
        sub = subs.add_parser(key, help=label, description=label)
        if key == "run":
            sub.add_argument("case", help="Example name, YAML file or directory (one level)")
            sub.add_argument("--full", action="store_true", help="Show detailed tables")
        if key in ("compare", "coombs"):
            sub.add_argument("case", nargs="?", help="Example name or single YAML file")
    args = parser.parse_args()
    if args.action in (None, "help"):
        parser.print_help()
        parser.exit()
    return args


def inputs(name, folder=False):
    path = EXAMPLES.get(name, Path(name).expanduser()).resolve()
    if path.is_dir() and folder:
        cases = sorted(p for p in path.iterdir()
                       if p.is_file() and p.suffix.lower() in (".yaml", ".yml"))
        if cases:
            return cases
        raise SystemExit(f"No YAML files directly inside {path}. Try its cases/ folder.")
    if not path.is_file() or path.suffix.lower() not in (".yaml", ".yml"):
        raise SystemExit(f"Expected a YAML file or example name, got {name!r}. Try ./star examples")
    return [path]


def python_command():
    if not shutil.which("uv"):
        raise SystemExit("Install uv from https://docs.astral.sh/uv/ and run uv sync in the library.")
    return ["uv", "run", "--locked", "--inexact", "--project", str(ROOT), "python"]


def count(path, script=TABULATOR, options=(), capture=False):
    # The original engine writes a filename comment and a tabulated mirror.
    with tempfile.TemporaryDirectory(prefix="star-demo-") as work:
        case = Path(work) / path.name
        shutil.copyfile(path, case)
        result = subprocess.run(
            [*python_command(), str(script), str(case), *options],
            cwd=work, stdout=subprocess.PIPE if capture else None,
            stderr=subprocess.PIPE, text=True)
        if result.returncode and "Traceback (most recent call last)" in result.stderr:
            reason = result.stderr.strip().splitlines()[-1].replace(str(case), str(path))
            print(f"Could not process {path.name}: {reason}", file=sys.stderr)
            print("Check the ballot format with ./star learn.", file=sys.stderr)
        elif result.stderr:
            print(result.stderr, file=sys.stderr, end="")
        return result


def compare_pets():
    print("BV2132 • 22 voters, four ballot formats\n")
    for name, path in EXAMPLES.items():
        if not name.startswith("pets-"):
            continue
        result = count(path, options=["--json"], capture=True)
        if result.returncode:
            print(result.stdout, file=sys.stderr)
            return result.returncode
        data = json.loads(result.stdout)
        print(f"{data['election']['declared_method']:<15} {', '.join(data['result']['winners'])}")
    print("\nTry ./star run pets-irv to see the elimination rounds.")
    return 0


def main():
    args = command()
    if args.action == "learn":
        print("1. Score each candidate from 0 to 5. Add the scores. The top two advance.")
        print("2. Compare those two scores on each ballot. Equal scores favor neither.")
        print("3. Count preferences. The finalist with more preferences wins.\n")
        print("Try ./star demo and then ./star compare.\n")
        print("Start here  " + SITE + "01_STAR/01_Learn/STAR_start_here.html")
        print("Runoff      " + SITE + "01_STAR/01_Learn/the_count/STAR_Automatic_Runoff.html")
        print("Write YAML  " + SITE + "YAML_library/YAML_authoring_template.html")
    elif args.action == "examples":
        for name, path in EXAMPLES.items():
            print(f"{name:<16} {path.relative_to(ROOT)}")
        print("\nTry ./star run pets-star or ./star coombs for the specialized Coombs count.")
    elif args.action == "demo":
        print("Dog, Cat or Fish? Predict the two finalists before reading the runoff.", flush=True)
        result = count(EXAMPLES["pets-star"])
        if result.returncode:
            return result.returncode
        print("Each ballot gives at most one runoff preference, regardless of the score gap.")
        print("Next: ./star compare   •   ./star examples   •   ./star learn")
    elif args.action == "run":
        failed = 0
        for path in inputs(args.case, folder=True):
            print(f"\n=== {path.name} ===", flush=True)
            if count(path, options=["--full"] if args.full else []).returncode:
                print(f"Could not count {path.name}", file=sys.stderr)
                failed += 1
        return int(bool(failed))
    elif args.action == "compare":
        if not args.case:
            return compare_pets()
        print("Cross-checking derived rankings with pref_voting. Tie rules can differ.", flush=True)
        return count(inputs(args.case)[0], REPORTS / "pref_voting_tabulation.py").returncode
    elif args.action == "coombs":
        return count(inputs(args.case or "coombs")[0], REPORTS / "coombs_report.py").returncode
    elif args.action == "test":
        if not shutil.which("uv"):
            raise SystemExit("Install uv from https://docs.astral.sh/uv/ to run the full suite.")
        return subprocess.call(["uv", "run", "--locked", "--group", "docs", "pytest"], cwd=ROOT)
    return 0


if __name__ == "__main__":
    sys.exit(main())
