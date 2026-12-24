import { AccountArchetype, AccountStatus, SignalBreakdown } from '../data/accounts';
import {
  DiagnosticRegionId,
  INDUSTRY_BENCHMARKS,
  IndustryId,
  LMS_BENCHMARKS,
  LmsId,
  REGION_LEGAL_RULES,
  RegionId,
  RegionLegalRule,
  STACK_LAYERS,
  TENNEO_GO_LIVE_MAX_WKS,
  TENNEO_GO_LIVE_MIN_WKS,
  TENNEO_MIDPOINT_WKS,
  TENNEO_SEAT_BASE_COST,
} from '../data/benchmarks';

export interface RoiDiagnosticInput {
  headcount: number;
  lmsId: LmsId;
  industryId: IndustryId;
  region: DiagnosticRegionId;
}

export interface RoiDiagnosticResult {
  threeYearTcoSavings: number;
  legacyThreeYearCost: number;
  mrccThreeYearCost: number;
  complianceRiskScore: number;
  complianceRiskBand: 'Moderate' | 'Elevated' | 'High' | 'Critical';
  frameworks: string;
  legacyGoLiveMinWks: number;
  legacyGoLiveMaxWks: number;
  legacyGoLiveMidWks: number;
  teneoGoLiveMinWks: number;
  teneoGoLiveMaxWks: number;
  timeSavedWeeks: number;
  estimatedAcvMin: number;
  estimatedAcvMax: number;
  estimatedAcvMid: number;
  regionRule: RegionLegalRule;
  migrationUrgencyNote: string;
  wedgeHighlight: string;
  proofPoints: { client: string; metric: string; context: string }[];
  webhookPayload: Record<string, unknown>;
}

export function mapDiagnosticRegionToRule(region: DiagnosticRegionId): RegionLegalRule {
  switch (region) {
    case 'USA':
      return REGION_LEGAL_RULES.USA;
    case 'UK':
      return REGION_LEGAL_RULES.UK;
    case 'EU':
      return REGION_LEGAL_RULES.EU_DE; // Conservative default: highlight strictest EU rule (UWG §7) with FR note
    case 'GCC':
      return REGION_LEGAL_RULES.GCC;
    case 'INDIA':
      return REGION_LEGAL_RULES.INDIA;
  }
}

