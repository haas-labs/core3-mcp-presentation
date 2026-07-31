# Examples

Worked output from the `pre-mortem-analysis` skill in `.claude/skills/pre-mortem-analysis/`.

## `portfolio-pre-mortem-2026-07-31.html`

A complete run of the skill against a fund portfolio, generated 31 July 2026 from live CORE3 MCP data. Self-contained — open it directly in a browser, no build step, no network access required.

This is the demo referred to on slide 12 of `presentation.md` ("Then just ask"), executed end to end rather than described.

**Portfolio under analysis:** 60% ETH (insured via Nexus Mutual) · 20% WBTC in a Sky vault borrowing DAI · 5% DOGE · 5% SHIB · ~3.3% each PEPE, PUBLIC, SLERF. Fund/client assets on multisig, disaster defined as "roughly half gone".

### What it demonstrates

| Behaviour | Where to look |
|---|---|
| Real findings, not missing data | Four entities score security **0** and one scores 10. These passed a peer check first — the field is populated for `ethereum` (96) and `sky` (89.95), so the zeros are genuine. |
| Ambiguous resolution refused | **DAI** resolved to a single unrelated match ("Kled AI"). It was discarded, not scored against the wrong entity. |
| Unrated entities kept visible | **Nexus Mutual** and **WBTC** both returned `not_found` twice. They stay in the grid marked *Inferred* rather than being dropped — which matters, because Nexus Mutual is the control covering 60% of the book. |
| No coverage ≠ zero score | Unreported fields render as struck-through `not reported`, visually distinct from a real low score. |
| No invented aggregate | There is deliberately no portfolio-level risk number. CORE3 rates entities, not portfolios. |
| Operational weighting | 10 of 14 register rows are operational or governance, per the deck's Hacken Q2 2026 figure (88.3% of losses operational vs ~11% smart-contract). |
| The gap worth finding | The failure the user *feared* (the 20% tail) cannot by itself produce the disaster they *defined* (~half gone). That requires the 80% they didn't name. |

### Caveat on the data

The portfolio described here came from a live session. If any of it is real client information, scrub or synthesise the holdings before this repo is shared or published — the page names positions, weights and specifically which controls are missing. Note that `.gitignore` does **not** exclude this directory.

To regenerate with different holdings: run `/pre-mortem-analysis` in this project.
