# `create_bv_test_election.py` — create BetterVoting test elections via the API

[This script](create_bv_test_election.py) creates elections on [BetterVoting](https://bettervoting.com), casts synthetic ballots and saves the results. **Use the default browser mode if you want to manage the election in BetterVoting.** An external integration can use a signing key instead.

## How to run it

From the repository root, start with a preview. [uv](https://docs.astral.sh/uv/) installs the script's dependencies.

```bash
sender=STARVote_LH_tabulation_engine/tools_adam/create_bv_test_election.py
unset BV_AUTH_KEY
uv run "$sender" --dry-run
```

1. Check the owner and management mode printed at startup. The default owner is Adam. To use another account, set `BV_USER_ID` to your own BetterVoting account ID and preview again.
2. With an empty `ELECTIONS` list, the preview shows a catalog. Append a name from the catalog after `--dry-run` to inspect one example. A preview may check links in the description. It creates no elections and sends no votes.
3. [Select the examples to create](#defining-the-elections) and preview again without a name. Check the titles, ballots and links. An open election is permanent. Use a draft for a rehearsal.
4. **To create the selected elections on BetterVoting**, run `uv run "$sender"`. Each run creates new elections. Save the IDs and return `ELECTIONS` to `[]` once you finish.

## Defining the election(s)

Set the last `ELECTIONS` assignment in [`bv_election_specs.py`](bv_election_specs.py). A named preview does not change that list. For example, this draft has two voters. Each row gives their scores in candidate order, from zero to five stars.

```python
FRUIT = {
    "title": "Favorite fruit",
    "description": "Two voters score two fruits.",
    "state": "draft",
    "method": "STAR",
    "num_winners": 1,
    "candidates": ["Apple", "Pear"],
    "ballots": [[5, 2], [3, 4]],
}
ELECTIONS = [FRUIT]
```

For a Library case, include its unique `test_id`. Approval uses 0 or 1 per candidate. STAR uses 0 through 5, including when you set `num_winners` above 1 for Bloc STAR.

<a id="auth-no-credential-stored"></a>

## Choosing who manages the election

### Browser management (default)

Leave `BV_AUTH_KEY` unset or set it to `0`. The script sets `owner_id` from `BV_USER_ID` and removes any `auth_key` copied from the template. Sign in to the matching account and open the election from **My Elections & Polls**.

The script runs without your browser session. If the optional ballot-count check reports HTTP 403, check the saved export or the election in the browser. **Avoid rerunning creation to retry that check.**

### Integration setup

Use this only for a trusted service that manages its own elections. **Your regular login alone will have no admin access to these elections**, even if you see them on your dashboard. The [BetterVoting integration guide](https://docs.bettervoting.com/contributions/developers/7_auth_key.html#operational-rules-for-integrations) explains the key requirements.

1. Use a dedicated RSA private key of at least 2048 bits in an unencrypted PEM file outside the checkout. Restrict it to the operating system account running the script. For example, on macOS or Linux you can generate a key once with OpenSSL. The subshell refuses to overwrite an existing file.

    ```bash
    key_file="$HOME/.config/bv-library/owner-v1.pem"
    (
      umask 077
      set -C
      mkdir -p "$(dirname "$key_file")" &&
        openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 > "$key_file"
    )
    ```

2. Keep the key in protected storage. Keep a private record of which key and owner ID go with each election ID. Anyone who obtains the key may be able to manage every election that uses it.
3. Preview with both settings on the same command. This checks the key locally before any requests. A missing or invalid key stops the run.

    ```bash
    BV_AUTH_KEY=1 BV_PRIVATE_KEY_FILE="$key_file" uv run "$sender" --dry-run
    ```

4. When ready to create, use the same command without `--dry-run`. Keep both settings specific to that command so future browser-managed examples use the default.

At creation, the script sends the public key in `Election.auth_key`. For the protected ballot-count request it signs a fresh RS256 token with the owner ID and a 60-second lifetime. Only that request receives the `custom_id_token` cookie. The private key stays on the machine running the script.

### Changing or replacing a key

- **For new elections**, repeat setup with a new filename. Retain the old key while its elections still need management. Changing the local file has no effect on the public keys stored by BetterVoting.
- **For existing elections**, the script cannot replace a registered key. The [standard election editor](https://github.com/Equal-Vote/bettervoting/blob/main/packages/backend/src/Controllers/Election/editElectionController.ts) preserves it. Arrange a replacement procedure with the BetterVoting team before relying on this mode. If a key is lost or exposed, stop using it and contact the team promptly with the affected election IDs. Share only the new public key through an agreed channel. Verify management access for each election after replacement.

## After it runs

The script prints the election URLs and saves the election configuration in [the demo dropbox](https://github.com/masiarek/star-voting-library/blob/master/06_Other/_demo_dropbox/README.md). It also tries to save a full `_bv_export.json` with the election, anonymized ballots and results. If that step fails, use [`fetch_bv_export.py`](fetch_bv_export.py) with the existing election ID.

## Known limitation

**Write-ins require a signed-in owner when creating an election outside draft mode.** The script enables write-ins by default and runs without a browser login. To allow write-ins, create a browser-managed draft and finish setup in BetterVoting. For a fixed candidate list, set `"enable_write_in": False` in the spec and check each race in the preview. An integration key does not satisfy [the owner check at creation](https://github.com/Equal-Vote/bettervoting/blob/main/packages/backend/src/Controllers/controllerUtils.ts).

Choose the title, description and backlink before opening. Editing the setup requires a draft. Closing voting is a separate action. For an unscheduled election with owner access, use [Publish & Share](../../07_Concepts/tabulation_engines/BV/bv_api_election_creation_notes.md#how-to-close-a-teaching-example) to close it and keep the results available.

## See also

- [Why the admin sidebar can be missing](../../07_Concepts/tabulation_engines/BV/bv_api_election_creation_notes.md#the-admin-gate-and-how-it-was-closed)
- [BetterVoting teaching examples](../../07_Concepts/tabulation_engines/BV/README.md)
