import { describe, expect, it } from 'vitest';
import { ACCOUNT_ARCHETYPES } from '../data/accounts';
import { LMS_BENCHMARKS, LmsId, REGION_LEGAL_RULES } from '../data/benchmarks';
import {
  accountsToCsv,
  BASELINE_FUNNEL_ASSUMPTIONS,
  calculatePqsScore,
  computeFunnelMetrics,
  computeRoiDiagnostic,
  computeStackTotals,
  getAccountStatus,
  isColdEmailBlocked,
} from './calculations';

describe('8-Week Pilot Funnel & Stack Budget Baseline Math', () => {
  it('computes exact baseline stack costs across L1-L6', () => {
    const totals = computeStackTotals();
    expect(totals.phase1Monthly).toBe(843);
    expect(totals.phase2Monthly).toBe(2030);
    expect(totals.eightWeekTotal).toBe(2873);
  });

  it('reproduces the exact baseline funnel cascade (450 accounts -> 1,500 contacts -> 11 SQLs -> $1.10M)', () => {
    const res = computeFunnelMetrics(BASELINE_FUNNEL_ASSUMPTIONS);
    expect(res.contacts).toBe(1500);
    expect(res.replies).toBe(150);
    expect(res.positiveReplies).toBe(52);
    expect(res.meetingsBooked).toBe(23);
    expect(res.meetingsHeld).toBe(18);
    expect(res.sqls).toBe(11);
    expect(res.qualifiedPipeline).toBe(1_100_000);
    expect(res.toolCostPerSql).toBe(261);
    expect(res.signalDailyVelocity).toBe(1760);
    expect(res.genericDailyVelocity).toBe(390);
    expect(res.velocityLiftMultiplier).toBe(4.5);
  });

  it('handles zero SQL edge case safely without NaN or Infinity', () => {
    const res = computeFunnelMetrics({ ...BASELINE_FUNNEL_ASSUMPTIONS, replyRatePct: 0 });
    expect(res.sqls).toBe(0);
    expect(res.toolCostPerSql).toBe(0);
    expect(Number.isFinite(res.velocityLiftMultiplier)).toBe(true);
  });
});

describe('2026 Regional Legal Compliance Routing Rules', () => {
  it('strictly blocks cold email in GCC and EU Germany', () => {
    expect(isColdEmailBlocked('GCC')).toBe(true);
    expect(isColdEmailBlocked('EU_DE')).toBe(true);
    expect(REGION_LEGAL_RULES.GCC.coldEmailAllowed).toBe(false);
    expect(REGION_LEGAL_RULES.EU_DE.coldEmailAllowed).toBe(false);
  });

  it('permits compliant role/corporate email in USA, UK, and EU France', () => {
    expect(isColdEmailBlocked('USA')).toBe(false);
    expect(isColdEmailBlocked('UK')).toBe(false);
    expect(isColdEmailBlocked('EU_FR')).toBe(false);
    expect(REGION_LEGAL_RULES.USA.coldEmailAllowed).toBe(true);
    expect(REGION_LEGAL_RULES.UK.coldEmailAllowed).toBe(true);
    expect(REGION_LEGAL_RULES.EU_FR.coldEmailAllowed).toBe(true);
  });

  it('contains exactly 15 account archetypes matching regional counts and 1 nurture account', () => {
    expect(ACCOUNT_ARCHETYPES).toHaveLength(15);

    const usa = ACCOUNT_ARCHETYPES.filter((a) => a.regionId === 'USA');
    const uk = ACCOUNT_ARCHETYPES.filter((a) => a.regionId === 'UK');
    const gcc = ACCOUNT_ARCHETYPES.filter((a) => a.regionId === 'GCC');
    const fr = ACCOUNT_ARCHETYPES.filter((a) => a.regionId === 'EU_FR');
    const de = ACCOUNT_ARCHETYPES.filter((a) => a.regionId === 'EU_DE');
    const nurture = ACCOUNT_ARCHETYPES.filter((a) => getAccountStatus(calculatePqsScore(a.signals)) === 'nurture');

    expect(usa).toHaveLength(5); // 4 active + 1 nurture Docebo
    expect(uk).toHaveLength(3);
    expect(gcc).toHaveLength(4);
    expect(fr).toHaveLength(1);
    expect(de).toHaveLength(2);
    expect(nurture).toHaveLength(1);
    expect(nurture[0].legacyLms).toBe('Docebo');
  });

  it('exports valid CSV quoting commas and flagging GCC/Germany blocks', () => {
    const csv = accountsToCsv(ACCOUNT_ARCHETYPES);
    const lines = csv.trim().split('\n');
    expect(lines).toHaveLength(16); // header + 15 rows
    expect(csv).toContain('ZERO Cold Email');
  });
});

describe('Give-First ROI & Compliance Diagnostic Math', () => {
  it('computes positive TCO savings and go-live time savings across all 6 LMS options', () => {
    const lmsIds = Object.keys(LMS_BENCHMARKS) as LmsId[];
    for (const lmsId of lmsIds) {
      const result = computeRoiDiagnostic({
        headcount: 4000,
        lmsId,
        industryId: 'bfsi',
        region: 'USA',
      });
      expect(result.threeYearTcoSavings).toBeGreaterThan(0);
      expect(result.timeSavedWeeks).toBeGreaterThan(0);
      expect(result.complianceRiskScore).toBeGreaterThanOrEqual(50);
      expect(result.complianceRiskScore).toBeLessThanOrEqual(98);
      expect(result.estimatedAcvMin).toBeGreaterThanOrEqual(80000);
      expect(result.estimatedAcvMax).toBeLessThanOrEqual(240000);
      expect(result.webhookPayload.llm_governance).toBe('anthropic_commercial_zdr_stateless_only');
      expect(result.webhookPayload.pii_exposed).toBe(false);
    }
  });

  it('enforces HITL flag when operating region has cold email blocked', () => {
    const gcc = computeRoiDiagnostic({ headcount: 5000, lmsId: 'saba', industryId: 'global_ent', region: 'GCC' });
    const eu = computeRoiDiagnostic({ headcount: 5000, lmsId: 'saba', industryId: 'global_ent', region: 'EU' });
    expect(gcc.regionRule.coldEmailAllowed).toBe(false);
    expect(eu.regionRule.coldEmailAllowed).toBe(false);
    expect(gcc.webhookPayload.hitl_approval_required).toBe(true);
    expect(eu.webhookPayload.hitl_approval_required).toBe(true);
  });
});