export function computeRoiDiagnostic(input: RoiDiagnosticInput): RoiDiagnosticResult {
  const lms = LMS_BENCHMARKS[input.lmsId];
  const industry = INDUSTRY_BENCHMARKS[input.industryId];
  const regionRule = mapDiagnosticRegionToRule(input.region);
  const clampedHeadcount = Math.max(1000, Math.min(15000, Math.round(input.headcount)));

  // Volume discount factor for larger enterprise bands
  const volumeScale =
    clampedHeadcount >= 10000 ? 0.84 : clampedHeadcount >= 6000 ? 0.9 : clampedHeadcount >= 3500 ? 0.95 : 1.0;

  // 3-Year TCO comparison (licenses + add-ons + implementation/maintenance)
  const legacyAnnual = clampedHeadcount * lms.annualCostPerSeat * lms.hiddenAddOnMultiplier * volumeScale;
  const legacyImplementation = Math.round(45000 + clampedHeadcount * 6);
  const legacyThreeYearCost = Math.round(legacyAnnual * 3 + legacyImplementation);

  const mrccAnnualSeatCost = clampedHeadcount * TENNEO_SEAT_BASE_COST * volumeScale;
  const ozemioContentBundle = Math.round(Math.min(95000, Math.max(24000, clampedHeadcount * 6.5)));
  const mrccAnnualBlended = mrccAnnualSeatCost + ozemioContentBundle;
  const mrccImplementation = Math.round(28000 + clampedHeadcount * 2.5);
  const mrccThreeYearCost = Math.round(mrccAnnualBlended * 3 + mrccImplementation);

  const threeYearTcoSavings = Math.max(0, legacyThreeYearCost - mrccThreeYearCost);

  // Compliance Risk Exposure Score (0–98)
  const regionBoost = input.region === 'EU' ? 8 : input.region === 'GCC' ? 6 : input.region === 'USA' ? 4 : 2;
  const complianceRiskScore = Math.min(98, industry.baseRiskScore + lms.compliancePenaltyScore + regionBoost);
  const complianceRiskBand: RoiDiagnosticResult['complianceRiskBand'] =
    complianceRiskScore >= 85
      ? 'Critical'
      : complianceRiskScore >= 72
        ? 'High'
        : complianceRiskScore >= 58
          ? 'Elevated'
          : 'Moderate';

  const legacyGoLiveMidWks = Math.round((lms.goLiveWeeksMin + lms.goLiveWeeksMax) / 2);
  const timeSavedWeeks = Math.max(0, legacyGoLiveMidWks - TENNEO_MIDPOINT_WKS);

  // Blended Annual Deal ACV band clamped strictly within $80K–$240K/yr enterprise range
  const rawAcvMid = Math.min(220000, Math.max(95000, Math.round(mrccAnnualBlended / 5000) * 5000));
  const estimatedAcvMin = Math.max(80000, Math.round((rawAcvMid * 0.85) / 5000) * 5000);
  const estimatedAcvMax = Math.min(240000, Math.round((rawAcvMid * 1.15) / 5000) * 5000);

  const regionRoutingSummary =
    input.region === 'EU'
      ? `${regionRule.channelSummary} | France CNIL allows role-relevant email w/ Art. 14 link`
      : regionRule.channelSummary;

  const webhookPayload: Record<string, unknown> = {
    schema_version: 'mrcc.gtm.diagnostic.v1',
    llm_governance: 'anthropic_commercial_zdr_stateless_only',
    pii_exposed: false,
    hitl_approval_required: complianceRiskScore >= 75 || !regionRule.coldEmailAllowed,
    source_module: 'give_first_roi_diagnostic',
    inputs: {
      headcount: clampedHeadcount,
      legacy_lms: lms.id,
      industry: industry.id,
      operating_region: input.region,
    },
    computed_outputs: {
      est_3yr_tco_savings_usd: threeYearTcoSavings,
      compliance_risk_score: complianceRiskScore,
      compliance_risk_band: complianceRiskBand,
      time_saved_to_golive_weeks: timeSavedWeeks,
      blended_acv_band_usd: [estimatedAcvMin, estimatedAcvMax],
    },
    compliance_router: {
      governing_law: regionRule.law,
      cold_email_allowed: regionRule.coldEmailAllowed,
      routed_channels: regionRoutingSummary,
    },
    crm_target: 'hubspot_salesforce_upsert_idempotent',
  };

  return {
    threeYearTcoSavings,
    legacyThreeYearCost,
    mrccThreeYearCost,
    complianceRiskScore,
    complianceRiskBand,
    frameworks: industry.frameworks,
    legacyGoLiveMinWks: lms.goLiveWeeksMin,
    legacyGoLiveMaxWks: lms.goLiveWeeksMax,
    legacyGoLiveMidWks,
    teneoGoLiveMinWks: TENNEO_GO_LIVE_MIN_WKS,
    teneoGoLiveMaxWks: TENNEO_GO_LIVE_MAX_WKS,
    timeSavedWeeks,
    estimatedAcvMin,
    estimatedAcvMax,
    estimatedAcvMid: rawAcvMid,
    regionRule,
    migrationUrgencyNote: lms.migrationUrgencyNote,
    wedgeHighlight: industry.wedgeHighlight,
    proofPoints: industry.recommendedProof,
    webhookPayload,
  };
}

export function calculatePqsScore(signals: SignalBreakdown): number {
  const raw = signals.legacySunset + signals.execRegShock + signals.hiringMA + signals.darkFunnel;
  return Math.min(100, Math.max(0, raw));
}

export function getAccountStatus(score: number): AccountStatus {
  if (score >= 80) return 'tier1_hot';
  if (score >= 65) return 'ready_pilot';
  return 'nurture';
}

export function isColdEmailBlocked(regionId: RegionId): boolean {
  return !REGION_LEGAL_RULES[regionId].coldEmailAllowed && (regionId === 'GCC' || regionId === 'EU_DE');
}

export function getLegalRoutingLabel(regionId: RegionId): string {
  const rule = REGION_LEGAL_RULES[regionId];
  return rule.channelSummary;
}

export interface FunnelAssumptions {
  targetAccounts: number;
  contactsPerAccount: number;
  replyRatePct: number;
  positiveSharePct: number;
  positiveToBookedPct: number;
  showRatePct: number;
  salToSqlPct: number;
  blendedAcv: number;
}

export const BASELINE_FUNNEL_ASSUMPTIONS: FunnelAssumptions = {
  targetAccounts: 450,
  contactsPerAccount: 3.3333,
  replyRatePct: 10.0,
  positiveSharePct: 35.0,
  positiveToBookedPct: 45.0,
  showRatePct: 80.0,
  salToSqlPct: 60.0,
  blendedAcv: 100000,
};

