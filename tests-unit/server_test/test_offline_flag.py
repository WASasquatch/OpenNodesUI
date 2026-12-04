"""Tests for --offline"""

from unittest.mock import MagicMock

import pytest
from aiohttp import web
from aiohttp.test_utils import TestClient, TestServer

from comfy.cli_args import args
import server


async def pong(request):
    return web.Response(text="pong")


@pytest.mark.asyncio
@pytest.mark.parametrize("offline,expect_csp", [
    (False, False),
    (True, True),
])
async def test_csp_header(monkeypatch, offline, expect_csp):
    monkeypatch.setattr(args, "offline", offline)
    prompt_server = server.PromptServer(None, MagicMock(enabled=False))
    prompt_server.app.router.add_get("/ping", pong)
    async with TestClient(TestServer(prompt_server.app)) as client:
        resp = await client.get("/ping")
        assert resp.status == 200
        csp = resp.headers.get("Content-Security-Policy")
    if expect_csp:
        assert "connect-src 'self' data:" in csp
    else:
        assert csp is None
