// Facade quotation request (/facade-quotation; internally "RFQ"): the questions, their options and the
// text sent to Fenza. Named for search: Indian buyers type "<product> quotation"; "RFQ" searches look for
// downloadable formats, which this page deliberately does not give (runbook 6e).
//
// Rules (docs/AFTER-EVERY-EDIT.md, section 6e):
// - SEND-ONLY. The assembled RFQ is never rendered, copied, printed or downloaded; it only goes to
//   Fenza through the enquiry pipeline. It could otherwise be reused to brief other suppliers.
// - Nothing here may need checking by Fenza's design team. Option lists come from data already on
//   the site (SYSTEMS, SECTORS, LOCATION_INDEX, the Testing page) or from public industry terms.
//   Number fields start empty and are only sanity-checked: no targets, no recommended values.
// - The hints restate the Journal guide "What to send a facade manufacturer" (already published).
// - Every question is optional and has a "not known yet" answer: the guide's advice is to send what
//   you have and say what is undecided.

import { SYSTEMS, SYSTEM_CATEGORIES } from "./systems";
import { SECTORS } from "./sectors";
import { LOCATION_INDEX } from "./location-index";
import type { FaqItem } from "./seo";

export const RFQ_PATH = "/facade-quotation";
export const RFQ_GUIDE_PATH = "/journal/what-to-send-a-facade-manufacturer";

export interface Option {
  value: string;
  label: string;
}

export const NOT_KNOWN = "not-known";
const notKnown = (label = "Not known yet"): Option => ({ value: NOT_KNOWN, label });

export const CITY_OPTIONS: Option[] = [
  ...LOCATION_INDEX.map((l) => ({ value: l.slug, label: l.city })),
  { value: "other", label: "Other city" },
];

export const BUILDING_OPTIONS: Option[] = [
  ...SECTORS.map((s) => ({ value: s.slug, label: s.title })),
  { value: "other", label: "Other" },
];

export const STAGE_OPTIONS: Option[] = [
  { value: "concept", label: "Concept / early design" },
  { value: "tender", label: "Tender drawings ready" },
  { value: "construction", label: "Under construction" },
  { value: "refurbishment", label: "Existing building (refurbishment)" },
];

export const SYSTEM_GROUPS = SYSTEM_CATEGORIES.map((category) => ({
  category,
  systems: SYSTEMS.filter((s) => s.category === category).map((s) => ({ value: s.slug, label: s.name })),
}));

export const DOCUMENT_OPTIONS: Option[] = [
  { value: "elevations", label: "Elevations and sections (PDF or DWG)" },
  { value: "revision", label: "The latest drawing revision is identified" },
  { value: "areas", label: "Facade areas by type" },
  { value: "specification", label: "Facade consultant's specification and reference standards" },
  { value: "structure", label: "Structural and slab-edge details" },
];

export const TEST_OPTIONS: Option[] = [
  { value: "air", label: "Air leakage (e.g. ASTM E283)" },
  { value: "water", label: "Water penetration (e.g. ASTM E331)" },
  { value: "structural", label: "Structural / wind load (e.g. ASTM E330)" },
  { value: "mockup", label: "Performance mock-up" },
  { value: NOT_KNOWN, label: "Not specified yet" },
];

export const GLASS_TYPE_OPTIONS: Option[] = [
  { value: "toughened", label: "Toughened, single pane" },
  { value: "laminated", label: "Laminated" },
  { value: "dgu", label: "Double-glazed unit" },
  { value: "as-spec", label: "As per the specification" },
  notKnown("Not decided"),
];

export const COATING_OPTIONS: Option[] = [
  { value: "clear", label: "Clear" },
  { value: "tinted", label: "Tinted" },
  { value: "reflective", label: "Reflective" },
  { value: "low-e", label: "Low-E" },
  notKnown("Not decided"),
];

export const FINISH_OPTIONS: Option[] = [
  { value: "anodised", label: "Anodised" },
  { value: "powder", label: "Powder-coated" },
  { value: "pvdf", label: "PVDF" },
  notKnown("Not decided"),
];

export const STRUCTURE_OPTIONS: Option[] = [
  { value: "concrete", label: "Concrete" },
  { value: "steel", label: "Steel" },
  { value: "mixed", label: "Concrete and steel" },
  notKnown(),
];

export const ACCESS_OPTIONS: Option[] = [
  { value: "scaffold", label: "Scaffold" },
  { value: "cradle", label: "Cradle" },
  { value: "bmu", label: "Building maintenance unit" },
  notKnown("Not decided"),
];

export const STORAGE_OPTIONS: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  notKnown(),
];

export const PEOPLE_OPTIONS: Option[] = [
  { value: "architect", label: "Architect" },
  { value: "consultant", label: "Facade consultant" },
  { value: "contractor", label: "Main contractor" },
];

