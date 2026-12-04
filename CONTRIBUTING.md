# Contributing

OpenNodes UI is ComfyUI with a small set of changes applied on top. Where a change belongs depends on what it touches.

| Change | Where it goes |
|---|---|
| The inference engine, a core node, a model | ComfyUI. OpenNodes UI takes the engine from upstream unchanged |
| Something OpenNodes UI removes, replaces or adds | This repository, in `opennodes/` |
| The interface | The OpenNodes UI frontend repository |
| The manager | Open Manager |

Rules for this repository:

- New code lives in `opennodes/`. No fork logic is written into a ComfyUI file.
- An edit to a ComfyUI file is a removal, and is kept as a patch in `opennodes/strip/pieces/`.
- A replaced file lives in `opennodes/strip/overlay/`.
- After a change, run `python opennodes/strip/apply.py` and `python opennodes/strip/check.py`.

[opennodes/README.md](opennodes/README.md) explains the strip and how to carry it onto a newer ComfyUI.

Contributions are accepted under the GNU General Public License v3.0.
