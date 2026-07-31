# CORE3 playbook

How to pull evidence for a pre-mortem without misreading it or blowing out the context.

## Scales — state the direction every time

- **PoL (Probability of Loss)**: 0–100, **lower is safer**. This is the headline metric.
- **Category scores** (project: security, financial, operational, reputational, regulatory · exchange: security, solvency, transparency): 0–100, **higher is better**.

Never apply "lower is safer" to a category score. Print the direction inline next to every rendered number.

## Block 1 — resolve, in one parallel message

Call `check_health` **and** `resolve_project_slug` for every asset and every DeFi protocol in the same message. Health rides along so that a later failure is distinguishable from a genuine `not_found` without a second round trip.

`resolve_project_slug` is **mandatory** before any project detail tool. Brand names are not slugs:

| Brand | Slug |
|---|---|
| Compound | `compound-governance-token` |
| Curve | `curve-dao-token` |
| MakerDAO | `sky` |
| Lido | `lido-dao` |

If resolution is `ambiguous` or `not_found`, do not guess and do not answer for a different entity. `get_projects_list` is for browsing, not resolution — a `not_found` from `resolve_project_slug` is an answer, not a reason to go hunting.

**Exchanges are excluded from this block** — see below.

## Exchange slugs — there is no resolver

`resolve_project_slug` does **not** resolve exchanges. There is no exchange discovery tool. Verified slugs and security scores (higher is better):

| Exchange | Slug | Security |
|---|---|---|
| OKX | `okx` | 89.35 |
| Coinbase | `coinbase-exchange` | 89.25 |
| Kraken | `kraken` | 86.75 |
| Binance | `binance` | 86.61 |
| Bitstamp | `bitstamp` | 57.96 |
| Bitvavo | `bitvavo` | 37.86 |
| Zonda | `zondacrypto` | 23.51 |

Brand ≠ slug: Coinbase is `coinbase-exchange`, Zonda is `zondacrypto`.

For a venue not in this map: attempt at most **two** candidates (`brand`, then `brand-exchange`). Verify the response's `resolvedSlug` echoes what you asked for. On failure, ask the user to paste the slug from their `core3.io/exchanges/<slug>` URL, or mark the venue **B4 — venue not rated**. Never substitute a different exchange and never carry a score from one venue to another.

## Block 2 — core pass, one parallel message

This is the entire Fast pass. Roughly 3n calls, all small responses, one round trip.

Per resolved **project** (asset or protocol):
- `get_project_security_score`
- `get_project_operational_score`
- `get_project_red_flags`

Per **exchange** (confirmed slug only):
- `get_exchange_security_score`
- `get_exchange_solvency_score`
- `get_exchange_transparency_score`

`get_project_red_flags` returns `mmRedFlags` and `investorRedFlags`. The string `none_identified` means **no flags on record** — an informative empty result, not a failed fetch and not a clean bill of health.

## Block 3 — deepen on signal, not on principle

Escalate an entity only if it meets one of: **weight ≥ 20%**, **any score < 60**, or **red flags present**. For those entities only, one parallel block:

- `get_project_team_track_record`
- `get_project_age`
- `get_project_certifications`
- `get_project_regulatory_score`
- `get_project_proof_of_voice_pros_and_cons`

Add `get_project_social_fraud` only where reputational manipulation is plausible. `get_project_github_activity` and `get_project_market_data` rarely change a mitigation — skip unless the user chose Deep.

A uniform deep pull across twelve holdings buys nothing and costs the context you need to write the narrative.

Note on coverage depth: `get_project_proof_of_voice_pros_and_cons` returns rich lists for well-covered projects (aave, dogecoin) and **empty arrays** for thinly covered ones (shiba-inu). Empty is itself a finding — low external scrutiny — and maps to H1–H3.

## The dynamic-history rule

`get_project_categories_scores_dynamic` and `get_exchange_categories_scores_dynamic` return **one point per day**. `days: 90` is roughly ninety records per entity and will crowd out the rest of the analysis.

Call them only when a **flatness or trend claim is load-bearing** — the zondacrypto argument is "it was never any different", and that claim needs history to make. Maximum two entities per run at `days: 14`, unless the user explicitly chose Deep + history at intake.

Summarise each series to min / max / mean / flat-or-moving in your internal table. Never quote the series.

Be aware that project category series show step changes on shared dates (early and late June 2026) across unrelated entities, which indicates a methodology or data refresh rather than entity-specific news. Do not narrate a cross-entity step change as a real event.

## The zero-field guard

**A 0 is not automatically a finding.** This is the single most likely way to produce a confident, alarming, false headline.

Verified: `get_exchange_transparency_score` returns **0 for every exchange checked** — `kraken`, `okx`, `coinbase-exchange`, `binance`, `bitstamp`, `bitvavo`, `zondacrypto` — and flat across the whole history. The field is unpopulated. `get_exchange_solvency_score` returns 0 for `coinbase-exchange` and `bitstamp`; Coinbase is a listed public company filing audited financials, so 0 there also means "no data".

Procedure, before treating **any** 0 or near-0 as a risk signal:

1. Sample the same field on at least two peer entities you are *not* analysing.
2. All peers 0 → report under **Coverage gaps**, not in the risk register. Render as `not reported`, never as a zero score.
3. Zero for your entity but populated for peers → a real finding. Say what the peers scored, so the contrast is visible.

Worked example. The zondacrypto case survives this guard, but only on one field:

- `transparency` 0 → **coverage gap**. Every peer is also 0.
- `solvency` 0 → **coverage gap**. Coinbase and Bitstamp are also 0.
- `security` 23.51 → **real finding**. Every peer in the table above scores higher, from 37.86 up to 89.35. This is the discriminating signal, and it is the one to lead with.

## Context hygiene

- Write each result into the internal table (`entity | class | slug | scores | flags | provenance`) the moment it arrives, and reason from the table thereafter.
- Never re-issue a call you already made.
- Hard caps: 15 entities in the core pass, 8 in the deep pass.
- Never quote a raw tool payload back into the conversation.

## Known coverage gaps

| Gap | Behaviour |
|---|---|
| USDC / USD Coin / Circle | All return `not_found` as projects. Stablecoin issuers are largely unindexed. Say "CORE3 does not index this issuer" and pivot to B7 plus the venue holding it. |
| Exchange `transparency` | Unpopulated across all sampled venues. Always a coverage gap, never a finding. |
| Exchanges via `resolve_project_slug` | Not supported. Kraken, Zonda and OKX all return `not_found` as projects — that is the wrong tool, not missing data. |
