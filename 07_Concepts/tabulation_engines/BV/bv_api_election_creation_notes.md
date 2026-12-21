# Creating BetterVoting elections via the API — what works, what doesn't

[`create_bv_test_election.py`](../../../STARVote_LH_tabulation_engine/tools_adam/create_bv_test_election.py) creates BetterVoting teaching examples and casts synthetic ballots. [Start with a preview](../../../STARVote_LH_tabulation_engine/tools_adam/create_bv_test_election.md#how-to-run-it) to check the owner, management mode and ballot data before creating an election.

## How the script authenticates

**If you want to manage the election in your browser, leave `BV_AUTH_KEY` unset.** Set `BV_USER_ID` to your BetterVoting account ID. The script defaults to Adam's account and uses that ID as the election's `owner_id`. It removes any `auth_key` inherited from the template.

| How you plan to manage the election | What to set before creation | How to check the ballot count |
|---|---|---|
| Sign in to BetterVoting | Leave `BV_AUTH_KEY` unset or use `0` | Open the election as its owner or check the saved export. The optional script check may return HTTP 403. |
| Run a trusted service | Follow [integration setup](../../../STARVote_LH_tabulation_engine/tools_adam/create_bv_test_election.md#integration-setup) with `BV_AUTH_KEY=1` and `BV_PRIVATE_KEY_FILE` | The script signs the protected read with the saved private key. Your usual browser session alone cannot manage this election. |

Both modes create the election without a management cookie. Integration mode sends the public key in `Election.auth_key` and issues a 60-second token only for `GET /API/Election/{id}/ballots`. Voting and the public export use separate requests. See [BetterVoting's integration rules](https://docs.bettervoting.com/contributions/developers/7_auth_key.html#operational-rules-for-integrations).

## What works

- **Creation + ballot casting** via `POST /API/Elections` and `POST /API/Election/{id}/vote`.
- **Public visibility**: the election is live at `bettervoting.com/<id>`, votes tabulate, and the results are exportable (Election + Ballots + Results) from the UI.
- **`/manage` listing**: with `owner_id` = your account, the election appears in *My Elections & Polls* and is searchable by title. (Before this fix, script elections were owned by a throwaway identity and were invisible there.)
- **Full-export download WITHOUT the UI (found 2026-07-23).** The results page's "Download → Download JSON" file is reconstructible from three **anonymous** GETs — no login, no admin role:

  | export section | endpoint | note |
  |---|---|---|
  | `Election` | `GET /API/Election/{id}` → `.election` | config only on its own |
  | `Ballots` | `GET /API/Election/{id}/anonymizedBallots` → `.ballots` | public; the admin `GET …/ballots` returns **401** anonymously |
  | `Results` | `GET /API/ElectionResult/{id}` → `.results` | tabulated on demand — the election does **not** need to be closed |

  [`tools_adam/fetch_bv_export.py`](../../../STARVote_LH_tabulation_engine/tools_adam/fetch_bv_export.py) assembles these into the house frozen-export shape (`{"Election":…, "Ballots":…, "Results":…}`). Verified against the UI-downloaded `vqyqkr` export: Election and Results **byte-identical**, Ballots identical up to order (ballot order always varied between UI downloads too). `create_bv_test_election.py` now calls it automatically after casting, so a freshly minted election lands in `_demo_dropbox/` with its full export already frozen. Crash-case elections whose ElectionResult 500s (the STV sole-survivor pair) freeze with `--without-results` (`Results: []` + a self-documenting `_note`).

## Election descriptions render markdown — and only `[text](url)` links

The `description` sent at mint is **not plain text**. BetterVoting renders election and race descriptions through `formatMarkdown()` (`packages/shared/src/utils/formatMarkdown.ts`), which recognises exactly two things — `**bold**` and `[text](url)` — and sanitises everything else. Its link rule is a single regex, `rLink = /\[([^\]]*?)\]\(([^)]*?)\)/`. There is **no bare-URL autolinker**.

That is what makes the house backlink form load-bearing. `[Full lesson & tabulation](https://…)` becomes a real `<a target="_blank">`; the retired bare form, `Full lesson & tabulation: https://…`, ships as grey text a voter has to select and copy. 65 of the repo's frozen exports are permanently in that state, because a description cannot be edited after the create (see the `/admin` gate below).

BetterVoting says so on screen exactly once. The **Election Description** field on Admin Home carries the helper text `Supports **bold** and [link text](url) formatting` — and it is the last one standing: the hint was added under both Description fields, and the later `RaceForm` rewrite dropped it, so a **race** description takes the same markdown with nothing on the page saying so. Checked against the source 2026-08-08 — the string survives in `ElectionDetailsForm.tsx` and `SendEmailDialog.tsx` only.

## Ballot-data export format — the `precinct` column

BetterVoting's **Ballot Data** export (the per-ballot CSV, `Ballot Data - <title>-<id>.csv`) has this shape: `ballot_id, precinct, <Candidate1>, <Candidate2>, …`. Two things worth knowing:

- **There is always a `precinct` column** (column B), part of BV's precinct-tagging / `precinctFilteredElection` feature. It is **blank** unless the election actually defines precincts — API-created elections don't, so every row's precinct is empty. It's harmless: the JSON→YAML importer ignores it (only the candidate columns + `ballot_id` matter).
- **Ranked methods put a rank in each candidate cell** (`1` = top … `0` = unranked), and **equal ranks are preserved** — a tie like `Ava=Bianca=Cedric` exports as `1,1,1,…`. Confirmed on **BV2140** (`48hjkv`): the exported ballots round-trip the tied ranks exactly, and BV's `RankedRobin.ts` tabulated them to the same winner/records as the LH engine. So BV both **accepts equal-rank ballots on creation and counts ties the same way** LH does.

## Voter identity when casting, and ballot anonymity in the export

**How a vote is attributed to a "voter": the `temp_id` cookie.** `POST /API/Election/{id}/vote` carries a **`temp_id`** cookie, and BV keys the ballot to that value. It's how an open/anonymous poll enforces *one ballot per voter* and lets a voter **change** their vote (re-submitting with the same `temp_id` **updates** the existing ballot rather than adding a new one). In the browser this cookie is set for you; our scripts set it explicitly, so **each distinct `temp_id` = a distinct voter**. To cast N independent ballots you use N distinct `temp_id`s (`create_bv_test_election.py` uses `f"{USER_ID}_voter{idx}"`); reuse one and BV overwrites/ rejects it as the same voter re-voting. Caveat: `temp_id` is an **arbitrary string the caller chooses** — no real identity, freely settable via the API. That's why these open API polls are fine for **demos but not secure** for a real election (a real one uses authenticated voter credentials, not a self-set cookie).

**The `temp_id` does NOT appear in the export — ballots are anonymous.** A ballot record in the exported JSON looks like:

```json
{ "ballot_id": "b-vmm2y3c2", "election_id": "kjhpg6", "precinct": null,
  "votes": [ { "race_id": "0", "scores": [ {"candidate_id": "c-494", "score": 3}, … ] } ] }
```

| Field | In the export? | What it is |
|---|---|---|
| `ballot_id` | ✅ | a **random per-ballot** handle BV assigns — **not** the voter/`temp_id`, not a person |
| `election_id`, `precinct`, `votes.scores` | ✅ | which election, precinct label (usually `null`), and the 0–5 scores (+ any `write_in_name`) |
| **`temp_id`** / voter_id / user_id / IP / email | ❌ **absent** | — |

So the `temp_id` is **server-side only** (dedup / vote-changing while voting); it is **not written into the exported ballot**. The tally export is a set of **anonymous ballots** — random `ballot_id` + scores, with nothing tying a ballot back to a voter. This is the good half of the secret-ballot property, and it complements the paper-side discussion in the [paper-ballot demo](../../../01_STAR/01_Learn/hands_on/running_a_paper_ballot_demo.md) (serials / E2E-V): distinguishing ballots *while voting* without letting the tally re-identify a voter. (One residual: `ballot_id` is a stable handle for *that ballot*, so an external "voter X → ballot_id Y" record could re-link them — but the export itself provides no such map.)

## How to close a teaching example

Check the number of ballots and the scores in every race against the saved example. For an unscheduled election, sign in as the owner, open **Publish & Share**, turn off **Open for votes** and choose **Submit**. Confirm the [election state](https://docs.bettervoting.com/help/election_states.html) is **Closed** and the results still match. **Archive** is a separate action. The original description can still mention voting after the election closes.

For example, [BV2307](https://bettervoting.com/qfd68v/results) closed with the [same five practice ballots](../../../method_comparisons/ice_cream/README.md) in all three races. If **Publish & Share** denies access on an older example, keep the saved count as the teaching reference. A matching owner field alone cannot confirm access.

## The /admin gate and how it was closed

From July 4 through August 15, 2026, the Library script set an integration key on every election. The owner could find the election in `/manage`, but the admin sidebar was missing and `/<id>/admin` denied access. That history explains why the script now defaults to browser management.

### What is behind that gate — the admin URL map

The seven entries in the admin sidebar ([`Sidebar.tsx`](https://github.com/Equal-Vote/bettervoting/blob/main/packages/frontend/src/components/Election/Sidebar.tsx)), and which of them the gate actually costs you:

| Sidebar entry | URL | Behind the gate? |
|---|---|---|
| Admin Home — title, description, start/end times, **Duplicate**, **Archive** | `/<id>/admin` | 🔒 |
| Build Ballot | `/<id>/admin/build_ballot` | 🔒 |
| Manage Voters — [the two questions that set the mode](bv_voter_authentication_modes.md) | `/<id>/admin/voters` | 🔒 |
| Settings | `/<id>/admin/settings` | 🔒 |
| Preview Ballot *(draft)* / Live Ballot | `/<id>` | **public** |
| Preview Results *(draft)* / Live Results | `/<id>/results` | **public** |
| Publish & Share | `/<id>/admin/publish` | 🔒 |

Two things the table makes plain. **The two entries this repo actually uses are the two that are not admin pages** — `/<id>` to vote and `/<id>/results` to read the count are public URLs the sidebar merely links to, which is why the gate never blocked the mint → export → freeze pipeline. And **the ballot and results labels flip with `election.state`**: a draft says *Preview*, an open election says *Live*, same two URLs either way. (An eighth entry, *Edit Election Roles* → `/<id>/admin/roles`, appears only when the `ELECTION_ROLES` feature flag is on.)

Note that the sidebar is *not* gated per-page. `Sidebar.tsx` renders the whole panel only when `voterAuth?.roles?.length > 0`, so an election you hold no role on shows **no menu at all** — including on the two pages you are perfectly entitled to see. That is why the bug reads as "the menu on the left is sometimes missing" rather than as an access-denied message.

<a id="the-cause-our-own-auth_key-not-bvs-authorization"></a>

### Why the election can appear without an admin sidebar

The dashboard checks which elections belong to your account. When you open an election, [BetterVoting checks your role for that election](https://github.com/Equal-Vote/bettervoting/blob/main/packages/backend/src/Controllers/Election/elections.controllers.ts). With an integration key registered, BetterVoting checks for a signed `custom_id_token`. A standard browser login lacks that token, even when the account matches `owner_id`.

An earlier experiment also put an account ID in `admin_ids`. That field expects email addresses. Adding an address cannot replace authentication with the registered key.

### The fix, and what it cannot repair

For new browser-managed elections, sign in to the account matching `owner_id`. For an older election, first confirm the account and ask the creator which mode they used. A missing sidebar by itself cannot tell you how an election was created.

The old script discarded its private key at the end of each run. Changing the environment or generating a new key cannot restore access to those elections. Keep the original IDs for any support request. Repeating the creation step would make a duplicate.

**Orphans awaiting BV-admin DB cleanup** (created via the API, undeletable by us):

| bvid | why orphaned |
|---|---|
| `9tgj9d`, `xb8r6v` | early throwaways, labeled "ZZZ DELETE ME" |
| `bwbc6d` | Pet-poll test, created before the Test ID was wired into the title (un-numbered) |
| `mw9kpp` | Pet-poll test, superseded — its public title carried the old `trash delete test —` junk prefix (since removed) |
| `9hmbg8` | Scratch SNTV confirmation (Plurality, 2 winners → c, b) — junk title "wqefwefwe…"; proved BV multi-winner Plurality = SNTV, then discardable |
| `2jpcxd` (BV2255) | "One mark each: the traditional choose-one ballot, counted four ways" — **over-built, not wrong.** The three bullet ballots are correct in all four races (Plurality / STAR / IRV / RankedRobin, all → Ella), but the ask was for a plain single-race illustration of the *traditional voting style*, not a four-method line-up; the permanent title frames it as the latter. **Superseded by BV2256 `c8h3tb`** (one STAR race, same ballots). Lesson: when the ask is "an example OF a ballot style," one race is the deliverable — a method comparison is a different lesson, and titles can't be edited. |
| `6btm9k`, `g6x8b9`, `f2vtc9`, `xm93tw` | ballot_style_lab 07a/07b/08/09 minted with **`num_winners: 1`** by mistake (a driver read the raw `num_winners:` key, but `load_election` normalizes it to `seats:`) — so titled "BV2240–2243 — …, 3/3/2/4 seats" but actually single-winner. Ballots + method are correct; only the seat count is wrong. **Superseded by the correct multi-winner mints BV2244 `9dx494` / BV2245 `pmrq4q` / BV2246 `qdh9qp` / BV2247 `v9rhhr`.** (Lesson: when building a spec from a yaml via the engine, read `el["seats"]`, not `el["num_winners"]`.) |

**Lesson (why the title guard exists):** because API elections are **public and permanent**, the title must be right on the *first* create — there is no rename or delete. `create_bv_test_election.py` now (a) prepends only the `BV<n>` Test ID (no "trash/delete/test" junk), and (b) runs a pre-check that **blocks junk/placeholder titles** and reminds you the title is permanent + public. Set `BV_ALLOW_JUNK_TITLE=1` only to override deliberately.

<a id="the-residual-upstream-defect-draft-not-filed"></a>

## Help for an existing integration

If the integration still has its private key, use that integration for management. Browser access would change who can administer the election. If you need to replace a key or have lost it, follow the [key replacement guidance](../../../STARVote_LH_tabulation_engine/tools_adam/create_bv_test_election.md#changing-or-replacing-a-key). The script cannot switch an existing election to a new key or to browser management.

## Related

- [BV — BetterVoting (the live web app)](README.md)
- The script + how to run it: [`create_bv_test_election.py` — tool guide](../../../STARVote_LH_tabulation_engine/tools_adam/create_bv_test_election.md)
- The BV-backed case workflow is documented in the repo's `bettervoting` skill (`.claude/skills/bettervoting/SKILL.md`, steps 3–4).

