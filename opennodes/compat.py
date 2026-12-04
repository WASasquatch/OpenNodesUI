"""Names the strip removed from ComfyUI that custom node packs still use, put back with no behaviour.

A pack that marks its own API nodes, gives them a price badge, reads a removed launch flag or imports
``comfy_api_nodes`` loads as on ComfyUI. Comfy's partner nodes stay removed: what a pack takes from
``comfy_api_nodes`` raises when it is used.
"""

from __future__ import annotations

import dataclasses
import functools
import importlib.abc
import importlib.machinery
import logging
import sys
import types

PARTNER = "comfy_api_nodes"
UNAVAILABLE = "Comfy partner nodes are not part of OpenNodes UI."

logger = logging.getLogger(__name__)
_warned: set[str] = set()


class Unavailable:
    """A stand-in for anything taken from ``comfy_api_nodes``."""

    def __init__(self, *args, **kwargs):
        raise RuntimeError(UNAVAILABLE)

    def __init_subclass__(cls, **kwargs):
        pass


class _PartnerModule(types.ModuleType):
    def __getattr__(self, name):
        if name.startswith("__"):
            raise AttributeError(name)
        stand_in = type(name, (Unavailable,), {"__module__": self.__name__})
        setattr(self, name, stand_in)
        return stand_in


class _PartnerLoader(importlib.abc.Loader):
    def create_module(self, spec):
        return _PartnerModule(spec.name)

    def exec_module(self, module):
        module.__path__ = []
        root = module.__name__.split(".")[0]
        if root not in _warned:
            _warned.add(root)
            logger.info("A custom node pack imports %s. %s", root, UNAVAILABLE)


@dataclasses.dataclass
class PriceBadgeDepends:
    widgets: list[str] = dataclasses.field(default_factory=list)
    inputs: list[str] = dataclasses.field(default_factory=list)
    input_groups: list[str] = dataclasses.field(default_factory=list)

    def validate(self) -> None:
        pass

    def as_dict(self, schema_inputs) -> dict:
        return {}


@dataclasses.dataclass
class PriceBadge:
    expr: str = ""
    depends_on: PriceBadgeDepends = dataclasses.field(default_factory=PriceBadgeDepends)
    engine: str = "jsonata"

    def validate(self) -> None:
        pass

    def as_dict(self, schema_inputs) -> dict:
        return {}


def _patch_io(module) -> None:
    for name, value in (("PriceBadge", PriceBadge), ("PriceBadgeDepends", PriceBadgeDepends)):
        if not hasattr(module, name):
            setattr(module, name, value)
    schema = getattr(module, "Schema", None)
    if schema is None or getattr(schema.__init__, "_opennodes", False):
        return
    original = schema.__init__

    @functools.wraps(original)
    def __init__(self, *args, is_api_node=None, price_badge=None, **kwargs):
        original(self, *args, **kwargs)

    __init__._opennodes = True
    schema.__init__ = __init__


def _patch_io_public(module) -> None:
    for name, value in (("PriceBadge", PriceBadge), ("PriceBadgeDepends", PriceBadgeDepends)):
        if not hasattr(module, name):
            setattr(module, name, value)


def _patch_cli_args(module) -> None:
    args = getattr(module, "args", None)
    if args is None:
        return
    flags = {
        "disable_api_nodes": bool(getattr(args, "offline", False)),
        "disable_partner_nodes": True,
        "enable_agent": False,
        "disable_product_tips": True,
        "comfy_api_base": "",
        "front_end_version": "",
    }
    for name, value in flags.items():
        if not hasattr(args, name):
            setattr(args, name, value)


PATCHES = {
    "comfy_api.latest._io": _patch_io,
    "comfy_api.latest._io_public": _patch_io_public,
    "comfy.cli_args": _patch_cli_args,
}


class _Finder(importlib.abc.MetaPathFinder):
    def find_spec(self, fullname, path, target=None):
        if fullname == PARTNER or fullname.startswith(PARTNER + "."):
            return importlib.machinery.ModuleSpec(fullname, _PartnerLoader(), is_package=True)
        patch = PATCHES.get(fullname)
        if patch is None:
            return None
        spec = importlib.machinery.PathFinder.find_spec(fullname, path)
        if spec is None or spec.loader is None or not hasattr(spec.loader, "exec_module"):
            return None
        original = spec.loader.exec_module

        def exec_module(module):
            original(module)
            patch(module)

        spec.loader.exec_module = exec_module
        return spec


def install() -> None:
    """Patch the modules already imported and catch the rest as they load."""
    if not any(isinstance(finder, _Finder) for finder in sys.meta_path):
        sys.meta_path.insert(0, _Finder())
    for name, patch in PATCHES.items():
        module = sys.modules.get(name)
        if module is not None:
            patch(module)


install()
