import { useMemo, useState } from 'react';
import { Ban, Gauge, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  COUNTER_METRICS,
  KILLED_VANITY_METRICS,
  STACK_LAYERS,
} from '../data/benchmarks';
import {
  BASELINE_FUNNEL_ASSUMPTIONS,
  computeFunnelMetrics,
  formatCompactCurrency,
  formatCurrency,
  FunnelAssumptions,
} from '../utils/calculations';

type BudgetMode = 'phase1' | 'phase2' | 'total';

interface SliderConfig {
  key: keyof FunnelAssumptions;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
}

const SLIDERS: SliderConfig[] = [
  { key: 'targetAccounts', label: 'Target High-Intent Accounts', min: 150, max: 1000, step: 25, format: (v) => v.toLocaleString() },
  { key: 'contactsPerAccount', label: 'Multi-Threaded Contacts / Account', min: 1, max: 5, step: 0.01, format: (v) => v.toFixed(2) },
  { key: 'replyRatePct', label: 'Blended Multi-Channel Reply Rate', min: 2, max: 20, step: 0.5, format: (v) => `${v.toFixed(1)}%` },
  { key: 'positiveSharePct', label: 'Positive Reply Share', min: 15, max: 60, step: 1, format: (v) => `${v.toFixed(1)}%` },
  { key: 'positiveToBookedPct', label: 'Positive → Meeting Booked', min: 20, max: 70, step: 1, format: (v) => `${v.toFixed(1)}%` },
  { key: 'showRatePct', label: 'Meeting Show Rate', min: 50, max: 95, step: 1, format: (v) => `${v.toFixed(1)}%` },
  { key: 'salToSqlPct', label: 'SAL → AE-Accepted SQL', min: 30, max: 85, step: 1, format: (v) => `${v.toFixed(1)}%` },
  { key: 'blendedAcv', label: 'Blended Combined ACV (TENNEO + OZEMIO)', min: 60000, max: 200000, step: 5000, format: (v) => formatCurrency(v) },
];

