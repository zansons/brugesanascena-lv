export const AREA_MIN = 20;
export const AREA_MAX = 500;
export const BORDER_MIN = 0;
export const BORDER_MAX = 200;

export type LoadType = "gajeju" | "vieglais" | "smagais";
export type Material = "betons" | "klinkeris" | "granits" | "eko";
export type RegionId = "marupe" | "jurmala" | "liepaja" | "jelgava" | "pieriga" | "riga" | "cita";

export type CalculatorInput = {
  area: number;
  load: LoadType;
  material: Material;
  borderM: number;
  region: RegionId;
  demolition: boolean;
  drainage: boolean;
  difficultSoil: boolean;
};

export type BreakdownLine = {
  key: string;
  label: string;
  min: number;
  max: number;
  note?: string;
};

export type CalculatorResult = {
  min: number;
  max: number;
  perM2Min: number;
  perM2Max: number;
  lines: BreakdownLine[];
  summary: string;
};

export const LOAD_OPTIONS: { id: LoadType; label: string; hint: string }[] = [
  {
    id: "gajeju",
    label: "Gājēju celiņi",
    hint: "Bāzes pamats: 15–20 cm šķembu kārta",
  },
  {
    id: "vieglais",
    label: "Vieglais auto / pagalms",
    hint: "+10–15 %, 25–30 cm šķembu spilvens",
  },
  {
    id: "smagais",
    label: "Smagais transports",
    hint: "+25–35 %, pastiprināts pamats",
  },
];

export const MATERIAL_OPTIONS: { id: Material; label: string; hint: string }[] = [
  { id: "betons", label: "Betona bruģis", hint: "Bāzes cena" },
  { id: "klinkeris", label: "Klinkera / dekoratīvais bruģis", hint: "+15–25 €/m²" },
  { id: "granits", label: "Granīta bruģis", hint: "+35–55 €/m²" },
  { id: "eko", label: "Eko režģis", hint: "Bāze +5 €/m²" },
];

export const REGION_OPTIONS: { id: RegionId; label: string }[] = [
  { id: "marupe", label: "Mārupe" },
  { id: "jurmala", label: "Jūrmala" },
  { id: "liepaja", label: "Liepāja" },
  { id: "jelgava", label: "Jelgava" },
  { id: "pieriga", label: "Pierīga" },
  { id: "riga", label: "Rīga" },
  { id: "cita", label: "Cita Latvija" },
];

const BASE_MIN = 55;
const BASE_MAX = 70;

const LOAD_FACTOR: Record<LoadType, { min: number; max: number }> = {
  gajeju: { min: 1, max: 1 },
  vieglais: { min: 1.1, max: 1.15 },
  smagais: { min: 1.25, max: 1.35 },
};

const MATERIAL_ADD: Record<Material, { min: number; max: number }> = {
  betons: { min: 0, max: 0 },
  klinkeris: { min: 15, max: 25 },
  granits: { min: 35, max: 55 },
  eko: { min: 5, max: 5 },
};

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function roundEuro(value: number): number {
  return Math.round(value);
}

export function formatEuro(value: number): string {
  return `${new Intl.NumberFormat("lv-LV", { maximumFractionDigits: 0 }).format(roundEuro(value))} €`;
}

export function formatRange(min: number, max: number): string {
  return `${formatEuro(min)} – ${formatEuro(max)}`;
}

export function labelForLoad(id: LoadType): string {
  return LOAD_OPTIONS.find((item) => item.id === id)?.label ?? id;
}

export function labelForMaterial(id: Material): string {
  return MATERIAL_OPTIONS.find((item) => item.id === id)?.label ?? id;
}

export function labelForRegion(id: RegionId): string {
  return REGION_OPTIONS.find((item) => item.id === id)?.label ?? id;
}

