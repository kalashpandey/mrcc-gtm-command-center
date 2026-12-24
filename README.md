# MRCC Group — GTM Signal & Compliance Command Center

Live interactive prototype built for the **MRCC Group GTM Engineer Assignment** (Stage 1 + Stage 2 Live Demo). Demonstrates a lean, legally compliant, zero-data-retention (ZDR) signal-to-pipeline system engineered for **TENNEO LMS/LPP v9.0 + OZEMIO Corporate Learning** ($80K–$150K+ blended ACV).

- **Live Demo (GitHub Pages):** [https://kalashpandey.github.io/mrcc-gtm-command-center/](https://kalashpandey.github.io/mrcc-gtm-command-center/)
- **Source Repository:** [https://github.com/kalashpandey/mrcc-gtm-command-center](https://github.com/kalashpandey/mrcc-gtm-command-center)
- **Author:** Kalash Pandey · `kalashpandey2004@gmail.com` · `+91-83030-74674` · [LinkedIn](https://www.linkedin.com/in/kalash-pandey) · [GitHub](https://github.com/kalashpandey)

---

## Executive Problem Thesis

Generic high-volume outbound fails for a 30-year enterprise vendor like **MRCC Group** (700+ clients, ISO 27001 / ISO 27701 / SOC 2 Type II / CMMI L3) for three structural reasons:

1. **Buyer Sophistication:** Enterprise L&D, Compliance, and IT leaders delete feature-dump "Book a Demo" sequences. Interactive diagnostic tools convert at **~8.3%** vs **3.8%** for gated PDFs.
2. **2026 Regional Legal Liability:** Cold email scraping in Germany (**UWG §7**) and GCC (**Saudi PDPL Art. 25–26 / UAE PDPL**) creates material regulatory and brand risk. Routing must be enforced deterministically in code before any send fires.
3. **LLM Security & Quality Governance:** Zero-retention API usage (**Anthropic Commercial ZDR, stateless only**) combined with a **Slack Human-in-the-Loop (HITL)** gate prevents PII leakage and keeps Tier-1 enterprise messaging accurate and grounded in verified proof.

### Strategic Wedge & Verified Proof Baked Into This App
- **TENNEO LMS/LPP v9.0:** ~80% SaaS gross margin, 4–8 week go-live, 100+ HRIS connectors, native FINRA/HIPAA/FDA 21 CFR Part 11 e-signatures, overwrite-free audit logs.
- **OZEMIO Corporate Learning:** 14 Brandon Hall 2026 Awards, MIO v2.0 AI Assistant, AR/VR, custom enterprise content.
- **Published Tenneo Proof:** SBI Cards (**+108%** sales lift), Tata Motors (**95%** dealer adoption), Lufthansa (**+90%** completion lift), Muthoot Finance (**+75%** training impact), JCB (**+60%** training efficiency lift).

---

## Four Interactive Modules

| Tab | Module | Primary Stakeholder | What It Proves |
|---|---|---|---|
| **1** | **Give-First ROI & Compliance Diagnostic** | Prospects / CPO | Replaces "Book a Demo" with live 3-year TCO, compliance risk score, go-live bar comparison, verified proof box, clipboard executive summary, and expandable ZDR webhook payload. |
| **2** | **15-Account PQS Signal & Compliance Router** | RevOps / Legal | Filterable, searchable, CSV-exportable table of 15 illustrative enterprise archetypes showing composite PQS heat scores, hard regional cold-email blocks, 4-persona buying committees, and 50/50 Human+PVP drafts. |
| **3** | **8-Week Pilot Funnel & Stack Budget Simulator** | AVP Special Projects | Live assumption sliders modeling `1,500 → 150 → 52 → 23 → 18 → 11 SQLs ($1.10M pipeline)`, `$261` tool cost/SQL, `4.5x` velocity lift, 6-layer stack toggle (`$843/mo → $2,030/mo`), and Goodhart-proof counter-metrics. |
| **4** | **Live Agentic Pipeline & Slack HITL Simulator** | CPO / Engineering | Step-by-step walkthrough across 3 scenarios (US Bank, German OEM, KSA Banking Group) with interactive Slack HITL `[Approve & Execute Route]` and `[Reject & Request Revision]` gates plus immutable CRM audit log. |

---

## Architecture Overview

```mermaid
flowchart LR
    A["Signals: Firecrawl + BuiltWith + HRIS/Reg Feeds"] --> B["n8n Webhook + Idempotency Key"]
    B --> C{"Composite PQS Score >= 65?"}
    C -- No --> N["Nurture Log Only (Zero Spend)"]
    C -- Yes --> D["Clay 4-Persona Waterfall (Filter Before Enrich)"]
    D --> E["Claude Commercial API (ZDR Stateless, PII Masked)"]
    E --> F{"Slack HITL Gate (Tier-1 >= 80 / Mandatory Review)"}
    F -- Reject --> R["Flag Copy Revision + Audit Log (Zero Sends)"]
    F -- Approve --> G{"Regional Compliance Switch"}
    G -- "USA / UK / FR (Legal Email)" --> H["Smartlead + HeyReach + ROI App"]
    G -- "GCC (PDPL) / DE (UWG §7)" --> I["BLOCK Cold Email -> LinkedIn + SI Partner / Diagnostic Only"]
    H --> J["HubSpot / Salesforce Upsert + Immutable Audit Log"]
    I --> J
```

---

## 2026 Regional Legal Compliance Matrix

| Region | Governing Law | Outbound Channel Rule | Cold Email Status |
|---|---|---|---|
| **USA** | CAN-SPAM | Signal email + LinkedIn + interactive ROI app | Allowed (opt-out + physical address) |
| **UK** | PECR Corporate + UK GDPR | Corporate subscribers only (Ltd/PLC, 1,000+ emp) | Allowed (corporate only) |
| **GCC (UAE & KSA)** | Saudi PDPL Art. 25–26 / UAE PDPL | 100% LinkedIn Executive + SI Partners + Events | **BLOCKED (ZERO Cold Email)** |
| **EU — France** | CNIL | Role-relevant B2B email with Art. 14 notice link + LinkedIn | Allowed (role-relevant + Art. 14) |
| **EU — Germany / DACH** | UWG §7 | LinkedIn + EU AI Act Art. 4 diagnostic inbound only | **BLOCKED (ZERO Cold Email)** |
| **India** | DPDP Act (May 2027 prep) | Consent-first diagnostic inbound + 700-client expansion | Consent-first inbound |

---

## Repository Layout

```text
mrcc-gtm-command-center/
├── .github/workflows/deploy.yml      # GitHub Pages CI/CD (typecheck, test, build, deploy)
├── docs/SKILL.md                     # Agent-readable orchestration playbook (Claude Code / Codex MCP)
├── n8n/mrcc-signal-pvp-workflow.json # Importable n8n workflow JSON with HITL & compliance switch
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── RoiDiagnosticTab.tsx
│   │   ├── SignalRouterTab.tsx
│   │   ├── FunnelBudgetTab.tsx
│   │   └── PipelineSimulatorTab.tsx
│   ├── data/
│   │   ├── accounts.ts               # 15 illustrative enterprise archetypes + buying committees
│   │   ├── benchmarks.ts             # LMS vendor metadata, legal matrix, 6-layer stack pricing
│   │   └── simulations.ts            # 3 end-to-end agentic HITL simulation scenarios
│   ├── utils/
│   │   ├── calculations.ts           # Pure ROI TCO, Funnel Velocity, Cost/SQL, CSV export helpers
│   │   └── calculations.test.ts      # Vitest unit tests verifying financial & compliance logic
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Quickstart & Verification

```bash
npm install
npm run test       # Vitest unit tests (ROI, funnel baseline, legal routing gates)
npm run typecheck  # Strict TypeScript check (tsc --noEmit)
npm run build      # Static production bundle in dist/ (base: './')
npm run preview    # Local preview server
```

> **Note on Data:** All 15 accounts in Tab 2 and the 3 pipeline scenarios in Tab 4 are illustrative public-signal enterprise archetypes with zero fabricated personal email addresses and zero live API calls from the browser. All Tenneo metrics, MRCC certifications, and stack pricing reflect the assignment baseline.
