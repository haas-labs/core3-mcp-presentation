---
marp: true
theme: core3
paginate: true
---

<style>
/* `marp -s` (server mode) strips @font-face out of the theme CSS, so the brand faces are
   re-declared here against the statically served ./fonts/ directory. Harmless elsewhere:
   theme/core3.css declares the same faces with base64 data URIs after these, and for
   duplicate family+weight the last declaration wins. */
@font-face { font-family: 'PP Mori'; src: url('./fonts/PPMori-Regular.otf') format('opentype'); font-weight: 400; font-display: block; }
@font-face { font-family: 'PP Mori'; src: url('./fonts/PPMori-SemiBold.otf') format('opentype'); font-weight: 600; font-display: block; }
@font-face { font-family: 'Aeonik'; src: url('./fonts/Aeonik-Regular.otf') format('opentype'); font-weight: 400; font-display: block; }
@font-face { font-family: 'Aeonik'; src: url('./fonts/Aeonik-Medium.otf') format('opentype'); font-weight: 500; font-display: block; }
@font-face { font-family: 'Aeonik'; src: url('./fonts/Aeonik-Bold.otf') format('opentype'); font-weight: 700; font-display: block; }
@font-face { font-family: 'JetBrains Mono'; src: url('./fonts/JetBrainsMono-Regular.ttf') format('truetype'); font-weight: 400; font-display: block; }
</style>

<!-- _class: lead -->
<!-- _paginate: false -->

# Pre-mortem, not post-mortem

## Risk analysis for web3 with CORE3 MCP + Claude Code

<span class="kicker">July 2026</span>

<!--
The whole talk in one sentence: the industry is very good at explaining losses
after they happen and very bad at imagining them before. We now have the tooling
to fix the second half.
-->

---

## zondacrypto

Once **Poland's largest crypto exchange.** Then: withdrawals froze, the Estonian regulator suspended its licence, and tens of thousands of users are still trying to get their money back.

<div class="cols">
<div>

<span class="ask">Have you used it?</span>

</div>
<div>

<span class="ask">Did you know about the risks?</span>

</div>
</div>

<span class="kicker">show of hands</span>

<!--
Actually stop and wait for the hands. Two questions, two counts. The gap between
them is the whole talk: plenty of people used it, almost nobody checked it first.
Don't reveal the scores yet — that comes later, after we've built the argument.
-->

---

## We're here to help you be more risk aware

The signal was public and free. Nobody had a habit that made them look.

So we gave the habit to the tool you already talk to:

**Connect your Claude to the CORE3 risk scoring system.**

```
claude mcp add --transport http core3 https://api.core3.io/v1/mcp
```

Then ask it before you move money — not after.

<!--
This is the promise of the talk in one slide, planted early so everything after it
has somewhere to land. The same command reappears later with the full tool list —
here it's just proof that the barrier to entry is one line.
-->

---

## What is CORE3

A **risk dashboard for web3** — Crypto Organisation of Regulatory Elaboration.

Two rated universes:

<div class="cols">
<div>

**Projects**
security · financial · operational
reputational · compliance
dependency

</div>
<div>

**Exchanges (CEX)**
security · solvency
transparency

</div>
</div>

One headline metric: **PoL — Probability of Loss**, `0 → 100`. **Lower is safer.**
Category scores run the other way: higher is better.

<span class="src"><a href="https://core3.io/">core3.io</a> · docs.core3.io</span>

---

## The industry only performs autopsies

Q2 2026 was **the worst quarter for Web3 since Q2 2025.**

<div class="cols">
<div>

<span class="big">67</span>

incidents

</div>
<div>

<span class="big">$763.9M</span>

extracted — ~26% below the Q2 2025 total

</div>
</div>

Highly concentrated: two incidents, both attributed to North Korean actors, make up **75.5%** of the quarter — a multisig takeover at Drift Protocol ($285M) and a cross-chain bridge breach at KelpDAO ($292M).

Every one of the 67 ends in a well-written post-mortem. Almost none started with a pre-mortem.

<span class="src">Hacken, Q2 2026 Security Report</span>