export interface RfqAnswers {
  projectName: string;
  city: string;
  cityOther: string;
  building: string;
  buildingOther: string;
  storeys: string;
  height: string;
  floorHeight: string;
  stage: string;
  systems: string[];
  systemsNotSure: boolean;
  quantities: Record<string, string>;
  documents: string[];
  windLoad: string;
  windNotSet: boolean;
  tests: string[];
  uValue: string;
  shgc: string;
  acoustic: string;
  fire: string;
  glassType: string;
  coating: string;
  glassNote: string;
  finish: string;
  colour: string;
  structure: string;
  access: string;
  storage: string;
  quoteBy: string;
  mockupBy: string;
  siteStart: string;
  budget: string;
  people: string[];
  peopleNames: string;
}

export const EMPTY_ANSWERS: RfqAnswers = {
  projectName: "",
  city: "",
  cityOther: "",
  building: "",
  buildingOther: "",
  storeys: "",
  height: "",
  floorHeight: "",
  stage: "",
  systems: [],
  systemsNotSure: false,
  quantities: {},
  documents: [],
  windLoad: "",
  windNotSet: false,
  tests: [],
  uValue: "",
  shgc: "",
  acoustic: "",
  fire: "",
  glassType: "",
  coating: "",
  glassNote: "",
  finish: "",
  colour: "",
  structure: "",
  access: "",
  storage: "",
  quoteBy: "",
  mockupBy: "",
  siteStart: "",
  budget: "",
  people: [],
  peopleNames: "",
};

/** Sanity limits only (catch typos), never targets. Empty is always fine. */
export const NUMBER_LIMITS = {
  storeys: { min: 1, max: 200, integer: true },
  height: { min: 1, max: 1000 },
  floorHeight: { min: 1, max: 30 },
  windLoad: { min: 0.1, max: 20 },
  uValue: { min: 0.1, max: 10 },
  shgc: { min: 0.01, max: 1 },
  acoustic: { min: 1, max: 80 },
} as const;
export type NumberKey = keyof typeof NUMBER_LIMITS;

export function numberError(key: NumberKey, raw: string): string {
  const t = raw.trim();
  if (!t) return "";
  const n = Number(t);
  const lim = NUMBER_LIMITS[key];
  if (!Number.isFinite(n)) return "Enter a number, or leave it empty.";
  if ("integer" in lim && lim.integer && !Number.isInteger(n)) return "Enter a whole number.";
  if (n < lim.min || n > lim.max) return `Check this value: expected between ${lim.min} and ${lim.max}.`;
  return "";
}

export interface RfqSection {
  id: string;
  title: string;
  /** A line from the Journal guide, shown while the section is open. */
  hint: string;
  answered: (a: RfqAnswers) => boolean;
}

const filled = (...v: string[]) => v.some((x) => x.trim() !== "");

export const RFQ_SECTIONS: RfqSection[] = [
  {
    id: "project",
    title: "The project",
    hint: "The building's location and height let wind pressure and exposure be assessed.",
    answered: (a) => filled(a.projectName, a.city, a.building, a.storeys, a.height, a.floorHeight, a.stage),
  },
  {
    id: "systems",
    title: "Systems needed",
    hint: "Not sure which systems fit? The system selector points to the families worth a closer look.",
    answered: (a) => a.systems.length > 0 || a.systemsNotSure,
  },
  {
    id: "quantities",
    title: "Quantities",
    hint: "Facade areas by type let a manufacturer give a measured scope rather than a guess.",
    answered: (a) => Object.values(a.quantities).some((q) => q.trim() !== ""),
  },
  {
    id: "documents",
    title: "Drawings and documents",
    hint: "A price from concept drawings is a budget, not a firm quote. Say which drawing revision you have.",
    answered: (a) => a.documents.length > 0,
  },
  {
    id: "performance",
    title: "Performance and testing",
    hint: "If your structural engineer has not set the design wind load yet, say so.",
    answered: (a) => filled(a.windLoad, a.uValue, a.shgc, a.acoustic, a.fire) || a.windNotSet || a.tests.length > 0,
  },
  {
    id: "glass",
    title: "Glass",
    hint: "Glass intent means type, thickness, coatings and colour, or the specification reference.",
    answered: (a) => filled(a.glassType, a.coating, a.glassNote),
  },
  {
    id: "finish",
    title: "Frame finish",
    hint: "Anodised, powder-coated or PVDF: the Journal compares the three.",
    answered: (a) => filled(a.finish, a.colour),
  },
  {
    id: "site",
    title: "Structure and site",
    hint: "Whether the structure is concrete or steel, and how the site is accessed, shape the fixing and installation.",
    answered: (a) => filled(a.structure, a.access, a.storage),
  },
  {
    id: "programme",
    title: "Programme, budget and people",
    hint: "Say when the mock-up and site work need to happen, and who else is involved.",
    answered: (a) => filled(a.quoteBy, a.mockupBy, a.siteStart, a.budget, a.peopleNames) || a.people.length > 0,
  },
];

