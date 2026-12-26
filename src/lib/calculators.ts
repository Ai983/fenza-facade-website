// Facade calculators: page copy and the arithmetic behind each tool.
//
// Guardrails (docs/AFTER-EVERY-EDIT.md, section 3):
// - Envelope only. No MEP, interiors or fit-out tools.
// - No prices or rates, and nothing that reads as a design, a quotation or a code check.
// - Every number a result depends on is either typed in by the visitor or shown as an
//   editable assumption with its basis. Engineering should review the assumptions before launch.
//
// This file is loaded on demand (pages/CalculatorRoute.tsx). The hub, the routes and the
// Resources list use the light calculator-index.ts instead, so the main script stays small.
//
// The maths is pure (no window, no Date), so the server render and the first client render
// agree, and the prerendered HTML already carries a worked example from the defaults.

import type { FaqItem } from "./seo";
import { CALCULATOR_INDEX, type CalculatorCard, type CalculatorSlug } from "./calculator-index";

export { CALCULATORS_NOTE, type CalculatorSlug } from "./calculator-index";

export interface RelatedLink {
  to: string;
  label: string;
}

/** The full page data: the light card (calculator-index.ts) plus the copy only the page needs. */
export interface CalculatorMeta extends CalculatorCard {
  /** The <title> before the brand suffix: 43 characters or less. */
  seoTitle: string;
  /** Meta description: 120-160 characters. */
  description: string;
  /** h1, split so the accent can be set in italics. */
  lead: string;
  accent: string;
  intro: string;
  og: string;
  /** What the figures leave out. Shown on the page, word for word. */
  limits: string[];
  faq: FaqItem[];
  related: RelatedLink[];
}

type Details = Omit<CalculatorMeta, keyof CalculatorCard>;

