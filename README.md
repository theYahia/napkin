# napkin

**He asks for a napkin and a coffee. He hands your plan back as four boxes and three arrows.**

napkin is a Claude Code skill with the soul of one guy: the back-of-napkin senior.
You bring him forty tabs of strategy. He doesn't read all of it. He sketches the
shape — phases, the line you can't cross yet, the loop that pays for itself — and
slides it back.

> **If it doesn't fit on a napkin, it's not a plan yet.**

Works in **Claude Code · Cursor · Windsurf · Codex · OpenCode · Cline · Kiro · Copilot · Gemini** — one discipline, every agent.

---

## What he does

You paste a sprawling plan:

> *"First a free tier for signups. Then team features and we charge. Then enterprise —
> SSO, audit logs, a sales team — and—"*

He hands it back as a napkin:

```text
PHASE 1 ─ Free tier ──────────────────────────── [CORE · valuable alone]
  signup ──► activation ──► weekly active use
        │
        ▼  GATE: ⚠️ ungated — building ahead of proof
        │
PHASE 2 ─ Team + paid ────────────────────────────────────────── [GATED]
  team workspaces ──► billing ──► first paying accounts
        │
        ▼  GATE: ARR > $10k/mo
        │
PHASE 3 ─ Enterprise ───────────────────────────── [GATED · speculative]
  SSO + audit logs + sales-assisted
```

He drew the line where your plan has no proof — `⚠️ ungated`. He won't move it.
That line is the whole point.

## The metrics (he hates slide decks, here are the numbers)

- **5–8× cheaper** than the SVG diagram skills. He emits a ~200-token spec; a
  script does the drawing.
- **Zero vision loops.** He doesn't render a PNG and squint at it three times
  (that's ~1.5–2.5k tokens a round). One cheap text check, done.
- **One spec → ASCII, Mermaid, or SVG.** Change format, pay nothing — he doesn't
  re-draw.
- **ASCII by default**, the cheapest thing that's still readable, and it pastes into
  any README, terminal, or chat.

He's lazy on purpose. Lazy with *your* tokens.

## The napkin test (the discipline)

Three moves, every time:

1. **Boxes.** Collapse the sprawl into 3–6 phases, ordered by what depends on what.
   Not topics — stages you move through.
2. **The line (gate).** Between each box he draws the *condition* that earns the next
   one — a metric, an event, a proof. Never a date. **No condition in your plan? He
   writes `⚠️ ungated — building ahead of proof` and won't invent one.** That's where
   most plans hide the thing they're afraid to say out loud.
3. **The loop (flywheel).** If an output feeds back and compounds, he circles it. If
   nothing loops, he writes `linear — no flywheel` and moves on. He doesn't fake a
   flywheel. Nobody respects a faked flywheel.

The diagram is the byproduct. The clarity is the point.

## Intensity

| Level | What he draws |
|---|---|
| `lite` | just the boxes |
| `full` *(default)* | boxes + the gate on every line |
| `ultra` | boxes + gates + the flywheel + what's load-bearing vs a bet |

(aliases: `--minimal` / `--gated` / `--flywheel`.)

## Install

**Claude Code** (plugin):
```
/plugin marketplace add theYahia/napkin
/plugin install napkin@theYahia
```
Restart Claude Code. He wakes up when you say "napkin this", "sketch this plan",
"what are the phases", "gate this", or "flywheel".

**Any agent that reads a skills directory** — the skill is just a folder
(`SKILL.md` + `reference/` + a pure-node `render.mjs`), so it drops into any tool
that supports the Agent Skills format:
```
git clone https://github.com/theYahia/napkin
# Claude Code:  ln -s "$PWD/napkin/plugin/skills/napkin" ~/.claude/skills/napkin
# Codex CLI:    cp -r napkin/plugin/skills/napkin ~/.codex/skills/napkin
# OpenCode:     cp -r napkin/plugin/skills/napkin ~/.config/opencode/skill/napkin
```

**Every other agent** — the repo ships a ready-made file for each, generated from one
source so they never drift: **Cursor** (`.cursor/rules/napkin.mdc`), **Windsurf**,
**Cline**, **Kiro**, **GitHub Copilot**, **Codex**, **OpenCode**, **OpenClaw**,
**Gemini** (`gemini-extension.json`), and **`AGENTS.md`** for anything else. Copy the
one for your tool. Full matrix → [docs/agent-portability.md](docs/agent-portability.md).

## Use

```
napkin this plan: <paste text or @file>
```

Format: `--ascii` (default, the signature, cheapest) · `--mermaid` (paste into
GitHub/Notion) · `--svg --out plan.svg` (image; needs `mmdc` or network for kroki.io).
`--verbose` if you want him to actually explain himself.

Under the hood he emits a small spec and runs:
```bash
echo "$SPEC" | node scripts/render.mjs - --format ascii
```
No node around? He draws the ASCII by hand instead.

## The rule he won't break

> Climb only on the last rung's proof. Attention, then usage, then paying demand.
> Don't build the product ahead of the buyer.

He marks early phases `[CORE]` (worth it on their own) and later ones `[GATED]`
(only if the line gets crossed), so anyone can see how far the plan is actually
de-risked — and how much is still a wish.

## Examples
- [`examples/RAIN-FLYWHEEL.md`](examples/RAIN-FLYWHEEL.md) — a full strategy, sketched,
  with a real flywheel.
- [`examples/saas-onboarding.md`](examples/saas-onboarding.md) — an ungated transition,
  caught and called out.

## Prior art / how he's different

napkin was built after studying the agent-diagram ecosystem (Agents365-ai's
drawio/mermaid/excalidraw skill family, coleam00/excalidraw-diagram-skill,
nicobailon/visual-explainer, cathrynlavery/diagram-design, mhattingpete/flowchart-creator).
Those tools *render* beautifully — rich shapes, vision-checked layouts, editorial
HTML. napkin does the one thing they don't: it's a *thinking discipline* (boxes →
gates → flywheels) that stays token-frugal on purpose. He borrowed their best
token-cheap ideas (progressive disclosure, script-rendering, mmdc→kroki fallback,
named patterns, one palette) and skipped the expensive ones (vision loops,
brand-from-website, HTML-editorial rendering).

**Not [napkin.ai](https://napkin.ai).** That's a SaaS diagram editor. This is a guy
with a napkin who lives in your terminal and works for free.

## License
MIT. See [LICENSE](LICENSE).

---

Telegram: [@vhodvai](https://t.me/vhodvai)