export function normalizeInput(raw: Partial<CalculatorInput>): CalculatorInput {
  const load = LOAD_OPTIONS.some((item) => item.id === raw.load) ? (raw.load as LoadType) : "vieglais";
  const material = MATERIAL_OPTIONS.some((item) => item.id === raw.material)
    ? (raw.material as Material)
    : "betons";
  const region = REGION_OPTIONS.some((item) => item.id === raw.region) ? (raw.region as RegionId) : "riga";
  return {
    area: clamp(Number(raw.area ?? 60), AREA_MIN, AREA_MAX),
    load,
    material,
    borderM: clamp(Number(raw.borderM ?? 30), BORDER_MIN, BORDER_MAX),
    region,
    demolition: Boolean(raw.demolition),
    drainage: Boolean(raw.drainage),
    difficultSoil: Boolean(raw.difficultSoil),
  };
}

export function calculate(raw: Partial<CalculatorInput>): CalculatorResult {
  const input = normalizeInput(raw);
  const load = LOAD_FACTOR[input.load];
  const material = MATERIAL_ADD[input.material];

  const pavingMin = input.area * BASE_MIN * load.min;
  const pavingMax = input.area * BASE_MAX * load.max;
  const materialMin = input.area * material.min;
  const materialMax = input.area * material.max;
  const borderMin = input.borderM * 14;
  const borderMax = input.borderM * 24;
  const demoMin = input.demolition ? input.area * 10 : 0;
  const demoMax = input.demolition ? input.area * 18 : 0;
  const drainMin = input.drainage ? 350 : 0;
  const drainMax = input.drainage ? 900 : 0;
  const soilMin = input.difficultSoil ? input.area * 6 : 0;
  const soilMax = input.difficultSoil ? input.area * 12 : 0;

  const lines: BreakdownLine[] = [
    {
      key: "paving",
      label: "Bruģēšana ar materiāliem un pamata sagatavošanu",
      min: roundEuro(pavingMin),
      max: roundEuro(pavingMax),
      note: `${Math.round(BASE_MIN * load.min)}–${Math.round(BASE_MAX * load.max)} €/m² · ${labelForLoad(input.load).toLowerCase()}`,
    },
  ];

  if (materialMin > 0 || materialMax > 0) {
    lines.push({
      key: "material",
      label: labelForMaterial(input.material),
      min: roundEuro(materialMin),
      max: roundEuro(materialMax),
      note: `Piemaksa ${material.min}–${material.max} €/m²`,
    });
  }

  if (input.borderM > 0) {
    lines.push({
      key: "border",
      label: "Ceļa / ietves apmales ar materiāliem un betonēšanu",
      min: roundEuro(borderMin),
      max: roundEuro(borderMax),
      note: `${input.borderM} m × 14–24 €/m`,
    });
  }

  if (input.demolition) {
    lines.push({
      key: "demo",
      label: "Vecā seguma demontāža un izvešana",
      min: roundEuro(demoMin),
      max: roundEuro(demoMax),
      note: "10–18 €/m²",
    });
  }

  if (input.drainage) {
    lines.push({
      key: "drain",
      label: "Lietus ūdens notekas / trapu izbūve",
      min: drainMin,
      max: drainMax,
      note: "Aptuveni visam objektam, nevis par m²",
    });
  }

  if (input.difficultSoil) {
    lines.push({
      key: "soil",
      label: "Ģeotekstils un papildu smilts sarežģītā gruntī",
      min: roundEuro(soilMin),
      max: roundEuro(soilMax),
      note: "6–12 €/m²",
    });
  }

  const min = lines.reduce((sum, line) => sum + line.min, 0);
  const max = lines.reduce((sum, line) => sum + line.max, 0);
  const perM2Min = input.area > 0 ? min / input.area : 0;
  const perM2Max = input.area > 0 ? max / input.area : 0;

  const extras = [
    input.demolition ? "demontāža" : null,
    input.drainage ? "lietus ūdens novade" : null,
    input.difficultSoil ? "sarežģīta grunts" : null,
  ].filter(Boolean);

  const summary = [
    `${input.area} m²`,
    labelForMaterial(input.material),
    labelForLoad(input.load),
    `${input.borderM} m apmaļu`,
    labelForRegion(input.region),
    extras.length ? extras.join(", ") : null,
    `aptuveni ${formatRange(min, max)} bez PVN`,
  ]
    .filter(Boolean)
    .join(" · ");

  return { min, max, perM2Min, perM2Max, lines, summary };
}

export const DEFAULT_INPUT: CalculatorInput = normalizeInput({});
