# Example — a roadmap with an ungated transition exposed

Shows the highest-value move: the skill refuses to invent a gate and flags the
weak assumption. Run with `--gated --ascii`.

## Input

> First we ship a free tier to get signups. Then we add team features and start
> charging. Then we go enterprise with SSO and audit logs and a sales team.

## Output (`--gated --ascii`)

```
PHASE 1 ─ Free tier ──────────────────────────── [CORE · valuable alone]
  self-serve signup ──► activation ──► weekly active use
        │
        ▼  GATE: ⚠️ ungated — building ahead of proof
        │        (no stated condition. What proves free-tier demand before you
        │         pour effort into paid? e.g. WAU > N, activation > X%)
        │
PHASE 2 ─ Team + paid ────────────────────────── [GATED]
  team workspaces ──► billing ──► first paying accounts
        │
        ▼  GATE: ARR > $10k/mo AND net retention > 100%
        │
PHASE 3 ─ Enterprise ─────────────────────────── [GATED · speculative]
  SSO + audit logs + sales-assisted ──► annual contracts
```

(linear — no flywheel: each phase consumes the prior, nothing compounds back)

## Note

Phase 1→2 had **no stated unlock condition**. The skill did not invent one — it
emitted `⚠️ ungated` and asked the forcing question. That ungated transition is
exactly where the original plan hid its biggest assumption: *that free signups
prove paid demand.* Naming the gap is the point.
