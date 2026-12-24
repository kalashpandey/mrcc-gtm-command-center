export type LmsId =
  | 'saba'
  | 'cornerstone'
  | 'docebo'
  | 'absorb'
  | 'litmos'
  | 'inhouse';

export type IndustryId = 'bfsi' | 'pharma' | 'auto_mfg_av' | 'global_ent';

export type RegionId = 'USA' | 'UK' | 'EU_FR' | 'EU_DE' | 'GCC' | 'INDIA';

export type DiagnosticRegionId = 'USA' | 'UK' | 'EU' | 'GCC' | 'INDIA';

export interface LmsBenchmark {
  id: LmsId;
  label: string;
  shortLabel: string;
  annualCostPerSeat: number;
  hiddenAddOnMultiplier: number;
  goLiveWeeksMin: number;
  goLiveWeeksMax: number;
  compliancePenaltyScore: number;
  migrationUrgencyNote: string;
}

export interface IndustryBenchmark {
  id: IndustryId;
  label: string;
  frameworks: string;
  baseRiskScore: number;
  recommendedProof: {
    client: string;
    metric: string;
    context: string;
  }[];
  wedgeHighlight: string;
}

export interface RegionLegalRule {
  id: RegionId;
  label: string;
  shortLabel: string;
  law: string;
  coldEmailAllowed: boolean;
  consentFirstInbound: boolean;
  channelSummary: string;
  badgeText: string;
  detailNote: string;
}

export interface StackLayerItem {
  layer: string;
  name: string;
  tools: string;
  phase1Monthly: number;
  phase2Monthly: number;
  note: string;
}

export const TENNEO_GO_LIVE_MIN_WKS = 4;
export const TENNEO_GO_LIVE_MAX_WKS = 8;
export const TENNEO_MIDPOINT_WKS = 6;
export const TENNEO_SEAT_BASE_COST = 24; // $/user/yr blended enterprise tier (SaaS ~80% GM)

export const PUBLISHED_PROOF = [
  { client: 'SBI Cards', metric: '+108% sales lift', vertical: 'BFSI' },
  { client: 'Tata Motors', metric: '95% dealer adoption', vertical: 'Automotive' },
  { client: 'Lufthansa', metric: '+90% completion lift', vertical: 'Aviation' },
  { client: 'Muthoot Finance', metric: '+75% training impact', vertical: 'BFSI' },
  { client: 'JCB', metric: '+60% training efficiency lift', vertical: 'Manufacturing' },
] as const;

