// Product data for the UK range. Source: ducapump.com/en product pages and the DUCA technical
// data sheets in /public/docs (checked 11 December 2026). Where the two disagree, the data sheet wins.

export type FamilySlug = "erp-circulator" | "home-booster" | "re-circulation" | "drainage";

export type Family = {
  slug: FamilySlug;
  name: string;
  /** Short line under the name in menus and cards. */
  tagline: string;
  intro: string;
  image?: string;
};

export type Stat = { label: string; value: string; unit: string };
export type Spec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  /** Full descriptive name used in titles and metadata. */
  fullName: string;
  family: FamilySlug;
  description: string;
  stats: [Stat, Stat];
  specs: Spec[];
  features?: string[];
  images: string[];
  drawing?: string;
  performance?: string;
  /** Not every product has an English data sheet yet. */
  datasheet?: string;
};

export const families: Family[] = [
  {
    slug: "erp-circulator",
    name: "ERP Circulator",
    tagline: "Circulation pumps",
    intro:
      "ErP-compliant, permanent-magnet circulators for heating, domestic hot water, underfloor and solar systems, from compact wet-rotor pumps to the COSMO XL.",
    image: "/products/cosmo-plus/1.webp",
  },
  {
    slug: "home-booster",
    name: "Home Booster",
    tagline: "Home booster pumps",
    intro: "Pressure boosting for household hot and cold water, with a built-in check valve and quiet variable-speed control.",
    image: "/products/force-master/1.webp",
  },
  {
    slug: "re-circulation",
    name: "Re-circulation",
    tagline: "Hot water return pumps",
    intro: "Compact pumps that keep hot water moving through the pipework, so it reaches the tap without waiting.",
    image: "/products/heat-master-l/1.webp",
  },
  {
    slug: "drainage",
    name: "Drainage",
    tagline: "Condensate pumps",
    intro:
      "Condensate drainage pumps for air-conditioning, refrigeration and condensing boiler equipment, where water cannot drain away by gravity.",
    image: "/products/drx300/1.webp",
  },
];

const ds = (slug: string) => `/docs/duca-${slug}-datasheet.pdf`;
const img = (slug: string, n: number) => Array.from({ length: n }, (_, i) => `/products/${slug}/${i + 1}.webp`);

const WET_ROTOR_DHW =
  "For domestic hot water systems, mixed-water underfloor heating, air-source and solar hot water circulation, and household hot and cold water pressurisation circuits.";