const DETAILS: Record<CalculatorSlug, Details> = {

  "facade-glazing": {
    seoTitle: "Facade Glazing Calculator: Area and WWR",
    description:
      "Work out vision glass and spandrel areas, window-to-wall ratio, pane counts and glass edge length for a gridded facade elevation. Free, no sign-up.",
    lead: "Glazed area, panes and",
    accent: "window-to-wall ratio.",
    intro:
      "Enter an elevation, its floor heights and the module grid. You get vision and spandrel areas, the window-to-wall ratio, how many panes to order and the length of glass edge to seal, all worked out in front of you.",
    og: "/og/calc-facade-glazing.jpg",
    limits: [
      "Areas are measured to the module lines. The visible glass is smaller by the frame sightlines, so real glass areas come out a little lower.",
      "It assumes one repeating module and one vision height on every floor. Corners, entrances, double-height floors and odd bays need their own count.",
      "Spares are a simple percentage. The real spare and attic-stock quantity is agreed per project.",
      "It is not a design, a quotation or an energy-code check. Glass make-up, frame design and compliance are confirmed with the facade consultant.",
    ],
    faq: [
      {
        question: "What is the window-to-wall ratio?",
        answer:
          "It is the share of a wall that is vision glass: the glazed area divided by the gross wall area. Energy codes use it because glass usually lets in more heat than an insulated spandrel. This calculator measures both areas to the module lines.",
      },
      {
        question: "What is a spandrel panel?",
        answer:
          "A spandrel is the opaque part of a curtain wall, usually where it passes the slab edge and the ceiling void. Here it is everything on the elevation that is not vision glass.",
      },
      {
        question: "Why is the last module a different width?",
        answer:
          "If the elevation width is not an exact multiple of the module, the last bay takes what is left. The calculator shows that odd pane size separately so it is not ordered at the standard size.",
      },
      {
        question: "Does the calculator include glass prices?",
        answer:
          "No. It works out quantities only. Price depends on the glass make-up, coatings, sizes, quantities and the site, so it comes from a quotation against the drawings.",
      },
    ],
    related: [
      { to: "/glossary#spandrel", label: "Spandrel, in the glossary" },
      { to: "/journal/spandrel-panels-and-shadow-boxes-in-curtain-wall", label: "Spandrel panels and shadow boxes" },
      { to: "/journal/solar-control-glass-and-shading", label: "Solar-control glass and shading" },
      { to: "/systems/curtain-wall", label: "Curtain wall systems" },
      { to: "https://beeindia.gov.in/", label: "Bureau of Energy Efficiency (publisher of ECBC)" },
    ],
  },
  "glass-weight": {
    seoTitle: "Glass Weight Calculator for Facade Panes",
    description:
      "Find the weight of a facade glass pane and a whole batch: single, laminated and double-glazed make-ups, per pane and per square metre. Free, no sign-up.",
    lead: "What does the",
    accent: "glass weigh?",
    intro:
      "Pick the glass make-up, its thicknesses and the pane size. You get the weight per square metre, per pane and for the batch, useful for handling, hoisting and hardware questions early on.",
    og: "/og/calc-glass-weight.jpg",
    limits: [
      "Thicknesses are nominal. Real glass varies within its manufacturing tolerance, so the weighed pane can differ slightly.",
      "A double-glazed unit's spacer, desiccant and edge sealant are not included. The air or gas in the cavity weighs practically nothing.",
      "Frames, hardware, packaging and stillages are not included.",
      "The weight tells you nothing about strength. Glass thickness and make-up are chosen by the facade engineer for wind load, safety and span.",
    ],
    faq: [
      {
        question: "How heavy is glass per square metre?",
        answer:
          "Soda-lime glass weighs about 2,500 kg per cubic metre, so each millimetre of thickness adds about 2.5 kg per square metre. A 10 mm pane is about 25 kg/m². The calculator lets you change the density if your supplier gives a different figure.",
      },
      {
        question: "Does the interlayer in laminated glass add weight?",
        answer:
          "A little. A PVB interlayer is lighter than glass, at about 1,070 kg per cubic metre, so a 1.52 mm interlayer adds about 1.6 kg/m². It is included, and its density is editable for other interlayers.",
      },
      {
        question: "Does toughening change the weight?",
        answer:
          "No. Toughening and heat-strengthening change how the glass behaves and breaks, not its density or thickness, so the weight is the same as annealed glass of the same size.",
      },
    ],
    related: [
      { to: "/journal/how-facade-glass-thickness-is-chosen", label: "How facade glass thickness is chosen" },
      { to: "/journal/insulated-glass-units-what-is-inside", label: "Insulated glass units: what is inside" },
      { to: "/journal/glass-on-site-handling-storage-and-protection", label: "Glass on site: handling and storage" },
      { to: "/glossary#laminated-glass", label: "Laminated glass, in the glossary" },
    ],
  },
  "cladding-panels": {
    seoTitle: "ACP Cladding Panel and Sheet Calculator",
    description:
      "Estimate cladding panels, folded blank size, blanks per sheet, sheets to order, sheet yield and joint length for ACP or aluminium cladding. Free, no sign-up.",
    lead: "Panels, sheets and",
    accent: "how much is offcut.",
    intro:
      "Enter the wall, the openings, the panel module and the joint. You get the panel count, the folded blank each panel is cut from, how many blanks fit on a sheet, the sheets to order and how much of each sheet is used.",
    og: "/og/calc-cladding-panels.jpg",
    limits: [
      "Panels are counted by area, so cut panels around openings, corners and edges are only approximated. The real count comes from the panel schedule in the shop drawings.",
      "Every panel is assumed to be the same size and to be cut from the same sheet size.",
      "Blanks are nested in a simple grid, without mixing sizes or turning individual pieces. A nesting program usually does better.",
      "Sub-frame, brackets, fixings and sealant are not counted. It is not a design or a quotation.",
    ],
    faq: [
      {
        question: "Why is the blank bigger than the panel?",
        answer:
          "A cassette or tray panel is folded at its edges, so the flat piece it is cut from is the face size plus a return on every side. Set the return to zero for flat sheets that are not folded.",
      },
      {
        question: "What is sheet yield?",
        answer:
          "The share of each purchased sheet that ends up in panels. The rest is offcut. Choosing a panel module that nests well on the sheet size is one of the simplest ways to cut waste.",
      },
      {
        question: "What sheet size should I use?",
        answer:
          "The default, 1,220 × 2,440 mm, is a common composite panel sheet size, but suppliers offer other widths and lengths, and some cut to order. Use the sizes your supplier actually offers.",
      },
    ],
    related: [
      { to: "/journal/acp-vs-solid-aluminium-cladding", label: "ACP vs. solid aluminium cladding" },
      { to: "/journal/terracotta-hpl-or-acp-cladding", label: "Terracotta, HPL or ACP cladding" },
      { to: "/glossary#cassette", label: "Cassette, in the glossary" },
      { to: "/systems/cladding", label: "Metal and composite cladding" },
    ],
  },
  "sealant-quantity": {
    seoTitle: "Sealant Quantity Calculator for Facades",
    description:
      "Work out how much sealant a facade joint needs: litres from joint width, depth and length, metres per cartridge, and cartridges or foil packs to order.",
    lead: "How much sealant",
    accent: "does the joint need?",
    intro:
      "Enter the joint width, depth and total length. You get the volume in litres, how far one pack goes, and how many cartridges or foil packs to order, with the working shown.",
    og: "/og/j-sealants-and-gaskets-in-facades.jpg",
    limits: [
      "It assumes a rectangular joint filled completely. Tooled, concave or triangular fillet joints use less.",
      "It counts quantity only. Joint width, depth, backing and the sealant itself are set by the sealant manufacturer and the facade consultant.",
      "Pack sizes vary by supplier. Use the volume printed on the pack you are buying.",
      "Wastage depends on the site, the gun and the people applying it. The real allowance is agreed per project.",
    ],
    faq: [
      {
        question: "How much sealant does one metre of joint take?",
        answer:
          "Multiply the joint width by its depth in millimetres: the result is millilitres per metre. A 12 mm wide, 6 mm deep joint takes 72 ml per metre, before wastage.",
      },
      {
        question: "How far does one cartridge go?",
        answer:
          "Divide the pack volume in millilitres by width times depth in millimetres. A 300 ml cartridge in a 12 by 6 mm joint covers about 4.2 metres.",
      },
      {
        question: "What is the difference between a cartridge and a foil pack?",
        answer:
          "Both hold sealant for a gun. A cartridge is a rigid tube; a foil pack is a soft sausage that goes in an open-barrel gun. Sizes vary by supplier, so the calculator lets you set them.",
      },
    ],
    related: [
      { to: "/journal/sealants-and-gaskets-in-facades", label: "Sealants and gaskets in facades" },
      { to: "/glossary#sealant-joint", label: "Sealant joint, in the glossary" },
      { to: "/calculators/facade-glazing", label: "Facade glazing calculator (glass edge length)" },
      { to: "/journal/movement-joints-in-facades", label: "Movement joints in facades" },
    ],
  },
  "facade-unit-converter": {
    seoTitle: "Facade Unit Converter: U-value, kPa, psf",
    description:
      "Convert facade units both ways: U-value and R-value, wind pressure (kPa, Pa, psf, psi), wind speed, area, length, weight per area and temperature.",
    lead: "Convert facade units,",
    accent: "metric and imperial.",
    intro:
      "Pick what you are converting and type a value. Every unit of that quantity updates at once, using the standard conversion factors shown below.",
    og: "/og/j-u-values-for-facades-what-the-number-includes.jpg",
    limits: [
      "It converts units only. It does not turn wind speed into wind pressure: that needs the design standard and site factors.",
      "Results are rounded for display. The factors themselves come from the exact definitions of the units.",
      "A U-value or R-value means little without knowing what it covers: centre of glass, the whole window, or the whole wall.",
    ],
    faq: [
      {
        question: "How do I convert a U-value from imperial to metric?",
        answer:
          "Multiply the value in BTU/h·ft²·°F by 5.678 to get W/m²K. To go the other way, multiply W/m²K by 0.1761.",
      },
      {
        question: "What is 1 kPa in psf?",
        answer: "1 kPa is about 20.89 pounds per square foot (psf). 1 psf is about 47.88 pascals.",
      },
      {
        question: "Is wind pressure the same as wind speed?",
        answer:
          "No. Wind speed is how fast the air moves; wind pressure is the force it puts on a surface. Turning one into the other needs the design standard and the site factors, which a unit converter does not do.",
      },
    ],
    related: [
      { to: "/journal/u-values-for-facades-what-the-number-includes", label: "U-values for facades: what the number includes" },
      { to: "/journal/wind-load-on-facades-what-it-means", label: "Wind load on facades: what it means" },
      { to: "/glossary#u-value", label: "U-value, in the glossary" },
      { to: "/glossary#wind-load", label: "Wind load, in the glossary" },
      { to: "https://www.nist.gov/pml/special-publication-811", label: "NIST SP 811: the unit definitions used here" },
    ],
  },
};

