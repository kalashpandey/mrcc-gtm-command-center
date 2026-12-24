import { describe, expect, it } from "vitest";
import {
  baseline,
  budget,
  costs,
  diagnostic,
  funnel,
  route,
} from "./calculations";
import { vendors, industries } from "../data/benchmarks";
import { accounts } from "../data/accounts";
import { scenarios } from "../data/simulations";
describe("Eight-week economics", () => {
  it.each([3.33, 3.3333])("matches the board model at %s contacts", (depth) => {
    const f = funnel([450, depth, ...baseline.slice(2)]);
    expect(f.stages).toEqual([1500, 150, 52, 23, 18, 11]);
    expect(f.pipeline).toBe(1100000);
    expect(f.velocity).toBe(1760);
    expect(f.lift.toFixed(1)).toBe("4.5");
    expect(Math.round(f.cost!)).toBe(261);
  });
  it("allocates one month per phase", () => {
    expect(costs).toEqual([843, 2030]);
    expect(budget).toBe(2873);
  });
  it("does not divide by zero", () => {
    const f = funnel([450, 3, 0, ...baseline.slice(3)]);
    expect(f.cost).toBeNull();
    expect(f.velocity).toBe(0);
  });
  it("responds to ACV", () =>
    expect(funnel([...baseline.slice(0, 7), 150000]).pipeline).toBe(1650000));
});
describe("Diagnostic", () => {
  it("reproduces the initial assessment", () =>
    expect(diagnostic(4000, 0, 0)).toEqual({
      acv: 100000,
      risk: 82,
      weeks: 24,
      saved: 18,
      savings: 480000,
    }));
  it.each(vendors.map((v, i) => [v[0], i] as const))(
    "bounds costs and time for %s",
    (_, i) => {
      for (const n of [1000, 4000, 15000])
        for (const j of industries.keys()) {
          const d = diagnostic(n, i, j);
          expect(d.acv).toBe(n === 1000 ? 80000 : n === 4000 ? 100000 : 240000);
          expect(d.risk).toBeLessThanOrEqual(100);
          expect(d.savings).toBe(3 * (n * vendors[i][3] + 40000 - d.acv));
          expect(d.saved).toBe(vendors[i][2] - 6);
          expect(d.saved).toBeGreaterThan(0);
        }
    },
  );
});
describe("Routing", () => {
  it("keeps zero-email markets blocked", () => {
    expect(route("GCC").email).toBe(false);
    expect(route("EU Germany").email).toBe(false);
    expect(route("India").email).toBe(false);
    expect(route("EU France").law).toContain("CNIL");
    expect(route("UK").channel).toContain("Ltd/PLC");
  });
  it("assigns pilot and nurture tiers", () => {
    expect(accounts).toHaveLength(15);
    expect(accounts.filter((a) => !a.legal.email)).toHaveLength(6);
    expect(accounts.filter((a) => a.score >= 65)).toHaveLength(14);
    expect(
      accounts.every((a) => a.committee.length === 4 && a.score <= 100),
    ).toBe(true);
  });
  it("uses distinct 80-point scenarios", () => {
    expect(scenarios.map((s) => s.account.score)).toEqual([80, 80, 80]);
    expect(scenarios.map((s) => s.account.legal.email)).toEqual([
      true,
      false,
      false,
    ]);
  });
});
