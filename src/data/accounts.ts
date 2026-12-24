import { type Region, vendors } from "./benchmarks";
import { route } from "../utils/calculations";
const seeds: [
  string,
  string,
  Region,
  number,
  number,
  string,
  string,
  string,
][] = [
  [
    "Regional Commercial Bank",
    "BFSI",
    "USA",
    4200,
    0,
    "FINRA hiring",
    "a FINRA recertification checklist",
    "1110",
  ],
  [
    "Clinical Research Network",
    "Pharma",
    "USA",
    8200,
    2,
    "FDA audit and lab expansion",
    "a Part 11 evidence map",
    "0111",
  ],
  [
    "Dealer Services Group",
    "Automotive",
    "USA",
    5900,
    0,
    "Saba sunset and new territories",
    "a dealer migration timeline",
    "1001",
  ],
  [
    "Aircraft Components Group",
    "Aviation",
    "USA",
    9300,
    0,
    "MRO hiring and merger",
    "a training record transfer plan",
    "1111",
  ],
  [
    "Retail Banking PLC",
    "BFSI",
    "UK",
    6800,
    0,
    "IFRS 18 readiness",
    "an audit ownership matrix",
    "1101",
  ],
  [
    "Biologics Ltd",
    "Pharma",
    "UK",
    3100,
    3,
    "new quality director and hiring",
    "a signed SOP checklist",
    "0111",
  ],
  [
    "Industrial Controls PLC",
    "Manufacturing",
    "UK",
    7200,
    0,
    "site consolidation",
    "a site-by-site cutover guide",
    "1001",
  ],
  [
    "KSA National Banking Group",
    "BFSI",
    "GCC",
    7800,
    0,
    "Vision 2030 / IFRS 18",
    "a bilingual evidence register",
    "1110",
  ],
  [
    "UAE Flight Services",
    "Aviation",
    "GCC",
    11200,
    4,
    "fleet expansion and safety review",
    "a crew recurrency calendar",
    "0111",
  ],
  [
    "KSA Vehicle Distributor",
    "Automotive",
    "GCC",
    3700,
    0,
    "new dealer network",
    "a dealer certification scorecard",
    "1011",
  ],
  [
    "UAE Medical Group",
    "Healthcare",
    "GCC",
    6400,
    0,
    "hospital integration",
    "a clinical onboarding map",
    "1001",
  ],
  [
    "Regional Medicines Group",
    "Pharma",
    "EU France",
    4900,
    0,
    "GxP inspection cycle",
    "a validation handover worksheet",
    "1101",
  ],
  [
    "Tier-1 Automotive OEM",
    "Automotive",
    "EU Germany",
    12500,
    0,
    "EU AI Act Art. 4",
    "an AI literacy gap diagnostic",
    "1110",
  ],
  [
    "Precision Systems AG",
    "Manufacturing",
    "EU Germany",
    8600,
    1,
    "AI training and expansion",
    "a plant-level skills inventory",
    "0111",
  ],
  [
    "US Insurer",
    "Insurance",
    "USA",
    2700,
    2,
    "pending Docebo renewal",
    "a renewal cost comparison",
    "0100",
  ],
];
export const signals = [
  "Legacy sunset",
  "Executive / regulatory shock",
  "Hiring or M&A",
  "Dark funnel",
];
export const accounts = seeds.map(
  ([name, vertical, region, size, lms, event, asset, bits], index) => {
    const weights = [35, 25, 20, 30].map((w, i) => (bits[i] === "1" ? w : 0));
    const score = Math.min(
      100,
      weights.reduce((a, b) => a + b),
    );
    const legal = route(region);
    const committee = [
      "Chief People Officer",
      /Automotive|Manufacturing/.test(vertical)
        ? "Director of Technical Training"
        : "Head of Learning & Development",
      "HRIS Architect",
      /Pharma|Healthcare/.test(vertical)
        ? "Quality Director"
        : "Chief Compliance Officer",
    ];
    const draft =
      "Your " +
      event +
      " could complicate training across " +
      size.toLocaleString("en-US") +
      " learners on " +
      vendors[lms][0] +
      ". How are you keeping historical records intact?\n\nI can share " +
      asset +
      " to help your team identify gaps before rollout. Would that be useful?" +
      (region === "EU France"
        ? "\n[Insert Art. 14 notice URL before review]"
        : "");
    return {
      id: "PQS-" + String(index + 1).padStart(2, "0"),
      name,
      vertical,
      region,
      size,
      lms: vendors[lms][0],
      event,
      weights,
      score,
      legal,
      committee,
      draft,
      status:
        score >= 80 ? "Tier-1 hot" : score >= 65 ? "Ready pilot" : "Nurture",
    };
  },
);
