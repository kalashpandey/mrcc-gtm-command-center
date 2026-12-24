import { useState } from 'react';
import { Header, TabId } from './components/Header';
import { RoiDiagnosticTab } from './components/RoiDiagnosticTab';
import { SignalRouterTab } from './components/SignalRouterTab';
import { FunnelBudgetTab } from './components/FunnelBudgetTab';
import { PipelineSimulatorTab } from './components/PipelineSimulatorTab';
import { CANDIDATE_INFO } from './data/benchmarks';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('roi');

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F1F3D]">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === 'roi' && <RoiDiagnosticTab />}
        {activeTab === 'signals' && <SignalRouterTab />}
        {activeTab === 'funnel' && <FunnelBudgetTab />}
        {activeTab === 'pipeline' && <PipelineSimulatorTab />}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-navy">{CANDIDATE_INFO.name}</span>
            <a href={`mailto:${CANDIDATE_INFO.email}`} className="hover:text-teal hover:underline">
              {CANDIDATE_INFO.email}
            </a>
            <span className="font-mono">{CANDIDATE_INFO.phone}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href={CANDIDATE_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal hover:underline"
            >
              GitHub
            </a>
            <a
              href={CANDIDATE_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal hover:underline"
            >
              LinkedIn
            </a>
            <a
              href={CANDIDATE_INFO.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal hover:underline"
            >
              Source &amp; n8n JSON
            </a>
            <span className="text-slate-400">MRCC Group Assignment Prototype</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
