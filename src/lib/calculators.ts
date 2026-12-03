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
