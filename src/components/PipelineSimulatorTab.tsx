import { useState, useEffect } from "react";
import {
  Check,
  Play,
  StepForward,
  X,
  MessageSquare,
  Pause,
} from "lucide-react";
import { Title, Json } from "./UI";
import { scenarios, stages } from "../data/simulations";
export default function Pipeline() {
  const [idx, I] = useState(0),
    [times, T] = useState<string[]>([]),
    [auto, A] = useState(false),
    [decision, D] = useState(""),
    [reason, R] = useState("");
  const { account: a, title, route } = scenarios[idx];
  const n = times.length,
    paused = n === 5,
    done = n === 6;
  const stamp = () => new Date().toISOString();
  function reset(i: number) {
    A(false);
    D("");
    R("");
    T([]);
    I(i);
  }
  function step() {
    const now = stamp();
    T((t) => (t.length < 5 ? [...t, now] : t));
  }
  useEffect(() => {
    if (auto && n < 5) {
      const id = setTimeout(step, 500);
      return () => clearTimeout(id);
    }
  }, [auto, n]);
  const notes = [
    "Firecrawl + BuiltWith · " + a.lms + " · " + a.event,
    a.score + "/100 ≥ 65 · " + a.id + " · unique in this run",
    "4 roles · LinkedIn profiles" +
      (a.legal.email
        ? " + verified corporate emails"
        : " only · email enrichment blocked"),
    "Stateless Messages API · PII masked · 50/50 PVP",
    decision || "Human review required",
    decision === "Approved" ? route : "Halted · flagged for revision",
  ];
  function decide(approve: boolean) {
    if (!paused) return;
    D(approve ? "Approved" : "Rejected");
    T([...times, stamp()]);
    A(false);
  }
  return (
    <>
      <Title
        title="Pipeline simulator"
        sub="Trace a signal through six stages. All integrations are simulated locally."
      >
        <button onClick={() => reset(idx)}>Reset simulation</button>
      </Title>
      <div className="grid md:grid-cols-3 gap-3 mb-5">
        {scenarios.map((s, i) => (
          <button
            key={s.title}
            className="!block text-left !p-4"
            aria-pressed={i === idx}
            onClick={() => reset(i)}
          >
            {s.title}
            <small className="block mt-1">
              {s.account.size.toLocaleString("en-US")} employees ·{" "}
              {s.account.event}
            </small>
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        <section className="panel p-5">
          <div className="flex flex-wrap gap-2 mb-5">
            <button
              className="primary"
              disabled={paused || (auto && !done)}
              onClick={() => {
                reset(idx);
                T([stamp()]);
                A(true);
              }}
            >
              <Play />
              {done ? "Run again" : "Run pipeline simulation"}
            </button>
            <button
              disabled={n >= 5}
              onClick={() => {
                if (auto) A(false);
                else step();
              }}
            >
              {auto && n < 5 ? <Pause /> : <StepForward />}
              {auto && n < 5 ? "Pause" : "Step manually"}
            </button>
          </div>
          {stages.map((t, i) => (
            <div key={t} className="flex gap-3 border-t py-4">
              <span
                className={
                  "avatar " +
                  (i >= n
                    ? "opacity-40"
                    : paused && i === 4
                      ? "!bg-amber-100"
                      : "")
                }
              >
                {i < n && !(paused && i === 4) ? <Check size={17} /> : i + 1}
              </span>
              <div>
                <b>{t}</b>
                <p className="text-xs mt-1">{i < n ? notes[i] : "Pending"}</p>
              </div>
            </div>
          ))}
        </section>
        <section className="panel p-5 self-start" aria-live="polite">
          <h2>
            <MessageSquare />
            Slack · #gtm-approvals
          </h2>
          <p className="my-4">
            {title} · {a.score}/100
          </p>
          <div className={a.legal.email ? "green" : "red"}>
            {a.legal.email ? "Email eligible" : "ZERO cold email"} ·{" "}
            {a.legal.law}
          </div>
          {n < 5 ? (
            <p className="mt-5">
              {n
                ? "Processing stage " + n + " of 6"
                : "Run the simulation or step manually to review the draft."}
            </p>
          ) : (
            <>
              <h3 className="mt-5">
                {paused ? (
                  <span className="amber">
                    Paused · Human approval required
                  </span>
                ) : (
                  notes[5]
                )}
              </h3>
              <p className="border-l-2 pl-4 my-4 whitespace-pre-line">
                {a.draft}
              </p>
              {paused ? (
                <>
                  <label>
                    Revision reason (optional)
                    <input
                      maxLength={160}
                      placeholder="Use scenario details only, no personal data"
                      value={reason}
                      onChange={(e) => R(e.target.value)}
                    />
                  </label>
                  <div className="flex gap-2 mt-4 flex-wrap">
                    <button className="primary" onClick={() => decide(true)}>
                      <Check />
                      Approve & execute route
                    </button>
                    <button onClick={() => decide(false)}>
                      <X />
                      Reject & request revision
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="mb-3 break-words">
                    {decision === "Rejected"
                      ? "Revision requested · " +
                        (reason.trim() || "Copy needs review")
                      : "Simulated HubSpot / Salesforce upsert"}
                    . Zero emails or DMs sent.
                  </p>
                  <Json
                    data={{
                      simulation: true,
                      decision,
                      pii_exposed: false,
                      dispatch_count: 0,
                      crm_upsert:
                        decision === "Approved"
                          ? {
                              id: a.id,
                              score: a.score,
                              route,
                              email_allowed: a.legal.email,
                            }
                          : null,
                      revision_required: decision === "Rejected",
                      trace: times.map((at, i) => ({
                        at,
                        stage: stages[i],
                        result: notes[i],
                      })),
                    }}
                  />
                </>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
