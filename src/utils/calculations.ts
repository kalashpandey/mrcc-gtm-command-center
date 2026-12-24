import {
  vendors,
  industries,
  rules,
  stack,
  type Region,
} from "../data/benchmarks";
export const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
export const route = (region: Region) => {
  const [law, channel, email] = rules[region];
  return { law, channel, email };
};
export function diagnostic(headcount: number, v: number, i: number) {
  const [, , weeks, price, weight] = vendors[v];
  const acv = Math.min(240000, Math.max(80000, headcount * 25));
  const savings = (price * headcount + 40000 - acv) * 3;
  return {
    acv,
    savings,
    risk: Math.min(100, weight + industries[i][2]),
    weeks,
    saved: weeks - 6,
  };
}
export const baseline = [450, 3.33, 10, 35, 45, 80, 60, 100000];
export const costs = [2, 3].map((k) =>
  stack.reduce((s, row) => s + Number(row[k]), 0),
);
export const budget = costs[0] + costs[1];
export function funnel([
  accounts,
  depth,
  reply,
  positive,
  book,
  show,
  accept,
  acv,
]: number[]) {
  // Plan contact lists in batches of ten. Floor intermediate stages, round final SQLs.
  const contacts = Math.round((accounts * depth) / 10) * 10;
  const replies = Math.floor((contacts * reply) / 100);
  const positives = Math.floor((replies * positive) / 100);
  const booked = Math.floor((positives * book) / 100);
  const held = Math.floor((booked * show) / 100);
  const sql = Math.round((held * accept) / 100);
  const pipeline = sql * acv,
    velocity = (pipeline * 0.2) / 125;
  return {
    stages: [contacts, replies, positives, booked, held, sql],
    sql,
    pipeline,
    velocity,
    lift: velocity / 390,
    cost: sql ? budget / sql : null,
  };
}