export interface FunnelResult {
  contacts: number;
  replies: number;
  positiveReplies: number;
  meetingsBooked: number;
  meetingsHeld: number;
  sqls: number;
  qualifiedPipeline: number;
  phase1MonthlyStack: number;
  phase2MonthlyStack: number;
  totalEightWeekStack: number;
  toolCostPerSql: number;
  signalDailyVelocity: number;
  genericDailyVelocity: number;
  velocityLiftMultiplier: number;
}

export function computeStackTotals(): {
  phase1Monthly: number;
  phase2Monthly: number;
  eightWeekTotal: number;
} {
  const phase1Monthly = STACK_LAYERS.reduce((sum, item) => sum + item.phase1Monthly, 0);
  const phase2Monthly = STACK_LAYERS.reduce((sum, item) => sum + item.phase2Monthly, 0);
  return {
    phase1Monthly,
    phase2Monthly,
    eightWeekTotal: phase1Monthly + phase2Monthly,
  };
}

export function computeFunnelMetrics(a: FunnelAssumptions): FunnelResult {
  const contacts = Math.round(a.targetAccounts * a.contactsPerAccount);
  const replies = Math.floor(contacts * (a.replyRatePct / 100));
  const positiveReplies = Math.floor(replies * (a.positiveSharePct / 100));
  const meetingsBooked = Math.floor(positiveReplies * (a.positiveToBookedPct / 100));
  const meetingsHeld = Math.floor(meetingsBooked * (a.showRatePct / 100));
  const sqls = Math.round(meetingsHeld * (a.salToSqlPct / 100));
  const qualifiedPipeline = sqls * a.blendedAcv;

  const stack = computeStackTotals();
  const toolCostPerSql = sqls > 0 ? Math.round(stack.eightWeekTotal / sqls) : 0;

  // Enterprise SaaS Pipeline Velocity = (SQLs × ACV × Win Rate) / Sales Cycle Days
  // Signal engine: 20% win rate, 125-day sales cycle -> baseline (11 * $100k * 0.20) / 125 = $1,760/day
  const signalDailyVelocity = Math.round((sqls * a.blendedAcv * 0.2) / 125);

  // Generic single-threaded outbound benchmark: 3.9 SQLs per 450 accts, 18% win rate, 180-day cycle -> $390/day
  const scaledGenericSqls = (a.targetAccounts / 450) * 3.9;
  const genericDailyVelocity = Math.max(1, Math.round((scaledGenericSqls * a.blendedAcv * 0.18) / 180));

  const velocityLiftMultiplier = Number((signalDailyVelocity / genericDailyVelocity).toFixed(1));

  return {
    contacts,
    replies,
    positiveReplies,
    meetingsBooked,
    meetingsHeld,
    sqls,
    qualifiedPipeline,
    phase1MonthlyStack: stack.phase1Monthly,
    phase2MonthlyStack: stack.phase2Monthly,
    totalEightWeekStack: stack.eightWeekTotal,
    toolCostPerSql,
    signalDailyVelocity,
    genericDailyVelocity,
    velocityLiftMultiplier,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCompactCurrency(value: number): string {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `$${Math.round(value / 1_000)}K`;
  }
  return formatCurrency(value);
}

export function escapeCsvCell(raw: string | number): string {
  const str = String(raw);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function accountsToCsv(accounts: AccountArchetype[]): string {
  const headers = [
    'ID',
    'Account Archetype',
    'Vertical',
    'Region',
    'Size',
    'Legacy LMS',
    'PQS Heat Score',
    'Priority Status',
    'Governing Law',
    'Cold Email Blocked',
    'Auto-Routed Legal Channel',
    'Evidence Summary',
  ];

  const rows = accounts.map((acc) => {
    const score = calculatePqsScore(acc.signals);
    const status = getAccountStatus(score);
    const statusLabel = status === 'tier1_hot' ? 'Tier-1 Hot (HITL)' : status === 'ready_pilot' ? 'Ready Pilot' : 'Nurture (<65)';
    const rule = REGION_LEGAL_RULES[acc.regionId];
    return [
      acc.id,
      acc.archetypeName,
      acc.vertical,
      acc.regionLabel,
      acc.sizeLabel,
      acc.legacyLms,
      score,
      statusLabel,
      rule.law,
      isColdEmailBlocked(acc.regionId) ? 'YES' : 'NO',
      rule.channelSummary,
      acc.evidenceSummary,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
}