export const LMS_BENCHMARKS: Record<LmsId, LmsBenchmark> = {
  saba: {
    id: 'saba',
    label: 'Saba LMS (2026–27 Sunset / Migration Pressure)',
    shortLabel: 'Saba LMS',
    annualCostPerSeat: 46,
    hiddenAddOnMultiplier: 1.24,
    goLiveWeeksMin: 18,
    goLiveWeeksMax: 24,
    compliancePenaltyScore: 28,
    migrationUrgencyNote:
      'Active 2026–27 platform sunset creates audit continuity risk and unbudgeted replatforming fees.',
  },
  cornerstone: {
    id: 'cornerstone',
    label: 'Cornerstone OnDemand (Legacy Suite)',
    shortLabel: 'Cornerstone',
    annualCostPerSeat: 52,
    hiddenAddOnMultiplier: 1.28,
    goLiveWeeksMin: 20,
    goLiveWeeksMax: 26,
    compliancePenaltyScore: 22,
    migrationUrgencyNote:
      'High total cost of ownership from legacy implementation retainers and rigid HRIS change requests.',
  },
  docebo: {
    id: 'docebo',
    label: 'Docebo (Modular Paid Add-Ons)',
    shortLabel: 'Docebo',
    annualCostPerSeat: 44,
    hiddenAddOnMultiplier: 1.22,
    goLiveWeeksMin: 14,
    goLiveWeeksMax: 18,
    compliancePenaltyScore: 16,
    migrationUrgencyNote:
      'Advanced analytics, extended enterprise portals, and compliance connectors trigger modular add-on sprawl.',
  },
  absorb: {
    id: 'absorb',
    label: 'Absorb LMS (Analytics Add-On / Cert Overwrite Risk)',
    shortLabel: 'Absorb LMS',
    annualCostPerSeat: 42,
    hiddenAddOnMultiplier: 1.2,
    goLiveWeeksMin: 14,
    goLiveWeeksMax: 18,
    compliancePenaltyScore: 26,
    migrationUrgencyNote:
      'Historical certificate overwrite risk exposes regulated teams during FINRA, FDA, or ISO audits.',
  },
  litmos: {
    id: 'litmos',
    label: 'SAP Litmos (HRIS Role-Sync Friction)',
    shortLabel: 'SAP Litmos',
    annualCostPerSeat: 40,
    hiddenAddOnMultiplier: 1.18,
    goLiveWeeksMin: 14,
    goLiveWeeksMax: 20,
    compliancePenaltyScore: 19,
    migrationUrgencyNote:
      'Manual HRIS role-mapping drift delays onboarding compliance for regulated frontline cohorts.',
  },
  inhouse: {
    id: 'inhouse',
    label: 'In-House / Spreadsheets / Fragmented Vendors',
    shortLabel: 'In-House / Spreadsheets',
    annualCostPerSeat: 38,
    hiddenAddOnMultiplier: 1.35,
    goLiveWeeksMin: 16,
    goLiveWeeksMax: 24,
    compliancePenaltyScore: 32,
    migrationUrgencyNote:
      'Spreadsheet tracking lacks tamper-evident e-signatures, creating severe audit failure exposure.',
  },
};

export const INDUSTRY_BENCHMARKS: Record<IndustryId, IndustryBenchmark> = {
  bfsi: {
    id: 'bfsi',
    label: 'BFSI & Insurance (FINRA / SOX / PCI DSS / IFRS 18)',
    frameworks: 'FINRA / SOX / PCI DSS / IFRS 18',
    baseRiskScore: 56,
    recommendedProof: [
      { client: 'SBI Cards', metric: '+108% sales lift', context: 'Distributed sales enablement & compliance readiness' },
      { client: 'Muthoot Finance', metric: '+75% training impact', context: 'Branch-level regulatory & product mastery' },
    ],
    wedgeHighlight:
      'Deploy TENNEO v9.0 overwrite-free audit logs and native FINRA/SOX e-signatures alongside OZEMIO role-based microlearning (MIO v2.0).',
  },
  pharma: {
    id: 'pharma',
    label: 'Pharma, Healthcare & Life Sciences (HIPAA / FDA 21 CFR Part 11)',
    frameworks: 'HIPAA / FDA 21 CFR Part 11',
    baseRiskScore: 58,
    recommendedProof: [
      { client: 'Lufthansa', metric: '+90% completion lift', context: 'High-stakes safety & SOP certification adherence' },
      { client: 'Muthoot Finance', metric: '+75% training impact', context: 'Auditable multi-site compliance tracking' },
    ],
    wedgeHighlight:
      'Eliminate GxP audit findings using native 21 CFR Part 11 electronic signatures, automated retraining cadences, and ISO 27701 privacy controls.',
  },
  auto_mfg_av: {
    id: 'auto_mfg_av',
    label: 'Automotive, Manufacturing & Aviation (OSHA / Dealer Network)',
    frameworks: 'OSHA / Dealer Network / ISO 9001',
    baseRiskScore: 50,
    recommendedProof: [
      { client: 'Tata Motors', metric: '95% dealer adoption', context: 'Extended-enterprise dealer & service network rollout' },
      { client: 'Lufthansa', metric: '+90% completion lift', context: 'Safety-critical operational certification' },
      { client: 'JCB', metric: '+60% training efficiency lift', context: 'Multi-region technical & plant workforce enablement' },
    ],
    wedgeHighlight:
      'Unify internal plants and external dealer networks in one TENNEO v9.0 instance with OZEMIO AR/VR simulations and offline mobile delivery.',
  },
  global_ent: {
    id: 'global_ent',
    label: 'Global Diversified Enterprise (ISO 27001 / SOC 2 Type II)',
    frameworks: 'ISO 27001 / ISO 27701 / SOC 2 Type II',
    baseRiskScore: 46,
    recommendedProof: [
      { client: 'SBI Cards', metric: '+108% sales lift', context: 'Enterprise-scale revenue enablement impact' },
      { client: 'JCB', metric: '+60% training efficiency lift', context: 'Consolidated global content & LMS operations' },
    ],
    wedgeHighlight:
      'Replace fragmented point tools with MRCC’s 100+ HRIS connectors, CMMI L3 delivery governance, and 14× Brandon Hall 2026 award-winning OZEMIO content.',
  },
};

