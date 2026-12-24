import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Hash,
  PauseCircle,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SkipForward,
  XCircle,
} from 'lucide-react';
import { SIMULATION_SCENARIOS, SimulationScenario } from '../data/simulations';

type HitlDecision = 'pending' | 'approved' | 'rejected';

interface AuditEntry {
  timestamp: string;
  stage: number;
  label: string;
  level: 'info' | 'warn' | 'success' | 'block' | 'reject';
  detail: string;
}

const STAGES = [
  { id: 1, title: 'Signal Ingestion', sub: 'Firecrawl + BuiltWith Webhook' },
  { id: 2, title: 'Composite PQS & Idempotency', sub: 'Score >= 65 Gate' },
  { id: 3, title: 'Clay 4-Persona Waterfall', sub: 'Filter-Before-Enrich' },
  { id: 4, title: 'Claude Commercial ZDR', sub: 'Stateless · PII Masked' },
  { id: 5, title: 'Slack HITL Approval Gate', sub: 'Mandatory Pause (>= 80)' },
  { id: 6, title: 'Compliance Router & CRM Log', sub: 'Audit Verified' },
];

function nowStamp(): string {
  return new Date().toISOString().split('T')[1].slice(0, 8) + ' UTC';
}

function buildStageLog(scenario: SimulationScenario, stage: number): AuditEntry {
  switch (stage) {
    case 1:
      return {
        timestamp: nowStamp(),
        stage,
        label: 'SIGNAL_INGESTED',
        level: 'info',
        detail: `${scenario.accountId} (${scenario.sizeLabel}) captured via webhook. Raw LMS: ${scenario.legacyLms}.`,
      };
    case 2:
      return {
        timestamp: nowStamp(),
        stage,
        label: 'PQS_SCORED_PASS',
        level: 'info',
        detail: `Score ${scenario.pqsScore}/100 (>= 65 pass, >= 80 Tier-1 HITL flagged). Idempotency key ${scenario.idempotencyKey} unique.`,
      };
    case 3:
      return {
        timestamp: nowStamp(),
        stage,
        label: scenario.coldEmailAllowed ? 'CLAY_WATERFALL_COMPLETE' : 'CLAY_EMAIL_SKIPPED_LEGAL',
        level: scenario.coldEmailAllowed ? 'info' : 'block',
        detail: scenario.coldEmailAllowed
          ? '4 buying-committee personas mapped; corporate emails & LinkedIn URLs verified.'
          : `4 personas mapped for LinkedIn/SI partner route. Cold email scraping SKIPPED (${scenario.complianceRule}).`,
      };
    case 4:
      return {
        timestamp: nowStamp(),
        stage,
        label: 'CLAUDE_ZDR_DRAFT_CREATED',
        level: 'info',
        detail: 'anthropic_commercial_zdr_stateless_only | pii_exposed: false | 50/50 Human+PVP draft ready.',
      };
    case 5:
    default:
      return {
        timestamp: nowStamp(),
        stage: 5,
        label: 'HITL_PAUSED_SLACK',
        level: 'warn',
        detail: `Execution halted in ${scenario.slackChannel}. Awaiting human operator approval before dispatch.`,
      };
  }
}