export const products: Product[] = [
  {
    slug: "tre3m-vd",
    name: "TRE3M VD",
    fullName: "DUCA TRE3M VD circulation pump",
    family: "erp-circulator",
    description: WET_ROTOR_DHW,
    stats: [
      { label: "Max. Flow Rate", value: "3.5", unit: "m³/h" },
      { label: "Max. Head", value: "8", unit: "m" },
    ],
    specs: [
      { label: "Max. Head", value: "8 m" },
      { label: "Max. Flow Rate", value: "3.5 m³/h" },
      { label: "Protection Level", value: "IP44" },
      { label: "Ambient Temperature", value: "0–40 °C" },
      { label: "Max. System Pressure", value: "10 bar" },
      { label: "Mains Connection", value: "220–240 V, 50–60 Hz" },
      { label: "Liquid Temperature", value: "2–95 °C" },
    ],
    images: img("tre3m-vd", 5),
    performance: "/products/tre3m-vd/performance.webp",
    datasheet: ds("tre3m-vd"),
  },
  {
    slug: "tre3l",
    name: "TRE3L",
    fullName: "DUCA TRE3L circulation pump",
    family: "erp-circulator",
    description: WET_ROTOR_DHW,
    stats: [
      { label: "Max. Flow Rate", value: "4.5", unit: "m³/h" },
      { label: "Max. Head", value: "9", unit: "m" },
    ],
    specs: [
      { label: "Max. Head", value: "9 m" },
      { label: "Max. Flow Rate", value: "4.5 m³/h" },
      { label: "Protection Level", value: "IP44" },
      { label: "Ambient Temperature", value: "0–40 °C" },
      { label: "Max. System Pressure", value: "10 bar" },
      { label: "Mains Connection", value: "220–240 V, 50–60 Hz" },
      { label: "Liquid Temperature", value: "2–95 °C" },
    ],
    images: img("tre3l", 5),
    performance: "/products/tre3l/performance.webp",
    datasheet: ds("tre3l"),
  },
  {
    slug: "cosmo",
    name: "COSMO",
    fullName: "DUCA COSMO variable-speed circulation pump",
    family: "erp-circulator",
    description:
      "A circulation pump with a built-in frequency converter, for underfloor heating, domestic hot water circulation, solar hot water systems and hot or cold water pressure boosting.",
    stats: [
      { label: "Max. Flow Rate", value: "10", unit: "m³/h" },
      { label: "Max. Head", value: "12", unit: "m" },
    ],
    specs: [
      { label: "Max. Head", value: "12 m" },
      { label: "Max. Flow Rate", value: "10 m³/h" },
      { label: "Liquid Temperature", value: "2–95 °C" },
      { label: "Mains Connection", value: "220–240 V, 50 or 60 Hz" },
      { label: "Max. Ambient Temperature", value: "40 °C" },
      { label: "Max. System Pressure", value: "10 bar" },
      { label: "Protection Level", value: "IP42" },
    ],
    features: [
      "EEI ≤ 0.23",
      "Permanent-magnet motor with intelligent frequency control",
      "Compact size, easy to install",
      "Proportional pressure, constant pressure and constant speed modes",
      "AUTO adapt and night-setback modes",
    ],
    images: img("cosmo", 2),
    drawing: "/products/cosmo/drawing.webp",
    performance: "/products/cosmo/performance.webp",
    datasheet: ds("cosmo"),
  },
  {
    slug: "cosmo-plus",
    name: "COSMO+",
    fullName: "DUCA COSMO+ variable-speed circulation pump",
    family: "erp-circulator",
    description:
      "The new-generation COSMO, with a frequency converter and control box built into the pump head. For underfloor heating, domestic hot water circulation, solar hot water systems and hot or cold water pressure boosting.",
    stats: [
      { label: "Max. Flow Rate", value: "12", unit: "m³/h" },
      { label: "Max. Head", value: "12", unit: "m" },
    ],
    specs: [
      { label: "Max. Head", value: "12 m" },
      { label: "Max. Flow Rate", value: "12 m³/h" },
      { label: "Protection Level", value: "IP44" },
      { label: "Max. Ambient Temperature", value: "40 °C" },
      { label: "Max. System Pressure", value: "10 bar" },
      { label: "Mains Connection", value: "220–240 V, 50 Hz" },
      { label: "Liquid Temperature", value: "2–95 °C" },
    ],
    features: [
      "Class A energy efficiency, EEI ≤ 0.21",
      "Permanent-magnet motor in a die-cast aluminium housing, with intelligent frequency control",
      "Compact design with the control box integrated in the pump head",
      "Proportional pressure, constant pressure and constant speed modes",
      "Low-noise operation",
    ],
    images: img("cosmo-plus", 5),
    performance: "/products/cosmo-plus/performance.webp",
    datasheet: ds("cosmo-plus"),
  },
  {
    slug: "cosmo-xl",
    name: "COSMO XL",
    fullName: "DUCA COSMO XL variable-speed circulation pump",
    family: "erp-circulator",
    description:
      "The COSMO XL adds head for larger heating and hot water circuits, with the control box integrated in the pump head.",
    stats: [
      { label: "Max. Flow Rate", value: "9.5", unit: "m³/h" },
      { label: "Max. Head", value: "15", unit: "m" },
    ],
    specs: [
      { label: "Max. Head", value: "15 m" },
      { label: "Max. Flow Rate", value: "9.5 m³/h" },
      { label: "Protection Level", value: "IP44" },
      { label: "Max. System Pressure", value: "10 bar" },
      { label: "Mains Connection", value: "220–240 V, 50 Hz" },
      { label: "Liquid Temperature", value: "2–95 °C" },
      { label: "Max. Ambient Temperature", value: "40 °C" },
    ],
    features: [
      "Class A energy efficiency",
      "Permanent-magnet motor in a die-cast aluminium housing, with intelligent frequency control",
      "Compact design with the control box integrated in the pump head",
      "Proportional pressure, constant pressure and constant speed modes",
      "Low-noise operation",
    ],
    images: img("cosmo-xl", 3),
    performance: "/products/cosmo-xl/performance.webp",
    datasheet: ds("cosmo-xl"),
  },
  {
    slug: "force-master",
    name: "Force Master",
    fullName: "DUCA Force Master home booster pump",
    family: "home-booster",
    description:
      "For residential hot water, underfloor heating, solar and air-source hot water circuits. Force Master boosts hot and cold water pressure for steady flow around the home.",
    stats: [
      { label: "Max. Flow Rate", value: "5.5", unit: "m³/h" },
      { label: "Max. Head", value: "45", unit: "m" },
    ],
    specs: [
      { label: "Max. Head", value: "45 m" },
      { label: "Max. Flow Rate", value: "5.5 m³/h" },
      { label: "Connection", value: "G1" },
      { label: "Liquid Temperature", value: "0–50 °C" },
      { label: "Mains Connection", value: "230 V AC, 50 Hz" },
      { label: "Max. Ambient Temperature", value: "40 °C" },
      { label: "Max. System Pressure", value: "10 bar" },
      { label: "Protection Level", value: "IP44" },
    ],
    features: [
      "Permanent-magnet synchronous motor",
      "Quiet operation, below 58 dB",
      "Energy-efficient variable-frequency control",
      "Standby consumption of 10 W or less",
      "Built-in check valve",
    ],
    images: img("force-master", 5),
    datasheet: ds("force-master"),
  },
  {
    slug: "heat-master",
    name: "Heat Master",
    fullName: "DUCA Heat Master hot water re-circulation pump",
    family: "re-circulation",
    description:
      "A compact variable-frequency pump for domestic hot water return lines. The canned motor has no mechanical seal, and ceramic bearings lubricated by the water keep it quiet and leak-free.",
    stats: [
      { label: "Max. Flow Rate", value: "0.5", unit: "m³/h" },
      { label: "Max. Head", value: "1.7", unit: "m" },
    ],
    specs: [
      { label: "Max. Head", value: "1.7 m" },
      { label: "Max. Flow Rate", value: "0.5 m³/h" },
      { label: "Connection", value: "G1/2" },
      { label: "Liquid Temperature", value: "2–75 °C" },
      { label: "Mains Connection", value: "230 V (−10% to +6%), 50/60 Hz" },
      { label: "Ambient Temperature", value: "−20 to +40 °C" },
      { label: "Max. System Pressure", value: "10 bar" },
      { label: "Protection Level", value: "IPX4" },
    ],
    features: [
      "Low noise and no leakage",
      "Brass pump body for corrosion resistance and durability",
      "Compact structure and easy installation",
      "Simple knob control",
      "Low power consumption",
    ],
    images: img("heat-master", 1),
    datasheet: ds("heat-master"),
  },
  {
    slug: "heat-master-l",
    name: "Heat Master L",
    fullName: "DUCA Heat Master L intelligent hot water return pump",
    family: "re-circulation",
    description:
      "Hot water the moment the tap opens. Heat Master L keeps the hot water line warm with intelligent temperature control, and starts by touch, remote control or water flow.",
    stats: [
      { label: "Max. Flow Rate", value: "1.6", unit: "m³/h" },
      { label: "Max. Head", value: "12", unit: "m" },
    ],
    specs: [
      { label: "Max. Head", value: "12 m" },
      { label: "Max. Flow Rate", value: "1.6 m³/h" },
      { label: "Connection", value: "G1/2" },
      { label: "Liquid Temperature", value: "2–70 °C" },
      { label: "Mains Connection", value: "230 V (−10% to +6%), 50/60 Hz" },
      { label: "Ambient Temperature", value: "−20 to +40 °C" },
      { label: "Max. System Pressure", value: "10 bar" },
      { label: "Protection Level", value: "IP21" },
    ],
    features: [
      "Immediate hot water supply, with no cold water run-off",
      "Intelligent, energy-saving constant temperature control",
      "Starts by touch, remote control or water-flow activation",
      "Works with gas, electric, solar and air-source water heaters and wall-hung boilers",
      "For pipe runs of 30–150 m with a minimum flow of 6 L/min",
      "Installs with or without a dedicated return pipe",
    ],
    images: img("heat-master-l", 1),
    datasheet: ds("heat-master-l"),
  },
  {
    slug: "drx20",
    name: "DRX20",
    fullName: "DUCA DRX20 condensate drainage pump",
    family: "drainage",
    description:
      "A compact condensate pump for wall-mounted split air-conditioning units, where condensate has to be pumped away. An overflow alarm and anti-backflow function keep it safe, and in normal operation it drains automatically once every 24 hours.",
    stats: [
      { label: "Max. Flow Rate", value: "20", unit: "l/h" },
      { label: "Max. Head", value: "15", unit: "m" },
    ],
    specs: [
      { label: "Max. Flow Rate", value: "20 l/h" },
      { label: "Max. Head", value: "15 m" },
      { label: "Mains Connection", value: "100–240 V AC, 50–60 Hz" },
      { label: "Max. Water Temperature", value: "70 °C" },
      { label: "Tank Capacity", value: "120 ml" },
      { label: "Sound Level", value: "17 dB(A) at 1 m" },
      { label: "Safety Switch", value: "3 A" },
    ],
    features: [
      "Overflow alarm",
      "Anti-backflow function",
      "Drains automatically every 24 hours, about 15 seconds each time",
      "For water at 0–70 °C",
      "Anti-mould white tank",
    ],
    images: img("drx20", 1),
  },
  {
    slug: "drx300",
    name: "DRX300",
    fullName: "DUCA DRX300 condensate drainage pump",
    family: "drainage",
    description:
      "Collects and pumps away condensate automatically from air-conditioning, refrigeration and dehumidifying equipment where gravity drainage is not possible or practical. Also suitable for high-efficiency condensing boilers and oil- and gas-fired condensing furnaces.",
    stats: [
      { label: "Max. Flow Rate", value: "250", unit: "l/h" },
      { label: "Max. Head", value: "4.6", unit: "m" },
    ],
    specs: [
      { label: "Max. Head", value: "4.6 m" },
      { label: "Max. Flow Rate", value: "250 l/h" },
      { label: "Power Consumption", value: "25 W" },
      { label: "Tank Capacity", value: "2.3 l" },
      { label: "Protection Level", value: "IP44" },
      { label: "Sound Level", value: "≤ 50 dB(A) at 1 m" },
      { label: "Max. Water Temperature", value: "60 °C" },
      { label: "Mains Connection", value: "110–240 V AC, 50–60 Hz" },
    ],
    features: [
      "Shaded-pole AC motor",
      "Automatic start and stop",
      "Overflow alarm and high-level water detection",
      "Thermal protection",
      "2.3 l clear, anti-mould tank for easy servicing",
      "Hall-effect level sensing for more precise drainage",
    ],
    images: img("drx300", 1),
  },
];

export const getFamily = (slug: string) => families.find((f) => f.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (family: FamilySlug) => products.filter((p) => p.family === family);
export const pad2 = (n: number) => String(n).padStart(2, "0");