export const RFQ_FAQ: FaqItem[] = [
  {
    question: "What should a facade quotation request include?",
    answer:
      "The project and its location, the systems needed, rough quantities, the drawings you have, performance and testing requirements, glass, frame finish, structure and site access, and the programme. Send what you have and say what is undecided.",
  },
  {
    question: "What if I don't have drawings yet?",
    answer:
      "Send what you have and say what is undecided. A partial package is still enough for a first scope and a budget range, but a price from concept drawings is a budget, not a firm quote.",
  },
  {
    question: "Do I need a facade consultant first?",
    answer:
      "No. Every question here is optional. If there is a facade consultant on the project, tell us who it is: their specification usually settles performance questions early.",
  },
  {
    question: "Can I download a copy of my request?",
    answer:
      "No. This page sends your answers straight to Fenza and does not produce a document to download.",
  },
  {
    question: "What happens after I send it?",
    answer:
      "We review your requirements and get in touch. This form cannot take files, so if you have drawings we will ask you to send them.",
  },
];

// ---------------------------------------------------------------------------
// The text sent to Fenza (only ever placed in the enquiry payload; never rendered on the page)

const label = (opts: Option[], v: string) => opts.find((o) => o.value === v)?.label ?? v;
const labels = (opts: Option[], vs: string[]) => vs.map((v) => label(opts, v)).join(", ");
const systemName = (slug: string) => SYSTEMS.find((s) => s.slug === slug)?.name ?? slug;

export function cityName(a: RfqAnswers): string | undefined {
  if (a.city === "other") return a.cityOther.trim() || undefined;
  return CITY_OPTIONS.find((o) => o.value === a.city && o.value !== "other")?.label;
}

export function buildRfqText(a: RfqAnswers): string {
  const out: string[] = ["--- Facade quotation request (fenzafacade.com/facade-quotation) ---"];
  const section = (title: string, lines: (string | false | undefined)[]) => {
    const kept = lines.filter((l): l is string => typeof l === "string" && l.trim() !== "");
    out.push("", `${title}:`, ...(kept.length ? kept.map((l) => `- ${l}`) : ["- Not provided"]));
  };
  const v = (s: string) => s.trim();
  const systems = [...new Set(a.systems)]; // never repeat a system, whatever the UI sends

  section("Project", [
    v(a.projectName) && `Name: ${v(a.projectName)}`,
    a.city && `City: ${cityName(a) ?? "Other (not named)"}`,
    a.building && `Building type: ${a.building === "other" ? v(a.buildingOther) || "Other" : label(BUILDING_OPTIONS, a.building)}`,
    v(a.storeys) && `Storeys: ${v(a.storeys)}`,
    v(a.height) && `Height: ${v(a.height)} m`,
    v(a.floorHeight) && `Floor-to-floor height: ${v(a.floorHeight)} m`,
    a.stage && `Stage: ${label(STAGE_OPTIONS, a.stage)}`,
  ]);
  section("Systems", [
    systems.length > 0 && systems.map(systemName).join(", "),
    a.systemsNotSure && "Not sure yet which systems fit",
  ]);
  section(
    "Quantities",
    systems.map((s) => v(a.quantities[s] ?? "") && `${systemName(s)}: ${v(a.quantities[s])}`)
      .concat(v(a.quantities.total ?? "") ? [`Total facade area: ${v(a.quantities.total)}`] : [])
  );
  section("Drawings and documents available", [a.documents.length > 0 && labels(DOCUMENT_OPTIONS, a.documents)]);
  section("Performance and testing", [
    a.windNotSet ? "Design wind load: not set yet" : v(a.windLoad) && `Design wind load: ${v(a.windLoad)} kPa`,
    a.tests.length > 0 && `Tests asked for: ${labels(TEST_OPTIONS, a.tests)}`,
    v(a.uValue) && `U-value target: ${v(a.uValue)} W/m²K`,
    v(a.shgc) && `SHGC target: ${v(a.shgc)}`,
    v(a.acoustic) && `Acoustic target: ${v(a.acoustic)} dB`,
    v(a.fire) && `Fire requirements: ${v(a.fire)}`,
  ]);
  section("Glass", [
    a.glassType && `Type: ${label(GLASS_TYPE_OPTIONS, a.glassType)}`,
    a.coating && `Coating: ${label(COATING_OPTIONS, a.coating)}`,
    v(a.glassNote) && `Make-up, colour or spec reference: ${v(a.glassNote)}`,
  ]);
  section("Frame finish", [
    a.finish && `Finish: ${label(FINISH_OPTIONS, a.finish)}`,
    v(a.colour) && `Colour: ${v(a.colour)}`,
  ]);
  section("Structure and site", [
    a.structure && `Structure: ${label(STRUCTURE_OPTIONS, a.structure)}`,
    a.access && `Access: ${label(ACCESS_OPTIONS, a.access)}`,
    a.storage && `Storage space on site: ${label(STORAGE_OPTIONS, a.storage)}`,
  ]);
  section("Programme, budget and people", [
    a.quoteBy && `Quote wanted by: ${a.quoteBy}`,
    a.mockupBy && `Mock-up by: ${a.mockupBy}`,
    a.siteStart && `Start on site: ${a.siteStart}`,
    v(a.budget) && `Budget range: ${v(a.budget)}`,
    a.people.length > 0 && `Involved: ${labels(PEOPLE_OPTIONS, a.people)}`,
    v(a.peopleNames) && `Names: ${v(a.peopleNames)}`,
  ]);
  return out.join("\n");
}
