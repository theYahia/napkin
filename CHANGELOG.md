# Changelog

## 0.3.0 — 2026-06-16

Rebrand to **napkin** + the voice + a launch kit.

- **Renamed `phase-ladder` → `napkin`** — the back-of-napkin senior persona. Skill
  name, plugin name, trigger words, and all copy updated. The discipline (boxes →
  gates → flywheels) and the spec→render mechanics are unchanged.
- **Voice pass** — README and SKILL.md rewritten in the persona's voice (short,
  wry, "if it doesn't fit on a napkin, it's not a plan yet").
- **Intensity aliases** — `--lite` / `--full` / `--ultra` (= `--minimal` /
  `--gated` / `--flywheel`).
- **`LAUNCH.md`** — Twitter, GitHub (About + topics + social preview), and
  Show HN / Reddit launch playbook.
- Disambiguation from napkin.ai added to the README.

## 0.2.0 — 2026-06-16

Token-economy pass + competitor feature integration (teardown of the agent-diagram
ecosystem).

- **The model thinks, the script draws.** `render.mjs` now takes a compact spec
  (JSON) and renders ASCII / Mermaid / SVG deterministically — the model no longer
  hand-emits Mermaid or SVG (saves output tokens, guarantees ASCII alignment,
  dodges the 32k output cap). One spec → all three formats.
- **Progressive disclosure.** SKILL.md instructs lazy-loading of `reference/` files;
  the default run loads none of them.
- **Multi-backend SVG.** mermaid-cli (`mmdc`) → kroki.io fallback → clean error.
- **Named ladder patterns** (`reference/ladder-patterns.md`): linear / gated /
  fan-out / parallel-tracks / flywheel, plus the spec schema.
- **Externalized Mermaid palette** (classDef core/gated) — single source of truth.
- **Cheap text validation** replaces token-expensive render-to-PNG vision loops.
- **Terse output default** (`--verbose` for prose); token-cost comparison in README.
- Deliberately *not* adopted (for token economy): vision self-check loops,
  brand-from-website extraction, HTML-editorial rendering.

## 0.1.0 — 2026-06-16

Initial release.

- Skill: distill prose into a gated phase-ladder with flywheel detection.
- Three intensity levels and three output formats (ASCII / Mermaid / SVG).
- Reference grammar, `scripts/render.mjs`, worked examples.
- Packaged as a Claude Code marketplace plugin and a standalone skill.
