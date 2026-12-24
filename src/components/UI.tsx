import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
export function Title({
  title,
  sub,
  children,
}: {
  title: string;
  sub: string;
  children?: ReactNode;
}) {
  return (
    <div className="title">
      <div>
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
      {children}
    </div>
  );
}
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, set] = useState("");
  return (
    <>
      <button
        className="primary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set("Copied");
            setTimeout(() => set(""), 1800);
          } catch {
            set("manual");
          }
        }}
      >
        {state === "Copied" ? <Check /> : <Copy />}
        {state === "Copied" ? state : label}
      </button>
      {state === "manual" && (
        <textarea
          aria-label="Select and copy manually"
          readOnly
          value={text}
          onFocus={(e) => e.target.select()}
        />
      )}
    </>
  );
}
export function Json({ data }: { data: unknown }) {
  return (
    <pre>
      {JSON.stringify(data, null, 2)
        .split(/("[^"]+":)/g)
        .map((t, i) => (
          <span className={i % 2 ? "text-teal-300" : ""} key={i}>
            {t}
          </span>
        ))}
    </pre>
  );
}
export function Range({
  label,
  val,
  min,
  max,
  step,
  display,
  change,
}: {
  label: string;
  val: number;
  min: number;
  max: number;
  step: number;
  display: string;
  change: (v: number) => void;
}) {
  return (
    <label>
      <span className="between">
        {label}
        <output>{display}</output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={val}
        step={step}
        style={{
          background:
            "linear-gradient(to right,#0d9488 " +
            (100 * (val - min)) / (max - min) +
            "%,#e2e8f0 0)",
        }}
        onChange={(e) => change(+e.target.value)}
      />
    </label>
  );
}
