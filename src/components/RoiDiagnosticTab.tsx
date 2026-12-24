import { useState } from "react";
import {
  RotateCcw,
  SlidersHorizontal,
  Wallet,
  ShieldAlert,
  Clock3,
  ChartGantt,
  Target,
  CodeXml,
  ChevronDown,
  Users,
  Globe2,
  Building2,
  Monitor,
  CheckCircle2,
} from "lucide-react";
import { Title, CopyButton, Json, Range } from "./UI";
import { vendors, industries, rules, type Region } from "../data/benchmarks";
import { diagnostic, usd } from "../utils/calculations";
const regions = ["USA", "UK", "EU", "GCC", "India"];
export default function Roi() {
  const [[n, v, i, r], set] = useState<number[]>([4000, 0, 0, 0]);
  const { acv, savings, risk, weeks, saved } = diagnostic(n, v, i);
  const [vendor, friction] = vendors[v],
    [sector, framework, , tip, a, b] = industries[i];
  const region = regions[r];
  const legal = (key: Region) => rules[key][0] + " · " + rules[key][1];
  const rule =
    region === "EU"
      ? "France: " +
        legal("EU France") +
        ". Germany: no cold email · " +
        legal("EU Germany")
      : (region === "GCC" ? "No cold email · " : "") + legal(region as Region);
  const level = risk >= 75 ? "High" : risk >= 50 ? "Medium" : "Low";
  const payload = {
    workforce: n,
    lms: vendor,
    industry: sector,
    region,
    framework,
    legal_route: rule,
    estimated_acv_usd: acv,
    three_year_savings_usd: savings,
    risk_score: risk,
    risk_level: level,
    legacy_weeks: weeks,
    weeks_saved: saved,
    llm_governance: "anthropic_commercial_zdr_stateless_only",
    pii_exposed: false,
    hitl_approval_required: true,
  };
  const summary = [
    "MRCC | Workforce transformation diagnostic",
    sector + " · " + region + " · " + n + " learners · " + vendor,
    "3-year modeled savings: " +
      usd(savings) +
      " | " +
      level +
      " risk " +
      risk +
      "/100 · " +
      framework,
    "Go-live: 4–8 weeks vs " +
      weeks +
      " weeks (" +
      saved +
      " weeks saved at midpoint)",
    "TENNEO v9.0 + OZEMIO · " + usd(acv) + "/year. " + tip,
    a,
    b,
    rule,
    "Illustrative model. Validate pricing, evidence and regional consent before use.",
  ].join("\n");
  const fields = [
    ["Current LMS", Monitor, v, vendors.map((x) => x[0]), friction],
    ["Priority industry", Building2, i, industries.map((x) => x[0]), framework],
    [
      "Primary operating region",
      Globe2,
      r,
      ["USA", "UK", "EU", "GCC (UAE & KSA)", "India"],
      "",
    ],
  ] as const;
  return (
    <>
      <Title
        title="ROI & compliance diagnostic"
        sub="Estimate the cost, risk and rollout impact of switching to TENNEO + OZEMIO."
      >
        <button onClick={() => set([4000, 0, 0, 0])}>
          <RotateCcw />
          Reset inputs
        </button>
      </Title>
      <div className="layout">
        <section className="panel self-start">
          <h2 className="border-b p-5">
            <SlidersHorizontal />
            Organization profile
          </h2>
          <div className="p-5 grid gap-6">
            <div>
              <label className="flex gap-2 items-center mb-3">
                <Users size={16} />
                Workforce & dealer headcount
              </label>
              <Range
                label="Learners"
                min={1000}
                max={15000}
                step={500}
                val={n}
                display={n.toLocaleString("en-US")}
                change={(x) => set([x, v, i, r])}
              />
              <small className="between">
                <span>1,000</span>
                <span>15,000</span>
              </small>
            </div>
            {fields.map(([label, Icon, value, options, note], j) => (
              <label key={label}>
                <span className="flex gap-2 items-center">
                  <Icon size={16} />
                  {label}
                </span>
                <select
                  value={value}
                  onChange={(e) =>
                    set((old) =>
                      old.map((x, k) => (k === j + 1 ? +e.target.value : x)),
                    )
                  }
                >
                  {options.map((opt, k) => (
                    <option value={k} key={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {note && <small>{note}</small>}
              </label>
            ))}
            <CopyButton
              label="Copy Executive Diagnostic Summary"
              text={summary}
            />
          </div>
        </section>
        <div className="grid gap-4 min-w-0 content-start">
          <div className="metrics" aria-live="polite">
            <section>
              <h3>
                <Wallet />
                3-year TCO savings
              </h3>
              <strong className="text-teal-700">{usd(savings)}</strong>
              <small>Estimated net savings</small>
            </section>
            <section>
              <h3>
                <ShieldAlert />
                Compliance risk
              </h3>
              <strong>
                {risk}
                <em>/100</em>{" "}
                <span className={risk >= 75 ? "red" : "amber"}>{level}</span>
              </strong>
              <small>{framework}</small>
            </section>
            <section>
              <h3>
                <Clock3 />
                Time to go-live saved
              </h3>
              <strong>
                {saved} <em>weeks</em>
              </strong>
              <small>vs. {vendor}</small>
            </section>
          </div>
          <section className="panel p-5">
            <h2>
              <ChartGantt />
              Go-live comparison
            </h2>
            {[
              [vendor, weeks + " weeks"],
              ["TENNEO v9.0 + OZEMIO", "4–8 weeks"],
            ].map(([name, time], k) => (
              <div className="mt-4" key={k}>
                <div className="between font-medium mb-2">
                  {name}
                  <b className="mono">{time}</b>
                </div>
                <div className="track">
                  <div
                    style={{
                      width: ((k ? 6 : weeks) / 24) * 100 + "%",
                      background: k ? "#0D9488" : "#334967",
                    }}
                  />
                </div>
              </div>
            ))}
            <small className="mt-3 block">
              Timeline uses a 6-week midpoint for TENNEO. Legacy estimates range
              from 14 to 24 weeks.
            </small>
          </section>
          <section className="panel wedge p-5">
            <div className="between flex-wrap gap-2">
              <h2>
                <Target />
                Recommended MRCC wedge
              </h2>
              <b className="mono text-teal-800">{usd(acv)} / yr ACV</b>
            </div>
            <h3 className="mt-4 text-base">
              TENNEO LMS/LPP v9.0 + OZEMIO Corporate Learning
            </h3>
            {[tip, a + " · " + b, rule].map((t) => (
              <p className="flex gap-2 mt-2 text-[13px]" key={t}>
                <CheckCircle2 size={16} className="mt-0.5 text-teal-700" />
                {t}
              </p>
            ))}
          </section>
          <details className="panel">
            <summary>
              <CodeXml />
              Under the hood · n8n → HubSpot / Salesforce
              <ChevronDown className="ml-auto" />
            </summary>
            <p className="px-5 pb-3">
              RevOps / CPO · Simulated ZDR webhook payload. No data is
              transmitted.
            </p>
            <Json data={payload} />
          </details>
        </div>
      </div>
      <details className="panel mt-4">
        <summary>
          Model assumptions & enterprise credentials
          <ChevronDown className="ml-auto" />
        </summary>
        <div className="p-5 pt-0 grid gap-3">
          <p>
            Annual legacy cost = {usd(vendors[v][3])} per learner + $40,000
            overhead. Combined ACV = $25 per learner, bounded at $80K–$240K.
            Three-year savings exclude migration costs. Risk = platform weight{" "}
            {vendors[v][4]} + industry weight {industries[i][2]}, capped at 100.
            Illustrative, not a compliance assessment.
          </p>
          <p>
            MRCC Group · 30 years · 700+ global clients · ISO 27001 / ISO 27701
            / SOC 2 Type II / CMMI L3. TENNEO · ~80% SaaS gross margin, 100+
            HRIS connectors, FINRA / HIPAA / FDA 21 CFR Part 11 workflows,
            native e-signatures and overwrite-free audit logs. OZEMIO · 14
            Brandon Hall 2026 Awards, MIO v2.0 AI Assistant, AR/VR and custom
            content.
          </p>
          <p>
            Assignment-supplied claims and targets, subject to validation.
            Give-first diagnostic conversion target 8.3% vs 3.8% for gated PDFs.
            Typical blended deal $80K–$150K+, model midpoint $100K.
          </p>
        </div>
      </details>
    </>
  );
}