export function FunnelBudgetTab() {
  const [assumptions, setAssumptions] = useState<FunnelAssumptions>(BASELINE_FUNNEL_ASSUMPTIONS);
  const [budgetMode, setBudgetMode] = useState<BudgetMode>('total');

  const metrics = useMemo(() => computeFunnelMetrics(assumptions), [assumptions]);

  const stages = [
    { label: 'Contacts Touched', value: metrics.contacts, pctOfTop: 100, note: `${assumptions.targetAccounts} accts` },
    { label: 'Replies', value: metrics.replies, pctOfTop: metrics.contacts ? (metrics.replies / metrics.contacts) * 100 : 0, note: `${assumptions.replyRatePct.toFixed(1)}% rate` },
    { label: 'Positive Replies', value: metrics.positiveReplies, pctOfTop: metrics.contacts ? (metrics.positiveReplies / metrics.contacts) * 100 : 0, note: `${assumptions.positiveSharePct.toFixed(0)}% share` },
    { label: 'Meetings Booked', value: metrics.meetingsBooked, pctOfTop: metrics.contacts ? (metrics.meetingsBooked / metrics.contacts) * 100 : 0, note: `${assumptions.positiveToBookedPct.toFixed(0)}% booked` },
    { label: 'Meetings Held', value: metrics.meetingsHeld, pctOfTop: metrics.contacts ? (metrics.meetingsHeld / metrics.contacts) * 100 : 0, note: `${assumptions.showRatePct.toFixed(0)}% show` },
    { label: 'AE-Accepted SQLs', value: metrics.sqls, pctOfTop: metrics.contacts ? (metrics.sqls / metrics.contacts) * 100 : 0, note: formatCompactCurrency(metrics.qualifiedPipeline) },
  ];

  const budgetTotal =
    budgetMode === 'phase1'
      ? metrics.phase1MonthlyStack
      : budgetMode === 'phase2'
        ? metrics.phase2MonthlyStack
        : metrics.totalEightWeekStack;

  const velocityMax = Math.max(metrics.signalDailyVelocity, metrics.genericDailyVelocity, 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-navy">
            8-Week Pilot Funnel &amp; Stack Budget Simulator
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Stress-test pipeline volume, velocity lift, and tool cost per SQL against the conservative Phase 1 + Phase 2 budget.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAssumptions(BASELINE_FUNNEL_ASSUMPTIONS)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-teal hover:text-teal-dark"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset to Conservative Baseline
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: 8 Sliders */}
        <section
          aria-label="Funnel Assumption Sliders"
          className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-5"
        >
          <h3 className="text-sm font-semibold text-navy">Interactive Model Assumptions</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Default values reflect the 8-week conservative MRCC pilot plan.
          </p>

          <div className="mt-4 space-y-4">
            {SLIDERS.map((s) => (
              <div key={s.key}>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={`slider-${s.key}`} className="text-xs font-medium text-slate-700">
                    {s.label}
                  </label>
                  <span className="font-mono text-xs font-semibold text-navy">
                    {s.format(assumptions[s.key])}
                  </span>
                </div>
                <input
                  id={`slider-${s.key}`}
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={assumptions[s.key]}
                  onChange={(e) =>
                    setAssumptions((prev) => ({
                      ...prev,
                      [s.key]: Number(e.target.value),
                    }))
                  }
                  className="mt-1.5 w-full"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Right: Funnel + Velocity + Cost/SQL */}
        <section className="space-y-4 lg:col-span-7">
          {/* Top KPI Row */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <span className="text-xs font-medium text-slate-500">Qualified Pipeline (8 Wks)</span>
              <p className="mt-1.5 font-mono text-2xl font-bold text-navy">
                {formatCompactCurrency(metrics.qualifiedPipeline)}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-teal-dark">
                {metrics.sqls} AE-Accepted SQLs
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <span className="text-xs font-medium text-slate-500">Tool Cost per SQL</span>
              <p className="mt-1.5 font-mono text-2xl font-bold text-navy">
                {metrics.sqls > 0 ? formatCurrency(metrics.toolCostPerSql) : '—'}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">vs $800–$1,500 SDR avg</p>
            </div>

            <div className="rounded-lg border border-teal-border bg-teal-tint p-4">
              <span className="text-xs font-medium text-teal-dark">Velocity Lift Multiplier</span>
              <p className="mt-1.5 font-mono text-2xl font-bold text-teal-dark">
                {metrics.velocityLiftMultiplier.toFixed(1)}x
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-teal-dark">
                {formatCurrency(metrics.signalDailyVelocity)}/day vs {formatCurrency(metrics.genericDailyVelocity)}/day
              </p>
            </div>
          </div>

          {/* Visual 6-Stage Funnel */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                6-Stage Enterprise Pilot Funnel
              </h3>
              <span className="font-mono text-[11px] text-slate-400">
                Stack Basis: {formatCurrency(metrics.totalEightWeekStack)} (8 wks)
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {stages.map((stage, idx) => {
                // Visual bar scale preserves readability down to SQLs
                const widthPct = idx === 0 ? 100 : Math.max(4, Math.sqrt(stage.pctOfTop / 100) * 100);
                const isFinal = idx === stages.length - 1;
                return (
                  <div key={stage.label} className="grid grid-cols-12 items-center gap-2 text-xs">
                    <div className="col-span-4 truncate font-medium text-slate-700 sm:col-span-3">
                      {stage.label}
                    </div>
                    <div className="col-span-5 sm:col-span-6">
                      <div className="h-5 w-full overflow-hidden rounded bg-slate-100">
                        <div
                          className={`flex h-full items-center rounded px-2 font-mono text-[10px] font-semibold text-white transition-all duration-200 ${
                            isFinal ? 'bg-teal' : 'bg-navy'
                          }`}
                          style={{ width: `${widthPct}%` }}
                        >
                          {widthPct >= 18 ? stage.value.toLocaleString() : ''}
                        </div>
                      </div>
                    </div>
                    <div className="col-span-3 flex items-center justify-end gap-1.5 text-right font-mono">
                      <span className={`font-bold ${isFinal ? 'text-teal-dark' : 'text-navy'}`}>
                        {stage.value.toLocaleString()}
                      </span>
                      <span className="hidden text-[10px] text-slate-400 sm:inline">({stage.note})</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pipeline Velocity Comparison Card */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-teal" aria-hidden="true" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Daily Pipeline Velocity Comparison
                </h3>
              </div>
              <span className="rounded border border-teal-border bg-teal-tint px-2 py-0.5 font-mono text-[11px] font-bold text-teal-dark">
                {metrics.velocityLiftMultiplier.toFixed(1)}x Lift
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Formula: (SQLs × ACV × Win Rate) ÷ Sales Cycle Days — Signal (20% WR / 125d) vs Generic Single-Threaded (18% WR / 180d, ~3.9 SQLs per 450 accts).
            </p>

            <div className="mt-3 space-y-2.5">
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-semibold text-teal-dark">MRCC Signal-Based Engine</span>
                  <span className="font-mono font-bold text-teal-dark">
                    {formatCurrency(metrics.signalDailyVelocity)}/day
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded bg-slate-100">
                  <div
                    className="h-full rounded bg-teal transition-all duration-300"
                    style={{ width: `${Math.round((metrics.signalDailyVelocity / velocityMax) * 100)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-slate-600">Generic Single-Threaded Outbound</span>
                  <span className="font-mono text-slate-600">
                    {formatCurrency(metrics.genericDailyVelocity)}/day
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded bg-slate-100">
                  <div
                    className="h-full rounded bg-slate-400 transition-all duration-300"
                    style={{ width: `${Math.round((metrics.genericDailyVelocity / velocityMax) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 6-Layer Modular Tech Stack Budget Toggle */}
      <section className="rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-navy">6-Layer Modular Tech Stack Budget</h3>
            <p className="text-xs text-slate-500">
              Lean zero-bloat stack — existing MRCC CRM &amp; Slack reused at $0 incremental license cost.
            </p>
          </div>
          <div className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium">
            {(
              [
                { id: 'phase1', label: `Phase 1 Pilot (${formatCurrency(metrics.phase1MonthlyStack)}/mo)` },
                { id: 'phase2', label: `Phase 2 Scale (${formatCurrency(metrics.phase2MonthlyStack)}/mo)` },
                { id: 'total', label: `8-Wk Total (${formatCurrency(metrics.totalEightWeekStack)})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBudgetMode(opt.id)}
                className={`rounded px-2.5 py-1.5 transition-colors ${
                  budgetMode === opt.id
                    ? 'bg-white text-navy shadow-sm ring-1 ring-slate-200'
                    : 'text-slate-600 hover:text-navy'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Layer</th>
                <th className="px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5">Selected Tooling</th>
                <th className="px-4 py-2.5">Operational Guardrail</th>
                <th className="px-4 py-2.5 text-right">
                  {budgetMode === 'phase1' ? 'Phase 1 / mo' : budgetMode === 'phase2' ? 'Phase 2 / mo' : '8-Week Total'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {STACK_LAYERS.map((item) => {
                const amount =
                  budgetMode === 'phase1'
                    ? item.phase1Monthly
                    : budgetMode === 'phase2'
                      ? item.phase2Monthly
                      : item.phase1Monthly + item.phase2Monthly;
                return (
                  <tr key={item.layer} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 font-mono font-semibold text-teal-dark">{item.layer}</td>
                    <td className="px-4 py-2.5 font-semibold text-navy">{item.name}</td>
                    <td className="px-4 py-2.5 text-slate-700">{item.tools}</td>
                    <td className="px-4 py-2.5 text-slate-500">{item.note}</td>
                    <td className="px-4 py-2.5 text-right font-mono font-semibold text-navy">
                      {formatCurrency(amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-slate-50 font-semibold">
              <tr>
                <td colSpan={4} className="px-4 py-2.5 text-right text-slate-600">
                  Total Stack Spend ({budgetMode === 'phase1' ? 'Month 1 Pilot' : budgetMode === 'phase2' ? 'Month 2 Scale' : 'Full 8-Week Pilot'})
                </td>
                <td className="px-4 py-2.5 text-right font-mono text-sm font-bold text-navy">
                  {formatCurrency(budgetTotal)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      {/* Goodhart-Proof Governance Banner */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-teal-border bg-teal-tint p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-dark">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            4 Active Goodhart-Proof Counter-Metrics
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {COUNTER_METRICS.map((m) => (
              <li key={m.label} className="rounded border border-teal-border/80 bg-white px-3 py-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-navy">{m.label}</span>
                  <span className="font-mono font-bold text-teal-dark">{m.target}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-500">{m.guard}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-crimson-border bg-crimson-tint p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-crimson">
            <Ban className="h-4 w-4" aria-hidden="true" />
            4 Formally Killed Vanity Metrics
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {KILLED_VANITY_METRICS.map((m) => (
              <li key={m.label} className="rounded border border-crimson-border/80 bg-white px-3 py-2 text-xs">
                <span className="font-semibold text-crimson line-through">{m.label}</span>
                <p className="mt-0.5 text-[11px] text-slate-600">{m.reason}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