export const CALCULATORS: CalculatorMeta[] = CALCULATOR_INDEX.map((c) => ({ ...c, ...DETAILS[c.slug] }));

export const CALCULATOR_BY_SLUG: Record<string, CalculatorMeta> = Object.fromEntries(
  CALCULATORS.map((c) => [c.slug, c])
);

// ---------------------------------------------------------------------------
// Formatting (deterministic: no Intl, so the server and the browser print the same text)

export function fmt(n: number, dp = 0): string {
  if (!Number.isFinite(n)) return "–";
  const [int, dec] = Math.abs(n).toFixed(dp).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${n < 0 ? "−" : ""}${grouped}${dec ? `.${dec}` : ""}`;
}

/** Rounds up, ignoring floating-point dust (3.0000000001 is 3, not 4). */
const ceilSafe = (x: number) => Math.ceil(x - 1e-9);
const floorSafe = (x: number) => Math.floor(x + 1e-9);

// ---------------------------------------------------------------------------
// 1. Facade glazing

export interface GlazingInput {
  width: number; // m
  floors: number;
  floorHeight: number; // m
  module: number; // m
  visionHeight: number; // m
  spares: number; // %
  wwrLimit: number; // %
}

export const GLAZING_DEFAULTS: GlazingInput = {
  width: 30,
  floors: 6,
  floorHeight: 3.6,
  module: 1.5,
  visionHeight: 2.4,
  spares: 5,
  wwrLimit: 40,
};

export function calcGlazing(i: GlazingInput) {
  const vision = Math.min(i.visionHeight, i.floorHeight);
  const visionCapped = i.visionHeight > i.floorHeight;
  const spandrelH = i.floorHeight - vision;
  const fullBays = floorSafe(i.width / i.module);
  const remainder = i.width - fullBays * i.module;
  const oddBay = remainder > 0.001 ? remainder : 0;
  const baysPerFloor = fullBays + (oddBay ? 1 : 0);

  const grossArea = i.width * i.floorHeight * i.floors;
  const visionArea = i.width * vision * i.floors;
  const spandrelArea = grossArea - visionArea;
  const wwr = grossArea > 0 ? (visionArea / grossArea) * 100 : 0;

  const panes = baysPerFloor * i.floors;
  const panesToOrder = ceilSafe(panes * (1 + i.spares / 100));
  const hasSpandrel = spandrelH > 0.001;
  const spandrels = hasSpandrel ? panes : 0;
  const spandrelsToOrder = hasSpandrel ? panesToOrder : 0;
  const edgePerPane = 2 * (i.module + vision);
  const edgeLength = i.floors * (fullBays * edgePerPane + (oddBay ? 2 * (oddBay + vision) : 0));

  return {
    vision,
    visionCapped,
    spandrelH,
    fullBays,
    oddBay,
    baysPerFloor,
    grossArea,
    visionArea,
    spandrelArea,
    wwr,
    overLimit: i.wwrLimit > 0 && wwr > i.wwrLimit + 1e-9,
    panes,
    panesToOrder,
    hasSpandrel,
    spandrels,
    spandrelsToOrder,
    edgePerPane,
    edgeLength,
  };
}

// ---------------------------------------------------------------------------
// 2. Glass weight

export type MakeUp = "single" | "laminated" | "dgu" | "dgu-lam";

export const MAKE_UPS: { id: MakeUp; label: string; layers: string }[] = [
  { id: "single", label: "Single pane", layers: "one sheet of glass" },
  { id: "laminated", label: "Laminated", layers: "two plies bonded by an interlayer" },
  { id: "dgu", label: "Double-glazed unit", layers: "two panes with a sealed cavity" },
  { id: "dgu-lam", label: "Double-glazed, laminated inner", layers: "an outer pane and a laminated inner pane" },
];

/** Common nominal float glass thicknesses, mm. */
export const GLASS_THICKNESSES = [3, 4, 5, 6, 8, 10, 12, 15, 19];
/** PVB interlayers come in multiples of 0.38 mm. */
export const INTERLAYERS = [0.38, 0.76, 1.14, 1.52, 2.28];

export interface GlassInput {
  width: number; // mm
  height: number; // mm
  quantity: number;
  makeUp: MakeUp;
  g1: number; // mm
  g2: number; // mm
  g3: number; // mm
  interlayer: number; // mm
  glassDensity: number; // kg/m³
  interlayerDensity: number; // kg/m³
}

export const GLASS_DEFAULTS: GlassInput = {
  width: 1500,
  height: 2400,
  quantity: 20,
  makeUp: "dgu-lam",
  g1: 6,
  g2: 5,
  g3: 5,
  interlayer: 1.52,
  glassDensity: 2500,
  interlayerDensity: 1070,
};

/** Which thickness fields a make-up uses, with their labels, outside to inside. */
export function glassLayers(m: MakeUp): { key: "g1" | "g2" | "g3" | "interlayer"; label: string }[] {
  switch (m) {
    case "single":
      return [{ key: "g1", label: "Glass" }];
    case "laminated":
      return [
        { key: "g1", label: "Outer ply" },
        { key: "interlayer", label: "Interlayer" },
        { key: "g2", label: "Inner ply" },
      ];
    case "dgu":
      return [
        { key: "g1", label: "Outer pane" },
        { key: "g2", label: "Inner pane" },
      ];
    case "dgu-lam":
      return [
        { key: "g1", label: "Outer pane" },
        { key: "g2", label: "Inner ply 1" },
        { key: "interlayer", label: "Interlayer" },
        { key: "g3", label: "Inner ply 2" },
      ];
  }
}

export function calcGlass(i: GlassInput) {
  const layers = glassLayers(i.makeUp);
  const glassMm = layers.filter((l) => l.key !== "interlayer").reduce((s, l) => s + i[l.key], 0);
  const interlayerMm = layers.some((l) => l.key === "interlayer") ? i.interlayer : 0;
  const glassPerM2 = (glassMm * i.glassDensity) / 1000;
  const interlayerPerM2 = (interlayerMm * i.interlayerDensity) / 1000;
  const perM2 = glassPerM2 + interlayerPerM2;
  const area = (i.width * i.height) / 1e6;
  const perPane = perM2 * area;
  return {
    glassMm,
    interlayerMm,
    glassPerM2,
    interlayerPerM2,
    perM2,
    area,
    totalArea: area * i.quantity,
    perPane,
    total: perPane * i.quantity,
  };
}

// ---------------------------------------------------------------------------
// 3. Cladding panels

export interface CladdingInput {
  wallWidth: number; // m
  wallHeight: number; // m
  openings: number; // m²
  panelWidth: number; // mm
  panelHeight: number; // mm
  joint: number; // mm
  sheetWidth: number; // mm
  sheetLength: number; // mm
  fold: number; // mm, return per edge
  spares: number; // %
}

export const CLADDING_DEFAULTS: CladdingInput = {
  wallWidth: 12,
  wallHeight: 9,
  openings: 10,
  panelWidth: 1100,
  panelHeight: 1100,
  joint: 10,
  sheetWidth: 1220,
  sheetLength: 2440,
  fold: 25,
  spares: 5,
};

export function calcCladding(i: CladdingInput) {
  const grossArea = i.wallWidth * i.wallHeight;
  const netArea = Math.max(grossArea - i.openings, 0);
  const pitchW = i.panelWidth + i.joint;
  const pitchH = i.panelHeight + i.joint;
  const pitchArea = (pitchW * pitchH) / 1e6;
  const panels = pitchArea > 0 ? ceilSafe(netArea / pitchArea) : 0;
  const panelsToMake = ceilSafe(panels * (1 + i.spares / 100));

  const blankW = i.panelWidth + 2 * i.fold;
  const blankH = i.panelHeight + 2 * i.fold;
  const fitA = floorSafe(i.sheetWidth / blankW) * floorSafe(i.sheetLength / blankH);
  const fitB = floorSafe(i.sheetWidth / blankH) * floorSafe(i.sheetLength / blankW);
  const perSheet = Math.max(fitA, fitB);
  const sheets = perSheet > 0 ? ceilSafe(panelsToMake / perSheet) : 0;
  const sheetArea = (i.sheetWidth * i.sheetLength) / 1e6;
  const boughtArea = sheets * sheetArea;
  const blankArea = (blankW * blankH) / 1e6;
  const yieldPct = boughtArea > 0 ? ((panelsToMake * blankArea) / boughtArea) * 100 : 0;
  const jointLength = (panels * (pitchW + pitchH)) / 1000;

  return {
    grossArea,
    netArea,
    pitchW,
    pitchH,
    pitchArea,
    panels,
    panelsToMake,
    blankW,
    blankH,
    perSheet,
    sheets,
    sheetArea,
    boughtArea,
    blankArea,
    yieldPct,
    jointLength,
  };
}

// ---------------------------------------------------------------------------
// 4. Sealant quantity

export interface SealantInput {
  width: number; // mm
  depth: number; // mm
  length: number; // m
  wastage: number; // %
  cartridge: number; // ml
  foil: number; // ml
}

export const SEALANT_DEFAULTS: SealantInput = { width: 12, depth: 6, length: 100, wastage: 10, cartridge: 300, foil: 600 };

export function calcSealant(i: SealantInput) {
  const mlPerMetre = i.width * i.depth; // mm × mm × 1 m = ml
  const netLitres = (mlPerMetre * i.length) / 1000;
  const grossLitres = netLitres * (1 + i.wastage / 100);
  return {
    mlPerMetre,
    netLitres,
    grossLitres,
    metresPerCartridge: i.cartridge / mlPerMetre,
    metresPerFoil: i.foil / mlPerMetre,
    cartridges: ceilSafe((grossLitres * 1000) / i.cartridge),
    foils: ceilSafe((grossLitres * 1000) / i.foil),
  };
}

// ---------------------------------------------------------------------------
// 5. Unit converter. Factors come from exact definitions (NIST SP 811), not rounded constants.

const FT = 0.3048;
const INCH = 0.0254;
const LB = 0.45359237;
const LBF = LB * 9.80665;
const BTU = 1055.05585262; // International Table BTU, J
const U_IP = BTU / 3600 / (FT * FT) / (5 / 9); // 1 BTU/(h·ft²·°F) in W/(m²·K) = 5.678263

export interface UnitDef {
  id: string;
  label: string;
  /** Value of 1 of this unit in the quantity's base unit (linear quantities). */
  factor: number;
}

export interface Quantity {
  id: string;
  label: string;
  units: UnitDef[];
  /** Temperature is not a plain factor; handled separately. */
  affine?: boolean;
}

export const QUANTITIES: Quantity[] = [
  {
    id: "pressure",
    label: "Wind pressure",
    units: [
      { id: "kpa", label: "kPa", factor: 1000 },
      { id: "pa", label: "Pa (N/m²)", factor: 1 },
      { id: "psf", label: "psf (lbf/ft²)", factor: LBF / (FT * FT) },
      { id: "psi", label: "psi (lbf/in²)", factor: LBF / (INCH * INCH) },
    ],
  },
  {
    id: "speed",
    label: "Wind speed",
    units: [
      { id: "ms", label: "m/s", factor: 1 },
      { id: "kmh", label: "km/h", factor: 1 / 3.6 },
      { id: "mph", label: "mph", factor: 1609.344 / 3600 },
    ],
  },
  {
    id: "uvalue",
    label: "U-value",
    units: [
      { id: "si", label: "W/m²K", factor: 1 },
      { id: "ip", label: "BTU/h·ft²·°F", factor: U_IP },
    ],
  },
  {
    id: "rvalue",
    label: "R-value",
    units: [
      { id: "si", label: "m²K/W", factor: 1 },
      { id: "ip", label: "h·ft²·°F/BTU", factor: 1 / U_IP },
    ],
  },
  {
    id: "area",
    label: "Area",
    units: [
      { id: "m2", label: "m²", factor: 1 },
      { id: "ft2", label: "ft²", factor: FT * FT },
    ],
  },
  {
    id: "length",
    label: "Length",
    units: [
      { id: "mm", label: "mm", factor: 0.001 },
      { id: "m", label: "m", factor: 1 },
      { id: "in", label: "inch", factor: INCH },
      { id: "ft", label: "ft", factor: FT },
    ],
  },
  {
    id: "weight",
    label: "Weight per area",
    units: [
      { id: "kgm2", label: "kg/m²", factor: 1 },
      { id: "lbft2", label: "lb/ft²", factor: LB / (FT * FT) },
    ],
  },
  {
    id: "temperature",
    label: "Temperature",
    affine: true,
    units: [
      { id: "c", label: "°C", factor: 1 },
      { id: "f", label: "°F", factor: 1 },
    ],
  },
];

export const QUANTITY_BY_ID: Record<string, Quantity> = Object.fromEntries(QUANTITIES.map((q) => [q.id, q]));

/** Convert `value` in unit `from` to every unit of quantity `q`. */
export function convertAll(q: Quantity, from: string, value: number): { unit: UnitDef; value: number }[] {
  if (q.affine) {
    const c = from === "f" ? ((value - 32) * 5) / 9 : value;
    return q.units.map((u) => ({ unit: u, value: u.id === "f" ? (c * 9) / 5 + 32 : c }));
  }
  const src = q.units.find((u) => u.id === from) ?? q.units[0];
  const base = value * src.factor;
  return q.units.map((u) => ({ unit: u, value: base / u.factor }));
}

/** Readable number: 4 significant figures, thousands separators, no Intl (server = browser). */
export function fmtSig(n: number): string {
  if (!Number.isFinite(n)) return "–";
  if (n === 0) return "0";
  const a = Math.abs(n);
  const dp = a >= 1000 ? 0 : Math.max(0, 3 - Math.floor(Math.log10(a)));
  return fmt(Number(n.toFixed(Math.min(dp, 6))), Math.min(dp, 6)).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
}