export const REGION_LEGAL_RULES: Record<RegionId, RegionLegalRule> = {
  USA: {
    id: 'USA',
    label: 'USA (CAN-SPAM)',
    shortLabel: 'USA',
    law: 'CAN-SPAM Act',
    coldEmailAllowed: true,
    consentFirstInbound: false,
    channelSummary: 'Signal Email + LinkedIn + ROI App',
    badgeText: 'Email + LinkedIn Legal',
    detailNote: 'Commercial email permitted with accurate headers, physical address, and one-click opt-out.',
  },
  UK: {
    id: 'UK',
    label: 'UK (PECR Corporate + UK GDPR)',
    shortLabel: 'UK',
    law: 'PECR Corporate + UK GDPR',
    coldEmailAllowed: true,
    consentFirstInbound: false,
    channelSummary: 'Corp Email (Ltd/PLC 1,000+) + LinkedIn',
    badgeText: 'Corp Email + LinkedIn',
    detailNote: 'Strictly limited to corporate subscribers (Ltd/PLC, 1,000+ employees) with legitimate-interest basis.',
  },
  GCC: {
    id: 'GCC',
    label: 'GCC — UAE & KSA (PDPL)',
    shortLabel: 'GCC',
    law: 'Saudi PDPL Art. 25–26 / UAE PDPL',
    coldEmailAllowed: false,
    consentFirstInbound: false,
    channelSummary: 'ZERO Cold Email → LinkedIn Exec + SI Partners + Events',
    badgeText: 'ZERO Cold Email',
    detailNote: 'Automated cold email scraping is hard-blocked. Route strictly to LinkedIn Executive outreach, SI Partners, and executive briefings.',
  },
  EU_FR: {
    id: 'EU_FR',
    label: 'EU — France (CNIL)',
    shortLabel: 'EU France',
    law: 'CNIL (B2B Role-Relevant + Art. 14)',
    coldEmailAllowed: true,
    consentFirstInbound: false,
    channelSummary: 'Role-Relevant Email (Art. 14 link) + LinkedIn',
    badgeText: 'Art. 14 Email + LinkedIn',
    detailNote: 'B2B outreach allowed only when strictly relevant to the recipient role and accompanied by a GDPR Article 14 notice link.',
  },
  EU_DE: {
    id: 'EU_DE',
    label: 'EU — Germany / DACH (UWG §7)',
    shortLabel: 'EU Germany',
    law: 'Germany UWG §7 / EU AI Act Art. 4',
    coldEmailAllowed: false,
    consentFirstInbound: true,
    channelSummary: 'ZERO Cold Email → LinkedIn + EU AI Act Diagnostic',
    badgeText: 'ZERO Cold Email',
    detailNote: 'Strict opt-in regime under UWG §7. Hard-block all cold email; drive inbound via EU AI Act Art. 4 diagnostic & LinkedIn.',
  },
  INDIA: {
    id: 'INDIA',
    label: 'India (DPDP Act May 2027 prep)',
    shortLabel: 'India',
    law: 'DPDP Act (May 2027 Prep)',
    coldEmailAllowed: false,
    consentFirstInbound: true,
    channelSummary: 'Consent-First Diagnostic + 700-Client Expansion',
    badgeText: 'Consent-First Inbound',
    detailNote: 'Prioritize consent-captured interactive diagnostics and warm expansion inside MRCC’s existing 700+ client base.',
  },
};

