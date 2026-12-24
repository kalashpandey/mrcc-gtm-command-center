import { useState } from "react";
import Header from "./components/Header";
import Roi from "./components/RoiDiagnosticTab";
import Router from "./components/SignalRouterTab";
import Funnel from "./components/FunnelBudgetTab";
import Pipeline from "./components/PipelineSimulatorTab";
export default function App() {
  const [tab, set] = useState(0);
  return (
    <>
      <Header tab={tab} change={set} />
      <main className="wrap">
        {[Roi, Router, Funnel, Pipeline].map((Page, i) => (
          <div key={i} hidden={i !== tab}>
            <Page />
          </div>
        ))}
      </main>
      <footer className="wrap">
        <div>Independent MRCC Group assignment · Kalash Pandey</div>
        <div className="flex gap-4 flex-wrap">
          <a href="mailto:kalashpandey2004@gmail.com">
            kalashpandey2004@gmail.com
          </a>
          <a href="tel:+918303074674">+91-83030-74674</a>
          <a href="https://github.com/kalashpandey">GitHub</a>
          <a href="https://www.linkedin.com/in/kalash-pandey">LinkedIn</a>
        </div>
      </footer>
    </>
  );
}
