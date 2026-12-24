export const vendors = [
  ["Saba LMS", "2026–27 sunset / migration pressure", 24, 55, 42],
  ["Cornerstone OnDemand", "Legacy suite", 22, 51, 33],
  ["Docebo", "Modular paid add-ons", 16, 46, 22],
  ["Absorb LMS", "Analytics add-on / cert overwrite risk", 18, 48, 38],
  ["SAP Litmos", "HRIS role-sync friction", 20, 50, 29],
  ["In-house / spreadsheets", "Fragmented vendors", 14, 44, 48],
] as const;
export const industries = [
  [
    "BFSI & Insurance",
    "FINRA / SOX / PCI DSS / IFRS 18",
    40,
    "Preserve audit history across annual recertification cycles.",
    "SBI Cards · +108% sales lift",
    "Muthoot Finance · +75% training impact",
  ],
  [
    "Pharma, Healthcare & Life Sciences",
    "HIPAA / FDA 21 CFR Part 11",
    44,
    "Pair controlled e-signatures with role-based training for regulated teams.",
    "Lufthansa · +90% completion lift",
    "JCB · +60% training efficiency lift",
  ],
  [
    "Automotive, Manufacturing & Aviation",
    "OSHA / dealer network",
    30,
    "Roll out consistent dealer onboarding with immersive practice modules.",
    "Tata Motors · 95% dealer adoption",
    "JCB · +60% training efficiency lift",
  ],
  [
    "Global Diversified Enterprise",
    "ISO 27001 / SOC 2 Type II",
    22,
    "Sync regional HRIS roles to consistent learning paths across business units.",
    "Lufthansa · +90% completion lift",
    "Tata Motors · 95% dealer adoption",
  ],
] as const;
export const rules = {
  USA: ["CAN-SPAM", "Signal email + LinkedIn + ROI app", true],
  UK: [
    "PECR corporate + UK GDPR",
    "Ltd/PLC 1,000+ only · Email + LinkedIn",
    true,
  ],
  GCC: [
    "Saudi PDPL Art. 25–26 / UAE PDPL",
    "LinkedIn Executive + SI partners + events",
    false,
  ],
  "EU France": [
    "CNIL / GDPR Art. 14",
    "Role-relevant email with Art. 14 link + LinkedIn",
    true,
  ],
  "EU Germany": [
    "UWG §7 · DACH",
    "LinkedIn + EU AI Act Art. 4 diagnostic inbound",
    false,
  ],
  India: [
    "DPDP Act · May 2027 prep",
    "Consent-first diagnostic + 700-client expansion",
    false,
  ],
} as const;
export type Region = keyof typeof rules;
export const stack = [
  ["Data & signals", "Firecrawl Std · Apollo · RB2B / Factors", 148, 507],
  ["Waterfall enrichment", "Clay Launch → Growth", 185, 495],
  [
    "Orchestration & AI",
    "n8n EU/VPC · Claude Commercial ZDR API · Claude Code / MCP",
    160,
    370,
  ],
  [
    "Activation & infra",
    "Smartlead · HeyReach · SmartDelivery · domains & inboxes",
    350,
    658,
  ],
  ["Existing CRM", "HubSpot / Salesforce", 0, 0],
  ["Governance", "Existing Slack approvals & audit controls", 0, 0],
] as const;
