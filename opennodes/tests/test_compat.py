import subprocess
import sys
import textwrap
from pathlib import Path

import pytest

import opennodes.compat
from comfy.cli_args import args
from comfy_api.latest import io

ROOT = Path(__file__).resolve().parents[2]

PACK = textwrap.dedent('''
    from comfy.cli_args import args
    from comfy_api.latest import ComfyExtension, io
    from comfy_api_nodes.apis.client import ApiEndpoint
    from comfy_api_nodes.util import validate_string

    OFFLINE = args.disable_api_nodes


    class ThirdPartyApiNode(io.ComfyNode):
        @classmethod
        def define_schema(cls):
            return io.Schema(
                node_id="OpenNodesCompatProbe",
                category="testing",
                inputs=[io.String.Input("prompt")],
                outputs=[io.String.Output()],
                is_api_node=True,
                price_badge=io.PriceBadge(expr="0.01", depends_on=io.PriceBadgeDepends(widgets=["prompt"])),
            )

        @classmethod
        def execute(cls, prompt):
            return io.NodeOutput(prompt)


    class Extension(ComfyExtension):
        async def get_node_list(self):
            return [ThirdPartyApiNode]


    async def comfy_entrypoint():
        return Extension()
''')


def test_schema_takes_api_node_fields():
    schema = io.Schema(
        node_id="Probe",
        is_api_node=True,
        price_badge=io.PriceBadge(expr="1", depends_on=io.PriceBadgeDepends(widgets=["x"])),
    )
    assert schema.node_id == "Probe"


def test_removed_flags_read_as_not_passed():
    assert args.disable_partner_nodes is True
    assert args.disable_api_nodes == bool(args.offline)
    assert args.enable_agent is False


def test_partner_imports_load_and_fail_on_use():
    from comfy_api_nodes.apis.client import ApiEndpoint

    with pytest.raises(RuntimeError, match="not part of OpenNodes UI"):
        ApiEndpoint("/x")


def test_install_is_idempotent():
    count = len(sys.meta_path)
    opennodes.compat.install()
    assert len(sys.meta_path) == count


def test_pack_using_removed_names_loads(tmp_path):
    pack = tmp_path / "custom_nodes" / "compat_probe"
    pack.mkdir(parents=True)
    (pack / "__init__.py").write_text(PACK, encoding="utf-8")
    run = subprocess.run(
        [sys.executable, "main.py", "--cpu", "--quick-test-for-ci", "--base-directory", str(tmp_path)],
        cwd=ROOT, capture_output=True, text=True, timeout=300,
    )
    log = run.stdout + run.stderr
    assert run.returncode == 0, log[-4000:]
    assert "IMPORT FAILED" not in log, log[-4000:]
    assert "compat_probe" in log, log[-4000:]