export const STACK_LAYERS: StackLayerItem[] = [
  {
    layer: 'L1',
    name: 'Data & Signals',
    tools: 'Firecrawl Standard + Apollo + RB2B / Factors',
    phase1Monthly: 148,
    phase2Monthly: 507,
    note: 'Technographics, regulatory hiring, and dark-funnel intent.',
  },
  {
    layer: 'L2',
    name: 'Waterfall Enrichment',
    tools: 'Clay Launch → Growth (Filter-Before-Enrich)',
    phase1Monthly: 185,
    phase2Monthly: 495,
    note: 'Triggers only when composite PQS Score >= 65.',
  },
  {
    layer: 'L3',
    name: 'Orchestration & AI',
    tools: 'n8n EU/VPC + Claude Commercial ZDR API + Claude Code/MCP',
    phase1Monthly: 160,
    phase2Monthly: 370,
    note: 'Stateless ZDR drafting; PII masked prior to LLM inference.',
  },
  {
    layer: 'L4',
    name: 'Activation & Infra',
    tools: 'Smartlead + HeyReach + SmartDelivery + Secondary Domains/Inboxes',
    phase1Monthly: 350,
    phase2Monthly: 658,
    note: 'Dedicated sending isolation + LinkedIn multi-threading.',
  },
  {
    layer: 'L5',
    name: 'Existing MRCC CRM',
    tools: 'HubSpot / Salesforce (existing license)',
    phase1Monthly: 0,
    phase2Monthly: 0,
    note: 'System of record, attribution, and immutable audit log.',
  },
  {
    layer: 'L6',
    name: 'HITL & Governance',
    tools: 'Slack Approval Gate (existing workspace) + Compliance Router',
    phase1Monthly: 0,
    phase2Monthly: 0,
    note: 'Tier-1 Hot (Score >= 80) paused for human sign-off.',
  },
];

export const COUNTER_METRICS = [
  { label: 'Hard Bounce Rate', target: '< 2.0%', guard: 'Auto-pause domain if breached' },
  { label: 'Spam Complaint Rate', target: '< 0.1%', guard: 'Postmaster + SmartDelivery alert' },
  { label: 'Meeting Show Rate', target: '> 80.0%', guard: 'Pre-call ROI brief required' },
  { label: 'Monthly TAM Cap', target: '< 10.0%', guard: 'Prevents enterprise list burn' },
] as const;

export const KILLED_VANITY_METRICS = [
  { label: 'Total Emails Sent', reason: 'Rewards spray-and-pray volume over pipeline quality.' },
  { label: 'Open Rates', reason: 'Corrupted by Apple MPP & corporate security scanners.' },
  { label: 'Unqualified Replies', reason: 'Counts OOO, unsubscribes, and "not interested" noise.' },
  { label: 'Gated PDF MQLs', reason: 'Low buyer intent (3.8% conv vs 8.3% interactive diagnostic).' },
] as const;

export const CANDIDATE_INFO = {
  name: 'Kalash Pandey',
  email: 'kalashpandey2004@gmail.com',
  phone: '+91-83030-74674',
  github: 'https://github.com/kalashpandey',
  linkedin: 'https://www.linkedin.com/in/kalash-pandey',
  repoUrl: 'https://github.com/kalashpandey/mrcc-gtm-command-center',
  submissionEmail: 'dkini@mrccsolutions.com',
} as const;
