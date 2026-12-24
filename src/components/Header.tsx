import {
  Layers,
  Calculator,
  Network,
  ChartNoAxesCombined,
  Workflow,
} from "lucide-react";
export const tabs = [
  "ROI Diagnostic",
  "Signal Router",
  "Funnel & Budget",
  "Pipeline Simulator",
];
export default function Header({
  tab,
  change,
}: {
  tab: number;
  change: (i: number) => void;
}) {
  return (
    <header>
      <div className="wrap flex items-center justify-between h-[72px]">
        <div className="flex items-center gap-3">
          <span className="brand">
            <Layers size={23} />
          </span>
          <strong className="text-[21px] tracking-tight">MRCC</strong>
          <span className="border-l pl-4 font-semibold text-base hidden sm:block">
            GTM Command Center
          </span>
        </div>
        <div className="flex items-center gap-5">
          <span className="text-xs text-slate-600 flex gap-2 items-center">
            <i className="dot" />
            Interactive demo
          </span>
          <a
            className="hidden sm:flex items-center gap-2 text-sm border-l pl-5"
            href="https://www.linkedin.com/in/kalash-pandey"
          >
            <b className="avatar">KP</b>Kalash Pandey
          </a>
        </div>
      </div>
      <div className="border-t">
        <nav className="wrap">
          {[Calculator, Network, ChartNoAxesCombined, Workflow].map(
            (Icon, i) => (
              <button
                key={i}
                aria-current={tab === i ? "page" : undefined}
                onClick={() => change(i)}
              >
                <Icon size={17} />
                {tabs[i]}
              </button>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
