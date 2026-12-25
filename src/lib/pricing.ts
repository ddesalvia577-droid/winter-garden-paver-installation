export const projectTypes = [
  { id: "driveway", label: "Driveway", formValue: "Driveway" },
  { id: "pool-deck", label: "Pool Deck", formValue: "Pool Deck" },
  { id: "patio", label: "Patio / Lanai", formValue: "Patio / Lanai" },
  { id: "walkway", label: "Walkway", formValue: "Walkway" },
  { id: "sealing", label: "Paver Sealing / Repair", formValue: "Paver Sealing / Repair" },
] as const;

export const materialTiers = [
  { id: "concrete", label: "Standard Concrete Pavers" },
  { id: "travertine", label: "Travertine" },
  { id: "porcelain", label: "Porcelain / Architectural" },
] as const;

export type ProjectTypeId = (typeof projectTypes)[number]["id"];
export type MaterialTierId = (typeof materialTiers)[number]["id"];

export type EstimatorInput = {
  projectType: ProjectTypeId;
  material: MaterialTierId;
  sqft: number;
  demoHaulAway: boolean;
  polymericSeal: boolean;
};

export type EstimatorResult = {
  low: number;
  high: number;
  perSqFtLow: number;
  perSqFtHigh: number;
  summary: string;
  notes: string[];
};

const INSTALL_RATES: Record<
  Exclude<ProjectTypeId, "sealing">,
  Record<MaterialTierId, readonly [number, number]>
> = {
  driveway: {
    concrete: [14, 22],
    travertine: [22, 32],
    porcelain: [26, 38],
  },
  "pool-deck": {
    concrete: [15, 20],
    travertine: [20, 28],
    porcelain: [26, 38],
  },
  patio: {
    concrete: [13, 21],
    travertine: [20, 30],
    porcelain: [24, 36],
  },
  walkway: {
    concrete: [14, 24],
    travertine: [22, 32],
    porcelain: [26, 38],
  },
};

const SEAL_RATES: Record<MaterialTierId, readonly [number, number]> = {
  concrete: [1.75, 3.5],
  travertine: [2.0, 4.0],
  porcelain: [2.25, 4.5],
};

function roundHundred(value: number): number {
  return Math.round(value / 100) * 100;
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function estimateProject(input: EstimatorInput): EstimatorResult {
  const sqft = Math.min(6000, Math.max(80, Math.round(input.sqft)));
  const notes: string[] = [
    "Planning range for a typical West Orange County install in 2026, not a contractor quote.",
    "On-site measurement, soil conditions, access, HOA details, and demolition can move the final number.",
  ];

  let perLow: number;
  let perHigh: number;

  if (input.projectType === "sealing") {
    [perLow, perHigh] = SEAL_RATES[input.material];
    notes.push(
      "Sealing and re-sanding ranges assume cleaning, polymeric sand refresh, and sealer. Lift-and-relay repairs are quoted separately after the sunken area is inspected.",
    );
  } else {
    [perLow, perHigh] = INSTALL_RATES[input.projectType][input.material];
    if (sqft < 250) {
      perLow += 2;
      perHigh += 3;
      notes.push("Smaller layouts cost more per square foot because cuts, edges, and mobilization are spread over less area.");
    }
    if (input.demoHaulAway) {
      perLow += 2;
      perHigh += 4;
      notes.push("Includes a typical allowance to remove and haul away existing concrete, asphalt, or failed pavers.");
    }
    if (input.polymericSeal) {
      perLow += 1.5;
      perHigh += 3;
      notes.push("Includes polymeric joint sand and a sealer coat after the install has settled.");
    }
  }

  let low = perLow * sqft;
  let high = perHigh * sqft;

  if (input.projectType !== "sealing" && low < 2800) {
    low = 2800;
    high = Math.max(high, 4200);
    notes.push("Most new paver installs in this market have a practical minimum once base prep and crew time are included.");
  }
  if (input.projectType === "sealing" && low < 450) {
    low = 450;
    high = Math.max(high, 750);
  }

  low = roundHundred(low);
  high = roundHundred(Math.max(high, low + 400));

  const projectLabel = projectTypes.find((item) => item.id === input.projectType)?.label ?? "Project";
  const materialLabel = materialTiers.find((item) => item.id === input.material)?.label ?? "Material";
  const extras = [
    input.demoHaulAway && input.projectType !== "sealing" ? "demo/haul-away" : null,
    input.polymericSeal && input.projectType !== "sealing" ? "polymeric sand & sealing" : null,
  ].filter(Boolean);

  const summary = `${projectLabel}, ${materialLabel}, about ${sqft.toLocaleString("en-US")} sq ft${
    extras.length ? `, with ${extras.join(" and ")}` : ""
  }: estimated ${formatMoney(low)}–${formatMoney(high)} installed in Central Florida.`;

  return {
    low,
    high,
    perSqFtLow: perLow,
    perSqFtHigh: perHigh,
    summary,
    notes,
  };
}

export function formatEstimateRange(low: number, high: number): string {
  return `${formatMoney(low)}–${formatMoney(high)}`;
}

export const ESTIMATOR_STORAGE_KEY = "wg-paver-estimate";

export const TIMELINES = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "Planning / researching",
] as const;
