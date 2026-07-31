# Crypto failure-mode taxonomy

Select from this list. Do not free-associate — a mode you invent on the spot will read generically, and a generic row is a failed row.

Each entry gives the **mechanism**, **which CORE3 field speaks to it** (many are invisible to CORE3 — say so rather than implying data backs them), and a **probe** you can ask or infer from intake.

**Ordering is deliberate.** Classes A–D are operational and come first because Hacken's Q2 2026 data puts 88.3% of losses there. Class F (contract code) comes last and is capped at 15% of register rows despite appearing in 44 of 67 incidents — frequent, rarely the most expensive.

Contents: [A Keys & signers](#a--keys-and-signers) · [B Custody & venue](#b--custody-and-venue) · [C Access & continuity](#c--access-and-continuity) · [D Governance & process](#d--governance-and-process) · [E Protocol & position](#e--protocol-and-position) · [F Contract code](#f--contract-code) · [G Regulatory & legal](#g--regulatory-and-legal) · [H Behavioural](#h--behavioural) · [Signal→mode map](#signalmode-map)

## A — Keys and signers

The heaviest class. This is where the money actually goes.

| ID | Mechanism | CORE3 field | Probe |
|---|---|---|---|
| A1 | Seed phrase stored in cloud storage, photos, email or a password manager | not visible in CORE3 | Where is the seed written down? |
| A2 | Single hardware wallet, backup never test-restored — loss, not theft, is the failure | not visible | Has the backup ever been restored to a second device? |
| A3 | **Single signer controls the whole balance** — no m-of-n at all | not visible | How many people/devices must approve an outbound transfer? |
| A4 | m-of-n that is theatre: all keys in one office, one person's hands, or one device family | not visible | Where do the other keys physically live? |
| A5 | Signer never offboarded — an ex-employee or ex-partner still holds a valid key | not visible | Has anyone with a key ever left? |
| A6 | Blind signing — the user approves payloads they cannot read on the device | not visible | Does the device display the destination and amount? |
| A7 | Malicious approval: `setApprovalForAll`, Permit2, or unlimited allowance to a drainer | not visible | Any allowances granted from a link or airdrop claim? |
| A8 | Stale allowances on protocols abandoned years ago, still live | project `security` on the protocol | When were allowances last audited/revoked? |
| A9 | Address poisoning or clipboard substitution on a routine outbound transfer | not visible | Are destinations copied from history, or re-verified? |
| A10 | Frontend or CI supply-chain swap — the UI showed one address, the payload carried another (the Q2 2026 multisig-takeover pattern) | project `security`, `operational` | Is the payload verified independently of the UI? |
| A11 | SIM swap defeating SMS 2FA on a custodial account | exchange `security` | Is any account still using SMS as a second factor? |
| A12 | Compromised operator workstation — malware between the human and the signature | not visible | Is signing done on a dedicated machine? |

## B — Custody and venue

| ID | Mechanism | CORE3 field | Probe |
|---|---|---|---|
| B1 | Insolvency or commingled reserves | exchange `solvency` — **apply the zero-field guard** | Does the venue publish reserve attestations? |
| B2 | Withdrawal freeze without insolvency — liquidity or banking failure | exchange `solvency`, `security` | Has a withdrawal ever been delayed? |
| B3 | Licence suspension or regulatory shutdown (the zondacrypto case) | exchange `security`; project `regulatory` where the operator is indexed | Which regulator licenses this venue? |
| B4 | **Venue not rated by CORE3 at all** — the risk you cannot see | `not_found` | Is it on core3.io/exchanges? |
| B5 | Single-venue concentration: one login is the whole portfolio | exchange scores + weight | What share sits at the largest venue? |
| B6 | KYC or compliance lockout on a legacy account; documents no longer match | exchange `security` | Would the account survive a re-verification? |
| B7 | Stablecoin issuer risk — redemption gate, depeg, reserve composition, address freeze | **CORE3 does not index USDC/Circle; expect `not_found`** | Which issuer, and is the reserve report current? |
| B8 | "Yield" or "earn" product is rehypothecation — the user is an unsecured creditor | exchange `solvency` | Is the balance lent out to earn that rate? |
| B9 | Geographic exit or forced delisting stranding the position | project `regulatory`, exchange `security` | Would a jurisdiction change strand this? |

## C — Access and continuity

Systematically under-modelled. Nobody plans for the boring version of total loss.

| ID | Mechanism | CORE3 field | Probe |
|---|---|---|---|
| C1 | Bus factor of one — exactly one human can move funds | not visible | If that person is unreachable for a month, what happens? |
| C2 | No recovery or inheritance path; death or incapacity equals total loss | not visible | Does anyone else know the recovery procedure exists? |
| C3 | 2FA seeds lost with the phone; no printed recovery codes | not visible | Are 2FA recovery codes stored offline? |
| C4 | Email compromise cascading into every custodial account | not visible | Is the recovery email itself hardware-key protected? |
| C5 | Exchange account registered to an ex-employee's address or personal phone | not visible | Whose contact details are on each account? |
| C6 | No written runbook; recovery exists only in someone's head | not visible | Could a second person execute recovery from documentation? |
| C7 | Password-manager single point of failure — master password, no emergency access | not visible | Is there an emergency-access delegate? |

## D — Governance and process

Company and treasury portfolios. Skip this class entirely for a personal hodler.

| ID | Mechanism | CORE3 field | Probe |
|---|---|---|---|
| D1 | **No written treasury policy** — nothing to violate, so nothing to detect | not visible | Is there a document that says what is allowed? |
| D2 | **No segregation of duties** — proposer, approver and executor are one person | not visible | Can one person complete a transfer end to end? |
| D3 | No counterparty allowlist; any address is a valid destination | not visible | Is there a list of approved destinations? |
| D4 | No per-transaction or daily limits | not visible | What is the largest transfer one approval can move? |
| D5 | **New-address additions need no second approval** — highest-yield fix in this class | not visible | Who approves adding a destination? |
| D6 | No signer attestation or key-rotation cadence; nobody has verified in a year that each key still exists | not visible | When was each key last proven to exist? |
| D7 | Social engineering of finance staff — fake CFO instruction, vendor invoice substitution | not visible | Is there an out-of-band confirmation step? |
| D8 | No incident runbook and no comms plan; the first hour is improvised | not visible | Who is called first, and on what channel? |
| D9 | No independent reconciliation of on-chain holdings against the books | not visible | Who checks the chain against the ledger? |
| D10 | Treasury held in a founder's personal wallet; no entity separation | not visible | Whose name is the custody in, legally? |
| D11 | No insurance and no legal recourse mapped for any custodian | exchange `security` | What is the recourse if a custodian fails? |
| D12 | Auditor or board has never seen the custody arrangement | not visible | Has anyone external reviewed custody? |

## E — Protocol and position

| ID | Mechanism | CORE3 field | Probe |
|---|---|---|---|
| E1 | Upgradeable proxy — an admin key can change the contract under the position | project `security`, `certifications` | Is the contract upgradeable, and by whom? |
| E2 | Oracle manipulation or stale price feed | project `security`, `operational` | Which oracle, and what is the fallback? |
| E3 | **Bridge or cross-chain custody** — the Q2 2026 KelpDAO-style breach; highest-severity DeFi mode in current data | project `security`, `red_flags` | Does any position depend on a bridge? |
| E4 | LST/LRT depeg plus an unbonding queue that outlasts the panic | project `financial`, `security` | How long is the exit queue under stress? |
| E5 | Lending liquidation cascade under correlated drawdown | project `financial` | What price move triggers liquidation? |
| E6 | LP exposure: impermanent loss, or the pool's other side rugging | project `financial`, `red_flags` | What is the other asset in the pool? |
| E7 | Reward token that cannot be exited at size | project `market_data`, `financial` | What is realistic exit liquidity? |
| E8 | Deprecated protocol version never migrated | project `operational` | Is this the current version? |
| E9 | Governance capture or a malicious proposal | project `operational`, `reputational` | Who can pass a proposal unilaterally? |
| E10 | **Unassessed dependency chain** — "your dependency's risk is your risk" | `red_flags` on each dependency | What does this protocol itself depend on? |

## F — Contract code

**Frequent, rarely the most expensive.** 44 of 67 Q2 2026 incidents involved contract bugs; they accounted for ~11% of losses. List these; do not lead with them. Cap at 15% of register rows.

| ID | Mechanism | CORE3 field | Probe |
|---|---|---|---|
| F1 | Logic bug in a component holding funds | project `security` | Audited, and by whom? |
| F2 | Access-control gap | project `security` | Which functions are privileged? |
| F3 | Unaudited fork or unaudited recent change | project `security`, `certifications` | Has the current commit been audited? |
| F4 | Audit scope excluded the component that failed | project `certifications` | What did the audit explicitly not cover? |
| F5 | Certification expired or covers an older commit | project `certifications` | What is the certification date vs last deploy? |

## G — Regulatory and legal

| ID | Mechanism | CORE3 field | Probe |
|---|---|---|---|
| G1 | Tainted or sanctioned deposit freezing an account | project `regulatory` | Any funds received from an unknown source? |
| G2 | Token reclassified as a security → delisting | project `regulatory`, `public_registration` | Would a reclassification strand this holding? |
| G3 | Custodian jurisdiction with no practical recovery process | exchange `security`; project `regulatory` | Where would a claim actually be filed? |
| G4 | Tax or reporting failure forcing a disposal at the worst moment | not visible | Is there liquidity set aside for the tax bill? |

## H — Behavioural

Kahneman's own territory. These belong in the register — they are causes, not commentary.

| ID | Mechanism | CORE3 field | Probe |
|---|---|---|---|
| H1 | Coherent-story overconfidence — a thesis that sounds complete carries no evidentiary weight (*TFaS* Ch. 20) | contrast the thesis with `red_flags`, `proof_of_voice` | What would falsify the thesis? |
| H2 | Correlation masquerading as diversification — twelve holdings, one bet | weights + asset classes | What single event moves everything at once? |
| H3 | Positions held with no thesis at all | thin/empty `proof_of_voice` | Why is this held, in one sentence? |
| H4 | Panic disposal at the bottom | not visible | What is the pre-committed drawdown response? |
| H5 | Sunk-cost hold on a position that already failed its premise | project `operational`, `github_activity` | Has the original premise already broken? |

## Signal→mode map

Read this table **in reverse** — from observed data to the modes it raises. This is what keeps the register driven by evidence rather than by browsing the menu above.

| CORE3 observation | Raise these |
|---|---|
| Red flags returned (not `none_identified`) | the flagged class + E10 dependency check |
| Project `security` < 60 | F1–F5, E1 |
| Project `operational` < 60 | all of class A, all of class C |
| Project `regulatory` < 60, or no public registration | G1–G3, B3 |
| Project `financial` < 60 | E4–E7, H5 |
| Exchange `security` < 60 | B1–B3, B5, A11 |
| `not_found` for any entity | B4, plus provenance **Inferred** — never silence |
| Thin Proof of Voice (empty pros/cons, as with shiba-inu) | H1–H3 — low external scrutiny |
| Weight ≥ 25% in one entity | B5, H2 |
| Custody answer was "mostly exchanges" | B1–B6, A11, C4 |
| Custody answer was "mostly self-custody" | A1–A3, A6, C1–C3 |
| Portfolio type is company/treasury | all of class D |
| **A whole field reads 0 across peer entities** | **coverage gap, not a finding** — see the zero-field guard in `core3-playbook.md` |