export function PipelineSimulatorTab() {
  const [scenarioId, setScenarioId] = useState<string>(SIMULATION_SCENARIOS[0].id);
  const [currentStage, setCurrentStage] = useState<number>(0);
  const [isAutoRunning, setIsAutoRunning] = useState<boolean>(false);
  const [hitlDecision, setHitlDecision] = useState<HitlDecision>('pending');
  const [rejectReason, setRejectReason] = useState<string>('Needs tighter vertical proof metric before exec send.');
  const [auditLog, setAuditLog] = useState<AuditEntry[]>([]);

  const timerRef = useRef<number | null>(null);
  const scenario = SIMULATION_SCENARIOS.find((s) => s.id === scenarioId) ?? SIMULATION_SCENARIOS[0];

  function clearTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function resetSimulation(nextScenarioId?: string) {
    clearTimer();
    setIsAutoRunning(false);
    if (nextScenarioId) setScenarioId(nextScenarioId);
    setCurrentStage(0);
    setHitlDecision('pending');
    setAuditLog([]);
  }

  useEffect(() => {
    return () => clearTimer();
  }, []);

  useEffect(() => {
    if (!isAutoRunning) return;
    if (currentStage >= 5) {
      setIsAutoRunning(false);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      const next = currentStage + 1;
      setCurrentStage(next);
      setAuditLog((prev) => [...prev, buildStageLog(scenario, next)]);
    }, 520);
    return () => clearTimer();
  }, [isAutoRunning, currentStage, scenario]);

  function handleRunSimulation() {
    clearTimer();
    setHitlDecision('pending');
    setCurrentStage(1);
    setAuditLog([buildStageLog(scenario, 1)]);
    setIsAutoRunning(true);
  }

  function handleStepManually() {
    clearTimer();
    setIsAutoRunning(false);
    if (currentStage >= 5) return;
    const next = currentStage + 1;
    setCurrentStage(next);
    setAuditLog((prev) => [...prev, buildStageLog(scenario, next)]);
  }

  function handleApproveHitl() {
    if (currentStage !== 5 || hitlDecision !== 'pending') return;
    setHitlDecision('approved');
    setCurrentStage(6);
    setAuditLog((prev) => [
      ...prev,
      {
        timestamp: nowStamp(),
        stage: 5,
        label: 'HITL_APPROVED',
        level: 'success',
        detail: `Approved in ${scenario.slackChannel} by human reviewer. Releasing to Regional Compliance Switch.`,
      },
      {
        timestamp: nowStamp(),
        stage: 6,
        label: scenario.coldEmailAllowed ? 'ROUTE_EXECUTED_EMAIL_LI' : 'ROUTE_EXECUTED_ZERO_EMAIL',
        level: scenario.coldEmailAllowed ? 'success' : 'block',
        detail: `${scenario.complianceAction}. Upserted to ${scenario.crmDestination}.`,
      },
    ]);
  }

  function handleRejectHitl() {
    if (currentStage !== 5 || hitlDecision !== 'pending') return;
    setHitlDecision('rejected');
    setCurrentStage(6);
    setAuditLog((prev) => [
      ...prev,
      {
        timestamp: nowStamp(),
        stage: 5,
        label: 'HITL_REJECTED_HALTED',
        level: 'reject',
        detail: `Rejected in ${scenario.slackChannel}. Reason: "${rejectReason}". Zero emails or DMs dispatched.`,
      },
      {
        timestamp: nowStamp(),
        stage: 6,
        label: 'CRM_AUDIT_FLAGGED_REVISION',
        level: 'reject',
        detail: `Logged status=halted_revision_required in ${scenario.crmDestination}. PII leaked: false.`,
      },
    ]);
  }

  const crmUpsertJson = {
    event: hitlDecision === 'rejected' ? 'mrcc.hitl.rejected_halted' : 'mrcc.hitl.approved_dispatched',
    account_id: scenario.accountId,
    idempotency_key: scenario.idempotencyKey,
    pqs_score: scenario.pqsScore,
    llm_governance: 'anthropic_commercial_zdr_stateless_only',
    pii_exposed: false,
    compliance_rule: scenario.complianceRule,
    cold_email_dispatched: hitlDecision === 'approved' ? scenario.coldEmailAllowed : false,
    channels_executed:
      hitlDecision === 'rejected'
        ? []
        : scenario.coldEmailAllowed
          ? ['smartlead_signal_email', 'heyreach_linkedin']
          : ['linkedin_exec_or_diagnostic', scenario.regionId === 'GCC' ? 'si_partner_intro' : 'eu_ai_act_art4_inbound'],
    crm_destination: scenario.crmDestination,
    revision_note: hitlDecision === 'rejected' ? rejectReason : null,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-navy">
            Live Agentic Pipeline &amp; Slack HITL Simulator
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Deterministic execution guardrails, stateless ZDR LLM drafting, mandatory human sign-off, and regional cold-email blocks.
          </p>
        </div>
        <div className="inline-flex shrink-0 items-center gap-1.5 rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600">
          llm_governance: ZDR_STATELESS
        </div>
      </div>

      {/* Scenario Selector */}
      <div className="grid gap-3 md:grid-cols-3">
        {SIMULATION_SCENARIOS.map((item) => {
          const active = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => resetSimulation(item.id)}
              className={`rounded-lg border p-3.5 text-left transition-colors ${
                active
                  ? 'border-teal bg-teal-tint/60 ring-1 ring-teal'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-navy">{item.title}</span>
                {item.coldEmailAllowed ? (
                  <span className="rounded border border-teal-border bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-teal-dark">
                    Email Legal
                  </span>
                ) : (
                  <span className="rounded border border-crimson-border bg-crimson-tint px-1.5 py-0.5 font-mono text-[10px] font-semibold text-crimson">
                    Email BLOCKED
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-600">{item.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleRunSimulation}
          disabled={isAutoRunning}
          className="inline-flex items-center gap-2 rounded-md bg-teal px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-dark disabled:opacity-60"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          Run Pipeline Simulation
        </button>
        <button
          type="button"
          onClick={handleStepManually}
          disabled={isAutoRunning || currentStage >= 5}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-navy transition-colors hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SkipForward className="h-4 w-4 text-slate-500" aria-hidden="true" />
          Step Manually
        </button>
        <button
          type="button"
          onClick={() => resetSimulation()}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-navy"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Pipeline Main Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: 6-Stage Stepper */}
        <section className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Execution State Machine
          </h3>
          <ol className="mt-3 space-y-2.5">
            {STAGES.map((st) => {
              const isDone =
                currentStage > st.id || (currentStage === 6 && st.id === 6);
              const isPausedHere = st.id === 5 && currentStage === 5 && hitlDecision === 'pending';
              const isCurrentActive = currentStage === st.id && !isPausedHere && st.id !== 6;
              const isRejectedEnd = st.id === 6 && hitlDecision === 'rejected';

              return (
                <li
                  key={st.id}
                  className={`flex items-start gap-3 rounded-md border px-3 py-2.5 text-xs transition-colors ${
                    isPausedHere
                      ? 'border-amber-border bg-amber-tint'
                      : isRejectedEnd
                        ? 'border-crimson-border bg-crimson-tint'
                        : isDone
                          ? 'border-teal-border bg-teal-tint/60'
                          : isCurrentActive
                            ? 'border-slate-300 bg-slate-50'
                            : 'border-slate-100 bg-white opacity-70'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isPausedHere ? (
                      <PauseCircle className="h-4 w-4 text-amber" aria-hidden="true" />
                    ) : isRejectedEnd ? (
                      <XCircle className="h-4 w-4 text-crimson" aria-hidden="true" />
                    ) : isDone ? (
                      <CheckCircle2 className="h-4 w-4 text-teal" aria-hidden="true" />
                    ) : (
                      <span className="flex h-4 w-4 items-center justify-center rounded-full border border-slate-300 font-mono text-[10px] font-semibold text-slate-500">
                        {st.id}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-navy">
                      Stage {st.id}: {st.title}
                    </p>
                    <p className="text-[11px] text-slate-500">{st.sub}</p>
                  </div>
                  {isPausedHere && (
                    <span className="shrink-0 rounded border border-amber-border bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber">
                      PAUSED
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Compact Context Details for Active Stage */}
          {currentStage >= 1 && (
            <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                <span>{scenario.accountId}</span>
                <span>PQS {scenario.pqsScore}/100</span>
              </div>
              <p className="mt-1 font-medium text-navy">{scenario.complianceRule}</p>
              {currentStage >= 3 && (
                <ul className="mt-2 space-y-1 text-[11px] text-slate-600">
                  {scenario.clayPersonas.map((p) => (
                    <li key={p.role}>
                      <strong className="text-slate-700">{p.role}:</strong> {p.verification}
                    </li>
                  ))}
                </ul>
              )}
              {currentStage >= 4 && (
                <p className="mt-2 border-t border-slate-200 pt-2 text-[11px] text-slate-600">
                  <strong className="text-navy">ZDR Step:</strong> {scenario.zdrPromptSummary}
                </p>
              )}
            </div>
          )}
        </section>

        {/* Right: Slack HITL Card + Audit Log */}
        <section className="space-y-4 lg:col-span-7">
          {/* Interactive Slack HITL Card */}
          <div
            className={`rounded-lg border bg-white ${
              currentStage === 5 && hitlDecision === 'pending'
                ? 'border-amber ring-1 ring-amber/30'
                : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-navy">
                <Hash className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                {scenario.slackChannel.replace('#', '')} — HITL Approval Card
              </div>
              <span
                className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
                  hitlDecision === 'approved'
                    ? 'border-teal-border bg-teal-tint text-teal-dark'
                    : hitlDecision === 'rejected'
                      ? 'border-crimson-border bg-crimson-tint text-crimson'
                      : currentStage === 5
                        ? 'border-amber-border bg-amber-tint text-amber'
                        : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                {hitlDecision === 'approved'
                  ? 'APPROVED'
                  : hitlDecision === 'rejected'
                    ? 'REJECTED (HALTED)'
                    : currentStage === 5
                      ? 'AWAITING REVIEW'
                      : 'IDLE'}
              </span>
            </div>

            {currentStage < 5 ? (
              <div className="p-6 text-center text-sm text-slate-500">
                Click <strong className="text-navy">Run Pipeline Simulation</strong> or{' '}
                <strong className="text-navy">Step Manually</strong> to reach Stage 5 Slack HITL approval.
              </div>
            ) : (
              <div className="space-y-3 p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-navy">{scenario.accountName}</p>
                    <p className="font-mono text-[11px] text-slate-500">
                      {scenario.accountId} · PQS {scenario.pqsScore}/100 · {scenario.sizeLabel} · {scenario.legacyLms}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-semibold ${
                      scenario.coldEmailAllowed
                        ? 'border-teal-border bg-teal-tint text-teal-dark'
                        : 'border-crimson-border bg-crimson-tint text-crimson'
                    }`}
                  >
                    {scenario.coldEmailAllowed ? (
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {scenario.complianceRule}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Proposed Channel &amp; ZDR-Drafted Copy ({scenario.draftChannel})
                  </span>
                  <div className="mt-1 rounded border border-slate-200 bg-slate-50 p-3 leading-relaxed text-slate-700">
                    {scenario.draftCopy}
                  </div>
                </div>

                {hitlDecision === 'pending' && (
                  <div className="space-y-2.5 border-t border-slate-100 pt-3">
                    <div>
                      <label htmlFor="reject-reason" className="block text-[11px] font-medium text-slate-600">
                        Optional rejection / revision note:
                      </label>
                      <input
                        id="reject-reason"
                        type="text"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-navy"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={handleApproveHitl}
                        className="inline-flex items-center gap-1.5 rounded-md bg-teal px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-dark"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Approve &amp; Execute Route
                      </button>
                      <button
                        type="button"
                        onClick={handleRejectHitl}
                        className="inline-flex items-center gap-1.5 rounded-md border border-crimson-border bg-crimson-tint px-3.5 py-2 text-xs font-semibold text-crimson transition-colors hover:bg-crimson hover:text-white"
                      >
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        Reject &amp; Request Revision
                      </button>
                    </div>
                  </div>
                )}

                {hitlDecision !== 'pending' && (
                  <div
                    className={`rounded-md border px-3 py-2 text-xs font-medium ${
                      hitlDecision === 'approved'
                        ? 'border-teal-border bg-teal-tint text-teal-dark'
                        : 'border-crimson-border bg-crimson-tint text-crimson'
                    }`}
                  >
                    {hitlDecision === 'approved'
                      ? `Executed: ${scenario.complianceAction}`
                      : `Halted cleanly: Zero emails or LinkedIn DMs dispatched. Flagged for copy revision.`}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Stage 6 CRM JSON Output */}
          {currentStage === 6 && (
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-navy text-slate-100">
              <div className="flex items-center justify-between border-b border-slate-700 px-4 py-2 text-[11px]">
                <span className="font-mono text-slate-300">
                  Stage 6: Final Compliance Router &amp; CRM Upsert JSON
                </span>
                <span className="font-mono text-teal-border">pii_exposed: false</span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                {JSON.stringify(crmUpsertJson, null, 2)}
              </pre>
            </div>
          )}

          {/* Timestamped Audit Log */}
          <div className="rounded-lg border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Immutable Execution Audit Log
              </h3>
            </div>
            {auditLog.length === 0 ? (
              <p className="px-4 py-4 font-mono text-xs text-slate-400">
                // Waiting for pipeline run…
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 font-mono text-xs">
                {auditLog.map((entry, idx) => {
                  const tagColor =
                    entry.level === 'success'
                      ? 'text-teal-dark'
                      : entry.level === 'warn'
                        ? 'text-amber'
                        : entry.level === 'block' || entry.level === 'reject'
                          ? 'text-crimson'
                          : 'text-navy';
                  return (
                    <li key={`${entry.stage}-${idx}`} className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:gap-3">
                      <span className="shrink-0 text-[11px] text-slate-400">{entry.timestamp}</span>
                      <span className={`shrink-0 font-semibold ${tagColor}`}>[{entry.label}]</span>
                      <span className="font-sans text-slate-600">{entry.detail}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
