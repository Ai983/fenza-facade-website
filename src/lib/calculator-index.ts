// The light list of facade calculators: what the /calculators hub cards, the routes and the
// sitemap need. The tools themselves, their page copy and their maths live in calculators.ts,
// which loads on demand (pages/CalculatorRoute.tsx). Keep this file small: the main script
// that every page downloads imports it.
//
// ADDING A CALCULATOR: an entry here, its details in DETAILS in calculators.ts (the type
// system insists), and its tool in TOOLS in pages/CalculatorPage.tsx.

export type CalculatorSlug =
  | "facade-glazing"
  | "glass-weight"
  | "cladding-panels"
  | "sealant-quantity"
  | "facade-unit-converter";

export interface CalculatorCard {
  slug: CalculatorSlug;
  /** Short name: cards, breadcrumb, enquiry context. */
  name: string;
  /** One line for the hub card. */
  blurb: string;
  /** What the visitor gets, for the hub card. */
  outputs: string[];
  /** Image keys in /public/images: the page hero (~1440-1670 px, <= ~110 KB) and the hub card
   *  (720x480 or 600x400, <= ~35 KB). The card is a separate light crop so the hub stays quick. */
  hero: string;
  card: string;
}

export const CALCULATOR_INDEX: CalculatorCard[] = [
  {
    slug: "facade-glazing",
    name: "Facade glazing calculator",
    blurb: "Vision and spandrel areas, window-to-wall ratio, pane counts and sizes.",
    outputs: ["Vision and spandrel area", "Window-to-wall ratio", "Panes to order", "Glass edge length"],
    hero: "calc-glazing-hero",
    card: "calc-glazing-card",
  },
  {
    slug: "glass-weight",
    name: "Glass weight calculator",
    blurb: "Per pane, per m² and per batch, for single, laminated and double-glazed glass.",
    outputs: ["Weight per m²", "Weight per pane", "Batch weight", "Total thickness"],
    hero: "calc-glass-hero",
    card: "calc-glass-card",
  },
  {
    slug: "cladding-panels",
    name: "Cladding panel calculator",
    blurb: "Panel count, blanks per sheet, sheets to order, yield and joint length.",
    outputs: ["Panel count", "Blanks per sheet", "Sheets to order", "Sheet yield"],
    hero: "calc-cladding-hero",
    card: "calc-cladding-card",
  },
  {
    slug: "sealant-quantity",
    name: "Sealant quantity calculator",
    blurb: "Litres of sealant for a joint, metres per cartridge, and packs to order.",
    outputs: ["Litres needed", "Metres per cartridge", "Cartridges", "Foil packs"],
    hero: "j-sealant-hero",
    card: "j-sealants-and-gaskets-in-facades",
  },
  {
    slug: "facade-unit-converter",
    name: "Facade unit converter",
    blurb: "U-value, R-value, wind pressure and speed, area, length, weight and temperature.",
    outputs: ["U-value and R-value", "kPa, Pa, psf, psi", "m², ft², mm, inch", "°C and °F"],
    hero: "j-uval-hero",
    card: "j-u-values-for-facades-what-the-number-includes",
  },
];

export const getCalculatorPaths = (): string[] => CALCULATOR_INDEX.map((c) => `/calculators/${c.slug}`);

export const CALCULATORS_NOTE =
  "Indicative quantities for early planning, not a design, a quotation or a compliance check. Quantities are confirmed against the approved drawings and the facade consultant's specification.";
