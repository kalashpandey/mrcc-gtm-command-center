import { useState, Fragment } from "react";
import { ChevronRight, Download, Search } from "lucide-react";
import { accounts, signals } from "../data/accounts";
import { Title, CopyButton } from "./UI";
type Account = (typeof accounts)[number];
const headers = [
  "ID",
  "Account archetype",
  "Vertical",
  "Region",
  "Size",
  "Legacy LMS",
  "Heat score",
  "Priority",
  "Legal channel",
];
function channel(a: Account) {
  return (
    (a.score < 65 ? "Hold · " : !a.legal.email ? "ZERO cold email → " : "") +
    a.legal.channel
  );
}
function exportCSV(rows: Account[]) {
  const csv = [
    headers,
    ...rows.map((a) => [
      a.id,
      a.name,
      a.vertical,
      a.region,
      a.size,
      a.lms,
      a.score,
      a.status,
      channel(a),
    ]),
  ]
    .map((row) =>
      row.map((x) => '"' + String(x).replaceAll('"', '""') + '"').join(","),
    )
    .join("\r\n");
  const el = document.createElement("a");
  el.href = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  el.download = "mrcc-accounts.csv";
  el.click();
  setTimeout(() => URL.revokeObjectURL(el.href), 1000);
}
export default function Router() {
  const [q, Q] = useState(""),
    [region, R] = useState("All regions"),
    [status, S] = useState("All statuses"),
    [open, O] = useState("");
  const rows = accounts.filter(
    (a) =>
      (region === "All regions" || region === a.region) &&
      (status === "All statuses" || status === a.status) &&
      [a.name, a.vertical, a.region, a.lms, a.id, a.event]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim()),
  );
  return (
    <>
      <Title
        title="PQS signal router"
        sub="Review illustrative public-signal archetypes. Select a row to inspect its buying committee and draft."
      >
        <button className="primary" onClick={() => exportCSV(rows)}>
          <Download />
          Export filtered CSV
        </button>
      </Title>
      <div className="metrics four">
        {[
          "Accounts shown",
          "Ready for pilot ≥65",
          "Tier-1 HITL ≥80",
          "Zero cold email",
        ].map((t, i) => (
          <section key={t}>
            <h3>{t}</h3>
            <strong
              className={
                ["", "text-teal-700", "text-amber-700", "text-red-600"][i]
              }
            >
              {
                [
                  rows.length,
                  rows.filter((a) => a.score >= 65).length,
                  rows.filter((a) => a.score >= 80).length,
                  rows.filter((a) => !a.legal.email).length,
                ][i]
              }
            </strong>
          </section>
        ))}
      </div>
      <section className="panel mt-5">
        <div className="filters">
          <label className="search">
            <Search size={16} />
            <input
              aria-label="Search accounts"
              placeholder="Search accounts, signals, LMS…"
              value={q}
              onChange={(e) => Q(e.target.value)}
            />
          </label>
          <select
            aria-label="Filter region"
            value={region}
            onChange={(e) => R(e.target.value)}
          >
            {["All regions", ...new Set(accounts.map((a) => a.region))].map(
              (x) => (
                <option key={x}>{x}</option>
              ),
            )}
          </select>
          <select
            aria-label="Filter status"
            value={status}
            onChange={(e) => S(e.target.value)}
          >
            {["All statuses", "Tier-1 hot", "Ready pilot", "Nurture"].map(
              (x) => (
                <option key={x}>{x}</option>
              ),
            )}
          </select>
        </div>
        <div className="overflow-auto">
          <table className="accounts">
            <thead>
              <tr>
                {headers.map((t) => (
                  <th key={t}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => {
                const expanded = open === a.id;
                return (
                  <Fragment key={a.id}>
                    <tr
                      className="cursor-pointer hover:bg-slate-50"
                      onClick={() => O(expanded ? "" : a.id)}
                    >
                      <td>
                        <button aria-expanded={expanded} className="plain mono">
                          <ChevronRight
                            className={expanded ? "rotate-90" : ""}
                          />
                          {a.id}
                        </button>
                      </td>
                      <td>
                        <b>{a.name}</b>
                      </td>
                      <td>{a.vertical}</td>
                      <td>{a.region}</td>
                      <td>{a.size.toLocaleString("en-US")}</td>
                      <td>{a.lms}</td>
                      <td>
                        <span
                          className={
                            a.score >= 80
                              ? "amber"
                              : a.score >= 65
                                ? "green"
                                : "neutral"
                          }
                        >
                          {a.score}
                        </span>
                      </td>
                      <td>{a.status}</td>
                      <td>
                        <span className={!a.legal.email ? "red block" : ""}>
                          {channel(a)}
                        </span>
                      </td>
                    </tr>
                    {expanded && (
                      <tr>
                        <td colSpan={9} className="bg-slate-50">
                          <div className="grid grid-cols-[1fr_1.3fr_1.6fr] gap-6 p-3">
                            <div>
                              <h3>{a.event}</h3>
                              {signals.map((t, k) => (
                                <p key={t}>
                                  {t} +{a.weights[k]}
                                </p>
                              ))}
                              <small>Score capped at 100 · {a.legal.law}</small>
                            </div>
                            <div>
                              <h3>Buying committee</h3>
                              {a.committee.map((x, k) => (
                                <p key={k}>
                                  {
                                    [
                                      "Economic buyer",
                                      "Champion",
                                      "Technical buyer",
                                      "Blocker / veto",
                                    ][k]
                                  }{" "}
                                  · {x}
                                </p>
                              ))}
                            </div>
                            <div>
                              <h3>
                                50/50 human + PVP ·{" "}
                                {a.score < 65
                                  ? "Hold until renewal"
                                  : "Review only"}
                              </h3>
                              <p className="whitespace-pre-line mb-3">
                                {a.draft}
                              </p>
                              <CopyButton text={a.draft} label="Copy draft" />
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
        {!rows.length && (
          <p className="p-5">
            No matching accounts. Clear the search or change filters.
          </p>
        )}
      </section>
    </>
  );
}
