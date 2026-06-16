# LAUNCH.md — how to put napkin where people see it

Grounded in the project's own research (`research/phase-ladder-diagram-viral-2026-06-16/`):
distribution is mandatory — without 3–5 posts even a great repo dies at ~50★.
ponytail hit ~20k★ in 4 days on the methodology lane; the lane is open. Target for
an unknown author: 1–5k★ (M3 visibility signal lands at 1–2k).

**Pilot gate:** if the launch post gets < 100 reactions in week 1 → don't keep
pouring effort; revisit the hook. ≥ 300 → go full distribution.

---

## 0) Before you post (60 minutes of prep)
- [x] ~~Replace placeholder handle~~ — done; repo is **`theYahia/napkin`**.
- [x] ~~Push to GitHub, public repo named `napkin`~~ — done: https://github.com/theYahia/napkin
- [ ] Record the money shot: run napkin on a real messy plan, screenshot the **ASCII
      ladder**. ASCII is the perfect social visual — it's readable inline, looks
      hand-made, and screenshots cleanly. (Or record a 15s asciinema GIF of typing
      "napkin this:" and the ladder appearing.)
- [ ] Set the GitHub **social preview** image (Settings → Social preview, 1280×640):
      a clean screenshot of a napkin ASCII ladder on a dark terminal. This is what
      shows when the link is shared on X/Slack/Discord.

---

## 1) Twitter / X

### The launch post (napkin voice)
> Your agent writes roadmaps nobody reads.
>
> So I built **napkin** — a Claude Code skill with the soul of one guy: the
> back-of-napkin senior. You give him forty tabs of strategy. He hands back four
> boxes and three arrows.
>
> If it doesn't fit on a napkin, it's not a plan yet. 🧵

Attach the ASCII screenshot to tweet 1 (image = ~2× reach on dev-X).

### The thread (3–4 tweets)
2/ He draws the **line** where your plan has no proof — the gate. No condition? He
   writes "⚠️ building ahead of proof" and won't invent one. That line is where most
   plans hide the thing they're scared to say. *(attach the ungated example)*

3/ And he's lazy with *your tokens*. The model writes a ~200-token spec; a script
   draws it — ASCII, Mermaid, or SVG. No HTML bloat, no render-and-squint vision
   loops. ~5–8× cheaper than the SVG diagram skills.

4/ Free, MIT, install in 30s:
   `/plugin marketplace add theYahia/napkin`
   `/plugin install napkin@theYahia`
   ⭐ if it saves you a meeting → github.com/theYahia/napkin

### Hashtags (put 3–5 on tweet 1 or 4, not all)
`#ClaudeCode` `#AItools` `#buildinpublic` `#LLM` `#devtools`
(optional rotate-in: `#AIcoding` `#AIagents`)

### Tactics (convention, not guaranteed data)
- Best windows for dev-X: weekday **Tue–Thu, mornings US time**. Avoid weekends.
- Say **"built with Claude Code"** and the post tends to surface in the CC community
  feed. Tagging `@AnthropicAI` is fine once; don't @-spam people for reach.
- The real growth move is **replies**, not the announce: for a week, reply with a
  napkin sketch whenever someone posts a messy roadmap / "how do I structure this
  plan" / a Claude Code skill thread. Show, don't link-drop.
- Pin the launch tweet. Quote-tweet it in a week with the star count (social proof).

---

## 2) GitHub

### About (the repo description, ≤ 350 chars)
> The back-of-napkin senior, as a Claude Code skill. Distill any plan into four boxes
> and three arrows — phases, gates, and flywheels — rendered as ASCII, Mermaid, or
> SVG. Token-frugal: the model writes a spec, a script draws it.

### Repository topics (Settings → Topics — add all 15)
```
claude  claude-code  claude-skill  claude-plugin  ai  llm  ai-agents
agentic  developer-tools  devtools  diagram  roadmap  ascii  mermaid  productivity
```
These are how people browse-discover on GitHub; `claude-code`, `claude-skill`,
`claude-plugin` are the high-intent ones for this audience.

### Repo hygiene that converts browsers → stars
- [ ] Money-shot ASCII screenshot at the **top** of the README (people decide in 5s).
- [ ] A "**try it in 30 seconds**" block right after the hook.
- [ ] License badge + (later) a star-count / marketplace badge.
- [ ] 2–3 **good first issues** (e.g. "add a fan-out example", "Notion render notes")
      — open-source browsers star repos that look alive.
- [ ] Pin the repo on your profile.

### Get listed where the audience already looks
- Submit to the skill registries (the same ones the competitors sit in):
  **mcpmarket.com**, **claudeskills.info**, **skillsdirectory.com**.
- Open a PR adding napkin to the popular **awesome-claude-code** / awesome-claude-skills
  lists.

---

## 3) Show HN + Reddit (day 2–3, after X warms up)

**Show HN** (title): `Show HN: napkin – your plan in four boxes and three arrows (Claude Code skill)`
Body: 3 sentences — the pain (roadmaps nobody reads), what it does (boxes/gates/
flywheels, token-frugal), the link. Reply fast to every comment for the first 2 hours.

**r/ClaudeAI** and **r/ClaudeCode**: lead with the story and the screenshot, not the
link. Title like *"I got tired of roadmaps nobody reads, so I made my agent sketch
them on a napkin"*. Put the repo link in the first comment.

---

## 4) Measure (the pilot gate)
- Week 1: sum reactions across X + Reddit + HN.
  - **< 100** → stop, rethink the hook (don't keep grinding a dead post).
  - **100–300** → iterate the hook, try one more channel.
  - **≥ 300** → full push: registries, awesome-lists, follow-up posts with metrics.
- Track stars at day 7 / 30 / 90. M3 visibility signal = 1–2k★.
