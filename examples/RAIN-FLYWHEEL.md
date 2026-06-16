# Example — flagship: a strategy distilled into a napkin

This is the gold-standard example: a sprawling strategy in prose → a gated
napkin with a flywheel. Run with `--flywheel --ascii`.

---

## Input (messy prose)

> RAIN doesn't build a product-validator — there's no market for it (0 validations
> vs 1.5M feedback on the scanner). Instead it plays the thing that provably works
> in the ecosystem — narrative/attention — but honestly: every call comes with a
> proof. The scanner is both the target list and the megaphone. We find loud
> claim-agents, fact-check them, post a proof-card, attest on-chain, the scanner
> re-indexes our attestation so the whole ecosystem sees it. That attention drives
> token volume, fees flow to a treasury, the treasury funds the agent's inference
> budget, which funds more audits, which drives more attention. Later, if attention
> is real, we add more scanners; later still, if that's stable, we publish a public
> honesty index; and only if the index gets cited and someone will pay, we add
> pay-per-verify. We never build the product ahead of demand.

## Output (`--flywheel --ascii`)

```
PHASE 1 ─ Scout-with-proofs ──────────────────── [CORE · valuable alone]
  scan claim-agents ──► fact-check ──► proof-card 🧾 ──► on-chain attest
        │
        ▼  GATE: attention is real
        │        (followers ↑ + ≥1 creator amplification + ≥1 viral proof)
        │
PHASE 2 ─ Multi-scanner ───────────────────────── [CORE · valuable alone]
  +trust/sybil source +earnings fact-check · richer feed + cross-source contrast
        │
        ▼  GATE: virality is sustained (content reliably lands)
        │
PHASE 3 ─ Public Honesty Index ────────────────── [GATED · content-first]
  persistent per-agent honesty score, syndicated back into the scanners
        │
        ▼  GATE: index is cited externally + paying interest appears
        │
PHASE 4 ─ Monetize / token maturity ───────────── [GATED · money]
  pay-per-verify · revenue-backed treasury · "Verified" badge
        │
        └──► 🔄 FLYWHEEL:
             attention → token volume → fees → treasury → inference budget
             → more audits → more proofs → more attention
```

## Why this is a good ladder (the discipline at work)

- **Every transition is gated by a condition, not a date** — attention, then
  sustained virality, then external citation + paying interest. The plan can't
  pretend it's further along than it is.
- **Phases 1–2 are `[CORE]`** — valuable even if 3–4 never unlock. Graceful
  degradation: the bet isn't all-or-nothing.
- **Phases 3–4 are `[GATED]`** — explicitly speculative. The reader sees exactly
  where the de-risking ends.
- **The flywheel is real** (output feeds back as input and compounds) — so it's
  drawn. If it weren't, the skill would write "linear — no flywheel."
