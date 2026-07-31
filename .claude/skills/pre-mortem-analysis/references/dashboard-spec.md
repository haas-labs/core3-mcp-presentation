# Dashboard spec

Load the `artifact-design` skill before writing HTML. Load `dataviz` before styling the matrix or any stat tile or meter — soft dependency, proceed without it if unavailable.

One self-contained page. No external fetches, no CDN, no chart libraries, no canvas, no embedded fonts.

## Section order — fixed

### 1. Masthead

Non-identifying title ("Portfolio pre-mortem"), date, one-line scope from intake (portfolio type · custody model · defined disaster). Two always-visible badges:

- `Percentages only — no balances or addresses recorded`
- Provenance legend: **Data-backed** = a CORE3 field is cited · **Partial** = some fields missing · **Inferred** = no CORE3 coverage, taxonomy + intake only

If the run degraded (CORE3 unavailable, or an illustrative portfolio), say so here, not in a footnote.

### 2. The Disaster

The co-written narrative, **first content section**. Past tense, dated. The Klein prompt as a pull-quote:

> Imagine that we are a year into the future. We implemented the plan as it now exists. The outcome was a disaster. Please take 5 to 10 minutes to write a brief history of that disaster.
>
> — The pre-mortem, devised by Gary Klein; quoted in Daniel Kahneman, *Thinking, Fast and Slow* (2011), Ch. 24

A marked callout for the failure the user named as their own fear — label it as theirs. Sentences resting on inference carry a small inline `inferred` marker rather than reading as established fact.

### 3. Verdict strip

Four to six stat tiles:

- Entities assessed
- % of portfolio weight with data-backed scores
- Red flags on record
- Critical operational gaps (classes A–D at High likelihood)
- Dominant failure class

**No composite portfolio score.** A tile reading "Risk: 72/100" would be invented — CORE3 scores entities, not portfolios. Forbidden.

### 4. Per-entity risk grid

One card per entity, sorted by **exposure** (weight band × worst severity). Never alphabetically.

Each card carries:

- Name and class chip: Asset / Exchange / DeFi-custody
- Weight band
- CORE3 scores **with direction printed inline** — "security 86.75 / 100 — higher is better", "PoL 34 — lower is safer"
- Flags, or a neutral `no flags on record` chip for `none_identified` — never a green "safe" badge
- Provenance chip
- The IDs of the 1–3 failure modes attached to it

**Unreported fields render as a struck-through `not reported` in muted grey**, visually distinct from a real low score. This is the zero-field guard made visual: a reader must never mistake "no data" for "scored zero".

### 5. Failure-mode register

The analytical core. Columns:

`Mode ID · Entity · Mechanism (one line) · Likelihood · Impact · Reachable today · Mitigation · Evidence`

Print the rating anchors in the page itself so the ratings are auditable:

**Likelihood**
- **High** — the mechanism is live now and needs no attacker sophistication, or a red flag is already on record. A single signer that exists today is High, not Medium.
- **Medium** — needs a common attacker action or market condition.
- **Low** — needs a rare precondition.

**Impact** — strictly the **% of portfolio weight exposed**, in bands: `<5%` · `5–25%` · `>25%`. Because the skill only ever holds percentages, impact is computed rather than invented. Where weights were assumed equal, the band carries an `assumed` marker.

**Evidence** — either a named CORE3 field with its value, or the literal string `inferred — no CORE3 data`. Never blank.

**Mitigation** — verb-first and specific. "Add a second approver for new destination addresses", not "improve controls". A row without a mitigation is deleted or completed.

### 6. Likelihood × impact matrix

3×3 CSS grid with mode IDs placed in cells. Plain HTML and CSS.

### 7. Fix list

Step 4 of the method. **Only the reachable-today subset**, grouped **This week / This month / This quarter**, ordered by impact × likelihood ÷ effort, capped at 10, each with an empty owner slot. This is the section the user acts on — it must fit on one screen.

Structural (not-reachable-today) rows do not appear here. They feed the tripwires in Phase 7 instead.

### 8. Coverage gaps and method

- What CORE3 did not have — name it: stablecoin issuers largely unindexed, exchange transparency unpopulated across all sampled venues, and every `not_found` entity.
- How weights were handled (given vs assumed equal).
- The operational weighting rationale: Hacken Q2 2026 — 88.3% of losses operational vs ~11% smart-contract, despite bugs in 44 of 67 incidents.
- Both scale legends repeated.
- Attribution: devised by Gary Klein, popularised by Kahneman, *Thinking, Fast and Slow* Ch. 24.
- "Not financial, legal or tax advice."
- Generated-by line and timestamp.

## Visual system

CORE3 light tokens as the light-mode anchors:

| Token | Value |
|---|---|
| background | `#fffae6` |
| paper | `#fffefa` |
| card | `#edebdb` |
| text | `#000000` |
| muted | `#75716e` |
| divider | `#e2dcd8` |
| accent | `#ffee00` |

Rating bands, best to worst: `#138b0d` · `#63c700` · `#a07501` · `#e25919` · `#da1515`

Rules:

- **Dark mode is not an inversion.** Re-pick the band colours for contrast on a dark surface — `#138b0d` fails there. Use `@media (prefers-color-scheme: dark)` plus `:root[data-theme="dark"]` / `:root[data-theme="light"]` overrides that win in both directions.
- **`#ffee00` must never carry text.** Accent only.
- **Severity is never colour-only.** Pair every band colour with a text label.
- Wide tables live in their own `overflow-x: auto` container; the page body never scrolls horizontally.

## Fonts — system stack only

Do **not** reach for `theme/core3.css` or the files in `fonts/`. The project README warns that PP Mori and Aeonik are commercially licensed, and base64-embedding them into a published page redistributes the font data. The dashboard reads CORE3-ish through the **colour tokens alone**.

## Publishing

Confirm before publishing — the page names holdings, weights and the weakest controls, and publishing mints a shareable URL.

`favicon` and `description` are both required. Keep `label` and `description` non-identifying: "Portfolio pre-mortem — CORE3-grounded risk register". Never the user's name, company, or the word "treasury".

On decline or unavailability, write the identical HTML to a local file and report the path.
