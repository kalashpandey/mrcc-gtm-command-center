import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Copy,
  ShieldAlert,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';
import {
  DiagnosticRegionId,
  INDUSTRY_BENCHMARKS,
  IndustryId,
  LMS_BENCHMARKS,
  LmsId,
} from '../data/benchmarks';
import { computeRoiDiagnostic, formatCurrency } from '../utils/calculations';

const REGION_OPTIONS: { id: DiagnosticRegionId; label: string }[] = [
  { id: 'USA', label: 'USA (CAN-SPAM)' },
  { id: 'UK', label: 'UK (PECR Corporate + UK GDPR)' },
  { id: 'EU', label: 'EU — Germany UWG §7 / France CNIL' },
  { id: 'GCC', label: 'GCC (UAE & KSA — PDPL)' },
  { id: 'INDIA', label: 'India (DPDP Act May 2027 Prep)' },
];

export function RoiDiagnosticTab() {
  const [headcount, setHeadcount] = useState<number>(4000);
  const [lmsId, setLmsId] = useState<LmsId>('saba');
  const [industryId, setIndustryId] = useState<IndustryId>('bfsi');
  const [region, setRegion] = useState<DiagnosticRegionId>('USA');
  const [copied, setCopied] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const result = useMemo(
    () => computeRoiDiagnostic({ headcount, lmsId, industryId, region }),
    [headcount, lmsId, industryId, region]
  );

  const maxWeeks = 26;
  const legacyWidthPct = Math.min(100, Math.round((result.legacyGoLiveMaxWks / maxWeeks) * 100));
  const teneoWidthPct = Math.min(100, Math.round((result.teneoGoLiveMaxWks / maxWeeks) * 100));

  const executiveSummaryText = [
    `MRCC Group — Give-First ROI & Compliance Diagnostic`,
    `Workforce & Dealer Headcount: ${headcount.toLocaleString()}`,
    `Current LMS: ${LMS_BENCHMARKS[lmsId].label}`,
    `Industry: ${INDUSTRY_BENCHMARKS[industryId].label}`,
    `Region: ${REGION_OPTIONS.find((r) => r.id === region)?.label ?? region}`,
    `---`,
    `Est. 3-Year TCO Savings: ${formatCurrency(result.threeYearTcoSavings)}`,
    `Compliance Risk Exposure: ${result.complianceRiskBand} ${result.complianceRiskScore}/100 (${result.frameworks})`,
    `Time Saved to Go-Live: ${result.timeSavedWeeks} weeks (TENNEO v9.0 4–8 wks vs ${result.legacyGoLiveMinWks}–${result.legacyGoLiveMaxWks} wks legacy)`,
    `Estimated Blended Annual ACV: ${formatCurrency(result.estimatedAcvMin)}–${formatCurrency(result.estimatedAcvMax)}/yr`,
    `Regional Legal Route: ${result.regionRule.channelSummary}`,
    `Published Proof: ${result.proofPoints.map((p) => `${p.client} (${p.metric})`).join(', ')}`,
    `Governance: anthropic_commercial_zdr_stateless_only | PII Exposed: false`,
  ].join('\n');

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(executiveSummaryText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = executiveSummaryText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  const riskBadgeStyle =
    result.complianceRiskScore >= 85
      ? 'border-crimson-border bg-crimson-tint text-crimson'
      : result.complianceRiskScore >= 72
        ? 'border-amber-border bg-amber-tint text-amber'
        : 'border-teal-border bg-teal-tint text-teal-dark';

  return (
    <div className="space-y-6">
      {/* Concise Header Strip */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-navy">
            Give-First ROI &amp; Compliance Diagnostic
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Replaces generic &ldquo;Book a Demo&rdquo; CTAs (targeting <span className="font-mono font-semibold text-navy">8.3%</span> conversion vs <span className="font-mono text-slate-500">3.8%</span> gated PDFs).
          </p>
        </div>
        <div className="inline-flex shrink-0 items-center gap-1.5 rounded border border-teal-border bg-teal-tint px-2.5 py-1 text-xs font-medium text-teal-dark">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Zero Form Gate · Client-Side Live Math
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Panel: 4 Interactive Inputs */}
        <section
          aria-label="Diagnostic Inputs"
          className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-5"
        >
          <h3 className="text-sm font-semibold text-navy">Prospect Profile Inputs</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Adjust parameters to recalculate 3-year TCO, audit exposure, and legal routing in real time.
          </p>

          <div className="mt-5 space-y-5">
            {/* Input 1: Headcount Slider */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="headcount-slider" className="text-xs font-semibold text-slate-700">
                  1. Workforce &amp; Dealer Headcount
                </label>
                <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-semibold text-navy">
                  {headcount.toLocaleString()} seats
                </span>
              </div>
              <input
                id="headcount-slider"
                type="range"
                min={1000}
                max={15000}
                step={500}
                value={headcount}
                onChange={(e) => setHeadcount(Number(e.target.value))}
                className="mt-3 w-full"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400">
                <span>1,000</span>
                <span>4,000</span>
                <span>10,000</span>
                <span>15,000</span>
              </div>
            </div>

            {/* Input 2: Current LMS */}
            <div>
              <label htmlFor="lms-select" className="block text-xs font-semibold text-slate-700">
                2. Current LMS / Learning Environment
              </label>
              <select
                id="lms-select"
                value={lmsId}
                onChange={(e) => setLmsId(e.target.value as LmsId)}
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-navy transition-colors hover:border-slate-400"
              >
                {(Object.keys(LMS_BENCHMARKS) as LmsId[]).map((id) => (
                  <option key={id} value={id}>
                    {LMS_BENCHMARKS[id].label}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-slate-500">{result.migrationUrgencyNote}</p>
            </div>

            {/* Input 3: Priority Industry */}
            <div>
              <label htmlFor="industry-select" className="block text-xs font-semibold text-slate-700">
                3. Priority Industry &amp; Audit Regime
              </label>
              <select
                id="industry-select"
                value={industryId}
                onChange={(e) => setIndustryId(e.target.value as IndustryId)}
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-navy transition-colors hover:border-slate-400"
              >
                {(Object.keys(INDUSTRY_BENCHMARKS) as IndustryId[]).map((id) => (
                  <option key={id} value={id}>
                    {INDUSTRY_BENCHMARKS[id].label}
                  </option>
                ))}
              </select>
            </div>

            {/* Input 4: Operating Region */}
            <div>
              <label htmlFor="region-select" className="block text-xs font-semibold text-slate-700">
                4. Primary Operating Region
              </label>
              <select
                id="region-select"
                value={region}
                onChange={(e) => setRegion(e.target.value as DiagnosticRegionId)}
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-navy transition-colors hover:border-slate-400"
              >
                {REGION_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <div
                className={`mt-2 flex items-start gap-2 rounded-md border px-2.5 py-2 text-xs ${
                  result.regionRule.coldEmailAllowed
                    ? 'border-slate-200 bg-slate-50 text-slate-600'
                    : 'border-crimson-border bg-crimson-tint text-crimson'
                }`}
              >
                {result.regionRule.coldEmailAllowed ? (
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                ) : (
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson" aria-hidden="true" />
                )}
                <div>
                  <span className="font-semibold">{result.regionRule.law}:</span>{' '}
                  {result.regionRule.channelSummary}
                  {region === 'EU' && (
                    <span className="mt-0.5 block text-[11px] text-slate-700">
                      Note: France (CNIL) permits role-relevant email with Art. 14 link; Germany/DACH (UWG §7) enforces zero cold email.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Panel: Live Outputs */}
        <section aria-label="Diagnostic Outputs" className="space-y-4 lg:col-span-7">
          {/* 3 Crisp KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Est. 3-Year TCO Savings</span>
                <TrendingDown className="h-4 w-4 text-teal" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-navy">
                {formatCurrency(result.threeYearTcoSavings)}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                {formatCurrency(result.mrccThreeYearCost)} vs {formatCurrency(result.legacyThreeYearCost)}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Compliance Risk Score</span>
                <AlertTriangle className="h-4 w-4 text-amber" aria-hidden="true" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="font-mono text-2xl font-bold tracking-tight text-navy">
                  {result.complianceRiskScore}
                  <span className="text-sm font-normal text-slate-400">/100</span>
                </p>
                <span className={`rounded border px-1.5 py-0.5 text-[11px] font-semibold ${riskBadgeStyle}`}>
                  {result.complianceRiskBand}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">{result.frameworks}</p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Time Saved to Go-Live</span>
                <Clock className="h-4 w-4 text-teal" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-navy">
                {result.timeSavedWeeks} <span className="text-sm font-medium text-slate-500">weeks</span>
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                4–8 wks vs {result.legacyGoLiveMinWks}–{result.legacyGoLiveMaxWks} wks legacy
              </p>
            </div>
          </div>

          {/* Horizontal Go-Live Comparison Bar */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Implementation Timeline Comparison (Weeks to Production)
              </h3>
              <span className="font-mono text-[11px] text-slate-400">Scale: 0–{maxWeeks} wks</span>
            </div>

            <div className="mt-3 space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-semibold text-teal-dark">TENNEO v9.0 + OZEMIO</span>
                  <span className="font-mono font-semibold text-teal-dark">
                    {result.teneoGoLiveMinWks}–{result.teneoGoLiveMaxWks} weeks
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded bg-slate-100">
                  <div
                    className="h-full rounded bg-teal transition-all duration-300"
                    style={{ width: `${teneoWidthPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-slate-600">{LMS_BENCHMARKS[lmsId].shortLabel}</span>
                  <span className="font-mono text-slate-600">
                    {result.legacyGoLiveMinWks}–{result.legacyGoLiveMaxWks} weeks
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded bg-slate-100">
                  <div
                    className="h-full rounded bg-slate-400 transition-all duration-300"
                    style={{ width: `${legacyWidthPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Recommended MRCC Wedge Box */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-navy">Recommended MRCC Strategic Wedge</h3>
                <p className="text-xs text-slate-500">
                  TENNEO LMS/LPP v9.0 (~80% SaaS GM) + OZEMIO (14 Brandon Hall 2026 Awards)
                </p>
              </div>
              <div className="text-right">
                <span className="block text-[11px] uppercase tracking-wider text-slate-400">Est. Blended ACV</span>
                <span className="font-mono text-sm font-bold text-navy">
                  {formatCurrency(result.estimatedAcvMin)}–{formatCurrency(result.estimatedAcvMax)}/yr
                </span>
              </div>
            </div>

            <p className="mt-3 text-sm text-slate-700">{result.wedgeHighlight}</p>

            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              {result.proofPoints.map((p) => (
                <li key={p.client} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-navy">{p.client}:</strong>{' '}
                    <span className="font-mono font-semibold text-teal-dark">{p.metric}</span> — {p.context}.
                  </span>
                </li>
              ))}
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-navy">Regional Channel Rule ({result.regionRule.law}):</strong>{' '}
                  {result.regionRule.channelSummary}.
                </span>
              </li>
            </ul>
          </div>

          {/* Action Row */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-teal px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Copied Executive Summary
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Executive Diagnostic Summary
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-navy"
            >
              <Code2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
              Under the Hood: ZDR Webhook Payload
              {drawerOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Collapsible ZDR Payload Drawer */}
          {drawerOpen && (
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-navy text-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 px-4 py-2 text-[11px]">
                <span className="font-mono text-slate-300">
                  POST /webhook/mrcc-diagnostic → n8n EU/VPC → HubSpot / Salesforce
                </span>
                <span className="rounded border border-teal/50 bg-teal/20 px-1.5 py-0.5 font-mono text-teal-border">
                  llm_governance: ZDR stateless
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                {JSON.stringify(result.webhookPayload, null, 2)}
              </pre>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
