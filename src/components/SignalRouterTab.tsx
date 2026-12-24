import { Fragment, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { ACCOUNT_ARCHETYPES, AccountStatus } from '../data/accounts';
import { REGION_LEGAL_RULES, RegionId } from '../data/benchmarks';
import {
  accountsToCsv,
  calculatePqsScore,
  getAccountStatus,
  isColdEmailBlocked,
} from '../utils/calculations';

type RegionFilter = 'ALL' | Extract<RegionId, 'USA' | 'UK' | 'GCC' | 'EU_FR' | 'EU_DE'>;
type StatusFilter = 'ALL' | AccountStatus;

export function SignalRouterTab() {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('MRCC-US-01');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const enriched = useMemo(
    () =>
      ACCOUNT_ARCHETYPES.map((acc) => {
        const score = calculatePqsScore(acc.signals);
        const status = getAccountStatus(score);
        const blocked = isColdEmailBlocked(acc.regionId);
        const rule = REGION_LEGAL_RULES[acc.regionId];
        return { acc, score, status, blocked, rule };
      }),
    []
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enriched.filter(({ acc, status, rule }) => {
      if (regionFilter !== 'ALL' && acc.regionId !== regionFilter) return false;
      if (statusFilter !== 'ALL' && status !== statusFilter) return false;
      if (q) {
        const haystack = [
          acc.id,
          acc.archetypeName,
          acc.vertical,
          acc.regionLabel,
          acc.legacyLms,
          acc.evidenceSummary,
          rule.law,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [enriched, regionFilter, statusFilter, searchQuery]);

  const counts = useMemo(
    () => ({
      shown: filtered.length,
      readyForPilot: filtered.filter((item) => item.score >= 65).length,
      tier1Hot: filtered.filter((item) => item.score >= 80).length,
      complianceBlocks: filtered.filter((item) => item.blocked).length,
    }),
    [filtered]
  );

  function handleExportCsv() {
    const csv = accountsToCsv(filtered.map((item) => item.acc));
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `mrcc-pqs-signal-router-${regionFilter.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async function handleCopyDraft(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-navy">
            15-Account PQS Signal &amp; Compliance Router
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            &ldquo;The List IS the Message&rdquo; — Pain-Qualified Segments, 4-persona buying committees, and deterministic 2026 legal routing.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center rounded border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-500">
          Illustrative public-signal archetypes · Zero personal emails
        </span>
      </div>

      {/* 4 Live Summary Counters */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <span className="text-xs font-medium text-slate-500">Accounts Shown</span>
          <p className="mt-1 font-mono text-2xl font-bold text-navy">{counts.shown}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <span className="text-xs font-medium text-slate-500">Ready for Pilot (Score ≥ 65)</span>
          <p className="mt-1 font-mono text-2xl font-bold text-teal-dark">{counts.readyForPilot}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <span className="text-xs font-medium text-slate-500">Tier-1 Hot HITL (Score ≥ 80)</span>
          <p className="mt-1 font-mono text-2xl font-bold text-amber">{counts.tier1Hot}</p>
        </div>
        <div className="rounded-lg border border-crimson-border bg-crimson-tint px-4 py-3">
          <span className="text-xs font-medium text-crimson">Zero-Cold-Email Blocks (GCC/DE)</span>
          <p className="mt-1 font-mono text-2xl font-bold text-crimson">{counts.complianceBlocks}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3.5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search archetype, LMS, law…"
              aria-label="Search accounts"
              className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-sm text-navy placeholder:text-slate-400"
            />
          </div>

          <select
            aria-label="Filter by region"
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value as RegionFilter)}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-navy"
          >
            <option value="ALL">All Regions (15)</option>
            <option value="USA">USA (5)</option>
            <option value="UK">UK (3)</option>
            <option value="GCC">GCC — UAE &amp; KSA (4)</option>
            <option value="EU_FR">EU — France (1)</option>
            <option value="EU_DE">EU — Germany (2)</option>
          </select>

          <select
            aria-label="Filter by priority status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-navy"
          >
            <option value="ALL">All Statuses</option>
            <option value="tier1_hot">Tier-1 Hot (≥ 80)</option>
            <option value="ready_pilot">Ready Pilot (65–79)</option>
            <option value="nurture">Nurture (&lt; 65)</option>
          </select>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filtered.length === 0}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-teal hover:text-teal-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Export Filtered CSV
        </button>
      </div>

      {/* Scannable Table */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="w-8 px-3 py-2.5" aria-label="Expand" />
                <th className="px-3 py-2.5">ID</th>
                <th className="px-3 py-2.5">Account Archetype</th>
                <th className="px-3 py-2.5">Vertical</th>
                <th className="px-3 py-2.5">Region</th>
                <th className="px-3 py-2.5">Size</th>
                <th className="px-3 py-2.5">Legacy LMS</th>
                <th className="px-3 py-2.5">Heat Score</th>
                <th className="px-3 py-2.5">Priority Status</th>
                <th className="px-3 py-2.5">Auto-Routed Legal Channel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-center text-sm text-slate-500">
                    No account archetypes match the current filters.
                  </td>
                </tr>
              )}
              {filtered.map(({ acc, score, status, blocked, rule }) => {
                const isExpanded = expandedId === acc.id;
                const scoreClass =
                  score >= 80
                    ? 'border-amber-border bg-amber-tint text-amber'
                    : score >= 65
                      ? 'border-teal-border bg-teal-tint text-teal-dark'
                      : 'border-slate-200 bg-slate-100 text-slate-600';

                const statusLabel =
                  status === 'tier1_hot'
                    ? 'Tier-1 Hot · HITL'
                    : status === 'ready_pilot'
                      ? 'Ready Pilot'
                      : 'Nurture (<65)';

                const statusClass =
                  status === 'tier1_hot'
                    ? 'text-amber font-semibold'
                    : status === 'ready_pilot'
                      ? 'text-teal-dark font-medium'
                      : 'text-slate-500';

                return (
                  <Fragment key={acc.id}>
                    <tr
                      onClick={() => setExpandedId(isExpanded ? null : acc.id)}
                      className={`cursor-pointer transition-colors hover:bg-slate-50 ${
                        isExpanded ? 'bg-slate-50/80' : ''
                      }`}
                    >
                      <td className="px-3 py-3 text-slate-400">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={`Toggle details for ${acc.archetypeName}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedId(isExpanded ? null : acc.id);
                          }}
                          className="rounded p-0.5 hover:text-navy"
                        >
                          {isExpanded ? (
                            <ChevronDown className="h-4 w-4 text-teal" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 font-mono font-medium text-slate-500">
                        {acc.id}
                      </td>
                      <td className="min-w-[200px] px-3 py-3 font-semibold text-navy">
                        {acc.archetypeName}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-slate-600">{acc.vertical}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-slate-600">{acc.regionLabel}</td>
                      <td className="whitespace-nowrap px-3 py-3 font-mono text-slate-600">
                        {acc.sizeLabel}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-slate-600">{acc.legacyLms}</td>
                      <td className="whitespace-nowrap px-3 py-3">
                        <span
                          className={`inline-flex rounded border px-2 py-0.5 font-mono text-[11px] font-bold ${scoreClass}`}
                        >
                          {score}
                        </span>
                      </td>
                      <td className={`whitespace-nowrap px-3 py-3 ${statusClass}`}>{statusLabel}</td>
                      <td className="min-w-[220px] px-3 py-3">
                        {blocked ? (
                          <span className="inline-flex items-center gap-1 rounded border border-crimson-border bg-crimson-tint px-2 py-0.5 text-[11px] font-semibold text-crimson">
                            <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ZERO Cold Email → LinkedIn + {acc.regionId === 'GCC' ? 'Partner' : 'Diagnostic'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-700">
                            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                            {rule.channelSummary}
                          </span>
                        )}
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr className="bg-slate-50/70">
                        <td colSpan={10} className="px-4 py-4 sm:px-6">
                          <div className="grid gap-4 lg:grid-cols-12">
                            {/* Signal Breakdown */}
                            <div className="rounded-md border border-slate-200 bg-white p-3.5 lg:col-span-4">
                              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Composite PQS Signal Breakdown ({score}/100)
                              </h4>
                              <p className="mt-1.5 text-xs text-slate-600">{acc.evidenceSummary}</p>
                              <dl className="mt-3 space-y-1.5 font-mono text-xs">
                                <div className="flex justify-between">
                                  <dt className="text-slate-500">Legacy Sunset / Renewal</dt>
                                  <dd className={acc.signals.legacySunset > 0 ? 'font-semibold text-navy' : 'text-slate-300'}>
                                    +{acc.signals.legacySunset}
                                  </dd>
                                </div>
                                <div className="flex justify-between">
                                  <dt className="text-slate-500">Exec / Regulatory Shock</dt>
                                  <dd className={acc.signals.execRegShock > 0 ? 'font-semibold text-navy' : 'text-slate-300'}>
                                    +{acc.signals.execRegShock}
                                  </dd>
                                </div>
                                <div className="flex justify-between">
                                  <dt className="text-slate-500">Hiring / M&amp;A Expansion</dt>
                                  <dd className={acc.signals.hiringMA > 0 ? 'font-semibold text-navy' : 'text-slate-300'}>
                                    +{acc.signals.hiringMA}
                                  </dd>
                                </div>
                                <div className="flex justify-between">
                                  <dt className="text-slate-500">Dark Funnel / Intent</dt>
                                  <dd className={acc.signals.darkFunnel > 0 ? 'font-semibold text-navy' : 'text-slate-300'}>
                                    +{acc.signals.darkFunnel}
                                  </dd>
                                </div>
                              </dl>
                              <div className="mt-3 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                                <strong className="text-slate-700">{rule.law}:</strong> {rule.detailNote}
                              </div>
                            </div>

                            {/* 4-Persona Buying Committee */}
                            <div className="rounded-md border border-slate-200 bg-white p-3.5 lg:col-span-4">
                              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                4-Persona Buying Committee
                              </h4>
                              <ul className="mt-2.5 divide-y divide-slate-100 text-xs">
                                {acc.buyingCommittee.map((p) => (
                                  <li key={p.role} className="py-2 first:pt-0 last:pb-0">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="font-semibold text-navy">{p.title}</span>
                                      <span className="shrink-0 font-mono text-[10px] uppercase text-slate-400">
                                        {p.role}
                                      </span>
                                    </div>
                                    <p className="mt-0.5 text-[11px] text-slate-600">{p.angle}</p>
                                    <p className="mt-0.5 font-mono text-[10px] text-teal-dark">{p.channel}</p>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* 50/50 Human + PVP Draft */}
                            <div className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-3.5 lg:col-span-4">
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                    50/50 Human + PVP Draft
                                  </h4>
                                  <span className="font-mono text-[10px] text-slate-400">ZDR Ready</span>
                                </div>
                                <p className="mt-2 text-xs font-semibold text-navy">
                                  Subject / Mode: {acc.pvpDraftSubject}
                                </p>
                                <p className="mt-1.5 rounded border border-slate-100 bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-700">
                                  {acc.pvpDraftBody}
                                </p>
                                <p className="mt-2 text-[11px] text-slate-500">
                                  <strong className="text-slate-700">Proof:</strong> {acc.proofReference}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyDraft(
                                    acc.id,
                                    `[${acc.id}] ${acc.archetypeName}\n${acc.pvpDraftSubject}\n\n${acc.pvpDraftBody}`
                                  )
                                }
                                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-teal-border bg-teal-tint px-3 py-1.5 text-xs font-semibold text-teal-dark transition-colors hover:bg-teal hover:text-white"
                              >
                                {copiedId === acc.id ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    Copied Draft
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                    Copy Draft
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