<!--
Note the asymmetry: post-mortems are a cultural norm in this industry — the thread,
the blog post, the timeline diagram. Pre-mortems are basically absent. We reward
the explanation of failure more than the anticipation of it.
-->

---

## And it isn't the code

<div class="cols">
<div>

<span class="big">88.3%</span>

of the total lost to **operational failures** — compromised keys, signers, and infrastructure

</div>
<div>

<span class="big">~11%</span>

of losses from **smart contract bugs** — despite appearing in 44 of the 67 incidents

</div>
</div>

Contract bugs are the most *frequent* problem and nearly the least *expensive* one.

**An audit checks the code. A pre-mortem checks everything else.**

<span class="src">Hacken, Q2 2026 Security Report</span>

<!--
This is the single most important slide for the argument. The industry spends its
security budget where the incidents are frequent, not where the money actually goes.
44 of 67 incidents involved contract bugs — and that accounts for a ninth of the
losses. The keys, the signers, the infra, the org chart: that's the other 88%,
and none of it is in scope for a code audit.
-->

---

<!-- _class: lead -->

> Imagine that we are a year into the future. We implemented the plan as it now exists. The outcome was a disaster. Please take 5 to 10 minutes to write a brief history of that disaster.

<span class="cite">The pre-mortem, devised by Gary Klein — quoted in Daniel Kahneman, <em>Thinking, Fast and Slow</em> (2011), Ch. 24</span>

> …declarations of high confidence mainly tell you that an individual has constructed a coherent story in his mind, not necessarily that the story is true.

<span class="cite">Daniel Kahneman, <em>Thinking, Fast and Slow</em>, Ch. 20 — <a href="https://en.wikiquote.org/wiki/Daniel_Kahneman">en.wikiquote.org/wiki/Daniel_Kahneman</a></span>

<!--
Credit where it's due: the pre-mortem technique is Gary Klein's, Kahneman's
"adversarial collaborator". Kahneman is the one who popularised it.

The second quote is the *why*. A roadmap that sounds coherent feels safe. Coherence
is not evidence. The pre-mortem is a cheap way to attack the coherent story.
-->

---

## What a pre-mortem actually is

1. Assume the failure **already happened**.
2. Work backwards to the causes — out loud, in writing.
3. Sort them: which ones can you reach today?
4. Fix those.

It is cheap, it is structured, and — the real point — it **licenses pessimism** inside a team that is otherwise paid to be bullish.

---

## Pre-mortem #1 — teams building the product

Projects and exchanges shipping the next launch, upgrade, or listing.

- Run it **before** the deploy, not after the incident
- Let AI do the tedious part: enumerate the failure branches you'd rather not think about
- Pull your own CORE3 category scores — and your **dependencies**

> Your dependency's risk is your risk.

<!--
Most teams do a threat model of their own contracts and stop there. The Q2 2026
data says the largest single losses came through keys and infrastructure — things
outside the contract. A pre-mortem catches the "we assumed the bridge/oracle/
custodian was fine" branch.
-->

---

## Pre-mortem #2 — the portfolio you hodl

Project by project, ask the questions you'd ask *after* losing the money.

- Who is the team, and what have they shipped before?
- Audited? Certified? Any red flags on record?
- What does it depend on that you never assessed?

**Your portfolio is a list of bets. A pre-mortem is the list of ways each one ends badly.**

<!--
The point here is granularity. People hold twelve tokens and have a thesis for
maybe three of them. The other nine are vibes and momentum.
-->

---

## Pre-mortem #3 — the exchange you route through

Every crypto→crypto and crypto→fiat swap is a custody decision.

<div class="cols">
<div>

**Solvency**
are the reserves actually there?

</div>
<div>

**Transparency**
proof of reserves, disclosures, audits

</div>
</div>

For most retail losses it isn't a clever exploit. It's a venue that was **never solvent or transparent** in the first place.

<!--
People stress about smart contract risk on assets they hold for years, then move
their whole balance through a venue they've never assessed for five minutes.
Solvency and transparency are the categories that matter there — and they are
exactly the two that were sitting at zero on the next slide.
-->

---

