# Browser checks for practice files

Run `npm ci --ignore-scripts` and `npm test` here with Node 22 or later. The tests build a browser module and exercise the source and the bundle. Run the Python wrapper tests from `STARVote_LH_tabulation_engine` with `uv run pytest tests/test_negative_validation.py`. The wrapper supports a wider teaching format, including methods that cannot be loaded as STAR scores.

The two browser entry points are `readPractice(file, target)` and `parsePractice(text, filename, target)`. The target is `lab` or `room`. An error rejects the whole input. Callers show the returned choices, rows and optional draw before changing any ballots. The Room must check permissions for each abstention and keep the organizer’s chosen rules with the setup. The Lab should also check its counter before changing scenarios.

The Lab uses `dist/practice-file.mjs` from `npm run build`, including local parsers and their license notices. The Room uses the source `practice-file.mjs` and the same pinned parser versions. Copy these files when updating a consumer and compare bytes with the tested revision. Do not fetch executable code from the Library at runtime.

The report gallery uses the same parser with the report target. Its standalone
bundle includes the pinned YAML and CSV dependencies with their license notices.
Run these commands here after changing the parser or dependencies.

```sh
npm ci --ignore-scripts
npm run build
cp dist/report-parser.js ../../01_STAR/01_Learn/reporting/report-parser.js
npm test
```

The gallery tests exercise the published bundle, positive and negative input,
the Library and Lab text adapters, BetterVoting ID matching and tied scores.
