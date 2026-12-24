import { RegionId } from './benchmarks';

export type AccountStatus = 'tier1_hot' | 'ready_pilot' | 'nurture';

export interface SignalBreakdown {
  legacySunset: number; // +35 max
  execRegShock: number; // +25 max
  hiringMA: number; // +20 max
  darkFunnel: number; // +30 max
}

export interface BuyingCommitteePersona {
  role: 'Economic Buyer' | 'Champion' | 'Technical Buyer' | 'Blocker / Veto';
  title: string;
  angle: string;
  channel: string;
}

export interface AccountArchetype {
  id: string;
  archetypeName: string;
  vertical: string;
  regionId: RegionId;
  regionLabel: string;
  sizeLabel: string;
  legacyLms: string;
  signals: SignalBreakdown;
  evidenceSummary: string;
  buyingCommittee: BuyingCommitteePersona[];
  pvpDraftSubject: string;
  pvpDraftBody: string;
  proofReference: string;
}

export const ACCOUNT_ARCHETYPES: AccountArchetype[] = [
  {
    id: 'MRCC-US-01',
    archetypeName: 'US Regional Commercial Bank (Mid-Atlantic)',
    vertical: 'BFSI',
    regionId: 'USA',
    regionLabel: 'USA',
    sizeLabel: '4,200 emp',
    legacyLms: 'Saba LMS',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 20, darkFunnel: 0 },
    evidenceSummary: 'Saba 2026–27 sunset exposure; 14 FINRA/AML compliance roles opened; new VP L&D appointed.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'Chief Human Resources Officer', angle: '3-year TCO cut + board-ready audit assurance', channel: 'LinkedIn Exec + ROI Brief' },
      { role: 'Champion', title: 'VP, Learning & Talent Development', angle: '4–8 wk migration off Saba without retraining drag', channel: 'Signal Email + LinkedIn' },
      { role: 'Technical Buyer', title: 'Director, Enterprise HRIS & IT', angle: '100+ HRIS connectors & SOC 2 Type II architecture', channel: 'Technical Spec Pack' },
      { role: 'Blocker / Veto', title: 'Chief Compliance Officer (FINRA)', angle: 'Overwrite-free logs & native FINRA e-signatures', channel: 'Audit Continuity Memo' },
    ],
    pvpDraftSubject: 'Saba sunset vs. FINRA audit trail continuity',
    pvpDraftBody:
      'Noticed your team is scaling FINRA/AML hiring while navigating Saba LMS renewal pressure. Most regional banks wait 18–24 weeks to migrate—risking gaps in certificate history. TENNEO v9.0 ships in 4–8 weeks with overwrite-free audit logs and native FINRA e-signatures (Muthoot Finance saw +75% training impact). Worth running our 2-minute TCO & Compliance Diagnostic before your next board review?',
    proofReference: 'Muthoot Finance (+75% training impact) · SBI Cards (+108% sales lift)',
  },
  {
    id: 'MRCC-US-02',
    archetypeName: 'US Specialty Pharma & Biologics Group',
    vertical: 'Pharma',
    regionId: 'USA',
    regionLabel: 'USA',
    sizeLabel: '6,800 emp',
    legacyLms: 'Absorb LMS',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 0, darkFunnel: 30 },
    evidenceSummary: 'FDA 21 CFR Part 11 retraining audit notice + repeated visits to compliance security docs.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'SVP, Global Quality & Operations', angle: 'Zero GxP observation risk across manufacturing sites', channel: 'Executive Email + Brief' },
      { role: 'Champion', title: 'Head of GxP Training & Readiness', angle: 'Automated versioned SOP retraining + zero cert overwrites', channel: 'Signal Email + LinkedIn' },
      { role: 'Technical Buyer', title: 'VP, IT Validation & Security', angle: 'ISO 27001 / 27701 + Part 11 validation pack', channel: 'Security Architecture PDF' },
      { role: 'Blocker / Veto', title: 'QA Validation Lead', angle: 'Immutable signature timestamps & IQ/OQ/PQ readiness', channel: 'Validation Checklist' },
    ],
    pvpDraftSubject: 'Certificate overwrite risk on 21 CFR Part 11 audits',
    pvpDraftBody:
      'With GxP training teams expanding ahead of upcoming FDA inspections, Absorb’s historical certificate overwrite behavior is a frequent audit friction point. MRCC’s TENNEO v9.0 keeps tamper-evident, versioned e-signatures out of the box—no analytics add-on fee. Open to benchmarking your 3-year compliance exposure with our interactive diagnostic?',
    proofReference: 'Lufthansa (+90% completion lift)',
  },
  {
    id: 'MRCC-US-03',
    archetypeName: 'US Tier-1 Commercial Vehicle OEM',
    vertical: 'Automotive',
    regionId: 'USA',
    regionLabel: 'USA',
    sizeLabel: '9,500 emp + Dealers',
    legacyLms: 'Cornerstone',
    signals: { legacySunset: 35, execRegShock: 0, hiringMA: 20, darkFunnel: 30 },
    evidenceSummary: 'Multi-state EV dealer expansion hiring; heavy Cornerstone renewal friction + ROI calculator visit.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'VP, Dealer Operations & Service', angle: 'Faster EV service certification across 400+ dealers', channel: 'LinkedIn Exec + Proof Note' },
      { role: 'Champion', title: 'Director, Extended Enterprise Academy', angle: '95% dealer adoption benchmark from Tata Motors', channel: 'Signal Email + LinkedIn' },
      { role: 'Technical Buyer', title: 'Enterprise Architecture Lead', angle: 'SSO + DMS integration + mobile offline sync', channel: 'API Brief' },
      { role: 'Blocker / Veto', title: 'Procurement & Vendor Risk', angle: 'Cut hidden modular add-on spend by ~35%', channel: 'TCO Model Sheet' },
    ],
    pvpDraftSubject: 'EV dealer readiness without Cornerstone add-on sprawl',
    pvpDraftBody:
      'Rolling out EV technician certifications across independent dealers rarely sticks in legacy HR suites built for corporate HQ. Tata Motors reached 95% dealer adoption on TENNEO v9.0 paired with OZEMIO interactive modules, and JCB lifted training efficiency +60%. Should I send over the dealer TCO comparison for a 9,500-seat footprint?',
    proofReference: 'Tata Motors (95% dealer adoption) · JCB (+60% efficiency)',
  },
  {
    id: 'MRCC-US-04',
    archetypeName: 'US Regional Passenger & Cargo Carrier',
    vertical: 'Aviation',
    regionId: 'USA',
    regionLabel: 'USA',
    sizeLabel: '5,400 emp',
    legacyLms: 'SAP Litmos',
    signals: { legacySunset: 0, execRegShock: 25, hiringMA: 20, darkFunnel: 30 },
    evidenceSummary: 'Post-merger crew & ground-staff consolidation; HRIS role-sync delays flagged in job specs.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'Chief Operating Officer', angle: 'Zero missed recurrent safety certifications', channel: 'LinkedIn Exec' },
      { role: 'Champion', title: 'Director, Crew & Safety Training', angle: 'Lufthansa achieved +90% completion lift', channel: 'Signal Email + LinkedIn' },
      { role: 'Technical Buyer', title: 'HR Tech Systems Manager', angle: 'Automated role-sync across 100+ HRIS connectors', channel: 'Integration Spec' },
      { role: 'Blocker / Veto', title: 'Director, Safety & Regulatory Compliance', angle: 'Instant audit exports by base, role, and aircraft type', channel: 'Compliance Report Sample' },
    ],
    pvpDraftSubject: 'Closing post-merger role-sync gaps in safety training',
    pvpDraftBody:
      'Post-merger crew schedules expose HRIS role-sync lag fast—especially when recurring safety certifications are due. Lufthansa drove a +90% completion lift after consolidating learning workflows onto TENNEO v9.0. Happy to share a 3-minute diagnostic estimating time saved to go-live across your combined fleet.',
    proofReference: 'Lufthansa (+90% completion lift)',
  },
  {
    id: 'MRCC-US-05',
    archetypeName: 'US Mid-Market Property & Casualty Insurer',
    vertical: 'BFSI',
    regionId: 'USA',
    regionLabel: 'USA',
    sizeLabel: '2,100 emp',
    legacyLms: 'Docebo',
    signals: { legacySunset: 0, execRegShock: 0, hiringMA: 20, darkFunnel: 30 },
    evidenceSummary: 'Recent licensing headcount uptick and blog visit; Docebo renewal ~14 months out — monitor only.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'VP, People & Operations', angle: 'Hold for renewal trigger; keep on quarterly benchmark', channel: 'Passive Diagnostic Nurture' },
      { role: 'Champion', title: 'Senior L&D Program Manager', angle: 'Content modernization benchmark (OZEMIO)', channel: 'No Active Outbound (<65)' },
      { role: 'Technical Buyer', title: 'HRIS Administrator', angle: 'SSO & reporting comparison', channel: 'No Active Outbound (<65)' },
      { role: 'Blocker / Veto', title: 'Legal & Risk Director', angle: 'State CE credit tracking auditability', channel: 'No Active Outbound (<65)' },
    ],
    pvpDraftSubject: '[NURTURE HOLD] Waiting for renewal / regulatory trigger',
    pvpDraftBody:
      'PQS score is 50 (<65 threshold). Zero paid Clay enrichment credits spent and zero outbound sequences triggered. Account logged for automatic re-score on Docebo renewal window or new compliance leadership hire.',
    proofReference: 'No outbound triggered — capital efficiency guardrail',
  },
  {
    id: 'MRCC-UK-01',
    archetypeName: 'UK Retail Banking & Wealth Group (PLC)',
    vertical: 'BFSI',
    regionId: 'UK',
    regionLabel: 'UK',
    sizeLabel: '11,200 emp',
    legacyLms: 'Saba LMS',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 20, darkFunnel: 0 },
    evidenceSummary: 'Saba legacy footprint; FCA Consumer Duty attestation cycle; corporate subscriber (PLC 1,000+).',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'Group Chief People Officer', angle: 'Lower 3-yr TCO with ISO 27701 & UK GDPR alignment', channel: 'PECR Corp Email + LinkedIn' },
      { role: 'Champion', title: 'Head of Learning & Academy', angle: '4–8 week migration + MIO v2.0 AI learning assistant', channel: 'PECR Corp Email + LinkedIn' },
      { role: 'Technical Buyer', title: 'Head of Enterprise Platforms', angle: 'Workday/SuccessFactors connector + SOC 2 Type II', channel: 'Security Dossier' },
      { role: 'Blocker / Veto', title: 'Head of Regulatory Assurance', angle: 'Tamper-evident FCA Consumer Duty audit trail', channel: 'Audit Pack' },
    ],
    pvpDraftSubject: 'FCA Consumer Duty records before Saba sunset',
    pvpDraftBody:
      'Under PECR corporate-subscriber guidelines, reaching out because FCA Consumer Duty attestations raise the bar on immutable training logs right as Saba renewals come due. TENNEO v9.0 delivers overwrite-free audit trails in 4–8 weeks, backed by ISO 27001/27701 and SOC 2 Type II. Useful to benchmark migration timing?',
    proofReference: 'SBI Cards (+108% sales lift) · Muthoot Finance (+75% impact)',
  },
  {
    id: 'MRCC-UK-02',
    archetypeName: 'UK Precision Industrial Manufacturer (Ltd)',
    vertical: 'Manufacturing',
    regionId: 'UK',
    regionLabel: 'UK',
    sizeLabel: '3,400 emp',
    legacyLms: 'In-House / Spreadsheets',
    signals: { legacySunset: 35, execRegShock: 0, hiringMA: 20, darkFunnel: 15 },
    evidenceSummary: 'Manual plant safety matrix; new UK fabrication facility staffing; ISO 45001 readiness review.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'Operations Director', angle: 'Eliminate downtime & audit rework across plants', channel: 'PECR Corp Email + LinkedIn' },
      { role: 'Champion', title: 'Group HSE & L&D Manager', angle: 'Replicate JCB’s +60% training efficiency lift', channel: 'Signal Email + ROI App' },
      { role: 'Technical Buyer', title: 'IT Applications Lead', angle: 'Cloud SaaS with minimal internal IT lift', channel: 'Quickstart Brief' },
      { role: 'Blocker / Veto', title: 'Finance Controller', angle: 'Predictable ~$80K–$120K blended SaaS+content investment', channel: '3-Yr TCO Table' },
    ],
    pvpDraftSubject: 'Replacing plant training spreadsheets in 6 weeks',
    pvpDraftBody:
      'Opening a new fabrication site on spreadsheet-based competency matrices quickly creates ISO audit bottlenecks. JCB drove a +60% training efficiency lift after shifting structured technical onboarding to MRCC’s TENNEO v9.0 + OZEMIO stack. Worth running a 60-second TCO check on your 3,400-headcount footprint?',
    proofReference: 'JCB (+60% training efficiency lift)',
  },
  {
    id: 'MRCC-UK-03',
    archetypeName: 'UK Life Sciences & Clinical Research Ltd',
    vertical: 'Pharma',
    regionId: 'UK',
    regionLabel: 'UK',
    sizeLabel: '2,800 emp',
    legacyLms: 'Cornerstone',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 0, darkFunnel: 10 },
    evidenceSummary: 'MHRA/GxP inspection prep; Cornerstone contract review triggered; new Chief Quality Officer.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'Chief Quality Officer', angle: 'Audit-ready MHRA & 21 CFR Part 11 traceability', channel: 'LinkedIn Exec + Brief' },
      { role: 'Champion', title: 'Director, Clinical Learning', angle: 'Unified LMS + 14× Brandon Hall OZEMIO microlearning', channel: 'PECR Corp Email' },
      { role: 'Technical Buyer', title: 'IT Compliance Architect', angle: 'EU/UK data residency + immutable log exports', channel: 'Compliance Architecture' },
      { role: 'Blocker / Veto', title: 'Data Protection Officer', angle: 'ISO 27701 & zero-retention AI governance', channel: 'ZDR Governance Note' },
    ],
    pvpDraftSubject: 'Cutting GxP training TCO ahead of Cornerstone renewal',
    pvpDraftBody:
      'Clinical teams often carry heavy Cornerstone retainers just to keep GxP e-signatures compliant. TENNEO v9.0 ships native Part 11 / ISO 27701 audit trails and goes live in 4–8 weeks—paired with OZEMIO custom clinical content. Would a compact migration benchmark help before renewal?',
    proofReference: 'Lufthansa (+90% completion lift)',
  },
  {
    id: 'MRCC-GCC-01',
    archetypeName: 'KSA National Banking Group',
    vertical: 'BFSI',
    regionId: 'GCC',
    regionLabel: 'GCC (KSA)',
    sizeLabel: '7,800 emp',
    legacyLms: 'Cornerstone',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 20, darkFunnel: 0 },
    evidenceSummary: 'Vision 2030 Saudization L&D mandate + IFRS 18 finance upskilling; regional SI transformation tender.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'Chief Human Capital Officer', angle: 'Vision 2030 national talent acceleration at scale', channel: 'LinkedIn Exec + SI Partner' },
      { role: 'Champion', title: 'Head of Banking Academy', angle: 'SBI Cards (+108% sales lift) + bilingual OZEMIO content', channel: 'Executive Event / Intro' },
      { role: 'Technical Buyer', title: 'Enterprise Digital Architect', angle: 'PDPL-compliant hosting + 100+ HRIS connectors', channel: 'SI Partner Technical Pack' },
      { role: 'Blocker / Veto', title: 'Chief Risk & Legal Officer', angle: 'Zero cold email scraping; ISO 27001 / 27701 posture', channel: 'Compliance Brief via Partner' },
    ],
    pvpDraftSubject: '[LINKEDIN + SI PARTNER ONLY — ZERO COLD EMAIL]',
    pvpDraftBody:
      'Saudi PDPL Art. 25–26 blocks automated cold email. Warm LinkedIn executive note: "Impressive momentum on your Vision 2030 banking academy expansion. We helped SBI Cards lift sales productivity +108% and Muthoot Finance lift training impact +75% using TENNEO v9.0 + OZEMIO bilingual learning. Open to an executive briefing via our Riyadh SI partner?"',
    proofReference: 'SBI Cards (+108% sales lift) · Muthoot Finance (+75% impact)',
  },
  {
    id: 'MRCC-GCC-02',
    archetypeName: 'UAE Flagship Aviation & Ground Group',
    vertical: 'Aviation',
    regionId: 'GCC',
    regionLabel: 'GCC (UAE)',
    sizeLabel: '14,500 emp',
    legacyLms: 'Saba LMS',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 20, darkFunnel: 10 },
    evidenceSummary: 'Large fleet growth program; Saba sunset risk; AR/VR cabin & engineering training initiative.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'SVP, Corporate Learning & Safety', angle: 'Lufthansa +90% completion lift + OZEMIO AR/VR', channel: 'LinkedIn Exec + Event' },
      { role: 'Champion', title: 'VP, Technical & Crew Academy', angle: 'Consolidated compliance + immersive simulations', channel: 'SI Partner Intro' },
      { role: 'Technical Buyer', title: 'Director, Aviation IT Systems', angle: 'SOC 2 Type II + roster/HRIS integration', channel: 'Architecture Brief' },
      { role: 'Blocker / Veto', title: 'Legal & Data Privacy Office', angle: 'UAE PDPL compliant engagement — zero cold scraping', channel: 'Direct Executive Invite' },
    ],
    pvpDraftSubject: '[LINKEDIN + EVENT ONLY — ZERO COLD EMAIL]',
    pvpDraftBody:
      'UAE PDPL hard-blocks cold email. Executive briefing invitation: "Following your fleet & ground academy expansion, sharing how Lufthansa achieved a +90% completion lift on TENNEO v9.0 combined with OZEMIO AR/VR custom learning (14 Brandon Hall 2026 awards). Would value 15 minutes during our Dubai executive roundtable."',
    proofReference: 'Lufthansa (+90% completion lift) · 14 Brandon Hall 2026 Awards',
  },
  {
    id: 'MRCC-GCC-03',
    archetypeName: 'KSA Industrial & Heavy Equipment Conglomerate',
    vertical: 'Manufacturing',
    regionId: 'GCC',
    regionLabel: 'GCC (KSA)',
    sizeLabel: '6,200 emp + Dealers',
    legacyLms: 'In-House / Spreadsheets',
    signals: { legacySunset: 35, execRegShock: 0, hiringMA: 20, darkFunnel: 15 },
    evidenceSummary: 'Multi-city dealer/service network rollout under Vision 2030 industrial localization program.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'Group COO', angle: 'Standardize dealer certification & safety across KSA', channel: 'SI Partner + LinkedIn Exec' },
      { role: 'Champion', title: 'Director, Workforce Readiness', angle: 'Tata Motors 95% dealer adoption + JCB +60% efficiency', channel: 'LinkedIn Exec' },
      { role: 'Technical Buyer', title: 'Group CIO', angle: '4–8 week rollout with Arabic/English mobile app', channel: 'Technical Workshop' },
      { role: 'Blocker / Veto', title: 'Head of Procurement & Compliance', angle: '30-year vendor stability + CMMI L3 delivery', channel: 'RFP Credentials Pack' },
    ],
    pvpDraftSubject: '[LINKEDIN + SI PARTNER ONLY — ZERO COLD EMAIL]',
    pvpDraftBody:
      'Saudi PDPL Art. 25–26 blocks automated cold email. LinkedIn executive message: "Congrats on expanding your localized service network. Tata Motors hit 95% dealer adoption and JCB lifted training efficiency +60% on TENNEO v9.0. Happy to share the bilingual rollout blueprint through our regional partner."',
    proofReference: 'Tata Motors (95% dealer adoption) · JCB (+60% efficiency)',
  },
  {
    id: 'MRCC-GCC-04',
    archetypeName: 'UAE Healthcare & Hospital Network',
    vertical: 'Pharma',
    regionId: 'GCC',
    regionLabel: 'GCC (UAE)',
    sizeLabel: '8,400 emp',
    legacyLms: 'SAP Litmos',
    signals: { legacySunset: 0, execRegShock: 25, hiringMA: 20, darkFunnel: 25 },
    evidenceSummary: 'New hospital wing staffing + JCI/HIPAA-aligned clinical credentialing mandate across clinics.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'Chief Clinical Officer', angle: 'Zero lapsed clinical certifications across facilities', channel: 'Executive Event / LinkedIn' },
      { role: 'Champion', title: 'Head of Nursing & Clinical Education', angle: 'Fast mobile compliance + OZEMIO scenario microlearning', channel: 'LinkedIn Exec' },
      { role: 'Technical Buyer', title: 'VP, Healthcare IT', angle: 'ISO 27001 / 27701 + overwrite-free audit logs', channel: 'Partner Security Review' },
      { role: 'Blocker / Veto', title: 'Privacy & Governance Lead', angle: 'UAE PDPL compliant outreach — no scraped email lists', channel: 'Governance Dossier' },
    ],
    pvpDraftSubject: '[LINKEDIN + EVENT ONLY — ZERO COLD EMAIL]',
    pvpDraftBody:
      'UAE PDPL hard-blocks cold email. Executive LinkedIn note: "Scaling clinical credentialing across new hospital facilities highlights how quickly role-sync lag hits JCI audits. Sharing MRCC’s TENNEO v9.0 + OZEMIO healthcare compliance brief—happy to walk through via our UAE healthcare partner."',
    proofReference: 'ISO 27701 + overwrite-free audit trail proof',
  },
  {
    id: 'MRCC-FR-01',
    archetypeName: 'France Aerospace & Defense Supplier (SA)',
    vertical: 'Aviation',
    regionId: 'EU_FR',
    regionLabel: 'EU France',
    sizeLabel: '5,100 emp',
    legacyLms: 'Saba LMS',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 0, darkFunnel: 10 },
    evidenceSummary: 'EN 9100 supplier quality recertification + Saba EOL migration review; role-relevant CNIL scope.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'VP, Human Resources & Transformation', angle: 'EU-compliant modern LMS replacement in 4–8 weeks', channel: 'CNIL Art. 14 Email + LinkedIn' },
      { role: 'Champion', title: 'Director, Technical Academy', angle: 'Lufthansa +90% completion lift + French localization', channel: 'CNIL Art. 14 Email' },
      { role: 'Technical Buyer', title: 'Head of Digital Workplace', angle: 'SSO, EU hosting & 100+ HRIS connectors', channel: 'Architecture Spec' },
      { role: 'Blocker / Veto', title: 'DPO / Works Council Liaison', angle: 'Full GDPR Art. 14 notice + zero AI training retention', channel: 'DPO Notice Link' },
    ],
    pvpDraftSubject: 'EN 9100 audit continuity ahead of Saba sunset (Art. 14)',
    pvpDraftBody:
      'Role-relevant note per CNIL guidance (GDPR Art. 14 privacy notice linked in footer). As EN 9100 recertification aligns with Saba’s 2026–27 sunset, Lufthansa achieved +90% completion lift on TENNEO v9.0 with immutable audit logs and ISO 27701 governance. Open to sharing the EU migration checklist?',
    proofReference: 'Lufthansa (+90% completion lift) · ISO 27701',
  },
  {
    id: 'MRCC-DE-01',
    archetypeName: 'German Tier-1 Automotive OEM',
    vertical: 'Automotive',
    regionId: 'EU_DE',
    regionLabel: 'EU Germany',
    sizeLabel: '12,500 emp',
    legacyLms: 'Saba LMS',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 20, darkFunnel: 0 },
    evidenceSummary: 'Saba LMS sunset + EU AI Act Art. 4 AI-literacy mandate across engineering & supplier academy.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'SVP, Global People & Academy', angle: 'EU AI Act Art. 4 readiness + 4–8 wk Saba exit', channel: 'LinkedIn + Diagnostic Inbound' },
      { role: 'Champion', title: 'Head of Dealer & Technical Learning', angle: 'Tata Motors 95% dealer adoption + JCB +60% efficiency', channel: 'LinkedIn Executive' },
      { role: 'Technical Buyer', title: 'VP, Enterprise HR IT', angle: 'EU VPC hosting, ISO 27001/27701, SAP/Workday sync', channel: 'Security Pack (Inbound)' },
      { role: 'Blocker / Veto', title: 'Works Council & Legal (UWG §7)', angle: 'Zero cold email; stateless ZDR AI; full worker privacy', channel: 'Legal Notice (Inbound)' },
    ],
    pvpDraftSubject: '[ZERO COLD EMAIL — UWG §7 / EU AI ACT DIAGNOSTIC]',
    pvpDraftBody:
      'Germany UWG §7 hard-blocks unsolicited cold email. LinkedIn + Interactive Diagnostic route: "Sharing a concise EU AI Act Article 4 AI-Literacy & Saba Exit Diagnostic for German automotive academies—no form gate, no data retention. Benchmark: Tata Motors hit 95% dealer adoption on TENNEO v9.0."',
    proofReference: 'Tata Motors (95% dealer adoption) · JCB (+60% efficiency)',
  },
  {
    id: 'MRCC-DE-02',
    archetypeName: 'German Industrial Automation & Robotics GmbH',
    vertical: 'Manufacturing',
    regionId: 'EU_DE',
    regionLabel: 'EU Germany',
    sizeLabel: '4,900 emp',
    legacyLms: 'Cornerstone',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 0, darkFunnel: 10 },
    evidenceSummary: 'EU AI Act Art. 4 engineering literacy compliance + Cornerstone renewal cost review.',
    buyingCommittee: [
      { role: 'Economic Buyer', title: 'Chief People Officer', angle: 'Documented AI-literacy training without suite bloat', channel: 'LinkedIn + Diagnostic Inbound' },
      { role: 'Champion', title: 'Head of Global Technical Training', angle: 'JCB +60% efficiency lift + OZEMIO AR/VR modules', channel: 'LinkedIn Executive' },
      { role: 'Technical Buyer', title: 'IT Security & Privacy Manager', angle: 'ISO 27701 + ZDR stateless MIO v2.0 architecture', channel: 'Inbound Spec Request' },
      { role: 'Blocker / Veto', title: 'Data Protection Officer', angle: 'Strict UWG §7 zero-cold-email posture honored', channel: 'Diagnostic Self-Serve' },
    ],
    pvpDraftSubject: '[ZERO COLD EMAIL — UWG §7 / EU AI ACT DIAGNOSTIC]',
    pvpDraftBody:
      'Germany UWG §7 hard-blocks unsolicited cold email. LinkedIn post/DM route: "For DACH industrial teams preparing auditable EU AI Act Art. 4 training evidence ahead of Cornerstone renewals, we published a free 2-minute Compliance & TCO Diagnostic modeled on JCB’s +60% efficiency gain."',
    proofReference: 'JCB (+60% training efficiency lift)',
  },
];