## The score was there the whole time

Back to **zondacrypto.** This is what CORE3 showed, every day it was scored — before the freeze:

<div class="cols3">
<div>

<span class="chip chip-red">0</span>

solvency

</div>
<div>

<span class="chip chip-red">0</span>

transparency

</div>
<div>

<span class="chip chip-orange">24</span>

security

</div>
</div>

<span class="kicker">category scores, 0–100, higher is better</span>

Flat. Never moved. Then it collapsed.

**Nobody had to predict it. They had to look.**

<span class="src"><a href="https://core3.io/exchanges/zondacrypto">core3.io/exchanges/zondacrypto</a></span>

<!--
Be precise if asked: Core3's scored history for zondacrypto begins in early April 2026,
so this is not a years-in-advance call. The point is narrower and still damning —
solvency and transparency sat at zero for every single day on record, and that was
public and free to check before people moved money through it.
-->

---

## How it plugs in

One line. No SDK, no keys.

```
claude mcp add --transport http core3 https://api.core3.io/v1/mcp
```

That gives Claude ~20 read-only risk tools:

<div class="cols">
<div>

**Projects**
security · financial · regulatory
operational · reputational
red flags · certifications
team · GitHub · Proof of Voice

</div>
<div>

**Exchanges**
security · solvency
transparency

</div>
</div>

<span class="src">Resolve the name first — brand names aren't slugs: <code>Coinbase → coinbase-exchange</code></span>

---

## Then just ask

> Build me a pre-mortem for my portfolio: pull CORE3 scores and red flags for each holding, then write the history of how I lost it all.

The model does the enumeration. CORE3 supplies the evidence. You do the deciding.

<!--
Demo moment if you have a laptop and a network. Otherwise describe it: the useful
output isn't a number, it's a ranked list of "here is how this ends" with a
citation attached to each branch.
-->

---

## Agents: check before you transact

If you let Claude agents touch web3 protocols, wire CORE3 MCP in as a **pre-flight gate.**

Score the counterparty **before** the agent proceeds — not in the incident report afterwards.

- Was it audited? Any certifications?
- Any red flags on record?
- Regulatory exposure?
- If it's a venue — solvent? transparent?

An autonomous agent with a budget and no risk check is just a faster way to lose money.

<!--
This is the part people underestimate. A human at least hesitates before approving
an unlimited allowance to a protocol they've never heard of. An agent doesn't
hesitate — unless you give it something to check against.
-->

---

## ERC-8004 — trustless agents

Ratified January 2026. Three on-chain registries:

**Identity** (ERC-721-based) · **Reputation** · **Validation** (zkML / TEE / staked re-execution)

> More than 45,000 AI agents registered within the 1st month of mainnet launch on January 29, 2026, with more than 50 organizations, including MetaMask, the Ethereum Foundation.

So agents get **portable identity, reputation, and onchain validation.**

With CORE3 MCP they also get the missing half — **counterparty risk**: is this protocol audited, does it carry security, financial, or regulatory risk.

<span class="src">everstake.one — <em>ERC-8004 Explained</em></span>

---

<!-- _class: lead -->

# Post-mortems are written by the people who already lost the money.

## Run the pre-mortem instead.

<img class="qr" src="images/qr.svg" alt="QR code linking to the project repo">

<span class="qr-cta">Scan it, connect CORE3, and let your Claude check the risk with you.<span class="kicker">the deck, the skill, and the one-line setup</span></span>

---

## Sources

- Daniel Kahneman — <https://en.wikiquote.org/wiki/Daniel_Kahneman>
  *Thinking, Fast and Slow* (2011), Ch. 20 and Ch. 24 (pre-mortem: Gary Klein)
- ERC-8004 — <https://everstake.one/resources/blog/erc-8004-explained-building-a-unified-framework-for-data-verification>
- Q2 2026 figures — [Hacken, *Q2 2026 Security Report*](https://hacken.io/insights/q2-2026-security-report/)
- CORE3 — <https://core3.io/> · methodology <https://docs.core3.io>
  zondacrypto scores — <https://core3.io/exchanges/zondacrypto>
