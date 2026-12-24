import { Calculator, GitBranch, ShieldCheck, Sliders, Terminal } from 'lucide-react';
import { CANDIDATE_INFO } from '../data/benchmarks';

export type TabId = 'roi' | 'signals' | 'funnel' | 'pipeline';

interface HeaderProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; shortLabel: string; icon: typeof Calculator }[] = [
  { id: 'roi', label: '1. ROI & Compliance Diagnostic', shortLabel: 'ROI Diagnostic', icon: Calculator },
  { id: 'signals', label: '2. 15-Account Signal Router', shortLabel: 'Signal Router', icon: GitBranch },
  { id: 'funnel', label: '3. Funnel & Stack Budget', shortLabel: 'Funnel & Budget', icon: Sliders },
  { id: 'pipeline', label: '4. Agentic Pipeline & HITL', shortLabel: 'Pipeline & HITL', icon: Terminal },
];

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand & Subtle Trust Metadata */}
        <div className="flex flex-col gap-3 py-3.5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3 sm:items-center">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-teal-border bg-teal-tint text-teal">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-navy sm:text-lg">
                  MRCC Group — GTM Signal &amp; Compliance Command Center
                </h1>
                <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                  TENNEO v9.0 + OZEMIO
                </span>
              </div>
              <p className="text-xs text-slate-500">
                30-yr enterprise · 700+ global clients · ISO 27001 / 27701 · SOC 2 Type II · CMMI L3
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
              ZDR Stateless · Zero PII
            </span>
            <span className="hidden text-slate-300 sm:inline">|</span>
            <a
              href={CANDIDATE_INFO.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-600 underline-offset-2 hover:text-teal hover:underline"
            >
              Built by {CANDIDATE_INFO.name}
            </a>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          aria-label="Command Center Modules"
          className="-mb-px flex gap-1 overflow-x-auto pb-px"
          role="tablist"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`group flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-teal text-teal-dark'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-navy'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-teal' : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
