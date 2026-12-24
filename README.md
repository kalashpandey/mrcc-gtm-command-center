# MRCC GTM Command Center

[Open the live assignment](https://mrcc-gtm-command-center.heapedfox32.chatgpt.site/) · [Agent playbook](docs/SKILL.md) · [n8n workflow](n8n/mrcc-signal-pvp-workflow.json)

An independent Stage 1 strategy and Stage 2 working demo by [Kalash Pandey](https://www.linkedin.com/in/kalash-pandey). All accounts are illustrative. The site operates in the browser with no CRM writes, tracking, model calls or outbound messages.

## The commercial thesis

A training platform migration is a chance to sell both the system of record and the content that makes people adopt it. Lead with a useful diagnostic instead of a gated PDF (8.3% vs 3.8% conversion hypotheses). Prioritize observable buying triggers before buying contact data.

**Finance review:** Start in Funnel & Budget. At $100K ACV, 11 accepted SQLs represent $1.10M of qualified pipeline, not booked revenue. Set the reply rate to zero to see why tool cost per SQL becomes undefined. **Engineering review:** Run the German OEM scenario, approve it and inspect the blocked email channel. Run it again and reject it. No upsert is produced.

The assignment describes MRCC Group as a 30-year provider with 700+ clients, ISO 27001, ISO 27701, SOC 2 Type II and CMMI L3. TENNEO LMS/LPP v9.0 (4–8 weeks, ~80% SaaS margin, 100+ HRIS connectors, native e-signatures and overwrite-free logs) pairs with OZEMIO Corporate Learning (MIO v2.0, AR/VR, custom content and 14 Brandon Hall 2026 awards). The supplied client examples include SBI Cards +108% sales, Tata Motors 95% dealer adoption, Lufthansa +90% completion, Muthoot Finance +75% training impact and JCB +60% training efficiency. Product, competitor, award and case-study claims are brief inputs. Validate with primary sources before external use.

## Architecture

```mermaid
flowchart LR
  A[Account fixtures] --> B[PQS and region rules]
  B --> C[Role waterfall]
  C --> D[Masked PVP draft]
  D --> E{Human review}
  E -->|Reject| F[Revision log]
  E -->|Approve| G[Regional gate]
  G --> H[CRM upsert preview]
  I[Workforce and LMS inputs] --> J[Pure TCO model]
  K[Pilot assumptions] --> L[Funnel and velocity]
```

Vite + React + strict TypeScript + Tailwind + Lucide. Relative asset paths support project subdirectories. The browser simulator uses fixtures and timestamps. It does not prove a vendor ZDR agreement or enforce production idempotency. The inactive n8n template is separate from the browser demo. Its Slack step requires credentials and will send a real test message if configured and executed. See the playbook for boundaries.

## 2026 routing policy

| Market | Assignment policy | Eligible route after review |
|---|---|---|
| USA | CAN-SPAM, accurate sender and subject, postal address, opt-out and suppression | Signal email, LinkedIn, ROI app |
| UK | PECR corporate + UK GDPR, Ltd/PLC 1,000+ employees only | Email and LinkedIn |
| GCC | Saudi PDPL Art. 25–26 / UAE PDPL, no cold email or scraping | Executive LinkedIn, SI partners, events |
| France | CNIL, role relevance, GDPR Art. 14 notice, opt-out | Email with notice link and LinkedIn |
| Germany / DACH | UWG §7, zero cold email | LinkedIn and inbound EU AI Act Art. 4 diagnostic |
| India | DPDP Act May 2027 preparation | Consent-first inbound and 700-client expansion |

These are conservative campaign assumptions, not legal advice. Review social messaging permissions too. Email eligibility is never an instruction to send. Replace all placeholders, validate a lawful basis and obtain counsel approval before activation.

## Model notes

- Legacy annual spend = vendor-specific per-learner estimate × learners + $40K overhead. New ACV = $25 per learner within $80K–$240K. Three-year delta excludes migration, discounting and taxes. Typical deal range $80K–$150K+. Risk is a planning index, not breach probability.
- Score = sunset 35 + executive/regulatory shock 25 + hiring/M&A 20 + dark funnel 30, capped at 100. Pilot ≥65, priority review ≥80. Four US pilot accounts plus a US nurture account.
- Contacts round to nearest ten, intermediate counts floor, accepted SQLs round to nearest whole. Baseline 1,500 → 150 → 52 → 23 → 18 → 11. Pipeline velocity = pipeline × 20% assumed wins / 125 days. Compare $1,760/day with a fixed $390/day control.
- One pilot month ($843) plus one scale month ($2,030) costs $2,873, or $261 per accepted SQL before labor. Governance uses existing controls at $0 incremental cost. Do not scale at exactly 80% attendance because the threshold is strictly higher.

## Quickstart

Node 24 and npm. No API keys required.

```sh
npm ci
npm run dev
npm run test
npx tsc --noEmit
npm run build
npm run preview
```

For Pages, select GitHub Actions in Settings → Pages and run the deploy workflow on main. The static output is dist/. The independent public demo above serves the same build.
