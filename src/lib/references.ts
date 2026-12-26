// Links that add context without adding claims:
// - STANDARD_REFS: official pages of standards the site's text already names (checked 2026-12-26).
//   Shown automatically under Journal guides that mention them; the article text is not edited.
// - toolsFor(): the calculators and comparison pages that fit a Journal guide, chosen from the
//   systems the guide already lists, so every guide links into the tools without hand-picking.
// Light file: imported by the Journal chunk and by pages in the main script.

import { CALCULATOR_INDEX } from "./calculator-index";
import { pairPath, pairsFor } from "./compare-pairs";

export interface ExternalRef {
  /** Text the guide must contain for this reference to be listed. */
  match: RegExp;
  label: string;
  url: string;
}

export const STANDARD_REFS: ExternalRef[] = [
  {
    match: /ASTM E283/,
    label: "ASTM E283: test method for air leakage (ASTM International)",
    url: "https://store.astm.org/e0283_e0283m-19.html",
  },
  {
    match: /ASTM E331/,
    label: "ASTM E331: test method for water penetration (ASTM International)",
    url: "https://store.astm.org/e0331-00r16.html",
  },
  {
    match: /ASTM E330/,
    label: "ASTM E330: test method for structural performance (ASTM International)",
    url: "https://store.astm.org/e0330_e0330m-14r21.html",
  },
];

/** Official pages cited elsewhere on the site (same check date). */
export const EXTERNAL = {
  astmE283: STANDARD_REFS[0].url,
  astmE331: STANDARD_REFS[1].url,
  astmE330: STANDARD_REFS[2].url,
  bis: "https://www.bis.gov.in/",
  nbc: "https://www.bis.gov.in/standards/national-building-code/",
  bee: "https://beeindia.gov.in/",
  nist811: "https://www.nist.gov/pml/special-publication-811",
};

export const standardRefsIn = (text: string): ExternalRef[] => STANDARD_REFS.filter((r) => r.match.test(text));

export interface ToolLink {
  to: string;
  label: string;
}

const calc = (slug: string): ToolLink | undefined => {
  const c = CALCULATOR_INDEX.find((x) => x.slug === slug);
  return c && { to: `/calculators/${c.slug}`, label: c.name };
};

/** Which calculator suits which systems (by what the calculator works out). */
const CALC_BY_SYSTEM: Record<string, string[]> = {
  "curtain-wall": ["facade-glazing", "glass-weight"],
  "structural-glazing": ["facade-glazing", "glass-weight"],
  "spider-glazing": ["glass-weight"],
  "frameless-glass-doors": ["glass-weight"],
  railings: ["glass-weight"],
  skylights: ["glass-weight"],
  cladding: ["cladding-panels"],
  "rain-screen-facade": ["cladding-panels"],
};

/** Tools for a Journal guide: up to five, from its systems and a few words in its slug. */
export function toolsFor(slug: string, systems: string[]): ToolLink[] {
  const out: ToolLink[] = [];
  const add = (t?: ToolLink) => t && !out.some((x) => x.to === t.to) && out.push(t);
  for (const s of systems) for (const c of CALC_BY_SYSTEM[s] ?? []) add(calc(c));
  if (/seal|gasket|joint/.test(slug)) add(calc("sealant-quantity"));
  if (/u-value|wind|thermal|condens|acoustic/.test(slug)) add(calc("facade-unit-converter"));
  for (const s of systems) for (const p of pairsFor(s)) add({ to: pairPath(p), label: p.title });
  return out.slice(0, 5);
}
