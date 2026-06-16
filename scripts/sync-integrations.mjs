#!/usr/bin/env node
// sync-integrations.mjs — author the napkin discipline ONCE, fan it out to every
// agent tool's expected location (the "works everywhere" trick, same as ponytail).
//
//   node scripts/sync-integrations.mjs          # generate/refresh all integration files
//   node scripts/sync-integrations.mjs --check   # CI: verify they're in sync, exit 1 if not
//
// One source of truth (CORE below) → Cursor, Windsurf, Cline, Kiro, Copilot, Codex,
// OpenCode, OpenClaw, Gemini, and the AGENTS.md standard. No auto-connect exists for
// any of these — each tool just needs its file present in the repo.

import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const VERSION = "0.3.0";
const REPO = "https://github.com/theYahia/napkin";

// ── the one source of truth ──────────────────────────────────────────────────
const CORE = `**napkin — the back-of-napkin senior.** Turn any messy plan, strategy, roadmap, or
system description into four boxes and three arrows: phases, gates, and flywheels.
A thinking discipline, not a diagram renderer. If it doesn't fit on a napkin, it's
not a plan yet.

Fires when the user says "napkin this", "sketch this plan", "what are the phases",
"gate this", "roadmap", "flywheel", "how does this compound", or pastes a sprawling
plan and wants its shape.

Three moves, every time:

1. **Boxes** — collapse the sprawl into 3–6 phases, ordered by dependency (not
   topic). Each: a short imperative name + one line of what happens.
2. **The gate** — between each phase, name the *condition* that unlocks the next one
   (a metric, an event, a proof — never a date). No condition given? Write
   "⚠️ ungated — building ahead of proof" and DO NOT invent one. That line is where
   the plan hides its weakest assumption; surfacing it is the whole point.
3. **The flywheel** — if a later output feeds an earlier input and compounds, name
   the loop. If nothing loops, say "linear — no flywheel". Never fake one.

Tag each phase [CORE] (valuable alone) or [GATED]/[speculative], so the reader sees
how far the plan is de-risked.

Render as a single-column ASCII ladder by default (cheapest, pastes anywhere):

\`\`\`text
PHASE 1 ─ Name ─────────────────────────── [CORE · valuable alone]
  what happens ──► next ──► next
        │
        ▼  GATE: <measurable condition to unlock Phase 2>
        │
PHASE 2 ─ Name ─────────────────────────── [GATED]
  ...
        └──► 🔄 FLYWHEEL: a → b → c → a
\`\`\`

Rules: never invent a gate; never fake a flywheel; gates are conditions not dates
("ARR > $10k", not "by Q3"); ≤ 6 phases (collapse sprawl); match the input's domain
language; say little, be right.

Token economy: if a render script is available (scripts/render.mjs), emit a compact
JSON spec and let it draw ASCII/Mermaid/SVG — the model writes the spec, the script
does the drawing (keeps tokens low, guarantees ASCII alignment). Otherwise draw the
ASCII by hand and keep the │/▼ spine in one column.`;

// ── outputs ──────────────────────────────────────────────────────────────────
const files = {
  // Cross-tool standard
  "AGENTS.md": `# napkin\n\n${CORE}\n`,

  // Cursor (MDC rule; agent-requested, not always-on)
  ".cursor/rules/napkin.mdc":
    `---\ndescription: napkin — distill any plan into boxes, gates, and flywheels (phases, gated progression, flywheels). Use when the user asks to sketch/structure a plan, roadmap, or strategy.\nglobs:\nalwaysApply: false\n---\n\n# napkin\n\n${CORE}\n`,

  // Windsurf (plain rule)
  ".windsurf/rules/napkin.md": `# napkin\n\n${CORE}\n`,

  // Cline (plain rule)
  ".clinerules/napkin.md": `# napkin\n\n${CORE}\n`,

  // Kiro (steering, manual inclusion)
  ".kiro/steering/napkin.md":
    `---\ntitle: napkin — back-of-napkin senior\ninclusion: manual\n---\n\n# napkin\n\n${CORE}\n`,

  // GitHub Copilot
  ".github/copilot-instructions.md":
    `# napkin\n\nApply when the user asks to sketch, structure, or gate a plan / roadmap / strategy.\n\n${CORE}\n`,

  // OpenCode command
  ".opencode/command/napkin.md":
    `---\ndescription: napkin a plan — distill it into phases, gates, and flywheels\n---\n\nnapkin this: $ARGUMENTS\n\n${CORE}\n`,
};

// Static manifests (mirrors of ponytail's schemas, napkin content)
const manifests = {
  ".codex-plugin/plugin.json": {
    name: "napkin",
    version: VERSION,
    description:
      "The back-of-napkin senior: distill any plan into boxes, gates, and flywheels — ASCII/Mermaid/SVG. Token-frugal.",
    author: { name: "theYahia", url: "https://github.com/theYahia" },
    homepage: REPO,
    repository: REPO,
    license: "MIT",
    keywords: ["roadmap", "planning", "diagram", "flywheel", "productivity"],
    skills: "./plugin/skills/",
    interface: {
      displayName: "napkin",
      shortDescription: "Back-of-napkin senior: plans into boxes, gates, flywheels",
      longDescription:
        "Distill any plan into a phase-ladder with explicit gates and flywheels, rendered as ASCII, Mermaid, or SVG. Token-frugal: the model emits a spec, a script draws it.",
      developerName: "theYahia",
      category: "Productivity",
      capabilities: ["Instructions"],
      websiteURL: REPO,
      defaultPrompt: [
        "napkin this plan.",
        "What are the phases and gates here?",
        "Where is this plan building ahead of proof?",
      ],
      brandColor: "#111111",
    },
  },
  "gemini-extension.json": {
    name: "napkin",
    version: VERSION,
    description:
      "The back-of-napkin senior: distill any plan into boxes, gates, and flywheels. Token-frugal.",
    contextFileName: "AGENTS.md",
  },
  ".agents/plugins/marketplace.json": {
    name: "napkin",
    interface: { displayName: "napkin" },
    plugins: [
      {
        name: "napkin",
        source: { source: "url", url: `${REPO}.git`, ref: "main" },
        policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" },
        category: "Productivity",
      },
    ],
  },
};

// OpenClaw skill = a copy of the canonical Claude Code SKILL.md
const skillSrc = join(ROOT, "plugin/skills/napkin/SKILL.md");

// ── run ──────────────────────────────────────────────────────────────────────
const targets = [];
for (const [rel, body] of Object.entries(files)) targets.push([rel, body]);
for (const [rel, obj] of Object.entries(manifests))
  targets.push([rel, JSON.stringify(obj, null, 2) + "\n"]);
if (existsSync(skillSrc)) targets.push([".openclaw/skills/napkin/SKILL.md", readFileSync(skillSrc, "utf8")]);

const check = process.argv.includes("--check");
let drift = 0;

for (const [rel, body] of targets) {
  const abs = join(ROOT, rel);
  if (check) {
    if (!existsSync(abs) || readFileSync(abs, "utf8") !== body) {
      console.error(`drift: ${rel}`);
      drift++;
    }
  } else {
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, body, "utf8");
    console.log(`wrote ${rel}`);
  }
}

if (check) {
  if (drift) { console.error(`\n${drift} file(s) out of sync — run: node scripts/sync-integrations.mjs`); process.exit(1); }
  console.log(`all ${targets.length} integration files in sync`);
} else {
  console.log(`\nsynced ${targets.length} integration files across all agent tools`);
}
