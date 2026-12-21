"""Exercise the BetterVoting sender offline with synthetic ballots and temporary keys."""

import json
import os
import sys
import time
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock

import jwt
import pytest
import requests
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import ec, rsa


SPEC = {"title": "Demo", "description": "", "state": "draft",
        "candidates": ["Apple", "Pear"], "ballots": [[5, 2]]}
TEMPLATE = {"election": {"auth_key": "template-key", "races": [{}]}}


@pytest.fixture
def sender(monkeypatch, tmp_path):
    monkeypatch.delattr(requests.sessions.Session, "request")  # Never contact BetterVoting.
    monkeypatch.syspath_prepend(str(Path(__file__).resolve().parents[1] / "tools_adam"))
    import create_bv_test_election as bv

    monkeypatch.delenv("BV_AUTH_KEY", raising=False)
    monkeypatch.delenv("BV_PRIVATE_KEY_FILE", raising=False)
    monkeypatch.setattr(bv, "OUT_DIR", tmp_path / "exports")
    monkeypatch.setattr(bv, "USER_ID", "demo-owner")
    monkeypatch.setattr(bv, "TEMPLATE_ID", "template")
    bv._integration_key.cache_clear()
    yield bv
    bv._integration_key.cache_clear()


def write_key(path, key):
    path.write_bytes(key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8,
                                       serialization.NoEncryption()))
    path.chmod(0o600)


def response(body, status=200):
    return SimpleNamespace(text=json.dumps(body), status_code=status, json=lambda: body)


@pytest.mark.parametrize("integration", [False, True])
def test_election_and_ballot_requests(sender, monkeypatch, tmp_path, capsys, integration):
    path = tmp_path / "private.pem"
    monkeypatch.setenv("BV_PRIVATE_KEY_FILE", str(path))  # A path alone must not enable integration.
    if integration:
        monkeypatch.setenv("BV_AUTH_KEY", "1")
        write_key(path, rsa.generate_private_key(public_exponent=65537, key_size=2048))

    election = {"election": {"election_id": "demo", "races": [{
        "race_id": "fruit", "candidates": [
            {"candidate_id": "a", "candidate_name": "Apple"},
            {"candidate_id": "b", "candidate_name": "Pear"},
        ]}]}}
    count = response({"ballots": [{}]}) if integration else response({}, 403)
    get = Mock(side_effect=[response(TEMPLATE), response(election), count, response(election),
                            response(election), response({"ballots": [{}]}), response({"results": []})])
    post = Mock(side_effect=[response({"election": {"election_id": "demo", "auth_key": "echoed-key"}}),
                             response({})])
    monkeypatch.setattr(requests, "get", get)
    monkeypatch.setattr(requests, "post", post)
    assert sender.create(SPEC) == "demo"
    output = capsys.readouterr().out
    assert "echoed-key" not in output and "template-key" not in output
    assert len(list(sender.OUT_DIR.glob("*_bv_export.json"))) == 1

    create, vote = post.call_args_list
    assert create.args[0].endswith("/Elections") and not create.kwargs.get("cookies")
    payload = create.kwargs["json"]["Election"]
    assert payload["owner_id"] == "demo-owner"
    assert vote.args[0].endswith("/vote") and set(vote.kwargs["cookies"]) == {"temp_id"}
    assert "PRIVATE KEY" not in json.dumps(payload)
    for call in get.call_args_list:
        if not call.args[0].endswith("/ballots"):
            assert not call.kwargs.get("cookies")
    check = get.call_args_list[2]
    assert check.args[0].endswith("/Election/demo/ballots")
    if not integration:
        assert "auth_key" not in payload and not check.kwargs["cookies"]
        assert "HTTP 403" in output
        return

    assert check.kwargs["allow_redirects"] is False
    assert payload["auth_key"].startswith("-----BEGIN PUBLIC KEY-----")
    token = check.kwargs["cookies"]["custom_id_token"]
    claims = jwt.decode(token, payload["auth_key"], algorithms=["RS256"])
    assert claims == {"sub": "demo-owner", "iat": claims["iat"], "exp": claims["iat"] + 60}
    assert token not in output and "PRIVATE KEY" not in output
    assert "server holds 1/1 ballots" in output
    # A later process can manage the same election with the retained key.
    sender._integration_key.cache_clear()
    assert sender.build_payload(TEMPLATE, SPEC)["Election"]["auth_key"] == payload["auth_key"]


def test_each_management_read_gets_a_fresh_token(sender, monkeypatch, tmp_path):
    path = tmp_path / "private.pem"
    write_key(path, rsa.generate_private_key(public_exponent=65537, key_size=2048))
    monkeypatch.setenv("BV_AUTH_KEY", "1")
    monkeypatch.setenv("BV_PRIVATE_KEY_FILE", str(path))
    public_key = sender.build_payload(TEMPLATE, SPEC)["Election"]["auth_key"]
    now = int(time.time())
    monkeypatch.setattr(sender, "time", SimpleNamespace(time=Mock(side_effect=[now - 120, now])))
    old = sender._management_cookies()["custom_id_token"]
    new = sender._management_cookies()["custom_id_token"]
    with pytest.raises(jwt.ExpiredSignatureError):
        jwt.decode(old, public_key, algorithms=["RS256"])
    assert jwt.decode(new, public_key, algorithms=["RS256"])["iat"] == now


@pytest.mark.parametrize("problem", [
    "typo", "unset", "missing", "malformed", "non-rsa", "undersized", "in-repo",
    pytest.param("readable", marks=pytest.mark.skipif(os.name != "posix", reason="POSIX permissions")),
])
def test_invalid_configuration_stops_before_requests(sender, monkeypatch, tmp_path, problem):
    monkeypatch.setenv("BV_AUTH_KEY", "typo" if problem == "typo" else "1")
    path = tmp_path / "private.pem"
    if problem != "unset":
        monkeypatch.setenv("BV_PRIVATE_KEY_FILE", str(path))
    if problem == "malformed":
        path.write_text("invalid private contents")
        path.chmod(0o600)
    if problem == "non-rsa":
        write_key(path, ec.generate_private_key(ec.SECP256R1()))
    if problem == "undersized":
        write_key(path, rsa.generate_private_key(public_exponent=65537, key_size=1024))
    if problem == "in-repo":
        monkeypatch.setenv("BV_PRIVATE_KEY_FILE", sender.__file__)
    if problem == "readable":
        path.touch()
        path.chmod(0o644)
    with pytest.raises(SystemExit, match="BV_AUTH_KEY|BV_PRIVATE_KEY_FILE") as error:
        sender.create(SPEC)
    assert "invalid private contents" not in str(error.value)
