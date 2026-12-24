import { RegionId } from './benchmarks';

export interface SimulationScenario {
  id: string;
  title: string;
  subtitle: string;
  accountId: string;
  accountName: string;
  regionId: RegionId;
  sizeLabel: string;
  legacyLms: string;
  signals: {
    legacySunset: number;
    execRegShock: number;
    hiringMA: number;
    darkFunnel: number;
  };
  pqsScore: number;
  coldEmailAllowed: boolean;
  complianceRule: string;
  complianceAction: string;
  idempotencyKey: string;
  webhookPayload: Record<string, unknown>;
  clayPersonas: {
    role: string;
    title: string;
    verification: string;
  }[];
  zdrPromptSummary: string;
  draftChannel: string;
  draftCopy: string;
  slackChannel: string;
  crmDestination: string;
}

export const SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: 'us-bank',
    title: 'US Regional Commercial Bank',
    subtitle: '4,200 emp · Saba LMS sunset + FINRA hiring · Score 80',
    accountId: 'MRCC-US-01',
    accountName: 'US Regional Commercial Bank (Mid-Atlantic)',
    regionId: 'USA',
    sizeLabel: '4,200 emp',
    legacyLms: 'Saba LMS',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 20, darkFunnel: 0 },
    pqsScore: 80,
    coldEmailAllowed: true,
    complianceRule: 'USA — CAN-SPAM Act',
    complianceAction: 'Dispatch via Smartlead (Signal Email + Opt-Out Footer) + HeyReach (LinkedIn)',
    idempotencyKey: 'sha256:8f41c2…b9e3 (2026-W52)',
    webhookPayload: {
      source: 'firecrawl_builtwith_webhook',
      account_id: 'MRCC-US-01',
      region_code: 'USA',
      detected_lms: 'Saba LMS',
      regulatory_signal: 'FINRA_AML_HIRING_SPIKE_14_ROLES',
      iso_week: '2026-W52',
    },
    clayPersonas: [
      { role: 'Economic Buyer', title: 'Chief Human Resources Officer', verification: 'Corporate email verified (ZeroBounce PASS) + LinkedIn URL' },
      { role: 'Champion', title: 'VP, Learning & Talent Development', verification: 'Corporate email verified + LinkedIn active (14d)' },
      { role: 'Technical Buyer', title: 'Director, Enterprise HRIS & IT', verification: 'Corporate email verified (catch-all checked)' },
      { role: 'Blocker / Veto', title: 'Chief Compliance Officer (FINRA)', verification: 'LinkedIn Executive route only' },
    ],
    zdrPromptSummary: 'PII tokens masked ({{ROLE_TITLE}}, {{COMPANY_ARCHETYPE}}) -> Anthropic Commercial ZDR stateless /v1/messages.',
    draftChannel: 'Smartlead Signal Email + HeyReach LinkedIn Touch 1',
    draftCopy:
      'Noticed your team is scaling FINRA/AML hiring while navigating Saba LMS renewal pressure. Most regional banks wait 18–24 weeks to migrate—risking gaps in certificate history. TENNEO v9.0 ships in 4–8 weeks with overwrite-free audit logs and native FINRA e-signatures (Muthoot Finance saw +75% training impact). Worth running our 2-minute TCO & Compliance Diagnostic?',
    slackChannel: '#gtm-hitl-approvals',
    crmDestination: 'HubSpot / Salesforce (Pipeline: TENNEO_US_TIER1)',
  },
  {
    id: 'de-oem',
    title: 'German Tier-1 Automotive OEM',
    subtitle: '12,500 emp · Saba LMS + EU AI Act Art. 4 · Score 80',
    accountId: 'MRCC-DE-01',
    accountName: 'German Tier-1 Automotive OEM',
    regionId: 'EU_DE',
    sizeLabel: '12,500 emp',
    legacyLms: 'Saba LMS',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 20, darkFunnel: 0 },
    pqsScore: 80,
    coldEmailAllowed: false,
    complianceRule: 'Germany / DACH — UWG §7 HARD BLOCK',
    complianceAction: 'HARD-BLOCK Smartlead Cold Email → Route to LinkedIn + EU AI Act Art. 4 Interactive Diagnostic Only',
    idempotencyKey: 'sha256:4a90d7…12c8 (2026-W52)',
    webhookPayload: {
      source: 'firecrawl_builtwith_webhook',
      account_id: 'MRCC-DE-01',
      region_code: 'EU_DE',
      detected_lms: 'Saba LMS',
      regulatory_signal: 'EU_AI_ACT_ART4_LITERACY_MANDATE',
      iso_week: '2026-W52',
    },
    clayPersonas: [
      { role: 'Economic Buyer', title: 'SVP, Global People & Academy', verification: 'Email enrichment SKIPPED (UWG §7) · LinkedIn verified' },
      { role: 'Champion', title: 'Head of Dealer & Technical Learning', verification: 'Email enrichment SKIPPED (UWG §7) · LinkedIn verified' },
      { role: 'Technical Buyer', title: 'VP, Enterprise HR IT', verification: 'Inbound diagnostic asset queued · LinkedIn verified' },
      { role: 'Blocker / Veto', title: 'Works Council & Legal Liaison', verification: 'Zero-cold-email compliance tag applied' },
    ],
    zdrPromptSummary: 'EU VPC n8n masks PII -> Anthropic Commercial ZDR stateless /v1/messages (EU AI Act Art. 4 copy mode).',
    draftChannel: 'HeyReach LinkedIn + EU AI Act Diagnostic Inbound (Email BLOCKED)',
    draftCopy:
      'Sharing a concise EU AI Act Article 4 AI-Literacy & Saba Exit Diagnostic built for German automotive academies—no form gate and zero data retention. Reference benchmark: Tata Motors reached 95% dealer adoption and JCB achieved +60% training efficiency lift on TENNEO v9.0.',
    slackChannel: '#gtm-hitl-approvals',
    crmDestination: 'HubSpot / Salesforce (Pipeline: TENNEO_DACH_COMPLIANT)',
  },
  {
    id: 'ksa-bank',
    title: 'KSA National Banking Group',
    subtitle: '7,800 emp · Vision 2030 / IFRS 18 · Score 80',
    accountId: 'MRCC-GCC-01',
    accountName: 'KSA National Banking Group',
    regionId: 'GCC',
    sizeLabel: '7,800 emp',
    legacyLms: 'Cornerstone',
    signals: { legacySunset: 35, execRegShock: 25, hiringMA: 20, darkFunnel: 0 },
    pqsScore: 80,
    coldEmailAllowed: false,
    complianceRule: 'Saudi PDPL Art. 25–26 — HARD BLOCK',
    complianceAction: 'HARD-BLOCK Smartlead Cold Email → Route to LinkedIn Executive + Riyadh SI Partner Brief',
    idempotencyKey: 'sha256:c17b5e…f402 (2026-W52)',
    webhookPayload: {
      source: 'firecrawl_tender_feed',
      account_id: 'MRCC-GCC-01',
      region_code: 'GCC',
      detected_lms: 'Cornerstone OnDemand',
      regulatory_signal: 'VISION_2030_IFRS18_ACADEMY_TENDER',
      iso_week: '2026-W52',
    },
    clayPersonas: [
      { role: 'Economic Buyer', title: 'Chief Human Capital Officer', verification: 'Cold email scraping BLOCKED (PDPL) · LinkedIn Exec URL' },
      { role: 'Champion', title: 'Head of Banking Academy', verification: 'Warm SI partner mapping + LinkedIn Exec URL' },
      { role: 'Technical Buyer', title: 'Enterprise Digital Architect', verification: 'SI partner technical briefing slot' },
      { role: 'Blocker / Veto', title: 'Chief Risk & Legal Officer', verification: 'ISO 27001 / 27701 dossier prepared' },
    ],
    zdrPromptSummary: 'PII masked -> Anthropic Commercial ZDR stateless /v1/messages (Executive Arabic/English partner intro).',
    draftChannel: 'LinkedIn Executive + SI Partner Intro (Cold Email BLOCKED)',
    draftCopy:
      'Impressive momentum on your Vision 2030 banking academy expansion. We helped SBI Cards lift sales productivity +108% and Muthoot Finance lift training impact +75% using TENNEO v9.0 paired with OZEMIO bilingual learning. Open to a brief executive walkthrough via our Riyadh SI partner?',
    slackChannel: '#gtm-hitl-approvals',
    crmDestination: 'HubSpot / Salesforce (Pipeline: TENNEO_GCC_PARTNER)',
  },
];
