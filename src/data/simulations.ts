import { accounts } from "./accounts";
export const scenarios = [
  {
    account: accounts[0],
    title: "US Regional Commercial Bank",
    route: "Smartlead + HeyReach",
  },
  {
    account: accounts[12],
    title: "German Tier-1 Automotive OEM",
    route: "LinkedIn + EU AI Act Art. 4 diagnostic only",
  },
  {
    account: accounts[7],
    title: "KSA National Banking Group",
    route: "LinkedIn Executive + SI partner",
  },
];
export const stages = [
  "Signal ingestion",
  "PQS score & idempotency",
  "Clay committee waterfall",
  "Claude Commercial · ZDR",
  "Slack approval gate",
  "Compliance router & CRM audit",
];
