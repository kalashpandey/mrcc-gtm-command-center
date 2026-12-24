import { useState } from "react";
import {
  RotateCcw,
  SlidersHorizontal,
  ChartNoAxesCombined,
} from "lucide-react";
import { baseline, costs, budget, funnel, usd } from "../utils/calculations";
import { stack } from "../data/benchmarks";
import { Range, Title } from "./UI";
const labels = [
  "High-intent accounts",
  "Contacts / account",
  "Blended reply rate",
  "Positive reply share",
  "Positive → booked",
  "Meeting show rate",
  "SAL → accepted SQL",
  "Blended ACV",
];
export default function Funnel() {
  const [values, set] = useState(baseline),
    [phase, P] = useState(2);
  const f = funnel(values);
  return (
    <>
      <Title
        title="8-week pilot economics"
        sub="Stress-test conversion assumptions, qualified pipeline and tool spend."
      >
        <button onClick={() => set(baseline)}>
          <RotateCcw />
          Reset to conservative baseline
        </button>
      </Title>
      <div className="layout">
        <section className="panel p-5 grid gap-5 self-start">
          <h2>
            <SlidersHorizontal />
            Pilot assumptions
          </h2>
          {labels.map((l, i) => (
            <Range
              key={l}
              label={l}
              val={values[i]}
              display={
                i === 7
                  ? usd(values[i])
                  : String(values[i]) + (i > 1 ? "%" : "")
              }
              min={[100, 1, 0, 0, 0, 0, 0, 80000][i]}
              max={[1500, 6, 40, 100, 100, 100, 100, 240000][i]}
              step={[10, 0.01, 0.5, 1, 1, 1, 1, 5000][i]}
              change={(x) => set(values.map((v, j) => (i === j ? x : v)))}
            />
          ))}
          <small>
            Contacts round to 10. Intermediate stages round down, SQLs to
            nearest. Velocity assumes 20% wins over 125 days.
          </small>
        </section>
        <div className="grid gap-4 min-w-0">
          <div className="metrics">
            {[
              ["Qualified pipeline", usd(f.pipeline), f.sql + " accepted SQLs"],
              [
                "Pipeline velocity",
                usd(f.velocity) + "/day",
                f.lift.toFixed(1) + "× vs $390/day generic",
              ],
              [
                "Tool cost / SQL",
                f.cost === null ? "—" : usd(f.cost),
                "SDR benchmark $800–$1,500",
              ],
            ].map(([a, b, c]) => (
              <section key={a}>
                <h3>{a}</h3>
                <strong className="text-teal-700 !text-xl">{b}</strong>
                <small>{c}</small>
              </section>
            ))}
          </div>
          <section className="panel p-5">
            <h2>
              <ChartNoAxesCombined />
              Contact to opportunity
            </h2>
            {[
              "Contacts",
              "Replies",
              "Positive",
              "Booked",
              "Held",
              "AE-accepted SQLs",
            ].map((t, i) => (
              <div
                key={t}
                className="grid grid-cols-[120px_1fr_48px] items-center gap-2 mt-3 text-xs"
              >
                <b>{t}</b>
                <div className="track">
                  <div
                    style={{ width: (100 * f.stages[i]) / f.stages[0] + "%" }}
                  />
                </div>
                <b className="mono text-right">
                  {f.stages[i].toLocaleString("en-US")}
                </b>
              </div>
            ))}
          </section>
          <section className="panel p-5">
            <h2>Stack budget</h2>
            <div className="flex flex-wrap gap-2 my-4">
              {["Pilot / mo", "Scale / mo", "8 weeks"].map((x, i) => (
                <button key={x} aria-pressed={phase === i} onClick={() => P(i)}>
                  {x} · {usd([...costs, budget][i])}
                </button>
              ))}
            </div>
            {stack.map(([t, s, a, b], i) => (
              <div key={t} className="between border-t py-2 gap-3">
                <div>
                  <b>
                    L{i + 1} · {t}
                  </b>
                  <small className="block">{s}</small>
                </div>
                <b className="mono">{usd([a, b, a + b][phase])}</b>
              </div>
            ))}
          </section>
        </div>
      </div>
      <section className="panel p-5 mt-4 grid md:grid-cols-2 gap-5">
        <div>
          <h3 className="text-teal-700">Guardrails</h3>
          <p>
            &lt;2% hard bounce · &lt;0.1% spam · &gt;80% show rate · &lt;10%
            monthly TAM cap
          </p>
          {values[5] <= 80 && (
            <small className="text-amber-700">
              Show rate must exceed 80% to scale.
            </small>
          )}
        </div>
        <div>
          <h3 className="text-red-600">Retired vanity metrics</h3>
          <p>
            Total emails sent · Open rates · Unqualified replies · Gated PDF
            MQLs
          </p>
        </div>
      </section>
    </>
  );
}
