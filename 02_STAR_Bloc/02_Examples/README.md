# Bloc STAR examples

The Bloc STAR reference elections themselves live here. Each is a small, engine-verified YAML carrying `expected_winners` (auto-checked by `test_method_positive.py`). BV-backed cases also keep a frozen `_bv_export.json` (the BetterVoting export) and a two-view `.md` — the BetterVoting result beside the inline LH report.

One deliberate exception: [`bv2269_t488h9_race_nobody_can_lose.yaml`](cases/bv2269_t488h9_race_nobody_can_lose.yaml) has **no** `expected_winners`, because the LH engine refuses to count it — three candidates for three seats. It is a behavior probe rather than a reference result; its [lesson page](bv2269_t488h9_race_nobody_can_lose.md) explains what each engine does, and [`race_nobody_can_lose_two_seat_control.yaml`](cases/race_nobody_can_lose_two_seat_control.yaml) is the same ballots at two seats, which counts normally.

**Naming.** `bv<NNN>_<descriptor>.yaml` ties a file to its row in the *BetterVoting – test cases* master sheet; `00_c3_b3_bloc-baseline-2-seats.yaml` is the tie-free control. `voting_method: Bloc STAR` (not the vaguer `bloc`).

**Index & status** — the BV id → scenario → tie type → issue → case table lives one level up, in the folder overview: [02_STAR_Bloc/README.md → Bloc test-case index](../README.md#the-reference-cases). That's the single source of truth; this page just makes the case folder discoverable on GitHub.

## Start with ice cream

Both examples open in the [Bloc STAR Lab](voting_lab/play.html) and keep their full count here.

- **[Two ice creams for five friends](cases/cases_pages/lab_five_friends_two_ice_creams.md)** · Chocolate wins the first runoff 3–2. Take it off the list, count the same ballots again, and Vanilla wins the second 4–1. [Try it](https://masiarek.github.io/star-voting-library/02_STAR_Bloc/02_Examples/voting_lab/play.html?scenario=first)
- **[Four chocolate fans, three vanilla fans](cases/cases_pages/lab_chocolate_wins_both.md)** · Milk and Dark chocolate win both choices, and the three Vanilla fans get neither. [Try it](https://masiarek.github.io/star-voting-library/02_STAR_Bloc/02_Examples/voting_lab/play.html?scenario=chocolate) and read [when one group wins every seat](../01_Learn/majority_sweep.md).

# file: README.md
- **[Ten shapes of a Bloc STAR election](bloc_shapes/README.md)** · From one ballot to fourteen candidates, with the proportional count beside each one.
