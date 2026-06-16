# Agent portability — napkin runs in every agent

There's no magic auto-connect between agent tools (ponytail doesn't have one either).
napkin works "everywhere" the same way: the repo ships the right file for each tool.
All of them are generated from one source of truth (`scripts/sync-integrations.mjs`)
so they never drift — run `npm run check` to verify, `npm run sync` to regenerate.

| Tool | File in this repo | How to install |
|---|---|---|
| **Claude Code** | `plugin/` (+ `.claude-plugin/marketplace.json`) | `/plugin marketplace add theYahia/napkin` → `/plugin install napkin@theYahia` |
| **Cursor** | `.cursor/rules/napkin.mdc` | copy into your repo's `.cursor/rules/` |
| **Windsurf** | `.windsurf/rules/napkin.md` | copy into `.windsurf/rules/` |
| **Cline** | `.clinerules/napkin.md` | copy into `.clinerules/` |
| **Kiro** | `.kiro/steering/napkin.md` | copy into `.kiro/steering/` |
| **GitHub Copilot** | `.github/copilot-instructions.md` | copy into `.github/` |
| **Codex CLI** | `.codex-plugin/plugin.json` + `plugin/skills/napkin/` | copy the skill into `~/.codex/skills/napkin` |
| **OpenCode** | `.opencode/command/napkin.md` | copy into `~/.config/opencode/skill/napkin` or `.opencode/command/` |
| **OpenClaw** | `.openclaw/skills/napkin/SKILL.md` | copy into your OpenClaw skills dir |
| **Gemini CLI** | `gemini-extension.json` (+ `AGENTS.md`) | install as a Gemini CLI extension |
| **Any other agent** | `AGENTS.md` | most agents read `AGENTS.md` at repo root automatically |

The discipline is identical across all of them: phases → gates → flywheels, token-frugal.
Only Claude Code gets the bundled `render.mjs` script (ASCII/Mermaid/SVG); elsewhere the
agent draws the single-column ASCII ladder by hand from the same rules.

## Keeping them in sync
```bash
npm run sync     # regenerate every integration file from the canonical CORE
npm run check    # CI gate: fail if any file drifted from the source
```
Edit the discipline in one place — the `CORE` constant in `scripts/sync-integrations.mjs` —
then `npm run sync`. Never hand-edit the generated files.
