# MRCC GTM Command Center — Agent Playbook (`SKILL.md`)

**Purpose:** Machine-readable operating contract for Claude Code, Codex, or MCP-enabled GTM orchestration agents executing workflows for **MRCC Group** (`TENNEO LMS/LPP v9.0` + `OZEMIO`).

## 1. Non-Negotiable Guardrails

1. **Zero Cold Email in Restricted Jurisdictions**
   - `GCC` (UAE / Saudi Arabia — Saudi PDPL Art. 25–26 / UAE PDPL): **HARD BLOCK** cold email. Route strictly to LinkedIn Executive outreach, SI Partners, or Executive Events.
   - `EU_DE` (Germany / DACH — UWG §7): **HARD BLOCK** cold email. Route strictly to LinkedIn + EU AI Act Article 4 interactive diagnostic inbound.
   - `INDIA` (DPDP Act May 2027 prep): Consent-first diagnostic inbound + existing 700-client expansion only.
2. **LLM Data Governance (ZDR Only)**
   - Model calls MUST use stateless Commercial Zero-Data-Retention endpoints (`llm_governance: "anthropic_commercial_zdr_stateless_only"`).
   - Strip or mask PII (`first_name`, `email`, `phone`) before calling the drafting endpoint. Re-hydrate merge tokens downstream inside the CRM/sender only after approval.
3. **Mandatory Human-in-the-Loop (HITL)**
   - Pause every account with composite `pqs_score >= 80` (Tier-1 Hot) in Slack HITL review before dispatching any external message.
   - Rejections must halt execution (`dispatch_status: "halted_revision_required"`) and write an audit event to CRM with zero emails or LinkedIn DMs sent.
4. **Idempotency & TAM Protection**
   - Compute `idempotency_key = sha256(domain + signal_type + iso_week)` before enrichment. Skip duplicates.
   - Enforce `<10%` monthly TAM touch cap, `<2%` hard bounce threshold, and `<0.1%` spam complaint ceiling.

## 2. Composite PQS Scoring Rubric (0–110 capped at 100)

| Signal Class | Weight | Example Evidence |
|---|---|---|
| Legacy Sunset / Migration Pressure | `+35` | Saba LMS 2026–27 sunset, Cornerstone renewal window, cert overwrite issue |
| Executive / Regulatory Shock | `+25` | New CLO/VP L&D hire, FINRA/FDA/EU AI Act Art. 4/IFRS 18 mandate |
| Hiring / M&A Expansion | `+20` | Rapid regulated hiring, post-merger workforce consolidation |
| Dark Funnel / High-Intent Signal | `+30` | Pricing/security page revisit, ROI Diagnostic completion |

- `< 65`: Nurture only. **Do not** trigger Clay paid waterfall enrichment.
- `65–79`: Ready for Pilot (filter-before-enrich → ZDR draft → compliance switch).
- `>= 80`: Tier-1 Hot (**mandatory** Slack HITL approval gate).

## 3. MCP / n8n Execution Contract

Import `n8n/mrcc-signal-pvp-workflow.json` into a self-hosted EU/VPC n8n instance and configure credentials via environment variables only (never commit tokens):

- `CLAY_WEBHOOK_URL` — Clay 4-persona waterfall table endpoint
- `ANTHROPIC_ZDR_API_KEY` — Commercial ZDR stateless Messages API key
- `SLACK_HITL_WEBHOOK_URL` — `#gtm-hitl-approvals` interactive message channel
- `HUBSPOT_PRIVATE_APP_TOKEN` — Scoped CRM upsert token
- `SMARTLEAD_API_KEY` / `HEYREACH_API_KEY` — Sender tools (gated behind compliance switch)

## 4. Verification Before Any Production Run

1. Run `npm run test` to confirm regional cold-email blocks and funnel formulas pass 100%.
2. Dry-run n8n with synthetic payloads for `USA`, `GCC`, and `EU_DE` confirming GCC and Germany never reach the Smartlead node.
3. Confirm CRM audit payload contains `llm_governance: "anthropic_commercial_zdr_stateless_only"` and `pii_exposed: false`.

## 5. Attribution & Evidence Hygiene

- Keep public UI copy labeled as illustrative public-signal archetypes when no live customer list is connected.
- Cite only published Tenneo proof points: SBI Cards (`+108%` sales lift), Tata Motors (`95%` dealer adoption), Lufthansa (`+90%` completion lift), Muthoot Finance (`+75%` training impact), JCB (`+60%` training efficiency lift).
